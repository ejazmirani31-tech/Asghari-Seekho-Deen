/* App shell: hash router, delegated actions, persistence hooks. */

import { ROUTES } from "./screens/index.js";
import { get, update, resetStore, subscribe, toggleBookmark, markActivity, dayKey } from "./store.js";
import { applyPalette, syncThemePreview, THEME_PRESETS, DEFAULT_PALETTE } from "./theme.js";
import { applyTypography, syncTypographyControls, DEFAULT_TYPOGRAPHY } from "./typography.js";
import { applyDisplay, syncDisplayControls, DEFAULT_DISPLAY } from "./display.js";
import {
  QUIZ, SALAH_STEPS, PLAYLIST, SURAH_BY_ID, tasbeehFor, wuduSteps,
  salahSteps, tasbeehOverrideFor, salahMediaFor, salahImageFor
} from "./data.js";
import { lessonView, defaultPart } from "./salah-lessons.js";
import { blankIsh, blankRamadanDay } from "./islamic.js";
import { appbar, tabbar, sidenav, toast } from "./ui.js";
import { icon } from "./icons.js";
import { initPWA } from "./pwa.js";
import { startPlayer, togglePlay, selectTrack, skip, cycleSpeed, seek } from "./player.js";
import { playQuran, playAudioUrl, playSequence, stopVoice, pauseAudio, resumeAudio, speakText, canSpeak, pauseSpeech, resumeSpeech, listenOnce, onVoicesReady } from "./voice.js";
import { ayahList, surahClips } from "./salah-text.js";
import { analyzeQuery, promptText, smartLang } from "./smart-search.js";
import {
  quranData, surahAt, ayahAt, resolveAyahRef, ayahRefAt, nextAyahRef,
  parseAyahRef, translationFor
} from "./quran-data.js";
import { audioEntryFor, nextAudioAyah, resolveAudioSrc } from "./quran-edits.js";
import { focusQuranAyah, saveQuranPosition, syncReaderPlayback } from "./screens/quran-complete.js";
import { STEP_RECORDINGS, stepAudioInfo } from "./recitations.js";
import { putMedia, mediaUrl, deleteMedia, compressImage, hydrateMedia } from "./media.js";
import { beginRecording, endRecording } from "./recording.js";
import {
  setupOwner, loginOwner, lockOwner, registerUser, loginUser, approveUser,
  rejectUser, endSession, sessionActive, ownerUnlocked, expireAccess, normalizeMobile
} from "./access.js";

const appEl = document.getElementById("app");
const SCROLL = new Map();

const parseRoute = () => location.hash.replace(/^#/, "") || "/splash";

function go(to) {
  if (parseRoute() === to) { render(); return; }
  location.hash = `#${to}`;
}

/* The desktop sidebar becomes a drawer below 1024px; one state class drives the
   panel, the scrim and the screen scroll lock so they can never disagree. */
function setNavOpen(open) {
  const next = Boolean(open);
  appEl.classList.toggle("is-nav-open", next);
  const aside = appEl.querySelector(".sidenav");
  if (aside) aside.classList.toggle("is-open", next);
  appEl.querySelectorAll('[data-action="nav-toggle"]').forEach(btn => btn.setAttribute("aria-expanded", String(next)));
  const scroller = appEl.querySelector(".screen");
  if (scroller) scroller.style.overflowY = next ? "hidden" : "";
  if (next && aside) {
    const first = aside.querySelector("button");
    if (first) first.focus({ preventScroll: true });
  }
}

function applyTheme() {
  const s = get();
  const theme = (s.settings && s.settings.theme) || "auto";
  const root = document.documentElement;
  const prefersDark = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  /* "auto" resolves like before; dim and dark both use the low-light token set,
     dim only lifts the canvas so night reading is softer than full dark. */
  const resolved = theme === "auto" ? (prefersDark ? "dark" : "light") : theme;
  const low = resolved === "dark" || resolved === "dim";
  root.dataset.pref = theme;
  root.dataset.display = resolved;
  root.dataset.theme = low ? "dark" : "light";
  /* The user's own palette is expanded and applied after the mode is known,
     so custom colours and dim/dark never fight each other. */
  const applied = applyPalette(s);
  applyTypography(s, applied.tokens);
  applyDisplay(s);
}

function applyType() {
  const s = get();
  applyTheme();

  const lang = s.lang || "ur";
  document.documentElement.lang = lang === "sr" ? "ur" : lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
}

/* ---- optional daily reminder (browser notification) ---- */

function enableReminders() {
  update(s => { s.settings.notifications = true; s.settings.notifyDay = ""; });
  toast("روزانہ یاد دہانی فعال — ایپ کھلی ہو تو دن میں ایک اطلاع آئے گی");
  showDailyReminder();
}

function toggleReminders() {
  if (get().settings.notifications) {
    update(s => { s.settings.notifications = false; });
    toast("روزانہ یاد دہانی بند ہو گئی");
    return;
  }
  if (typeof window === "undefined" || !("Notification" in window)) {
    toast("اس براؤزر میں اطلاع کی سہولت دستیاب نہیں — یاد دہانی آن نہیں ہو سکتی");
    return;
  }
  if (Notification.permission === "granted") { enableReminders(); return; }
  if (Notification.permission === "denied") {
    toast("اطلاع کی اجازت مسترد ہے — براؤزر کی سیٹنگز سے اجازت دیں");
    return;
  }
  Notification.requestPermission().then(result => {
    if (result === "granted") enableReminders();
    else toast("اجازت نہیں ملی — یاد دہانی فعال نہیں ہو سکی");
  }).catch(() => toast("اجازت نہیں ملی — یاد دہانی فعال نہیں ہو سکی"));
}

/* One reminder per day, only while the app is open. */
function showDailyReminder() {
  const s = get();
  if (!s.settings.notifications) return;
  if (typeof window === "undefined" || !("Notification" in window) || Notification.permission !== "granted") return;
  const key = dayKey();
  if (s.settings.notifyDay === key) return;
  update(st => { st.settings.notifyDay = key; }, { silent: true });
  try {
    new Notification("اصغری سیکھو دین", {
      body: "آج کا سبق مکمل کریں — نماز، قرآن اور مسنون دعائیں۔",
      tag: "seekho-deen-daily"
    });
  } catch (e) { /* notifications blocked by the platform */ }
}

function notFound() {
  return {
    title: "صفحہ نہیں ملا — اصغری سیکھو دین",
    html: `
      ${appbar({ title: "صفحہ نہیں ملا", sub: "404", back: true })}
      <div class="glass card" style="margin-top:18px;text-align:center">
        <div class="orb orb--lg orb--white" style="margin:6px auto 12px" aria-hidden="true">${icon("compass")}</div>
        <p class="ur" style="font-size:13px">یہ صفحہ موجود نہیں۔ مرکزی ڈیش بورڈ پر واپس جائیں۔</p>
        <button type="button" class="btn btn--primary btn--block" style="margin-top:14px" data-action="go" data-to="/home">
          ہوم پر جائیں ${icon("arrowLeft")}
        </button>
      </div>`
  };
}

function finishQuiz() {
  const s = get();
  const score = QUIZ.reduce((n, q) => n + (s.quiz.answers[q.id] === q.answer ? 1 : 0), 0);
  update(st => {
    st.quiz.finishedAt = Date.now();
    st.quizHistory.unshift({ score, total: QUIZ.length, at: Date.now(), fiqh: st.fiqh });
    st.quizHistory = st.quizHistory.slice(0, 8);
    markActivity(st);
  });
  go("/quiz-results");
}

/* The action list resolved for one school of thought. */
function prayerStep(fiqh, id) {
  return salahSteps(fiqh).find(x => x.id === id) || null;
}

/* ---- prayer lesson audio ---- */

function lessonTranslationText(step, lang) {
  const field = lang === "en" ? "en" : lang === "sr" ? "sr" : "ur";
  if (step[field]) return { text: step[field], lang: field, fallback: false };
  if (field === "sr" && step.verifiedQuran && step.ur) {
    return { text: step.ur, lang: "ur", fallback: true };
  }
  return { text: "", lang: field, fallback: false };
}

function startLessonArabicAudio(state, view) {
  const step = view.step;
  const key = `lesson-${view.index}-ar`;
  if (!step.ar) { toast("اس قدم میں کوئی تلاوت نہیں"); return; }

  stopVoice();
  update(st => {
    st.speakingId = key;
    st.playingAyah = null;
    st.audio.playing = false;
    st.salah.audioPaused = false;
  });
  const done = () => update(st => {
    if (st.speakingId !== key) return;
    st.speakingId = null;
    st.salah.audioPaused = false;
  });
  const info = stepAudioInfo(step.audioId || step.baseId, step.methodArabic);

  if (info.kind === "human" && info.clips && info.clips.length) {
    const ok = playSequence(info.clips, {
      onEnd: done,
      onError: () => { done(); toast("تلاوت لوڈ نہیں ہو سکی — انٹرنیٹ چیک کریں"); }
    });
    if (!ok) done();
    return;
  }

  const repeat = Math.max(1, Number(step.repeat) || 1);
  const speakOnce = (left) => {
    if (left <= 0) { done(); return; }
    if (!speakText(step.ar, "ar", {
      onEnd: () => speakOnce(left - 1),
      onError: () => { done(); toast(info.reason || "عربی آلے کی آواز دستیاب نہیں"); }
    })) done();
  };
  speakOnce(repeat);
}

function startLessonAyah(surahId, n) {
  const surah = SURAH_BY_ID[surahId];
  const ayah = ayahList(surahId).find(a => a.n === n);
  if (!surah || !ayah) { toast("یہ آیت دستیاب نہیں"); return; }
  const key = `ayah-${surahId}-${n}`;

  stopVoice();
  update(st => {
    st.speakingId = key;
    st.playingAyah = null;
    st.audio.playing = false;
    st.salah.audioPaused = false;
  });
  const done = () => update(st => {
    if (st.speakingId !== key) return;
    st.speakingId = null;
    st.salah.audioPaused = false;
  });
  playQuran(ayah.global, {
    onEnd: done,
    onError: () => { done(); toast("تلاوت لوڈ نہیں ہو سکی — انٹرنیٹ چیک کریں"); }
  }, { surahNo: surah.no, ayahNo: n });
}

function startLessonTranslationAudio(state, view, lang) {
  const step = view.step;
  const info = lessonTranslationText(step, lang);
  const key = `lesson-${view.index}-${lang}`;
  if (!info.text) { toast("اس زبان میں اس رکن کا ترجمہ دستیاب نہیں"); return; }

  stopVoice();
  update(st => {
    st.speakingId = key;
    st.playingAyah = null;
    st.audio.playing = false;
    st.salah.audioPaused = false;
  });
  const done = () => update(st => {
    if (st.speakingId !== key) return;
    st.speakingId = null;
    st.salah.audioPaused = false;
  });
  const speak = () => {
    if (get().speakingId !== key) return;
    /* No device voices and no admin recording means this button cannot play
       anything — say so instead of pretending it is loading. */
    if (!canSpeak()) {
      done();
      toast("اس آلے پر آواز دستیاب نہیں — ترجمہ پڑھیں یا ایڈمن ریکارڈنگ شامل کرے");
      return;
    }
    if (!speakText(info.text, info.lang, {
      onEnd: done,
      onError: () => { done(); toast("آواز دستیاب نہیں — ایڈمن ریکارڈنگ شامل کر سکتا ہے"); }
    })) done();
  };

  const media = salahMediaFor(state.salah, state.fiqh, step.audioId || step.baseId) || {};
  const recKey = media[info.lang] || media[lang];
  if (recKey) {
    mediaUrl(recKey).then(url => {
      if (get().speakingId !== key) return;
      if (!url) { speak(); return; }
      const audio = playAudioUrl(url, { onEnd: done, onError: speak });
      if (!audio) done();
    }).catch(speak);
    return;
  }

  speak();
}

/* One Play/Pause/Resume path for recorded audio and the device voice. */
function stopLessonAudio() {
  stopVoice();
  update(st => { st.speakingId = null; st.salah.audioPaused = false; });
}

function toggleLessonPlayback(state, key, start) {
  if (state.speakingId !== key) { start(); return; }
  if (state.salah.audioPaused) {
    if (resumeAudio() || resumeSpeech()) {
      update(st => { if (st.speakingId === key) st.salah.audioPaused = false; });
      return;
    }
    stopVoice();
    update(st => { if (st.speakingId === key) { st.speakingId = null; st.salah.audioPaused = false; } });
    return;
  }
  if (pauseAudio() || pauseSpeech()) {
    update(st => { if (st.speakingId === key) st.salah.audioPaused = true; });
    return;
  }
  stopVoice();
  update(st => { if (st.speakingId === key) { st.speakingId = null; st.salah.audioPaused = false; } });
}

function saveMediaKey(target, id, field, key, fiqh) {
  update(st => {
    if (target === "step") {
      const method = fiqh || st.fiqh;
      st.salah.media = st.salah.media || {};
      st.salah.media[method] = st.salah.media[method] || {};
      st.salah.media[method][id] = { ...(st.salah.media[method][id] || {}), [field]: key };
    } else {
      st.islamic.media = st.islamic.media || { asma: {}, prophet: {} };
      st.islamic.media[target] = st.islamic.media[target] || {};
      st.islamic.media[target][id] = key;
    }
    if (st.recorder && st.recorder.target === target && st.recorder.id === id && st.recorder.field === field) {
      st.recorder = null;
    }
  });
}

function copyText(text) {
  const done = () => toast("کاپی ہو گیا");
  const fallback = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      done();
    } catch (e) { toast("کاپی نہیں ہو سکا"); }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else fallback();
}

/* ---- smart search helpers ---- */

function speakSmartPrompt(stage, lang) {
  const text = promptText(stage, lang);
  if (!text) return;
  const key = smartLang(lang);
  speakText(text, key === "en" ? "en" : key === "sr" ? "sr" : "ur");
}

function startSmartQuery(text, fromVoice = false) {
  const q = String(text || "").trim();
  if (!q) { toast("اپنا سوال لکھیں یا مائیک دبائیں"); return; }
  const state = get();
  const intent = analyzeQuery(q);
  const lang = state.lang;
  update(st => {
    st.smart.query = q;
    st.smart.lang = lang;
    st.smart.intent = intent;
    st.smart.voice = Boolean(fromVoice);
    st.smart.error = "";
    if (intent.kind === "prayer") {
      st.smart.stage = !intent.prayerId ? "prayer" : st.smart.fiqhAsked ? "translation" : "fiqh";
    } else if (intent.kind === "unknown") {
      st.smart.stage = "unknown";
    } else {
      st.smart.stage = "result";
    }
  });
  if (fromVoice) speakSmartPrompt(get().smart.stage, lang);
}

/* ---- complete Qur'an reader ---- */

/* Resolves both the older sample ids ("ikhlas:1") and the complete data ids
   ("112:1", "2:255") without changing either stored format. */
function ayahRefFor(id) {
  const direct = resolveAyahRef(id);
  if (direct) return direct;
  const [sid, n] = String(id || "").split(":");
  const surah = SURAH_BY_ID[sid];
  const ayah = surah && surah.ayahs.find(a => a.n === Number(n));
  if (!surah || !ayah) return null;
  return {
    id: `${surah.no}:${ayah.n}`,
    surahNo: surah.no,
    ayahNo: ayah.n,
    global: surah.offset + ayah.n - 1
  };
}

/* Playback and bookmark changes only touch the ayah they belong to. Without
   this the reader rebuilt every ayah card of the surah, which froze the screen
   for seconds on the longer surahs before the button reacted. */
function refreshQuranReader() {
  if (!syncReaderPlayback(get())) render();
}

function clearTranslationState(st) {
  st.translationAyah = null;
  st.translationPaused = false;
  st.translationPlayThrough = false;
}

function openQuranState(surahNo, ayahNo) {
  const no = Math.max(1, Math.min(114, Number(surahNo) || 1));
  const surah = surahAt(no);
  const wanted = Math.max(1, Number(ayahNo) || 1);
  const n = surah ? Math.min(wanted, surah.ayahs.length) : wanted;
  focusQuranAyah(n);
  update(st => {
    st.quran.mode = "read";
    st.quran.surah = no;
    st.quran.ayah = n;
    st.quran.lastSurah = no;
    st.quran.lastAyah = n;
    st.quran.lastReadAt = Date.now();
    st.playingAyah = null;
    st.ayahPaused = false;
    clearTranslationState(st);
  });
}

/* Starts one ayah. When playThrough is on, the next ayah of the same surah
   follows automatically; the recitation never claims a different text. */
function playAyahRef(ref, through) {
  if (!ref) return false;
  const key = `${ref.surahNo}:${ref.ayahNo}`;
  stopVoice();
  update(st => {
    st.playingAyah = key;
    st.ayahPaused = false;
    st.audio.playing = false;
    st.speakingId = null;
    clearTranslationState(st);
    st.quran.playThrough = Boolean(through);
    st.quran.lastSurah = ref.surahNo;
    st.quran.lastAyah = ref.ayahNo;
    st.quran.lastReadAt = Date.now();
  }, { silent: true });
  refreshQuranReader();

  const started = playQuran(ref.global, {
    onEnd: () => {
      const st = get();
      if (st.playingAyah !== key) return;
      if (st.quran && st.quran.playThrough) {
        const next = nextAyahRef(ref.surahNo, ref.ayahNo);
        if (next && next.surahNo === ref.surahNo) {
          playAyahRef(next, true);
          return;
        }
      }
      update(x => {
        if (x.playingAyah === key) { x.playingAyah = null; x.ayahPaused = false; }
        if (x.quran) x.quran.playThrough = false;
      }, { silent: true });
      refreshQuranReader();
    },
    onError: () => {
      update(x => {
        if (x.playingAyah === key) { x.playingAyah = null; x.ayahPaused = false; }
        if (x.quran) x.quran.playThrough = false;
      }, { silent: true });
      refreshQuranReader();
      toast("تلاوت لوڈ نہیں ہو سکی — انٹرنیٹ چیک کریں");
    }
  }, { surahNo: ref.surahNo, ayahNo: ref.ayahNo });

  if (!started) {
    update(x => { x.playingAyah = null; x.ayahPaused = false; if (x.quran) x.quran.playThrough = false; }, { silent: true });
    refreshQuranReader();
    toast("آڈیو نہیں چل سکی — دوبارہ کوشش کریں");
    return false;
  }
  return true;
}

/* ---- authorized Urdu translation audio (Shamshad recordings) ---- */

let translationSeq = 0;

function clearTranslationPlayback() {
  translationSeq += 1;
  stopVoice();
  update(st => { clearTranslationState(st); }, { silent: true });
  refreshQuranReader();
}

function scrollToAyahCard(surahNo, ayahNo) {
  const card = document.getElementById(`qa-${surahNo}-${ayahNo}`);
  if (card && card.scrollIntoView) {
    try { card.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* older browsers */ }
  }
}

/* Plays exactly one ayah's saved translation recording. `through` continues
   with the next ayah that actually has an authorized recording, and stops
   honestly at the end of the surah. No device voice is substituted. */
async function playTranslationRef(ref, through) {
  if (!ref) return false;
  const state = get();
  const surah = surahAt(ref.surahNo);
  const entry = audioEntryFor(state, ref.surahNo, ref.ayahNo);
  if (!entry) {
    toast("اس آیت کا اردو ترجمہ آڈیو دستیاب نہیں — ایڈمن مجاز ریکارڈنگ شامل کرے");
    return false;
  }

  const token = ++translationSeq;
  stopVoice();
  let src = "";
  try { src = await resolveAudioSrc(entry); } catch (e) { src = ""; }
  if (token !== translationSeq) return false;
  if (!src) {
    toast("ترجمہ آڈیو کا ذریعہ دستیاب نہیں — ایڈمن دوبارہ محفوظ کرے");
    return false;
  }

  const key = `${ref.surahNo}:${ref.ayahNo}`;
  update(st => {
    st.playingAyah = null;
    st.ayahPaused = false;
    st.audio.playing = false;
    st.speakingId = null;
    st.quran.playThrough = false;
    st.translationAyah = key;
    st.translationPaused = false;
    st.translationPlayThrough = Boolean(through);
    st.quran.lastSurah = ref.surahNo;
    st.quran.lastAyah = ref.ayahNo;
    st.quran.lastReadAt = Date.now();
  }, { silent: true });
  refreshQuranReader();

  const done = (message) => {
    if (get().translationAyah !== key) return;
    update(st => {
      if (st.translationAyah === key) clearTranslationState(st);
    }, { silent: true });
    refreshQuranReader();
    if (message) toast(message);
  };

  const audio = playAudioUrl(src, {
    onEnd: () => {
      if (get().translationAyah !== key) return;
      if (!through) { done(); return; }
      const now = get();
      const nextNo = nextAudioAyah(now, surah, ref.ayahNo, 1);
      if (!nextNo) {
        done("سورت کا اردو ترجمہ مکمل ہو گیا");
        return;
      }
      if (nextNo > ref.ayahNo + 1) {
        toast("کچھ آیات کا ترجمہ آڈیو دستیاب نہیں — اگلی دستیاب آیت چل رہی ہے");
      }
      const nextRef = ayahRefAt(ref.surahNo, nextNo);
      if (!nextRef) { done(); return; }
      scrollToAyahCard(nextRef.surahNo, nextRef.ayahNo);
      playTranslationRef(nextRef, true);
    },
    onError: () => {
      done("اردو ترجمہ آڈیو لوڈ نہیں ہو سکی — URL یا انٹرنیٹ چیک کریں");
    }
  });

  if (!audio) {
    done("اردو ترجمہ آڈیو نہیں چل سکی");
    return false;
  }
  return true;
}

function firstTranslationAyah(state, surah, fromAyah) {
  if (!surah) return null;
  /* Include the current ayah when it has a recording. */
  const start = Math.max(1, Number(fromAyah) || 1);
  if (audioEntryFor(state, surah.no, start)) return start;
  return nextAudioAyah(state, surah, start - 1, 1);
}

function startSmartLesson() {
  const state = get();
  const intent = state.smart && state.smart.intent;
  const prayer = intent && intent.prayerId;
  if (!prayer) return false;
  update(st => {
    st.salah.lesson = { prayer, partId: defaultPart(st.fiqh, prayer), step: 0, done: [], completed: false };
    st.smart.active = true;
    st.smart.stage = "started";
  });
  go("/salah");
  return true;
}

const actions = {
  go(el) { go(el.dataset.to); },

  /* ---- smart search ---- */

  "smart-voice"() {
    const s = get();
    if (s.smart.listening) return;
    update(st => { st.smart.listening = true; st.smart.error = ""; });
    const started = listenOnce(s.lang, {
      onResult: text => {
        update(st => { st.smart.listening = false; });
        startSmartQuery(text, true);
      },
      onError: () => {
        update(st => { st.smart.listening = false; st.smart.error = "voice"; });
        toast("آواز نہیں سنی جا سکی — مائیک کی اجازت دیں یا سوال لکھیں");
      }
    });
    if (!started) update(st => { st.smart.listening = false; });
  },

  "smart-example"(el) { startSmartQuery(el.dataset.value || "", false); },

  "smart-prayer"(el) {
    const prayerId = el.dataset.value;
    update(st => {
      st.smart.intent = { kind: "prayer", prayerId, query: st.smart.query };
      st.smart.stage = st.smart.fiqhAsked ? "translation" : "fiqh";
    });
    if (get().smart.voice) speakSmartPrompt(get().smart.stage, get().lang);
  },

  "smart-fiqh"(el) {
    const fiqh = el.dataset.value;
    update(st => {
      st.fiqh = fiqh;
      st.smart.fiqhAsked = true;
      const prayer = (st.smart.intent && st.smart.intent.prayerId) || (st.salah.lesson && st.salah.lesson.prayer) || "fajr";
      st.salah.lesson = { prayer, partId: defaultPart(fiqh, prayer), step: 0, done: [], completed: false };
      st.smart.stage = "translation";
    });
    if (get().smart.voice) speakSmartPrompt("translation", get().lang);
  },

  "smart-change-fiqh"() {
    update(st => { st.smart.stage = "fiqh"; });
    if (get().smart.voice) speakSmartPrompt("fiqh", get().lang);
  },

  "smart-translation"(el) {
    const value = el.dataset.value === "no" ? "no" : "yes";
    update(st => {
      st.smart.translation = value;
      st.smart.onlyArabic = value === "no";
    });
    if (get().smart.voice) {
      speakText(value === "yes" ? "سبق شروع — ترجمے کے ساتھ، اسی مسلک کے مطابق" : "سبق شروع — صرف عربی متن اور تلاوت",
        smartLang(get().lang) === "sr" ? "sr" : "ur");
    }
    if (!startSmartLesson()) toast("پہلے نماز منتخب کریں");
  },

  "smart-toggle-translation"(el) {
    const value = el.dataset.value === "no" ? "no" : "yes";
    update(st => { st.smart.translation = value; st.smart.onlyArabic = value === "no"; });
  },

  "smart-reset"() {
    stopVoice();
    update(st => {
      st.smart.query = "";
      st.smart.stage = "idle";
      st.smart.intent = null;
      st.smart.listening = false;
      st.smart.voice = false;
      st.smart.error = "";
      st.smart.active = false;
    });
    go("/smart");
  },

  "smart-speak"(el) {
    const stage = el.dataset.stage || get().smart.stage;
    const key = `smart-${stage}`;
    if (get().speakingId === key) {
      stopVoice();
      update(st => { st.speakingId = null; });
      return;
    }
    const text = promptText(stage, get().lang);
    if (!text) return;
    update(st => { st.speakingId = key; st.playingAyah = null; st.audio.playing = false; });
    const done = () => update(st => { if (st.speakingId === key) st.speakingId = null; });
    const lang = smartLang(get().lang);
    if (!speakText(text, lang === "en" ? "en" : lang === "sr" ? "sr" : "ur", {
      onEnd: done,
      onError: () => { done(); toast("آواز دستیاب نہیں"); }
    })) done();
  },

  "smart-open"(el) {
    const surahId = el.dataset.surah || "";
    const to = el.dataset.to || "/home";
    if (surahId && SURAH_BY_ID[surahId]) {
      update(st => { st.surah = surahId; st.tjRule = null; st.playingAyah = null; st.ayahPaused = false; });
      if (to === "/quran") {
        stopVoice();
        openQuranState(SURAH_BY_ID[surahId].no, 1);
        go("/quran");
        return;
      }
    }
    go(to);
  },

  "lesson-ayah"(el) {
    const surahId = el.dataset.surah || "fatiha";
    const n = Number(el.dataset.n) || 1;
    const key = `ayah-${surahId}-${n}`;
    toggleLessonPlayback(get(), key, () => startLessonAyah(surahId, n));
  },

  "lesson-ayah-replay"(el) {
    const surahId = el.dataset.surah || "fatiha";
    const n = Number(el.dataset.n) || 1;
    stopVoice();
    startLessonAyah(surahId, n);
  },

  "lesson-surah-play"(el) {
    const surahId = el.dataset.surah || "fatiha";
    const key = `surah-${surahId}`;
    const start = () => {
      const clips = surahClips(surahId);
      if (!clips.length) { toast("تلاوت دستیاب نہیں"); return; }
      stopVoice();
      update(st => {
        st.speakingId = key;
        st.playingAyah = null;
        st.audio.playing = false;
        st.salah.audioPaused = false;
      });
      const done = () => update(st => {
        if (st.speakingId !== key) return;
        st.speakingId = null;
        st.salah.audioPaused = false;
      });
      const ok = playSequence(clips, {
        onEnd: done,
        onError: () => { done(); toast("مکمل تلاوت لوڈ نہیں ہو سکی — انٹرنیٹ چیک کریں"); }
      });
      if (!ok) done();
    };
    toggleLessonPlayback(get(), key, start);
  },

  back() {
    if (history.length > 1) history.back();
    else go("/home");
  },

  /* ---- home hub ---- */

  "home-chip"(el) {
    startSmartQuery(el.dataset.value || "", false);
    go("/smart");
  },

  /* ---- tasbeeh page ---- */

  "tasbeeh-select"(el) {
    update(st => { st.tasbeehActive = el.dataset.id; });
  },

  "tasbeeh-zero"(el) {
    const id = el.dataset.id;
    update(st => { st.tasbeeh[id] = 0; });
    toast("گنتی صفر ہو گئی");
  },

  /* ---- appearance ---- */

  theme(el) {
    const value = ["auto", "light", "dim", "dark"].includes(el.dataset.value) ? el.dataset.value : "auto";
    update(st => { st.settings.theme = value; });
    applyTheme();
    toast(value === "dark" ? "ڈارک موڈ روشن ہو گیا"
      : value === "dim" ? "مدھم موڈ — آنکھوں کے لیے نرم"
      : value === "light" ? "لائٹ موڈ روشن ہو گیا"
      : "آلے کی ترتیب کے مطابق");
  },

  "display-reset"() {
    update(st => {
      st.settings.brightness = DEFAULT_DISPLAY.brightness;
      st.settings.theme = DEFAULT_DISPLAY.mode;
    });
    applyTheme();
    toast("ڈسپلے ڈیفالٹ پر بحال ہو گیا");
  },

  "theme-preset"(el) {
    const id = el.dataset.value;
    if (!THEME_PRESETS.some(t => t.id === id)) return;
    update(st => { st.settings.palette = { ...DEFAULT_PALETTE, preset: id }; });
    applyTheme();
    toast("تھیم لاگو ہو گیا");
  },

  "theme-reset"() {
    update(st => { st.settings.palette = { ...DEFAULT_PALETTE }; });
    applyTheme();
    toast("رنگ ڈیفالٹ پر بحال ہو گئے");
  },

  "type-size"(el) {
    const value = Number(el.dataset.value);
    if (!Number.isFinite(value)) return;
    update(st => { st.settings.typography = { ...(st.settings.typography || {}), size: value }; });
    applyTheme();
  },

  "type-reset"() {
    update(st => { st.settings.typography = { ...DEFAULT_TYPOGRAPHY }; });
    applyTheme();
    toast("فونٹ اور متن ڈیفالٹ پر بحال ہو گئے");
  },

  "owner-lock"() {
    lockOwner();
    toast("ایڈمن پینل لاک ہو گیا");
    go("/auth");
  },

  "owner-reset"() {
    const ok = window.confirm("پاس ورڈ بھول گئے؟ یہ تمام مقامی ڈیٹا (پیش رفت، رجسٹریشن، سیشن) صاف کر کے نیا ایڈمن اکاؤنٹ مقرر کرنے دے گا۔");
    if (!ok) return;
    resetStore();
    toast("ڈیٹا صاف — اب نیا ایڈمن اکاؤنٹ مقرر کریں");
    go("/auth");
  },

  "approve-user"(el) {
    if (!ownerUnlocked()) { toast("منظوری صرف مالک دے سکتا ہے"); return; }
    if (!approveUser(el.dataset.id)) { toast("رجسٹریشن نہیں ملی"); return; }
    toast("رجسٹریشن منظور — اب صارف لاگ اِن کر سکتا ہے");
  },

  "reject-user"(el) {
    if (!ownerUnlocked()) { toast("مسترد کرنے کا اختیار صرف مالک کے پاس ہے"); return; }
    if (!window.confirm("یہ رجسٹریشن مسترد کریں؟ مسترد شدہ صارف لاگ اِن نہیں کر سکے گا۔")) return;
    if (!rejectUser(el.dataset.id)) { toast("رجسٹریشن نہیں ملی"); return; }
    toast("رجسٹریشن مسترد — رسائی ختم کر دی گئی");
  },

  "end-session"() {
    if (!ownerUnlocked()) { toast("لاگ اِن ختم کرنے کا اختیار صرف ایڈمن کے پاس ہے"); return; }
    endSession();
    toast("لاگ اِن ختم کر دیا گیا");
    go("/admin");
  },

  "ish-tab"(el) {
    if (!ownerUnlocked()) return;
    update(s => { s.islamicTab = el.dataset.value; });
  },

  "ish-add"(el) {
    if (!ownerUnlocked()) { toast("اضافہ صرف مالک کر سکتا ہے"); return; }
    const kind = el.dataset.kind;
    if (!["asma", "prophet", "stories", "duas"].includes(kind)) return;
    update(s => {
      if (!Array.isArray(s.islamic[kind])) s.islamic[kind] = [];
      s.islamic[kind].push(blankIsh(kind));
    });
    toast("نیا اندراج شامل — اب متن لکھیں");
  },

  "nav-toggle"() {
    setNavOpen(!appEl.classList.contains("is-nav-open"));
  },

  "nav-close"() {
    setNavOpen(false);
  },

  "ish-move"(el) {
    if (!ownerUnlocked()) { toast("ترتیب صرف مالک بدل سکتا ہے"); return; }
    const kind = el.dataset.kind;
    const id = el.dataset.id;
    const dir = Number(el.dataset.dir) === -1 ? -1 : 1;
    update(s => {
      const list = s.islamic[kind];
      if (!Array.isArray(list)) return;
      const i = list.findIndex(x => x.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= list.length) return;
      const tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    });
  },

  "ish-del"(el) {
    if (!ownerUnlocked()) { toast("حذف صرف مالک کر سکتا ہے"); return; }
    if (!window.confirm("یہ اندراج حذف کریں؟")) return;
    const kind = el.dataset.kind;
    const id = el.dataset.id;
    update(s => {
      if (!Array.isArray(s.islamic[kind])) return;
      s.islamic[kind] = s.islamic[kind].filter(x => x.id !== id);
    });
    toast("اندراج حذف ہو گیا");
  },

  "ramadan-add-day"() {
    if (!ownerUnlocked()) { toast("اضافہ صرف مالک کر سکتا ہے"); return; }
    update(s => {
      const days = s.islamic.ramadan.days;
      days.push(blankRamadanDay(days.length + 1));
    });
    toast("رمضان کا نیا دن شامل ہو گیا");
  },

  "ramadan-del-day"(el) {
    if (!ownerUnlocked()) { toast("حذف صرف مالک کر سکتا ہے"); return; }
    if (!window.confirm("یہ دن حذف کریں؟")) return;
    const id = el.dataset.id;
    update(s => {
      s.islamic.ramadan.days = s.islamic.ramadan.days.filter(x => x.id !== id);
      s.islamic.ramadan.days.forEach((d, i) => { d.no = i + 1; });
    });
    toast("دن حذف ہو گیا");
  },

  "set-lang"(el) {
    const value = el.dataset.value;
    update(s => {
      s.lang = value;
      /* The translation follows the conversation language unless the reader
         chose a fallback because their language has no verified edition. */
      if (s.quran && s.quran.translation === "yes" && !s.quran.langPinned) s.quran.lang = value;
    });
    toast("زبانِ رابطہ تبدیل کر دی گئی");
  },

  "set-fiqh"(el) {
    const fiqh = el.dataset.value;
    update(s => {
      s.fiqh = fiqh;
      /* Choosing a school once means the smart search never asks again. */
      s.smart.fiqhAsked = true;
      s.smart.active = false;
      const prayer = (s.salah.lesson && s.salah.lesson.prayer) || "fajr";
      s.salah.lesson = { prayer, partId: defaultPart(fiqh, prayer), step: 0, done: [], completed: false };
    });
  },

  surah(el) {
    stopVoice();
    update(s => { s.surah = el.dataset.value; s.tjRule = null; s.playingAyah = null; s.ayahPaused = false; });
  },

  "tj-rule"(el) {
    update(s => { s.tjRule = s.tjRule === el.dataset.value ? null : el.dataset.value; });
  },

  "ayah-play"(el) {
    const id = el.dataset.id;
    const s = get();
    update(st => { markActivity(st); }, { silent: true });

    /* Same ayah: the button pauses a running recitation and resumes a paused one. */
    if (s.playingAyah === id) {
      if (s.ayahPaused) {
        if (resumeAudio()) {
          update(st => { st.ayahPaused = false; }, { silent: true });
          refreshQuranReader();
          return;
        }
      } else if (pauseAudio()) {
        update(st => { st.ayahPaused = true; }, { silent: true });
        refreshQuranReader();
        return;
      }
      update(st => { st.playingAyah = null; st.ayahPaused = false; }, { silent: true });
      refreshQuranReader();
    }

    const ref = ayahRefFor(id);
    if (!ref) return;
    playAyahRef(ref, false);
  },

  "ayah-stop"() {
    stopVoice();
    update(st => { st.playingAyah = null; st.ayahPaused = false; if (st.quran) st.quran.playThrough = false; clearTranslationState(st); }, { silent: true });
    refreshQuranReader();
  },

  /* ---- complete Qur'an ---- */

  "quran-translation"(el) {
    const value = el.dataset.value === "no" ? "no" : "yes";
    const chosen = el.dataset.lang;
    update(st => {
      st.quran.asked = true;
      st.quran.translation = value;
      if (value === "yes") {
        if (chosen === "ur" || chosen === "en") {
          st.quran.lang = chosen;
          st.quran.langPinned = true;
        } else {
          st.quran.lang = st.lang;
          st.quran.langPinned = false;
        }
      }
    });
    if (value === "yes" && !translationFor(get().quran.lang)) {
      toast("اس زبان میں تصدیق شدہ ترجمہ موجود نہیں — مکمل عربی متن موجود ہے");
    }
  },

  "quran-mode"(el) {
    update(st => { st.quran.mode = el.dataset.value === "paras" ? "paras" : "surahs"; });
  },

  "quran-open"(el) {
    stopVoice();
    openQuranState(Number(el.dataset.surah), Number(el.dataset.ayah) || 1);
  },

  "quran-back"() {
    stopVoice();
    saveQuranPosition();
    update(st => {
      st.quran.mode = "surahs";
      st.quran.playThrough = false;
      st.playingAyah = null;
      st.ayahPaused = false;
      clearTranslationState(st);
    });
  },

  "quran-continue"() {
    stopVoice();
    openQuranState(get().quran.lastSurah, get().quran.lastAyah);
  },

  "quran-juz"(el) {
    const data = quranData();
    const para = data && data.juz.find(j => j.no === Number(el.dataset.juz));
    if (!para) return;
    stopVoice();
    openQuranState(para.surah, para.ayah);
  },

  "quran-prev-surah"() {
    const s = get();
    const no = Math.max(1, (s.quran.surah || 1) - 1);
    if (no === s.quran.surah) { toast("یہ پہلی سورت ہے"); return; }
    stopVoice();
    openQuranState(no, 1);
  },

  "quran-next-surah"() {
    const s = get();
    const no = Math.min(114, (s.quran.surah || 1) + 1);
    if (no === s.quran.surah) { toast("یہ آخری سورت ہے"); return; }
    stopVoice();
    openQuranState(no, 1);
  },

  "quran-prev-ayah"() {
    const s = get();
    const surah = surahAt(s.quran.surah);
    const ayah = Number(s.quran.ayah) || 1;
    if (!surah) return;
    if (ayah > 1) { stopVoice(); openQuranState(surah.no, ayah - 1); return; }
    const prev = surahAt(surah.no - 1);
    if (!prev) { toast("یہ قرآن کی پہلی آیت ہے"); return; }
    stopVoice();
    openQuranState(prev.no, prev.ayahs.length);
  },

  "quran-next-ayah"() {
    const s = get();
    const surah = surahAt(s.quran.surah);
    const ayah = Number(s.quran.ayah) || 1;
    if (!surah) return;
    if (ayah < surah.ayahs.length) { stopVoice(); openQuranState(surah.no, ayah + 1); return; }
    const next = surahAt(surah.no + 1);
    if (!next) { toast("یہ قرآن کی آخری آیت ہے"); return; }
    stopVoice();
    openQuranState(next.no, 1);
  },

  "quran-play-surah"(el) {
    const s = get();
    const from = el.dataset.from === "current" ? s.quran.ayah : 1;
    const ref = ayahRefAt(s.quran.surah, from);
    if (!ref) return;
    playAyahRef(ref, true);
  },

  "quran-replay"(el) {
    const s = get();
    const ref = ayahRefAt(Number(el.dataset.surah) || s.quran.surah, Number(el.dataset.ayah) || s.quran.ayah);
    if (!ref) return;
    playAyahRef(ref, Boolean(s.quran.playThrough));
  },

  /* Urdu translation audio is an owner-supplied authorized Shamshad
     recording only. Missing recordings get a clear status, never a fake
     device-voice substitute. */
  async "quran-tr-audio"(el) {
    const surahNo = Number(el.dataset.surah) || get().quran.surah;
    const ayahNo = Number(el.dataset.ayah) || get().quran.ayah;
    const ref = ayahRefAt(surahNo, ayahNo);
    if (!ref) return;
    const s = get();
    const key = `${ref.surahNo}:${ref.ayahNo}`;

    if (s.translationAyah === key) {
      if (s.translationPaused) {
        if (resumeAudio()) {
          update(st => { st.translationPaused = false; }, { silent: true });
          refreshQuranReader();
          return;
        }
      } else if (pauseAudio()) {
        update(st => { st.translationPaused = true; }, { silent: true });
        refreshQuranReader();
        return;
      }
      /* The element is gone (paused past its end): start it again. */
      playTranslationRef(ref, Boolean(s.translationPlayThrough));
      return;
    }

    stopVoice();
    await playTranslationRef(ref, false);
  },

  async "quran-tr-play-surah"() {
    const s = get();
    const surah = surahAt(s.quran.surah);
    if (!surah) return;
    if (s.translationAyah && s.translationPlayThrough) {
      clearTranslationPlayback();
      return;
    }
    const from = firstTranslationAyah(s, surah, s.quran.ayah);
    if (!from) {
      toast("اس سورت کا اردو ترجمہ آڈیو ابھی دستیاب نہیں — ایڈمن مجاز ریکارڈنگ شامل کرے");
      return;
    }
    const ref = ayahRefAt(surah.no, from);
    if (!ref) return;
    scrollToAyahCard(ref.surahNo, ref.ayahNo);
    await playTranslationRef(ref, true);
  },

  "quran-tr-replay"(el) {
    const s = get();
    const ref = ayahRefAt(Number(el.dataset.surah) || s.quran.surah, Number(el.dataset.ayah) || s.quran.ayah);
    if (!ref) return;
    playTranslationRef(ref, Boolean(s.translationPlayThrough));
  },

  "quran-tr-stop"() {
    clearTranslationPlayback();
  },

  "test-voice"() {
    stopVoice();
    const ok = playSequence(STEP_RECORDINGS.ruku);
    toast(ok ? "اصل قاری کی آواز — سبحان ربي العظيم" : "آڈیو نہیں چل سکی");
  },

  "tasbeeh-play"(el) {
    const id = el.dataset.id;
    const key = `tasbeeh-${id}`;
    const s = get();

    if (s.speakingId === key) {
      stopVoice();
      update(st => { st.speakingId = null; });
      return;
    }

    const step = prayerStep(s.fiqh, id);
    if (!step) return;
    const tb = tasbeehFor(step, tasbeehOverrideFor(s.content, s.fiqh, id));
    if (tb.removed || (!tb.ar && !tb.audio)) {
      toast("اس رکن کے لیے تسبیح موجود نہیں");
      return;
    }
    const done = () => update(st => { if (st.speakingId === key) st.speakingId = null; });

    stopVoice();
    update(st => { st.speakingId = key; st.playingAyah = null; st.audio.playing = false; });

    if (tb.audio) {
      const audio = playAudioUrl(tb.audio, {
        onEnd: done,
        onError: () => { done(); toast("تسبیح کی آڈیو نہیں چل سکی"); }
      });
      if (!audio) done();
      return;
    }

    /* A recording is only used when the displayed wording is exactly the
       wording that was recorded. Any method difference or Admin edit is read
       aloud with text-to-speech so the audio still matches the text. */
    const changed = step.methodArabic || (tb.ar && tb.ar !== step.arabic);
    const clips = changed ? null : STEP_RECORDINGS[step.audioId || step.id];
    if (clips && clips.length) {
      const ok = playSequence(clips, { onEnd: done, onError: done });
      if (!ok) done();
      return;
    }

    if (tb.ar && speakText(tb.ar, "ar", { onEnd: done, onError: done })) return;

    done();
    toast("اس رکن کی اصل ریکارڈنگ ابھی دستیاب نہیں");
  },

  "tasbeeh-reset"(el) {
    if (!ownerUnlocked()) return;
    const id = el.dataset.id;
    const fiqh = el.dataset.fiqh || get().fiqh;
    update(s => {
      s.content.tasbeeh = s.content.tasbeeh || {};
      if (s.content.tasbeeh[fiqh]) delete s.content.tasbeeh[fiqh][id];
      if (fiqh === "hanafi") delete s.content.tasbeeh[id];
    });
    toast("اس طریقے کی تسبیح ڈیفالٹ پر بحال ہو گئی");
  },

  "tasbeeh-remove"(el) {
    if (!ownerUnlocked()) return;
    const id = el.dataset.id;
    const fiqh = el.dataset.fiqh || get().fiqh;
    const key = `tasbeeh-${id}`;
    if (get().speakingId === key) stopVoice();
    update(s => {
      s.content.tasbeeh = s.content.tasbeeh || {};
      s.content.tasbeeh[fiqh] = s.content.tasbeeh[fiqh] || {};
      s.content.tasbeeh[fiqh][id] = { removed: true };
      if (s.speakingId === key) s.speakingId = null;
    });
    toast("اس رکن کی تسبیح حذف کر دی گئی");
  },

  "ish-audio"(el) {
    const kind = el.dataset.kind;
    const id = el.dataset.id;
    const key = `name-${kind}-${id}`;
    const s = get();

    if (s.speakingId === key) {
      stopVoice();
      update(st => { if (st.speakingId === key) st.speakingId = null; });
      return;
    }

    const item = (s.islamic[kind] || []).find(x => x.id === id);
    if (!item) return;

    stopVoice();
    update(st => { st.speakingId = key; st.playingAyah = null; st.audio.playing = false; });
    const done = () => update(st => { if (st.speakingId === key) st.speakingId = null; });
    const fallback = () => {
      if (!speakText(item.ar, "ar", {
        onEnd: done,
        onError: () => { done(); toast("عربی آواز دستیاب نہیں — ایڈمن ریکارڈنگ شامل کر سکتا ہے"); }
      })) done();
    };

    const recKey = s.islamic.media && s.islamic.media[kind] && s.islamic.media[kind][id];
    if (recKey) {
      mediaUrl(recKey).then(url => {
        if (!url) { fallback(); return; }
        const audio = playAudioUrl(url, {
          onEnd: done,
          onError: () => { done(); fallback(); }
        });
        if (!audio) done();
      }).catch(fallback);
      return;
    }

    fallback();
  },

  "step-audio"(el) {
    const stepId = el.dataset.step;
    const lang = el.dataset.lang;
    const s = get();
    const step = prayerStep(s.fiqh, stepId);
    if (!step) return;

    const key = `tr-${stepId}-${lang}`;
    if (s.speakingId === key) {
      stopVoice();
      update(st => { if (st.speakingId === key) st.speakingId = null; });
      return;
    }

    const tb = tasbeehFor(step, tasbeehOverrideFor(s.content, s.fiqh, stepId));
    const field = lang === "en" ? "en" : lang === "sr" ? "sr" : "urdu";
    const text = tb[field] || "";
    const recKey = salahMediaFor(s.salah, s.fiqh, stepId)[lang];

    stopVoice();
    update(st => { st.speakingId = key; st.playingAyah = null; st.audio.playing = false; });
    const done = () => update(st => { if (st.speakingId === key) st.speakingId = null; });
    const speak = () => {
      if (!text) { done(); toast("اس ترجمے کا متن موجود نہیں"); return; }
      if (!speakText(text, lang === "en" ? "en" : lang === "sr" ? "sr" : "ur", {
        onEnd: done,
        onError: () => { done(); toast("آواز دستیاب نہیں — ایڈمن ریکارڈنگ شامل کر سکتا ہے"); }
      })) done();
    };

    if (recKey) {
      mediaUrl(recKey).then(url => {
        if (!url) { speak(); return; }
        const audio = playAudioUrl(url, {
          onEnd: done,
          onError: speak
        });
        if (!audio) done();
      }).catch(speak);
      return;
    }

    speak();
  },

  async "record-audio"(el) {
    if (!ownerUnlocked()) { toast("ریکارڈنگ صرف مالک کر سکتا ہے"); return; }
    const target = el.dataset.target;
    const id = el.dataset.id;
    const field = el.dataset.field || "ar";
    const fiqh = el.dataset.fiqh || get().fiqh;
    const s = get();
    const rec = s.recorder;
    const same = Boolean(rec && rec.target === target && rec.id === id && rec.field === field);

    if (same) {
      const blob = await endRecording();
      if (!blob) {
        update(st => { st.recorder = null; });
        toast("ریکارڈنگ محفوظ نہیں ہو سکی — دوبارہ کوشش کریں");
        return;
      }
      const key = `rec-${target}-${id}-${field}-${Date.now()}`;
      try {
        await putMedia(key, blob);
      } catch (e) {
        update(st => { st.recorder = null; });
        toast("آڈیو محفوظ نہیں ہو سکی — اسٹوریج دستیاب نہیں");
        return;
      }
      saveMediaKey(target, id, field, key, fiqh);
      toast("ریکارڈنگ محفوظ ہو گئی — اب سنیں");
      return;
    }

    if (rec) { toast("پہلے موجودہ ریکارڈنگ روکیں"); return; }
    try {
      const started = await beginRecording();
      if (!started) return;
      update(st => { st.recorder = { target, id, field, fiqh, at: Date.now() }; });
      toast("ریکارڈنگ جاری — مائیک کی طرف واضح طور پر پڑھیں");
    } catch (err) {
      console.error("recording failed", err);
      toast("مائیک کی اجازت درکار ہے — براؤزر میں اجازت دیں");
    }
  },

  "salah-image-reset"(el) {
    if (!ownerUnlocked()) return;
    const stepId = el.dataset.step;
    const fiqh = el.dataset.fiqh || get().fiqh;
    const images = (get().salah.images && get().salah.images[fiqh]) || {};
    const old = images[stepId];
    update(st => {
      if (st.salah.images && st.salah.images[fiqh]) delete st.salah.images[fiqh][stepId];
    });
    if (old) deleteMedia(old);
    toast("اس طریقے اور رکن کی اصل تصویر بحال ہو گئی");
  },

  bookmark(el) {
    update(s => { markActivity(s); }, { silent: true });
    const added = toggleBookmark({
      id: el.dataset.id,
      kind: el.dataset.kind || "ayah",
      surah: el.dataset.surah,
      ayah: Number(el.dataset.ayah) || undefined,
      ref: el.dataset.ref,
      label: el.dataset.label || "محفوظ شدہ"
    }, { silent: true });
    toast(added ? "بک مارک محفوظ ہو گیا" : "بک مارک ہٹا دیا گیا");
    refreshQuranReader();
  },

  unbookmark(el) {
    update(s => { s.bookmarks = s.bookmarks.filter(b => b.id !== el.dataset.id); });
    toast("بک مارک ہٹا دیا گیا");
  },

  copy(el) { copyText(el.dataset.text || ""); },

  "wudu-toggle"(el) {
    const total = wuduSteps(get().fiqh).length;
    update(s => {
      const i = s.wudu.done.indexOf(el.dataset.id);
      if (i >= 0) s.wudu.done.splice(i, 1);
      else { s.wudu.done.push(el.dataset.id); markActivity(s); }
      const valid = s.wudu.done.filter(id => wuduSteps(s.fiqh).some(st => st.id === id));
      if (valid.length === total) toast("ماشاءاللہ — وضو مکمل ہے");
    });
  },

  "wudu-reset"() {
    update(s => { s.wudu.done = []; });
    toast("وضو کے مراحل دوبارہ شروع");
  },

  "salah-step"(el) {
    update(s => { s.salah.step = Number(el.dataset.value) || 0; });
  },

  "salah-next"() {
    const s = get();
    if (s.salah.step >= SALAH_STEPS.length - 1) {
      go("/salah-extended");
      return;
    }
    update(st => { st.salah.step = Math.min(SALAH_STEPS.length - 1, st.salah.step + 1); });
  },

  "salah-prev"() {
    update(s => { s.salah.step = Math.max(0, s.salah.step - 1); });
  },

  /* ---- five-prayer lessons ---- */

  "lesson-prayer"(el) {
    const prayer = el.dataset.value;
    stopLessonAudio();
    update(s => {
      if (s.smart.active && !s.salah.translationAsked) {
        s.salah.translationAsked = true;
        s.salah.translation = s.smart.translation;
      }
      s.salah.lesson = { prayer, partId: defaultPart(s.fiqh, prayer), step: 0, done: [], completed: false };
      s.smart.active = false;
    });
  },

  "lesson-part"(el) {
    stopLessonAudio();
    update(s => {
      if (s.smart.active && !s.salah.translationAsked) {
        s.salah.translationAsked = true;
        s.salah.translation = s.smart.translation;
      }
      s.salah.lesson.partId = el.dataset.value;
      s.salah.lesson.step = 0;
      s.salah.lesson.done = [];
      s.salah.lesson.completed = false;
      s.smart.active = false;
    });
  },

  "lesson-step"(el) {
    stopLessonAudio();
    update(s => {
      s.salah.lesson.step = Number(el.dataset.value) || 0;
      s.salah.lesson.completed = false;
    });
  },

  "lesson-next"() {
    const v = lessonView(get());
    stopLessonAudio();
    update(s => {
      const l = s.salah.lesson;
      l.done = Array.from(new Set([...(l.done || []), v.step.key]));
      if (v.index >= v.steps.length - 1) l.completed = true;
      else l.step = v.index + 1;
      markActivity(s);
    });
    /* Saved audio preference is honoured after the new step is on screen. */
    if (get().settings && get().settings.autoplay) {
      const view = lessonView(get());
      if (view.step.ar) startLessonArabicAudio(get(), view);
    }
  },

  "lesson-prev"() {
    const v = lessonView(get());
    stopLessonAudio();
    update(s => {
      s.salah.lesson.step = Math.max(0, v.index - 1);
      s.salah.lesson.completed = false;
    });
  },

  "lesson-restart"() {
    stopLessonAudio();
    update(s => {
      if (s.smart.active && !s.salah.translationAsked) {
        s.salah.translationAsked = true;
        s.salah.translation = s.smart.translation;
      }
      s.salah.lesson.step = 0;
      s.salah.lesson.done = [];
      s.salah.lesson.completed = false;
      s.smart.active = false;
    });
    toast("سبق پہلے قدم سے شروع — دوبارہ سیکھیں");
  },

  "lesson-play"() {
    const s = get();
    const v = lessonView(s);
    const key = `lesson-${v.index}-ar`;
    toggleLessonPlayback(s, key, () => startLessonArabicAudio(s, v));
  },

  "lesson-replay"() {
    const s = get();
    const v = lessonView(s);
    stopVoice();
    startLessonArabicAudio(s, v);
  },

  "lesson-stop"() {
    const s = get();
    const v = lessonView(s);
    const key = `lesson-${v.index}-ar`;
    stopVoice();
    update(st => {
      if (st.speakingId === key) st.speakingId = null;
      st.salah.audioPaused = false;
    });
  },

  "lesson-translation"(el) {
    const value = el.dataset.value === "no" ? "no" : "yes";
    update(st => {
      st.salah.translationAsked = true;
      st.salah.translation = value;
      st.smart.translation = value;
    });
    if (value === "no") {
      toast("ٹھیک ہے — صرف اصل عربی متن اور تلاوت دکھائی جائے گی");
      return;
    }
    const s = get();
    const lang = s.smart.active && ["ur", "en", "sr"].includes(s.smart.lang) ? s.smart.lang : (s.lang || "ur");
    toast(lang === "sr"
      ? "ترجمہ آن — سرائیکی میں قرآن کا تصدیق شدہ ترجمہ نہیں، وہاں اردو تصدیق شدہ ترجمہ دکھایا جائے گا"
      : "ترجمہ آن — آپ کی زبان کے مطابق دکھایا اور سنایا جائے گا");
  },

  "lesson-audio"(el) {
    const lang = el.dataset.lang || "ur";
    const s = get();
    const v = lessonView(s);
    const key = `lesson-${v.index}-${lang}`;
    toggleLessonPlayback(s, key, () => startLessonTranslationAudio(s, v, lang));
  },

  "lesson-audio-replay"(el) {
    const lang = el.dataset.lang || "ur";
    const s = get();
    const v = lessonView(s);
    stopVoice();
    startLessonTranslationAudio(s, v, lang);
  },

  "salah-done"(el) {
    const id = el.dataset.id || SALAH_STEPS[get().salah.step].id;
    update(s => {
      const i = s.salah.done.indexOf(id);
      if (i >= 0) s.salah.done.splice(i, 1);
      else s.salah.done.push(id);
    });
  },

  "audio-play"() {
    if (get().playingAyah) update(s => { s.playingAyah = null; s.ayahPaused = false; });
    togglePlay();
  },
  "audio-next"() { skip(1); },
  "audio-prev"() { skip(-1); },
  "audio-speed"() { cycleSpeed(); },

  "audio-track"(el) {
    selectTrack(el.dataset.id);
    update(s => { markActivity(s); }, { silent: true });
    toast("تلاوت شروع — سرائیکی ترجمہ ساتھ ہے");
  },

  "admin-track-play"(el) {
    const key = el.dataset.media;
    if (!key) return;
    mediaUrl(key).then(url => {
      if (!url) { toast("یہ آڈیو اس آلے پر محفوظ نہیں ملی"); return; }
      stopVoice();
      const audio = playAudioUrl(url, { onError: () => toast("آڈیو نہیں چل سکی") });
      if (!audio) toast("آڈیو نہیں چل سکی");
    }).catch(() => toast("آڈیو نہیں چل سکی"));
  },

  "admin-track-del"(el) {
    if (!ownerUnlocked()) return;
    const id = el.dataset.id;
    const track = (get().tracks || []).find(x => x.id === id);
    if (!track) return;
    if (!window.confirm("یہ اپ لوڈ شدہ آڈیو حذف کریں؟")) return;
    if (track.mediaKey) deleteMedia(track.mediaKey);
    update(s => { s.tracks = s.tracks.filter(x => x.id !== id); });
    toast("آڈیو حذف ہو گئی");
  },

  seek(el, e) {
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const fromLeft = (e.clientX - rect.left) / rect.width;
    seek(document.documentElement.dir === "rtl" ? 1 - fromLeft : fromLeft);
  },

  "quiz-answer"(el) {
    const s = get();
    if (s.quiz.revealed) return;
    const q = QUIZ[s.quiz.index];
    update(st => {
      st.quiz.answers[q.id] = Number(el.dataset.choice);
      st.quiz.revealed = true;
      if (!st.quiz.startedAt) st.quiz.startedAt = Date.now();
      markActivity(st);
    });
  },

  "quiz-next"() {
    const s = get();
    if (s.quiz.index >= QUIZ.length - 1) { finishQuiz(); return; }
    update(st => { st.quiz.index += 1; st.quiz.revealed = false; });
  },

  "quiz-restart"() {
    update(s => {
      s.quiz = { index: 0, answers: {}, revealed: false, startedAt: Date.now(), finishedAt: null };
    });
    go("/quiz-interactive");
  },

  "review-filter"(el) {
    update(s => { s.reviewFilter = el.dataset.value; });
  },

  "dua-cat"(el) {
    update(s => { s.duaCat = el.dataset.value; });
  },

  tasbeeh(el) {
    update(s => {
      s.tasbeeh[el.dataset.id] = (s.tasbeeh[el.dataset.id] || 0) + 1;
      markActivity(s);
    });
  },

  toggle(el) {
    const key = el.dataset.key;
    if (key === "notifications") { toggleReminders(); return; }
    update(s => { s.settings[key] = !s.settings[key]; });
    if (key === "autoplay") {
      toast(get().settings.autoplay ? "آڈیو خودکار چلے گی — سبق کا اگلا قدم خود سنائی دے گا" : "خودکار آڈیو بند");
    }
  },

  font(el) {
    update(s => { s.settings.fontScale = Number(el.dataset.value) || 1; });
    toast("متن کا سائز تبدیل کر دیا گیا");
  },

  /* Real microphone practice: the recording is stored on this device and can be
     played back. No pronunciation score is invented. */
  async record() {
    const s = get();
    if (s.practice.recording) {
      const blob = await endRecording();
      if (!blob) {
        update(st => { st.practice = { ...st.practice, recording: false }; });
        toast("ریکارڈنگ محفوظ نہیں ہو سکی — دوبارہ کوشش کریں");
        return;
      }
      const key = `practice-${Date.now()}`;
      try {
        await putMedia(key, blob);
      } catch (e) {
        update(st => { st.practice = { ...st.practice, recording: false }; });
        toast("ریکارڈنگ محفوظ نہیں ہو سکی — اسٹوریج دستیاب نہیں");
        return;
      }
      update(st => {
        st.practice = { recording: false, recKey: key, at: Date.now() };
        markActivity(st);
      });
      toast("ریکارڈنگ محفوظ — اب اپنی آواز سنیں");
      return;
    }
    try {
      const started = await beginRecording();
      if (!started) return;
      update(st => { st.practice = { ...st.practice, recording: true, startedAt: Date.now() }; });
      toast("ریکارڈنگ جاری — مائیک کی طرف واضح طور پر پڑھیں");
    } catch (err) {
      console.error("practice recording failed", err);
      toast("مائیک کی اجازت درکار ہے — براؤزر میں اجازت دیں");
    }
  },

  "practice-reset"() {
    const key = get().practice.recKey;
    if (key) deleteMedia(key);
    update(s => { s.practice = { recording: false, recKey: "", at: 0 }; });
    toast("مشق کی ریکارڈنگ ہٹا دی گئی");
  },

  "download-all"() {
    toast("آف لائن ڈاؤن لوڈ ابھی دستیاب نہیں");
  },

  "admin-publish"() {
    if (!ownerUnlocked()) return;
    update(s => { s.tracks.forEach(t => { t.status = "live"; }); });
    toast("تمام تبدیلیاں شائع کر دی گئیں");
  },

  "reset-demo"() {
    if (!window.confirm("یہ تمام مقامی ڈیٹا — پیش رفت، رجسٹریشن، ایڈمن اکاؤنٹ اور محفوظ مواد — مستقل حذف کر دے گا۔ کیا آپ واقعی ری سیٹ کرنا چاہتے ہیں؟")) return;
    resetStore();
    toast("تمام مقامی ڈیٹا ری سیٹ ہو گیا");
    go("/splash");
  },

  "sign-out"() {
    if (sessionActive() && !ownerUnlocked()) {
      toast("سیشن ختم کرنے کا اختیار صرف ایڈمن کے پاس ہے");
      return;
    }
    update(s => { s.user = { name: "", guest: true, signedIn: false, owner: false }; s.onboarded = false; });
    toast("لاگ آؤٹ ہو گیا");
    go("/auth");
  }
};

const PUBLIC_ROUTES = new Set(["/splash", "/language", "/fiqh-select", "/auth", "/owner"]);
const ADMIN_ROUTES = new Set(["/admin", "/admin-islamic", "/admin-quran"]);

let renderSeq = 0;

async function render() {
  const seq = ++renderSeq;
  let route = parseRoute();

  /* Admin screens are owner-only. Anyone else who opens /admin or
     /admin-islamic directly is sent to the normal user screen and no admin
     code is fetched for them. */
    /* Leaving the practice studio stops an open microphone without inventing a
     score or keeping a dangling recording. */
  if (get().practice && get().practice.recording && route !== "/salah-extended") {
    endRecording().then(() => update(s => { s.practice = { ...s.practice, recording: false }; }, { silent: true })).catch(() => {});
  }

  if (ADMIN_ROUTES.has(route) && !ownerUnlocked()) {
    /* Keep direct admin URLs on the owner login/setup screen instead of
       bouncing to Home, where the panel would look missing. */
    if (location.hash !== "#/owner") history.replaceState(null, "", "#/owner");
    route = "/owner";
    toast("ایڈمن پینل کھولنے کے لیے مالک لاگ اِن کریں");
  }

  /* Only the owner or an approved, logged-in account may open the app. */
  if (!PUBLIC_ROUTES.has(route) && !ownerUnlocked() && !sessionActive()) {
    if (location.hash !== "#/auth") history.replaceState(null, "", "#/auth");
    route = "/auth";
    toast("رسائی کے لیے لاگ اِن یا رجسٹریشن ضروری ہے");
  }

  applyType();
  if (window.__quizClock) { clearInterval(window.__quizClock); window.__quizClock = null; }

  const def = ROUTES[route];
  if (def && def.load) {
    try {
      await def.load();
    } catch (err) {
      console.error("admin module blocked", err);
      if (seq === renderSeq) go("/home");
      return;
    }
    if (seq !== renderSeq) return;
  }
  const view = def ? def.render() : notFound();
  const isTab = Boolean(def && def.tab);

  appEl.classList.remove("is-nav-open");

  appEl.innerHTML = `
    <div class="shell">
      ${sidenav(route, { owner: ownerUnlocked(), lang: get().lang })}
      <div class="navscrim" data-action="nav-close" aria-hidden="true"></div>
      <div class="viewport">
        <div class="mobilebar">
          <button type="button" class="navbtn" data-action="nav-toggle" aria-expanded="false" aria-controls="sidenav" aria-label="مینو کھولیں">
            ${icon("list")}<span class="navbtn__label">${get().lang === "en" ? "Menu" : "مینو"}</span>
          </button>
          <span class="mobilebar__brand">${get().lang === "en" ? "Asghari Seekho Deen" : "اصغری سیکھو دین"}</span>
        </div>
        <div class="screen">
          <div class="page ${isTab ? "page--tab" : ""} ${def && def.flush ? "page--plain" : ""}"
            data-route="${route}" data-lang="${get().lang || "ur"}">${view.html}</div>
        </div>
      </div>
    </div>
    ${isTab ? tabbar(def.tab, get().lang) : ""}`;

  document.title = view.title || "اصغری سیکھو دین";
  hydrateMedia(appEl);

  const scroller = appEl.querySelector(".screen");
  if (scroller) {
    scroller.addEventListener("scroll", () => SCROLL.set(route, scroller.scrollTop), { passive: true });
    try { if (view.mount) view.mount(appEl.querySelector(".page"), scroller); } catch (err) { console.error("mount failed", err); }
    if (view.noRestore) SCROLL.set(route, scroller.scrollTop);
    else scroller.scrollTop = SCROLL.get(route) || 0;
  }
}

appEl.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const handler = actions[el.dataset.action];
  if (!handler) return;
  e.preventDefault();
  try { handler(el, e); } catch (err) { console.error(`action "${el.dataset.action}" failed`, err); }
});

appEl.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && appEl.classList.contains("is-nav-open")) {
    setNavOpen(false);
    return;
  }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role='button']")) {
    e.preventDefault();
    e.target.click();
  }
});

appEl.addEventListener("submit", async (e) => {
  const form = e.target.closest("form[data-form]");
  if (!form) return;
  e.preventDefault();
  const data = new FormData(form);
  const kind = form.dataset.form;

  try {
    if (kind === "smart-search") {
      startSmartQuery(data.get("q"), false);
      return;
    }

    if (kind === "home-search") {
      const q = String(data.get("q") || "").trim();
      if (!q) { toast("اپنا سوال یا موضوع لکھیں"); return; }
      startSmartQuery(q, false);
      go("/smart");
      return;
    }

    if (kind === "quran-goto") {
      const ref = parseAyahRef(data.get("ref"), get().quran.surah);
      if (!ref) { toast("آیت نمبر اس طرح لکھیں: 2:255"); return; }
      stopVoice();
      openQuranState(ref.surahNo, ref.ayahNo);
      if (parseRoute() !== "/quran") go("/quran");
      return;
    }

    if (kind === "owner-setup") {
      const name = String(data.get("name") || "").trim() || "مالک";
      const mobile = normalizeMobile(data.get("mobile"));
      const pass = String(data.get("pass") || "");
      const confirm = String(data.get("confirm") || "");
      if (!/^03\d{9}$/.test(mobile)) { toast("ایڈمن موبائل 03xxxxxxxxx کی صورت میں لکھیں"); return; }
      if (pass.length < 6) { toast("پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے"); return; }
      if (pass !== confirm) { toast("دونوں پاس ورڈ میل نہیں کھاتے"); return; }
      await setupOwner(name, mobile, pass);
      toast("ایڈمن اکاؤنٹ محفوظ — پینل کھل گیا");
      go("/admin");
      return;
    }

    if (kind === "owner-login") {
      const res = await loginOwner(data.get("mobile"), data.get("pass"));
      if (!res.ok) {
        toast(res.error);
        const input = form.querySelector("input[name='pass']");
        if (input) { input.value = ""; input.focus(); }
        return;
      }
      toast("خوش آمدید — ایڈمن پینل");
      go("/admin");
      return;
    }

    if (kind === "user-register") {
      const res = await registerUser({
        name: data.get("name"),
        father: data.get("father"),
        mobile: data.get("mobile"),
        password: data.get("password")
      });
      if (!res.ok) { toast(res.error); return; }
      toast("رجسٹریشن بھیج دی گئی — ایڈمن کی منظوری کا انتظار کریں");
      return;
    }

    if (kind === "user-login") {
      const res = await loginUser(data.get("mobile"), data.get("password"));
      if (!res.ok) {
        toast(res.error);
        const input = form.querySelector("input[name='password']");
        if (input) { input.value = ""; input.focus(); }
        return;
      }
      toast(`خوش آمدید ${res.user.name}`);
      go("/home");
      return;
    }
  } catch (err) {
    console.error("auth form failed", err);
    toast("کچھ غلط ہو گیا — دوبارہ کوشش کریں");
  }
});

appEl.addEventListener("input", (e) => {
  const target = e.target;

  /* Brightness dims the live interface immediately, saved silently so the
     slider keeps focus while it is dragged. */
  if (target.matches("[data-display-brightness]")) {
    const brightness = Math.min(100, Math.max(0, Number(target.value) || 0));
    update(s => { s.settings.brightness = brightness; }, { silent: true });
    syncDisplayControls(applyDisplay(get()));
    return;
  }

  /* Typography repaint live for the same reason: a re-render would close the
     native colour picker or stop the size slider mid-drag. */
  if (target.matches("[data-type-size]")) {
    const size = Math.min(1.35, Math.max(0.85, Number(target.value) || 1));
    update(s => {
      s.settings.typography = { ...(s.settings.typography || {}), size };
    }, { silent: true });
    const applied = applyPalette(get());
    syncTypographyControls(applyTypography(get(), applied.tokens));
    return;
  }

  if (target.matches("[data-type-color]")) {
    const key = target.dataset.typeColor === "heading" ? "headingColor" : "textColor";
    const value = String(target.value || "").toLowerCase();
    if (!/^#[0-9a-f]{6}$/.test(value)) return;
    update(s => {
      s.settings.typography = { ...(s.settings.typography || {}), [key]: value };
    }, { silent: true });
    const applied = applyPalette(get());
    syncTypographyControls(applyTypography(get(), applied.tokens));
    return;
  }

  /* Theme colours repaint live; they are saved silently so dragging inside the
     native picker never rebuilds the Settings page mid-gesture. */
  if (target.matches("[data-theme-color]")) {
    const key = target.dataset.themeColor;
    const value = String(target.value || "").toLowerCase();
    if (!["primary", "accent", "bg", "surface"].includes(key) || !/^#[0-9a-f]{6}$/.test(value)) return;
    update(s => {
      s.settings.palette = { ...(s.settings.palette || {}), [key]: value };
    }, { silent: true });
    const applied = applyPalette(get());
    applyTypography(get(), applied.tokens);
    syncThemePreview(applied.palette);
    return;
  }

  /* Qur'an font sliders resize the reader live without a full re-render. */
  if (target.matches("[data-quran-font]")) {
    const list = document.getElementById("ayah-list");
    const key = target.dataset.quranFont;
    if (list) list.style.setProperty(key === "fontArabic" ? "--q-ar" : "--q-tr", String(Number(target.value) || 1));
    return;
  }

  /* Editing admin content stays owner-only even without the admin screens. */
  if (target.matches("[data-admin-key],[data-tasbeeh-field],[data-ish-field],[data-ramadan-meta],[data-ramadan-field]") && !ownerUnlocked()) return;
  if (target.matches("[data-admin-key]")) {
    const key = target.dataset.adminKey;
    const value = target.value;
    update(s => { s.saraiki[key] = value; }, { silent: true });
  }
  if (target.matches("[data-ish-field]")) {
    const kind = target.dataset.ishKind;
    const id = target.dataset.ishId;
    const field = target.dataset.ishField;
    const value = target.value;
    update(s => {
      const item = (s.islamic[kind] || []).find(x => x.id === id);
      if (item) item[field] = value;
    }, { silent: true });
  }
  if (target.matches("[data-ramadan-meta]")) {
    const key = target.dataset.ramadanMeta;
    const value = target.value;
    update(s => { s.islamic.ramadan[key] = value; }, { silent: true });
  }
  if (target.matches("[data-ramadan-field]")) {
    const id = target.dataset.ramadanId;
    const field = target.dataset.ramadanField;
    const value = target.value;
    update(s => {
      const d = s.islamic.ramadan.days.find(x => x.id === id);
      if (d) d[field] = value;
    }, { silent: true });
  }
  if (target.matches("[data-field='name']")) {
    const value = target.value;
    update(s => { s.user.name = value; s.user.signedIn = Boolean(value.trim()); }, { silent: true });
  }
  if (target.matches("[data-tasbeeh-field]")) {
    const stepId = target.dataset.step;
    const field = target.dataset.tasbeehField;
    const fiqh = target.dataset.fiqh || get().fiqh;
    const value = target.value;
    update(s => {
      s.content.tasbeeh = s.content.tasbeeh || {};
      s.content.tasbeeh[fiqh] = s.content.tasbeeh[fiqh] || {};
      const rec = { ...(s.content.tasbeeh[fiqh][stepId] || {}), [field]: value };
      delete rec.removed;
      s.content.tasbeeh[fiqh][stepId] = rec;
    }, { silent: true });
  }
});

appEl.addEventListener("change", (e) => {
  const input = e.target;

  if (input.matches("[data-type-font]")) {
    const kind = input.dataset.typeFont;
    if (!["urdu", "arabic", "latin", "saraiki"].includes(kind)) return;
    update(s => {
      s.settings.typography = { ...(s.settings.typography || {}), [kind]: input.value };
    }, { silent: true });
    const applied = applyPalette(get());
    applyTypography(get(), applied.tokens);
    return;
  }

  if (input.matches("[data-quran-font]")) {
    const key = input.dataset.quranFont;
    const value = Number(input.value) || 1;
    update(s => { s.quran[key] = value; }, { silent: true });
    return;
  }

  if (input.matches("[data-tasbeeh-assign],[data-tasbeeh-audio],[data-salah-image],[data-admin-upload]") && !ownerUnlocked()) {
    input.value = "";
    return;
  }

  if (input.matches("[data-tasbeeh-assign]")) {
    const from = input.dataset.tasbeehAssign;
    const to = input.value;
    if (!to || to === from) return;
    const fiqh = input.dataset.fiqh || get().fiqh;
    const source = prayerStep(fiqh, from);
    if (!source) return;
    update(s => {
      s.content.tasbeeh = s.content.tasbeeh || {};
      s.content.tasbeeh[fiqh] = s.content.tasbeeh[fiqh] || {};
      s.content.tasbeeh[fiqh][to] = tasbeehFor(source, tasbeehOverrideFor(s.content, fiqh, from));
      delete s.content.tasbeeh[fiqh][from];
    });
    toast("تسبیح منتخب رکن سے منسلک کر دی گئی");
    return;
  }

  if (input.matches("[data-tasbeeh-audio]") && input.files && input.files.length) {
    const stepId = input.dataset.tasbeehAudio;
    const fiqh = input.dataset.fiqh || get().fiqh;
    const file = input.files[0];
    if (file.size > 1.2 * 1024 * 1024) {
      toast("فائل بہت بڑی ہے — 1MB سے کم آڈیو منتخب کریں");
      input.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      update(s => {
        s.content.tasbeeh = s.content.tasbeeh || {};
        s.content.tasbeeh[fiqh] = s.content.tasbeeh[fiqh] || {};
        const rec = { ...(s.content.tasbeeh[fiqh][stepId] || {}), audio: String(reader.result) };
        delete rec.removed;
        s.content.tasbeeh[fiqh][stepId] = rec;
      });
      toast("تسبیح کی آڈیو محفوظ ہو گئی");
    };
    reader.onerror = () => toast("آڈیو پڑھی نہیں جا سکی");
    reader.readAsDataURL(file);
    return;
  }

  if (input.matches("[data-salah-image]") && input.files && input.files.length) {
    const file = input.files[0];
    const stepId = input.dataset.salahImage;
    const fiqh = input.dataset.fiqh || get().fiqh;
    input.value = "";
    if (file.size > 12 * 1024 * 1024) {
      toast("تصویر بہت بڑی ہے — 12MB سے کم تصویر منتخب کریں");
      return;
    }
    (async () => {
      try {
        const blob = await compressImage(file);
        const key = `img-salah-${fiqh}-${stepId}-${Date.now()}`;
        await putMedia(key, blob);
        const old = (get().salah.images && get().salah.images[fiqh] && get().salah.images[fiqh][stepId]) || "";
        update(s => {
          s.salah.images = s.salah.images || {};
          s.salah.images[fiqh] = s.salah.images[fiqh] || {};
          s.salah.images[fiqh][stepId] = key;
        });
        if (old && old !== key) deleteMedia(old);
        toast("تصویر محفوظ — صرف اسی طریقے اور رکن کے لیے");
      } catch (e) {
        console.error("image save failed", e);
        toast("تصویر محفوظ نہیں ہو سکی — دوبارہ کوشش کریں");
      }
    })();
    return;
  }

  if (input.matches("[data-admin-upload]") && input.files && input.files.length) {
    const file = input.files[0];
    input.value = "";
    if (file.size > 8 * 1024 * 1024) {
      toast("آڈیو بہت بڑی ہے — 8MB سے کم فائل منتخب کریں");
      return;
    }
    if (!/^audio\//i.test(file.type) && !/\.(mp3|m4a|ogg|wav|webm|aac)$/i.test(file.name || "")) {
      toast("براہِ کرم آڈیو فائل منتخب کریں");
      return;
    }
    const id = `track-${Date.now()}`;
    const title = file.name.replace(/\.[^.]+$/, "");
    const key = `upload-${id}`;
    (async () => {
      try {
        await putMedia(key, file);
        update(s => {
          s.tracks.push({ id, status: "live", title, mediaKey: key, at: Date.now() });
          s.saraiki[id] = "";
        });
        toast("آڈیو محفوظ ہو گئی — اب سنیں یا حذف کریں");
      } catch (e) {
        console.error("audio upload failed", e);
        toast("آڈیو محفوظ نہیں ہو سکی — اسٹوریج دستیاب نہیں");
      }
    })();
    return;
  }
});

window.addEventListener("hashchange", render);

/* Follow the operating system while the appearance is set to automatic. */
if (window.matchMedia) {
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  const onScheme = () => { if (((get().settings || {}).theme || "auto") === "auto") applyTheme(); };
  if (scheme.addEventListener) scheme.addEventListener("change", onScheme);
  else if (scheme.addListener) scheme.addListener(onScheme);
}
subscribe(render);

/* The device voice list can arrive after the first paint. Screens that report
   whether a voice is available must be redrawn once it does, otherwise a
   supported device is told its audio is missing. */
onVoicesReady(() => {
  const route = parseRoute();
  if (route === "/salah" || route === "/smart") render();
});
startPlayer();

if (!location.hash) history.replaceState(null, "", "#/splash");

if (expireAccess()) {
  toast("رسائی ختم ہو گئی — دوبارہ لاگ اِن کریں");
  if (!location.hash.startsWith("#/auth")) history.replaceState(null, "", "#/auth");
}

render();

/* Install prompt, service worker and online/offline status. */
initPWA();

/* An enabled daily reminder appears once per day while the app is open. */
setTimeout(showDailyReminder, 1600);

/* Audio engine.
   Quran ayahs stream the male recitation of Mishary Rashid Alafasy from the
   Al Quran Cloud CDN. Short salah phrases stream authentic human recordings
   through playSequence(); nothing on these screens is synthesised. */

export const RECITER = {
  id: "alafasy",
  name: "مشاری رشید العفاسی",
  latin: "Mishary Rashid Alafasy",
  gender: "male"
};

const CDN = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/";
const MIRROR = "https://everyayah.com/data/Alafasy_128kbps/";

let audioEl = null;
let utter = null;
let seqToken = null;
let speakTimer = null;
let speakToken = 0;
let speechPaused = false;

function synth() {
  return typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
}

let voiceCache = [];

function readVoices() {
  const s = synth();
  if (!s) { voiceCache = []; return voiceCache; }
  try { voiceCache = s.getVoices() || []; } catch (e) { voiceCache = []; }
  return voiceCache;
}

export function voices() {
  if (voiceCache.length) return voiceCache;
  return readVoices();
}

/* Chrome fills the voice list asynchronously: the first getVoices() call can be
   empty even when the device has the voice. Anything that reports whether a
   voice is available must wait for this instead of reading the list once. */
export function onVoicesReady(callback) {
  const engine = synth();
  if (!engine) return () => {};
  let notified = false;
  let polls = 0;
  let poll = null;
  const fire = () => {
    readVoices();
    if (!voiceCache.length || notified) return;
    notified = true;
    if (poll) { clearInterval(poll); poll = null; }
    if (typeof callback === "function") callback(voiceCache);
  };
  fire();
  if (notified) return () => {};
  const handler = () => fire();
  if (engine.addEventListener) engine.addEventListener("voiceschanged", handler);
  else engine.onvoiceschanged = handler;
  /* A few engines never fire voiceschanged; a short bounded poll covers them. */
  poll = setInterval(() => {
    polls += 1;
    fire();
    if (notified || polls >= 8) { clearInterval(poll); poll = null; }
  }, 400);
  return () => {
    if (poll) { clearInterval(poll); poll = null; }
    if (engine.removeEventListener) engine.removeEventListener("voiceschanged", handler);
  };
}

const MALE_HINT = /hamed|naayf|maged|majed|shakir|salim|tarif|mansour|khalid|omar|george|david|mark|male|رجل|ذكر/i;

export function pickVoice() {
  const list = voices();
  if (!list.length) return null;
  const arabic = list.filter(v => /^ar([-_]|$)/i.test(v.lang || ""));
  return (
    arabic.find(v => MALE_HINT.test(v.name || "")) ||
    arabic[0] ||
    list.find(v => MALE_HINT.test(v.name || "")) ||
    list[0] ||
    null
  );
}

export function voiceLabel() {
  const v = pickVoice();
  if (!v) return "آلے کی آواز دستیاب نہیں";
  const isArabic = /^ar([-_]|$)/i.test(v.lang || "");
  return isArabic ? `${v.name} · عربی` : `${v.name} · مرد`;
}

export function stopVoice() {
  seqToken = null;
  speakToken += 1;
  speechPaused = false;
  if (speakTimer) {
    clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (audioEl) {
    const el = audioEl;
    audioEl = null;
    try {
      el.pause();
      el.removeAttribute("src");
      el.load();
    } catch (e) { /* already released */ }
  }
  const s = synth();
  utter = null;
  if (s) {
    try { s.cancel(); } catch (e) { /* ignore */ }
  }
}

export function pauseSpeech() {
  const s = synth();
  if (!s || !s.speaking || s.paused) return false;
  try {
    s.pause();
    speechPaused = true;
    return true;
  } catch (e) { return false; }
}

export function resumeSpeech() {
  const s = synth();
  if (!s || !s.paused) return false;
  try {
    speechPaused = false;
    s.resume();
    return true;
  } catch (e) { return false; }
}

export function canSpeak() {
  return Boolean(synth() && typeof SpeechSynthesisUtterance !== "undefined" && voices().length);
}

/* The language tags used for the translation buttons. Saraiki uses its own
   BCP-47 tag first, then a Shahmukhi-capable Pakistani voice. */
const SPEECH_LANG = { ur: "ur-PK", sr: "skr-PK", en: "en-US", ar: "ar-SA" };

function voiceFor(lang) {
  const list = voices();
  if (!list.length) return null;

  const groups = lang === "sr"
    ? [["skr"], ["pa-arab"], ["pa-pk"], ["ur"]]
    : lang === "ur"
      ? [["ur"]]
      : lang === "en"
        ? [["en"]]
        : [["ar"]];

  for (const prefixes of groups) {
    const found = list.find(v => {
      const tag = String(v.lang || "").toLowerCase();
      return prefixes.some(prefix => tag === prefix || tag.startsWith(`${prefix}-`) || tag.startsWith(`${prefix}_`));
    });
    if (found) return found;
  }
  return null;
}

/* Spoken fallback for content that has no recording yet (names and the
   translation audio). A recording saved by the Admin always wins. */
export function speakText(text, lang = "ur", handlers = {}) {
  const engine = synth();
  const body = String(text || "").trim();
  if (!engine || !body || typeof SpeechSynthesisUtterance === "undefined") {
    if (handlers.onError) handlers.onError();
    return false;
  }

  stopVoice();
  const token = ++speakToken;
  const code = SPEECH_LANG[lang] || "ur-PK";
  const utter = new SpeechSynthesisUtterance(body);
  const match = voiceFor(lang);

  utter.lang = match && match.lang ? match.lang : code;
  utter.rate = lang === "ar" ? 0.82 : 0.9;
  utter.pitch = 1;
  if (match) {
    try { utter.voice = match; } catch (e) { /* keep the default voice */ }
  }

  let heartbeat = null;
  const clearHeartbeat = () => {
    if (heartbeat) { clearInterval(heartbeat); heartbeat = null; }
  };

  utter.onend = () => {
    clearHeartbeat();
    if (token !== speakToken) return;
    if (handlers.onEnd) handlers.onEnd();
  };
  utter.onerror = event => {
    clearHeartbeat();
    if (token !== speakToken) return;
    const reason = event && event.error;
    if (reason === "interrupted" || reason === "canceled") {
      if (handlers.onEnd) handlers.onEnd();
      return;
    }
    if (handlers.onError) handlers.onError(event);
  };

  /* Chrome/Android can drop an utterance spoken in the same tick as cancel().
     Let the queue clear, resume a paused engine, then speak the new text. */
  const start = () => {
    if (token !== speakToken) return;
    speechPaused = false;
    try {
      engine.resume();
      engine.speak(utter);
      /* Long translations are sometimes paused by mobile engines; resuming
         keeps the same utterance playing without restarting it. */
      heartbeat = setInterval(() => {
        if (speechPaused) return;
        try { engine.resume(); } catch (e) { /* ignore */ }
      }, 5000);
    } catch (e) {
      if (handlers.onError) handlers.onError(e);
    }
  };

  speakTimer = setTimeout(() => { speakTimer = null; start(); }, 60);
  return true;
}

export function quranUrl(globalAyah) {
  return `${CDN}${globalAyah}.mp3`;
}

/* Two independent hosts for the same reciter so one CDN hiccup cannot
   silence an ayah: islamic.network by mushaf position, everyayah by surah/ayah. */
export function quranUrls(globalAyah, surahNo, ayahNo) {
  const urls = [quranUrl(globalAyah)];
  if (surahNo && ayahNo) {
    const pad = (n) => String(n).padStart(3, "0");
    urls.push(`${MIRROR}${pad(surahNo)}${pad(ayahNo)}.mp3`);
  }
  return urls;
}

export function pauseAudio() {
  if (!audioEl || audioEl.paused) return false;
  try { audioEl.pause(); return true; } catch (e) { return false; }
}

export function resumeAudio() {
  if (!audioEl) return false;
  try {
    const attempt = audioEl.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
    return true;
  } catch (e) { return false; }
}

/* Play any audio source: remote URL, local file or Admin-uploaded data URL. */
export function playAudioUrl(src, handlers = {}) {
  stopVoice();
  if (!src || typeof Audio === "undefined") {
    if (handlers.onError) handlers.onError();
    return null;
  }
  const el = new Audio(src);
  el.preload = "auto";
  audioEl = el;
  el.addEventListener("ended", () => {
    if (audioEl === el) audioEl = null;
    if (handlers.onEnd) handlers.onEnd();
  });
  el.addEventListener("error", () => {
    if (audioEl === el) audioEl = null;
    if (handlers.onError) handlers.onError();
  });
  const attempt = el.play();
  if (attempt && typeof attempt.catch === "function") {
    attempt.catch(() => {
      if (audioEl === el) audioEl = null;
      if (handlers.onError) handlers.onError();
    });
  }
  return el;
}

/* Play a list of human recordings one after another. Each clip may carry a
   start/end window (seconds) for a phrase cut from a longer recording. */
export function playSequence(clips, handlers = {}) {
  stopVoice();
  if (!clips || !clips.length || typeof Audio === "undefined") {
    if (handlers.onError) handlers.onError();
    return false;
  }
  const token = {};
  seqToken = token;
  let i = 0;

  const next = () => {
    if (seqToken !== token) return;
    if (i >= clips.length) {
      seqToken = null;
      if (handlers.onEnd) handlers.onEnd();
      return;
    }
    const clip = clips[i++];
    const el = new Audio(clip.src);
    el.preload = "auto";
    audioEl = el;
    let advanced = false;

    const advance = () => {
      if (advanced) return;
      advanced = true;
      if (audioEl === el) audioEl = null;
      next();
    };

    /* A clip that cannot load (offline, blocked autoplay, dead CDN) means the
       recitation is incomplete. Stop honestly and report it instead of marching
       through the remaining clips and ending as if playback succeeded. */
    const fail = () => {
      if (advanced) return;
      advanced = true;
      if (audioEl === el) audioEl = null;
      if (seqToken === token) seqToken = null;
      if (handlers.onError) handlers.onError();
    };

    el.addEventListener("ended", advance);
    el.addEventListener("error", fail);

    if (clip.start || clip.end) {
      el.addEventListener("loadedmetadata", () => {
        try { if (clip.start) el.currentTime = clip.start; } catch (e) { /* seek unsupported */ }
      });
      el.addEventListener("timeupdate", () => {
        if (clip.end && el.currentTime >= clip.end) {
          try { el.pause(); } catch (e) { /* already released */ }
          advance();
        }
      });
    }

    const attempt = el.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(fail);
  };

  next();
  return true;
}

/* Play the recitation of one ayah, falling back to the mirror host only when
   the first source fails, so Pause/Resume keep working on the live element. */
export function playQuran(globalAyah, handlers = {}, meta = {}) {
  stopVoice();
  const urls = quranUrls(globalAyah, meta.surahNo, meta.ayahNo);
  let index = 0;

  const start = () => {
    if (index >= urls.length) {
      if (handlers.onError) handlers.onError();
      return null;
    }
    const src = urls[index++];
    const el = new Audio(src);
    el.preload = "auto";
    audioEl = el;
    let failed = false;

    const fail = () => {
      if (failed) return;
      failed = true;
      if (audioEl === el) audioEl = null;
      start();
    };

    el.addEventListener("ended", () => {
      if (audioEl === el) audioEl = null;
      if (handlers.onEnd) handlers.onEnd();
    });
    el.addEventListener("error", fail);

    const attempt = el.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(fail);
    return el;
  };

  return start();
}

/* Voice search: one spoken question. Saraiki recognition is not offered by
   browsers, so Urdu recognition is used and the text is understood with the
   Saraiki word list instead. */
export function listenOnce(lang = "ur", handlers = {}) {
  if (typeof window === "undefined") {
    if (handlers.onError) handlers.onError("unsupported");
    return false;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (handlers.onError) handlers.onError("unsupported");
    return false;
  }

  let rec = null;
  try { rec = new SR(); } catch (e) {
    if (handlers.onError) handlers.onError("unsupported");
    return false;
  }

  rec.lang = lang === "en" ? "en-US" : "ur-PK";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.continuous = false;

  let done = false;
  const finish = (error, text) => {
    if (done) return;
    done = true;
    try { rec.stop(); } catch (e) { /* already stopped */ }
    if (error) {
      if (handlers.onError) handlers.onError(error);
      return;
    }
    if (handlers.onResult) handlers.onResult(String(text || "").trim());
  };

  rec.onresult = (event) => {
    const first = event.results && event.results[0] && event.results[0][0];
    finish(null, first ? first.transcript : "");
  };
  rec.onerror = (event) => finish((event && event.error) || "error");
  rec.onend = () => { if (!done) finish("no-speech"); };

  try {
    rec.start();
  } catch (e) {
    finish("error");
    return false;
  }
  return true;
}

export function speakPhrase({ ar = "", latin = "", rate = 1, onEnd, onStart } = {}) {
  const s = synth();
  if (!s || typeof SpeechSynthesisUtterance === "undefined") {
    if (onEnd) onEnd();
    return false;
  }

  try { s.cancel(); } catch (e) { /* ignore */ }

  const voice = pickVoice();
  const hasArabic = voice && /^ar([-_]|$)/i.test(voice.lang || "");
  const text = hasArabic || !latin ? ar : latin;
  if (!text) {
    if (onEnd) onEnd();
    return false;
  }

  const u = new SpeechSynthesisUtterance(text);
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang : "ar-SA";
  u.rate = Math.max(0.5, Math.min(1.4, 0.86 * rate));
  u.pitch = 0.72;   // keep the delivery masculine
  u.volume = 1;
  u.onstart = () => { if (onStart) onStart(); };
  u.onend = () => {
    if (utter === u) utter = null;
    if (onEnd) onEnd();
  };
  u.onerror = () => {
    if (utter === u) utter = null;
    if (onEnd) onEnd();
  };

  utter = u;
  // Chrome drops an utterance queued in the same tick as cancel().
  setTimeout(() => {
    if (utter === u) {
      try { s.speak(u); } catch (e) {
        utter = null;
        if (onEnd) onEnd();
      }
    }
  }, 80);
  return true;
}

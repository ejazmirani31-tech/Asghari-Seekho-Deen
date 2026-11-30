/* Complete Qur'an module.
   Every surah and ayah comes from assets/data/quran.json (Tanzil Uthmani with
   two verified translations); this screen never composes or edits scripture.
   The Arabic is always displayed; the translation is shown only when the
   reader asked for it, in the language they are using. */

import { TAJWEED, QURAN_UI, fiqhBadge } from "../data.js";
import {
  quranData, quranLoadError, translationFor, translationSummary,
  surahAt
} from "../quran-data.js";
import { icon } from "../icons.js";
import { appbar, emptyState, esc } from "../ui.js";
import { get, isBookmarked, update } from "../store.js";
import { RECITER } from "../voice.js";
import { audioEntryFor, audioCountForSurah, translationTextFor } from "../quran-edits.js";

let focusTarget = null;
let activeReader = null;

/** Asks the reader view to scroll to one ayah after the next render. */
export function focusQuranAyah(n) {
  focusTarget = Number(n) || null;
}

/* The ayah nearest the top of the reader is the saved position. It is written
   while scrolling and again when the reader leaves the screen. */
function persistReaderPosition() {
  const reader = activeReader;
  if (!reader) return;
  const { screen, positions, surahNo } = reader;
  const y = screen.scrollTop + 120;
  let n = positions.length ? positions[0].n : 0;
  for (const item of positions) {
    if (item.top > y) break;
    n = item.n;
  }
  if (!n || n === reader.saved) return;
  reader.saved = n;
  update(st => {
    st.quran.lastSurah = surahNo;
    st.quran.lastAyah = n;
    st.quran.lastReadAt = Date.now();
  }, { silent: true });
}

export function saveQuranPosition() {
  persistReaderPosition();
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", persistReaderPosition);
  window.addEventListener("hashchange", persistReaderPosition);
}

const QT = {
  ur: {
    browseSurahs: "سورتیں",
    browseParas: "پارے",
    allSurahs: "تمام سورتیں",
    allParas: "تمام پارے",
    searchName: "سورت کا نام یا نمبر تلاش کریں",
    searchAyah: "آیت نمبر — مثلاً 2:255",
    go: "جائیں",
    continueRead: "پڑھنا جاری رکھیں",
    lastRead: "آخری مقام",
    read: "پڑھیں",
    ayahs: "آیات",
    para: "پارہ",
    surah: "سورت",
    makki: "مکی",
    madani: "مدنی",
    playSurah: "پوری سورت سنیں",
    playHere: "یہاں سے سنیں",
    pause: "وقفہ",
    resume: "جاری رکھیں",
    stop: "بند کریں",
    replay: "دوبارہ",
    prevAyah: "پچھلی آیت",
    nextAyah: "اگلی آیت",
    prevSurah: "پچھلی سورت",
    nextSurah: "اگلی سورت",
    translation: "ترجمہ",
    copy: "کاپی کریں",
    arabicOnly: "صرف عربی",
    yes: "ہاں، ترجمہ کے ساتھ",
    no: "نہیں، صرف عربی قرآن",
    yesShort: "ترجمہ کے ساتھ",
    noShort: "عربی فقط",
    askTitle: "کیا آپ ترجمہ پڑھنا اور سننا چاہیں گے؟",
    askSub: "ترجمہ آپ کی رابطہ زبان میں ہو گا۔ اصل عربی متن، آیات کی ترتیب اور رسمِ عثمانی کبھی تبدیل نہیں ہوتے۔",
    unavailable: "اس زبان میں تصدیق شدہ ترجمہ دستیاب نہیں",
    unavailableSub: "قرآن کا مکمل عربی متن دستیاب ہے۔ کوئی ترجمہ خود نہیں بنایا جاتا — آپ اردو یا انگریزی تصدیق شدہ ترجمہ استعمال کر سکتے ہیں۔",
    unavailableShort: "دستیاب نہیں",
    useUrdu: "اردو ترجمہ",
    useEnglish: "English ترجمہ",
    fontAr: "عربی متن کا سائز",
    fontTr: "ترجمے کا سائز",
    searchEmpty: "اس نام سے کوئی سورت نہیں ملی",
    back: "فہرست",
    verified: "تصدیق شدہ متن",
    verifiedSub: "114 سورتیں · 6236 آیات · 30 پارے — مکمل قرآن، بغیر کسی کمی کے",
    arabicSource: "عربی متن",
    translationSource: "ترجمہ",
    audioSource: "تلاوت",
    translationAudio: "اردو ترجمہ سنیں",
    arabicAudio: "عربی تلاوت",
    translationAudioNote: "اردو ترجمہ کی آڈیو صرف مجاز شمشاد ریکارڈنگ سے چلتی ہے۔ جس آیت کی ریکارڈنگ محفوظ نہ ہو وہاں «دستیاب نہیں» لکھا آتا ہے — کوئی دوسری یا مصنوعی آواز استعمال نہیں ہوتی۔ عربی تلاوت الگ ہے۔",
    trTag: "اردو ترجمہ — شمشاد (مجاز)",
    trMissing: "اردو ترجمہ آڈیو دستیاب نہیں",
    trMissingSub: "اس آیت کی مجاز شمشاد ریکارڈنگ ابھی شامل نہیں کی گئی۔",
    trListen: "ترجمہ سنیں",
    trPause: "روکیں",
    trResume: "جاری رکھیں",
    trReplay: "دوبارہ",
    trStop: "بند کریں",
    trSurah: "پوری سورت کا اردو ترجمہ سنیں",
    trStopSurah: "ترجمہ روکیں",
    trNoSurah: "اس سورت کا اردو ترجمہ آڈیو ابھی دستیاب نہیں — ایڈمن مجاز شمشاد ریکارڈنگ شامل کرے",
    trSource: "آڈیو: شمشاد — مجاز ریکارڈنگ",
    tajweed: "تجوید کی مشق",
    tajweedSub: "نمونہ سورتوں میں قواعد کی پہچان",
    practice: "مشق کریں",
    loadFailed: "قرآن کا متن لوڈ نہیں ہو سکا",
    loadFailedSub: "مقامی ڈیٹا فائل نہیں پڑھی جا سکی۔ صفحہ دوبارہ کھولیں؛ اگر مسئلہ رہے تو ایپ کا ڈیٹا دوبارہ بنائیں۔"
  },
  en: {
    browseSurahs: "Surahs",
    browseParas: "Paras",
    allSurahs: "All 114 surahs",
    allParas: "All 30 paras",
    searchName: "Search a surah name or number",
    searchAyah: "Ayah number — e.g. 2:255",
    go: "Go",
    continueRead: "Continue reading",
    lastRead: "Last position",
    read: "Read",
    ayahs: "ayahs",
    para: "Para",
    surah: "Surah",
    makki: "Makkan",
    madani: "Madinan",
    playSurah: "Listen to the full surah",
    playHere: "Listen from here",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    replay: "Replay",
    prevAyah: "Previous ayah",
    nextAyah: "Next ayah",
    prevSurah: "Previous surah",
    nextSurah: "Next surah",
    translation: "Translation",
    copy: "Copy",
    arabicOnly: "Arabic only",
    yes: "Yes, with translation",
    no: "No, Arabic Qur'an only",
    yesShort: "With translation",
    noShort: "Arabic only",
    askTitle: "Would you like to read and listen to the translation?",
    askSub: "The translation follows your conversation language. The Arabic text, ayah order and Uthmani script never change.",
    unavailable: "No verified translation is available in this language",
    unavailableSub: "The complete Arabic Qur'an is available. Nothing is generated — you may use the verified Urdu or English translation.",
    unavailableShort: "unavailable",
    useUrdu: "Urdu translation",
    useEnglish: "English translation",
    fontAr: "Arabic text size",
    fontTr: "Translation size",
    searchEmpty: "No surah matches that name",
    back: "Index",
    verified: "Verified text",
    verifiedSub: "114 surahs · 6236 ayahs · 30 paras — the complete Qur'an, with nothing missing",
    arabicSource: "Arabic text",
    translationSource: "Translation",
    audioSource: "Recitation",
    translationAudio: "Listen to Urdu translation",
    arabicAudio: "Arabic recitation",
    translationAudioNote: "Urdu translation audio plays only from authorized Shamshad recordings. Where an ayah has no saved recording the card says “unavailable” — no other or synthetic voice is substituted. Arabic recitation is separate.",
    trTag: "Urdu translation — Shamshad (authorized)",
    trMissing: "Urdu translation audio unavailable",
    trMissingSub: "No authorized Shamshad recording has been added for this ayah yet.",
    trListen: "Listen to translation",
    trPause: "Pause",
    trResume: "Resume",
    trReplay: "Replay",
    trStop: "Stop",
    trSurah: "Listen to the whole surah's Urdu translation",
    trStopSurah: "Stop translation",
    trNoSurah: "Urdu translation audio for this surah is not available yet — the admin must add authorized Shamshad recordings",
    trSource: "Audio: Shamshad — authorized recording",
    tajweed: "Tajweed practice",
    tajweedSub: "Recognise the rules in the sample surahs",
    practice: "Practise",
    loadFailed: "The Qur'an text could not be loaded",
    loadFailedSub: "The local data file could not be read. Reload the page; if it persists, rebuild the app data."
  },
  sr: {
    browseSurahs: "سورتاں",
    browseParas: "پارے",
    allSurahs: "ساریاں 114 سورتاں",
    allParas: "سارے 30 پارے",
    searchName: "سورت دا ناں یا نمبر ڳولو",
    searchAyah: "آیت نمبر — مثلاً 2:255",
    go: "ڳولو",
    continueRead: "پڑھݨ جاری رکھو",
    lastRead: "آخری جاہ",
    read: "پڑھو",
    ayahs: "آیتاں",
    para: "پارہ",
    surah: "سورت",
    makki: "مکی",
    madani: "مدنی",
    playSurah: "پوری سورت سُݨو",
    playHere: "ایتھوں سُݨو",
    pause: "وقفہ",
    resume: "جاری رکھو",
    stop: "بند کرو",
    replay: "ولدا",
    prevAyah: "پچھلی آیت",
    nextAyah: "اڳلی آیت",
    prevSurah: "پچھلی سورت",
    nextSurah: "اڳلی سورت",
    translation: "ترجمہ",
    copy: "کاپی کرو",
    arabicOnly: "صرف عربی",
    yes: "ہاں، ترجمے نال",
    no: "نہیں، صرف عربی قرآن",
    yesShort: "ترجمے نال",
    noShort: "عربی فقط",
    askTitle: "کیا تُساں ترجمہ پڑھݨ تے سُݨݨ چاہندے ہو؟",
    askSub: "ترجمہ تُہاݙی ڳالھ دی زبان وِچ ہوسی۔ اصل عربی متن، آیاتاں دی ترتیب تے رسمِ عثمانی کݙاہیں نی بدلدے۔",
    unavailable: "ایں زبان وِچ تصدیق شدہ ترجمہ موجود کائنی",
    unavailableSub: "قرآن دا پورا عربی متن موجود ہے۔ کوئی ترجمہ آپے نی بݨایا ویندا — تُساں اردو یا انگریزی تصدیق شدہ ترجمہ ورت سڳدے ہو۔",
    unavailableShort: "موجود کائنی",
    useUrdu: "اردو ترجمہ",
    useEnglish: "English ترجمہ",
    fontAr: "عربی متن دا سائز",
    fontTr: "ترجمے دا سائز",
    searchEmpty: "ایں ناں نال کوئی سورت کائنی لبھی",
    back: "فہرست",
    verified: "تصدیق شدہ متن",
    verifiedSub: "114 سورتاں · 6236 آیتاں · 30 پارے — پورا قرآن، بغیر کسی کمی دے",
    arabicSource: "عربی متن",
    translationSource: "ترجمہ",
    audioSource: "تلاوت",
    translationAudio: "اردو ترجمہ سُݨو",
    arabicAudio: "عربی تلاوت",
    translationAudioNote: "اردو ترجمے دی آڈیو صرف مجاز شمشاد ریکارڈنگ نال چلدی ہے۔ جیندیاں ریکارڈنگاں محفوظ کائنی اوتھے «دستیاب کائنی» لکھیا آندے — کوئی ݙوجھی یا بݨاوٹی آواز نئیں ورتی ویندی۔ عربی تلاوت وکھری ہے۔",
    trTag: "اردو ترجمہ — شمشاد (مجاز)",
    trMissing: "اردو ترجمہ آڈیو دستیاب کائنی",
    trMissingSub: "ایں آیت دی مجاز شمشاد ریکارڈنگ ہالے شامل کائنی تھئی۔",
    trListen: "ترجمہ سُݨو",
    trPause: "روکو",
    trResume: "جاری رکھو",
    trReplay: "ولدا",
    trStop: "بند کرو",
    trSurah: "پوری سورت دا اردو ترجمہ سُݨو",
    trStopSurah: "ترجمہ روکو",
    trNoSurah: "ایں سورت دا اردو ترجمہ آڈیو ہالے دستیاب کائنی — ایڈمن مجاز شمشاد ریکارڈنگ شامل کرے",
    trSource: "آڈیو: شمشاد — مجاز ریکارڈنگ",
    tajweed: "تجوید دی مشق",
    tajweedSub: "نمونہ سورتاں وِچ قاعدے سُنڄاݨو",
    practice: "مشق کرو",
    loadFailed: "قرآن دا متن لوڈ نئیں تھی سڳیا",
    loadFailedSub: "مقامی ڈیٹا فائل نئیں پڑھی ون٘ج سڳی۔ صفحہ ولا کھولو۔",
    loadFailedOk: "ولدا کوشش کرو"
  }
};

const uiLang = lang => (lang === "en" ? "en" : lang === "sr" ? "sr" : "ur");

function surahShort(surah) {
  return String(surah.name || "").replace(/^سُورَةُ\s*/, "").trim() || surah.name;
}

function norm(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[\u0649\u064A\u06CC\u0626]/g, "ي")
    .replace(/[\u06C1\u06BE\u0647]/g, "ه")
    .replace(/\u06C3/g, "ه")
    .replace(/\u06A9/g, "ك")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    /* Latin transliterations vary (Ikhlas / Ikhlaas, Fatiha / Faatiha). */
    .replace(/aa/g, "a")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/\s+/g, "")
    .trim();
}

/* Tanzil's Uthmani edition prefixes the basmalah to the first ayah of every
   surah except Al-Fatihah (where it is ayah 1) and At-Tawbah (which has none).
   The recitation files for ayah 1 start at the ayah itself, so the basmalah is
   shown once above the surah and the ayah keeps its own verified text. */
function firstAyahParts(surah) {
  const first = surah.ayahs[0].ar;
  if (surah.no === 1 || surah.no === 9) return { basmalah: "", body: first };
  const full = quranData()?.surahs[0]?.ayahs[0]?.ar || "";
  const tail = full.slice(full.lastIndexOf(" ") + 1);
  if (!tail) return { basmalah: "", body: first };
  const at = first.indexOf(tail);
  if (at <= 0) return { basmalah: "", body: first };
  const body = first.slice(at + tail.length).trimStart();
  if (!body) return { basmalah: "", body: first };
  return { basmalah: full, body };
}

function translationState(s) {
  const prefs = s.quran || {};
  const lang = prefs.lang || s.lang || "ur";
  const edition = translationFor(lang);
  const on = prefs.translation === "yes";
  return { prefs, lang, edition, on, show: on && Boolean(edition) };
}

function askCard(x) {
  return `<section class="glass card quran-ask">
    <div class="row row--top" style="gap:10px">
      <span class="orb orb--sm" aria-hidden="true">${icon("volume")}</span>
      <div class="grow">
        <div class="t-md ur-ui">${x.askTitle}</div>
        <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.askSub)}</p>
      </div>
    </div>
    <div class="quran-ask__row">
      <button type="button" class="btn btn--primary" data-action="quran-translation" data-value="yes">
        ${icon("book", "ic--sm")} ${esc(x.yes)}
      </button>
      <button type="button" class="btn btn--soft" data-action="quran-translation" data-value="no">
        ${icon("quran", "ic--sm")} ${esc(x.no)}
      </button>
    </div>
    <p class="t-xs muted" style="margin-top:8px">${esc(translationSummary())}</p>
  </section>`;
}

function translationStatus(x, ts) {
  const value = ts.on
    ? (ts.edition ? `${ts.edition.label} — ${ts.edition.translator}` : x.unavailable)
    : x.arabicOnly;
  return `<div class="glass card quran-status">
    <div class="row row--between" style="gap:8px;align-items:center">
      <div class="grow">
        <div class="t-xs muted">${esc(x.translation)}</div>
        <div class="quran-status__val">${esc(value)}</div>
      </div>
      <div class="row" style="gap:6px">
        <button type="button" class="chip ${ts.on ? "is-active" : ""}" data-action="quran-translation" data-value="yes">${esc(x.yesShort)}</button>
        <button type="button" class="chip ${!ts.on ? "is-active" : ""}" data-action="quran-translation" data-value="no">${esc(x.noShort)}</button>
      </div>
    </div>
  </div>`;
}

function translationUnavailable(x, ts) {
  return `<section class="glass card quran-unavailable">
    <div class="row row--top" style="gap:10px">
      <span class="set-ic" aria-hidden="true">${icon("info", "ic--sm")}</span>
      <div class="grow">
        <div class="t-md ur-ui">${esc(x.unavailable)}</div>
        <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.unavailableSub)}</p>
      </div>
    </div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">
      ${ts.edition ? "" : `
        <button type="button" class="btn btn--soft btn--tiny" data-action="quran-translation" data-value="yes" data-lang="ur">${esc(x.useUrdu)}</button>
        <button type="button" class="btn btn--soft btn--tiny" data-action="quran-translation" data-value="yes" data-lang="en">${esc(x.useEnglish)}</button>`}
      <button type="button" class="btn btn--ghost btn--tiny" data-action="quran-translation" data-value="no">${esc(x.arabicOnly)}</button>
    </div>
  </section>`;
}

function sourceCard(qd, x) {
  return `<section class="glass card quran-source">
    <div class="row row--top" style="gap:10px">
      <span class="set-ic" aria-hidden="true">${icon("shield", "ic--sm")}</span>
      <div class="grow">
        <div class="t-md ur-ui">${esc(x.verified)}</div>
        <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.verifiedSub)}</p>
        <div class="quran-source__rows">
          <span><b>${esc(x.arabicSource)}:</b> ${esc(qd.source.arabic.name)} · ${esc(qd.source.arabic.provider)}</span>
          <span><b>${esc(x.translationSource)}:</b> ${esc(translationSummary())}</span>
          <span><b>${esc(x.audioSource)}:</b> ${esc(RECITER.name)} — ${esc(RECITER.latin)}</span>
        </div>
      </div>
    </div>
  </section>`;
}

function hero(s, q, x, qd, ts) {
  const surah = surahAt((s.quran && s.quran.surah) || 1) || qd.surahs[0];
  return `<section class="quran-hero">
    <img class="quran-hero__img" src="./assets/images/redesign/quran-rehal.jpg" alt="رَحل پر رکھا ہوا مزین قرآنِ مجید" />
    <span class="quran-hero__veil" aria-hidden="true"></span>
    <span class="quran-hero__arch" aria-hidden="true"></span>

    <div class="quran-hero__title" dir="rtl">القرآن الكريم</div>
    <div class="quran-hero__sub">${esc(q.title)} — ${esc(x.verifiedSub)}</div>
    <div class="quran-hero__meta">
      <span class="pill">${icon("book", "ic--sm")} ${esc(surahShort(surah))}</span>
      <span class="badge badge--soft">${qd.stats.surahs} سورتیں · ${qd.stats.paras} پارے</span>
      <span class="badge badge--soft">${ts.on ? (ts.edition ? ts.edition.label : x.unavailableShort) : x.arabicOnly}</span>
    </div>
  </section>`;
}

function continueCard(s, x, qd) {
  const prefs = s.quran || {};
  const surah = surahAt(prefs.lastSurah) || qd.surahs[0];
  const ayah = Math.min(Math.max(1, Number(prefs.lastAyah) || 1), surah.ayahs.length);
  return `<button type="button" class="glass card quran-continue" data-action="quran-continue">
    <span class="quran-continue__ic" aria-hidden="true">${icon("bookmark", "ic--sm")}</span>
    <span class="grow">
      <span class="quran-continue__title">${esc(x.continueRead)}</span>
      <span class="quran-continue__sub">${esc(surahShort(surah))} · ${esc(x.lastRead)}: ${esc(x.ayahs)} ${ayah} · ${esc(x.para)} ${surah.ayahs.find(a => a.n === ayah)?.juz || 1}</span>
    </span>
    ${icon("chevron", "chev")}
  </button>`;
}

function surahBrowser(qd, x) {
  return `<section class="glass card" style="margin-top:12px">
    <div class="row row--between">
      <div class="t-md ur-ui">${esc(x.allSurahs)}</div>
      <span class="badge badge--soft">${qd.stats.surahs}</span>
    </div>
    <label class="field__wrap" style="margin-top:10px">
      ${icon("search")}
      <input id="surah-filter" type="search" placeholder="${esc(x.searchName)}" aria-label="${esc(x.searchName)}" />
    </label>
    <div class="quran-surah-grid" id="surah-grid">
      ${qd.surahs.map(surah => `<button type="button" class="quran-surah-item" data-action="quran-open"
        data-surah="${surah.no}" data-name="${esc(surah.englishName)}" data-ar="${esc(surah.name)}">
        <span class="quran-surah-item__no num" dir="ltr">${surah.no}</span>
        <span class="quran-surah-item__body">
          <span class="quran-surah-item__name">${esc(surahShort(surah))}</span>
          <span class="quran-surah-item__en">${esc(surah.englishName)} · ${surah.ayahCount} ${esc(x.ayahs)}</span>
        </span>
        <span class="quran-surah-item__juz">${esc(x.para)} ${surah.ayahs[0].juz}</span>
      </button>`).join("")}
    </div>
    <div id="surah-empty" style="display:none">${emptyState("search", esc(x.searchEmpty))}</div>
  </section>`;
}

function paraBrowser(qd, x) {
  return `<section class="glass card" style="margin-top:12px">
    <div class="row row--between">
      <div class="t-md ur-ui">${esc(x.allParas)}</div>
      <span class="badge badge--soft">${qd.stats.paras}</span>
    </div>
    <div class="quran-para-grid">
      ${qd.juz.map(para => {
        const surah = surahAt(para.surah);
        return `<button type="button" class="quran-para-item" data-action="quran-juz" data-juz="${para.no}">
          <span class="quran-para-item__no num" dir="ltr">${para.no}</span>
          <span class="quran-para-item__body">
            <span class="quran-para-item__title">${esc(x.para)} ${para.no}</span>
            <span class="quran-para-item__sub">${esc(surah ? surahShort(surah) : "")} · ${esc(x.ayahs)} ${para.ayah}</span>
          </span>
          ${icon("chevron", "chev")}
        </button>`;
      }).join("")}
    </div>
  </section>`;
}

function gotoCard(x) {
  return `<form data-form="quran-goto" class="glass card quran-goto">
    <div class="t-md ur-ui">${esc(x.searchAyah)}</div>
    <div class="row" style="gap:8px;margin-top:8px">
      <label class="field__wrap grow">
        ${icon("search")}
        <input name="ref" type="text" inputmode="numeric" placeholder="${esc(x.searchAyah)}" aria-label="${esc(x.searchAyah)}" />
      </label>
      <button type="submit" class="btn btn--primary btn--tiny">${esc(x.go)}</button>
    </div>
  </form>`;
}

function tajweedCard(x) {
  return `<section class="glass card" style="margin-top:12px">
    <div class="row row--between">
      <div>
        <div class="t-md ur-ui">${esc(x.tajweed)}</div>
        <div class="t-xs muted">${esc(x.tajweedSub)}</div>
      </div>
      <button type="button" class="btn btn--soft btn--tiny" data-action="go" data-to="/quran-tajweed">
        ${esc(x.practice)} ${icon("arrowLeft")}
      </button>
    </div>
    <div class="legend" style="margin-top:10px">
      ${Object.entries(TAJWEED).map(([key, rule]) => `<span class="legend__item"><span class="dot dot--${key}"></span>${rule.name}</span>`).join("")}
    </div>
  </section>`;
}

/* The ayah transport is one block; the reader and the surgical playback
   refresh both use this markup so a play/pause never rebuilds a whole surah. */
function playerHtml(surah, ayah, id, paused, q, x, langKey) {
  return `<div class="ayah__player" dir="${langKey === "en" ? "ltr" : "rtl"}" role="group" aria-label="${esc(q.listen)}">
    <span class="ayah__player-tag quran-ui">${esc(paused ? q.paused : q.playing)} · ${esc(x.arabicAudio)} — ${esc(RECITER.name)}</span>
    <div class="row" style="gap:6px;flex-wrap:wrap">
      <button type="button" class="pill pill--soft quran-ui" data-action="ayah-play" data-id="${id}">
        ${icon(paused ? "play" : "pause", "ic--sm")} ${esc(paused ? q.resume : q.pause)}
      </button>
      <button type="button" class="pill pill--mute quran-ui" data-action="quran-replay" data-surah="${surah.no}" data-ayah="${ayah.n}">
        ${icon("repeat", "ic--sm")} ${esc(x.replay)}
      </button>
      <button type="button" class="pill pill--mute quran-ui" data-action="ayah-stop">
        ${icon("stop", "ic--sm")} ${esc(q.stop)}
      </button>
    </div>
  </div>`;
}

/* Urdu translation audio, kept visually separate from the Arabic recitation.
   When no authorized recording exists this renders a status line, not a
   disabled-looking player that would pretend audio is there. */
function trAudioBlock(s, surah, ayah, x) {
  const id = `${surah.no}:${ayah.n}`;
  const rec = audioEntryFor(s, surah.no, ayah.n);
  if (!rec) {
    return `<div class="ayah__tr-audio is-unavailable" data-tr-audio="${id}">
      <span class="ayah__tr-tag">${icon("headphones", "ic--sm")} ${esc(x.trTag)}</span>
      <p class="ayah__tr-missing">${esc(x.trMissing)}</p>
      <p class="ayah__tr-missing-sub">${esc(x.trMissingSub)}</p>
    </div>`;
  }
  const active = s.translationAyah === id;
  const paused = active && Boolean(s.translationPaused);
  return `<div class="ayah__tr-audio ${active ? "is-playing" : ""}" data-tr-audio="${id}">
    <span class="ayah__tr-tag">${icon("headphones", "ic--sm")} ${esc(x.trTag)}</span>
    <div class="row" style="gap:6px;flex-wrap:wrap">
      <button type="button" class="pill pill--soft quran-ui" data-action="quran-tr-audio"
        data-surah="${surah.no}" data-ayah="${ayah.n}" aria-label="${esc(x.trListen)}">
        ${icon(active && !paused ? "pause" : "play", "ic--sm")} <span data-tr-label>${esc(active ? (paused ? x.trResume : x.trPause) : x.trListen)}</span>
      </button>
      <button type="button" class="pill pill--mute quran-ui" data-action="quran-tr-replay"
        data-surah="${surah.no}" data-ayah="${ayah.n}">
        ${icon("repeat", "ic--sm")} ${esc(x.trReplay)}
      </button>
      <button type="button" class="pill pill--mute quran-ui ayah__tr-stop" data-action="quran-tr-stop">
        ${icon("stop", "ic--sm")} ${esc(x.trStop)}
      </button>
    </div>
  </div>`;
}

function trToolbarInner(s, surah, x) {
  if (!audioCountForSurah(s, surah)) {
    return `<p class="quran-audio-note quran-tr-note">${esc(x.trNoSurah)}</p>`;
  }
  const playing = Boolean(s.translationAyah && s.translationPlayThrough);
  return `<div class="quran-tr-toolbar">
    <button type="button" class="btn ${playing ? "btn--soft" : "btn--primary"} btn--tiny"
      data-action="${playing ? "quran-tr-stop" : "quran-tr-play-surah"}">
      ${icon(playing ? "stop" : "headphones", "ic--sm")} ${esc(playing ? x.trStopSurah : x.trSurah)}
    </button>
    <span class="quran-tr-source">${esc(x.trSource)}</span>
  </div>`;
}

/* Updates only the ayah transport, the played card and its bookmark/audio
   buttons for the current state. Returns false when the reader is not mounted
   so the caller can fall back to a full render. */
export function syncReaderPlayback(state) {
  const list = document.getElementById("ayah-list");
  if (!list) return false;
  const prefs = (state && state.quran) || {};
  const surah = surahAt(prefs.surah);
  if (!surah) return false;
  const q = QURAN_UI[state.lang] || QURAN_UI.ur;
  const x = QT[uiLang(state.lang)];
  const langKey = uiLang(state.lang);
  const playing = state.playingAyah || "";
  const paused = Boolean(state.ayahPaused);
  const marks = state.bookmarks || [];

  list.querySelectorAll(".quran-ayah").forEach(card => {
    const n = Number(card.dataset.ayah);
    const id = `${surah.no}:${n}`;
    const active = playing === id;
    const wasActive = card.classList.contains("is-playing");
    const wasPaused = card.dataset.paused === "1";
    card.classList.toggle("is-playing", active);
    card.dataset.paused = paused ? "1" : "0";

    /* Only the card whose transport state changed is rewritten; the rest of
       the surah is left untouched so the screen stays responsive. */
    const playBtn = card.querySelector('.ayah-card__tools [data-action="ayah-play"]');
    if (playBtn && (wasActive !== active || (active && wasPaused !== paused))) {
      playBtn.classList.toggle("is-playing", active && !paused);
      playBtn.setAttribute("aria-label", active ? (paused ? q.resume : q.pause) : q.listen);
      playBtn.innerHTML = icon(active && !paused ? "pause" : "play", "ic--sm");
    }

    const mark = card.querySelector('[data-action="bookmark"]');
    if (mark) {
      const saved = marks.some(b => b.id === id);
      if (mark.getAttribute("aria-pressed") !== String(saved)) {
        mark.setAttribute("aria-pressed", String(saved));
        mark.style.color = saved ? "var(--tertiary)" : "";
      }
    }

    const trBlock = card.querySelector("[data-tr-audio]");
    if (trBlock && !trBlock.classList.contains("is-unavailable")) {
      const trActive = state.translationAyah === id;
      const trPaused = trActive && Boolean(state.translationPaused);
      const trState = trActive ? (trPaused ? "paused" : "playing") : "idle";
      card.classList.toggle("is-tr-playing", trActive);
      if (trBlock.dataset.trState !== trState) {
        trBlock.dataset.trState = trState;
        trBlock.classList.toggle("is-playing", trActive);
        const toggle = trBlock.querySelector('[data-action="quran-tr-audio"]');
        if (toggle) {
          toggle.innerHTML = `${icon(trActive && !trPaused ? "pause" : "play", "ic--sm")}
            <span data-tr-label>${esc(trActive ? (trPaused ? x.trResume : x.trPause) : x.trListen)}</span>`;
          toggle.setAttribute("aria-label", trActive ? (trPaused ? x.trResume : x.trPause) : x.trListen);
        }
      }
    }

    const existing = card.querySelector(".ayah__player");
    if (!active) {
      if (existing) existing.remove();
      return;
    }
    const ayah = surah.ayahs.find(a => a.n === n);
    if (!ayah) return;
    if (existing) {
      const tag = existing.querySelector(".ayah__player-tag");
      if (tag) tag.textContent = `${paused ? q.paused : q.playing} · ${x.arabicAudio} — ${RECITER.name}`;
      const toggle = existing.querySelector('[data-action="ayah-play"]');
      if (toggle) toggle.innerHTML = `${icon(paused ? "play" : "pause", "ic--sm")} ${esc(paused ? q.resume : q.pause)}`;
      return;
    }
    const holder = document.createElement("div");
    holder.innerHTML = playerHtml(surah, ayah, id, paused, q, x, langKey);
    const node = holder.firstElementChild;
    if (node) card.insertBefore(node, card.querySelector(".ayah__actions"));
  });

  const toolbar = document.querySelector("[data-tr-toolbar]");
  if (toolbar) toolbar.innerHTML = trToolbarInner(state, surah, x);

  return true;
}

function browse(s, qd, q, x) {
  const ts = translationState(s);
  const mode = (s.quran && s.quran.mode) === "paras" ? "paras" : "surahs";

  return {
    title: `${q.title} — Asghari Seekho Deen`,
    html: `
      ${appbar({
        title: q.title,
        sub: `${qd.stats.surahs} surahs · ${qd.stats.paras} paras · ${qd.stats.ayahs} ayahs`,
        right: `<div class="row" style="gap:6px">${fiqhBadge(s.fiqh)}<button class="iconbtn iconbtn--ghost" type="button" data-action="go" data-to="/settings" aria-label="${esc(q.settings)}">${icon("sliders")}</button></div>`
      })}

      ${hero(s, q, x, qd, ts)}
      ${!ts.prefs.asked ? askCard(x) : translationStatus(x, ts)}
      ${ts.prefs.asked && ts.on && !ts.edition ? translationUnavailable(x, ts) : ""}
      ${continueCard(s, x, qd)}

      <div class="seg quran-mode" role="tablist" aria-label="${esc(x.browseSurahs)}" style="margin-top:12px">
        <button type="button" role="tab" aria-selected="${mode === "surahs"}"
          class="seg__btn ${mode === "surahs" ? "is-active" : ""}" data-action="quran-mode" data-value="surahs">
          ${icon("list", "ic--sm")} ${esc(x.browseSurahs)}
        </button>
        <button type="button" role="tab" aria-selected="${mode === "paras"}"
          class="seg__btn ${mode === "paras" ? "is-active" : ""}" data-action="quran-mode" data-value="paras">
          ${icon("layers", "ic--sm")} ${esc(x.browseParas)}
        </button>
      </div>

      ${mode === "surahs" ? surahBrowser(qd, x) : paraBrowser(qd, x)}
      ${gotoCard(x)}
      ${sourceCard(qd, x)}
      ${tajweedCard(x)}

      <p class="center muted ur" style="font-size:10.5px;line-height:2;margin-top:14px">
        ${esc(q.footnote)} · ${esc(RECITER.name)}
      </p>
    `,
    mount(root) {
      const input = root.querySelector("#surah-filter");
      if (!input) return;
      activeReader = null;
      const items = [...root.querySelectorAll(".quran-surah-item")];
      const empty = root.querySelector("#surah-empty");
      const filter = () => {
        const term = norm(input.value);
        let hits = 0;
        items.forEach(el => {
          const hay = norm(`${el.dataset.no} ${el.dataset.name} ${el.dataset.ar} ${el.textContent}`);
          const ok = !term || hay.includes(term);
          el.style.display = ok ? "" : "none";
          if (ok) hits += 1;
        });
        if (empty) empty.style.display = hits ? "none" : "";
      };
      input.addEventListener("input", filter);
    }
  };
}

function readView(s, qd, q, x) {
  const ts = translationState(s);
  const prefs = s.quran || {};
  const surah = surahAt(prefs.surah) || qd.surahs[0];
  const current = Math.min(Math.max(1, Number(prefs.ayah) || 1), surah.ayahs.length);
  const firstJuz = surah.ayahs[0].juz;
  const lastJuz = surah.ayahs[surah.ayahs.length - 1].juz;
  const playing = s.playingAyah || "";
  const paused = Boolean(s.ayahPaused);
  const langKey = uiLang(s.lang);
  const opening = firstAyahParts(surah);
  /* Only an explicit jump owns the scroll position; playback re-renders keep
     the reader where they are. */
  const jumpTo = focusTarget;

  const ayahCards = surah.ayahs.map(ayah => {
    const id = `${surah.no}:${ayah.n}`;
    const active = playing === id;
    const saved = isBookmarked(id);
    const translation = ts.show ? translationTextFor(s, surah.no, ayah.n, ayah, ts.edition) : "";
    const body = ayah.n === 1 ? opening.body : ayah.ar;
    return `<article class="ayah-card quran-ayah ${active ? "is-playing" : ""}" data-ayah="${ayah.n}" id="qa-${surah.no}-${ayah.n}">
      <span class="corner corner--tl" aria-hidden="true"></span>
      <span class="corner corner--br" aria-hidden="true"></span>

      <div class="ayah-card__head">
        <span class="ayah-medallion">${ayah.n}</span>
        <div class="ayah-card__meta">
          <span class="ayah-card__surah">${esc(surahShort(surah))}</span>
          <span class="ayah-card__label">${esc(q.ayah)} ${ayah.n} · ${esc(x.para)} ${ayah.juz}</span>
        </div>
        <div class="ayah-card__tools">
          <button type="button" class="orb orb--xs ${active && !paused ? "is-playing" : ""}" data-action="ayah-play" data-id="${id}"
            aria-label="${esc(active ? (paused ? q.resume : q.pause) : q.listen)}">
            ${icon(active && !paused ? "pause" : "play", "ic--sm")}
          </button>
          <button type="button" class="orb orb--xs orb--white" data-action="bookmark"
            data-id="${id}" data-kind="ayah" data-surah="${surah.no}" data-ayah="${ayah.n}"
            data-label="${esc(surah.name)} — ${esc(q.ayah)} ${ayah.n}" aria-label="bookmark" aria-pressed="${saved}"
            style="${saved ? "color:var(--tertiary)" : ""}">
            ${icon("bookmark", "ic--sm")}
          </button>
        </div>
      </div>

      <p class="ayah__ar" dir="rtl" lang="ar">${esc(body)}</p>

      ${ts.show ? `
        <div class="ayah-rule" aria-hidden="true"><span></span></div>
        <p class="ayah__ur" data-lang="${ts.edition.lang}" lang="${ts.edition.code}" dir="${ts.edition.dir}">${esc(translation)}</p>` : ""}

      ${ts.show && ts.edition && ts.edition.lang === "ur" ? trAudioBlock(s, surah, ayah, x) : ""}

      ${active ? playerHtml(surah, ayah, id, paused, q, x, langKey) : ""}

      <div class="ayah__actions">
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <button type="button" class="pill pill--mute quran-ui" data-action="copy"
            data-text="${esc(ts.show ? translation : body)}">
            ${icon("copy", "ic--sm")} ${esc(x.copy)}
          </button>
        </div>
        <span class="t-xs muted latin">${esc(surah.englishName)} · ${ayah.n}</span>
      </div>
    </article>`;
  }).join("");

  return {
    title: `${surahShort(surah)} — ${q.title}`,
    noRestore: Boolean(jumpTo),
    html: `
      ${appbar({
        title: `${surahShort(surah)} — ${surah.no}`,
        sub: `${surah.englishName} · ${surah.ayahCount} ${x.ayahs}`,
        right: `<button type="button" class="btn btn--ghost btn--tiny" data-action="quran-back">${icon("list", "ic--sm")} ${esc(x.back)}</button>`
      })}

      ${!ts.prefs.asked ? askCard(x) : ""}
      ${ts.prefs.asked && ts.on && !ts.edition ? translationUnavailable(x, ts) : ""}

      <section class="glass card quran-toolbar">
        <div class="row row--between" style="gap:8px">
          <div class="grow">
            <div class="quran-toolbar__title">${esc(surahShort(surah))}</div>
            <div class="t-xs muted">${esc(surah.englishName)} · ${esc(surah.meaning)}</div>
          </div>
          <span class="badge badge--soft">${surah.revelation === "Meccan" ? esc(x.makki) : esc(x.madani)}</span>
        </div>

        <div class="quran-facts">
          <span class="tag">${esc(x.surah)} ${surah.no}/114</span>
          <span class="tag">${esc(x.ayahs)} ${surah.ayahCount}</span>
          <span class="tag">${esc(x.para)} ${firstJuz}${lastJuz !== firstJuz ? `–${lastJuz}` : ""}</span>
          <span class="tag">${esc(x.translation)}: ${ts.on ? (ts.edition ? esc(ts.edition.label) : esc(x.unavailableShort)) : esc(x.arabicOnly)}</span>
        </div>

        ${ts.prefs.asked ? `<div class="row" style="gap:6px;margin-top:9px" role="group" aria-label="${esc(x.translation)}">
          <button type="button" class="chip ${ts.on ? "is-active" : ""}" data-action="quran-translation" data-value="yes">${esc(x.yesShort)}</button>
          <button type="button" class="chip ${!ts.on ? "is-active" : ""}" data-action="quran-translation" data-value="no">${esc(x.noShort)}</button>
        </div>` : ""}

        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <button type="button" class="btn btn--primary btn--tiny" data-action="quran-play-surah" data-from="1">
            ${icon("volume", "ic--sm")} ${esc(x.playSurah)}
          </button>
          <button type="button" class="btn btn--soft btn--tiny" data-action="quran-play-surah" data-from="current">
            ${esc(x.playHere)}
          </button>
        </div>

        ${ts.show && ts.edition && ts.edition.lang === "ur" ? `<div data-tr-toolbar>${trToolbarInner(s, surah, x)}</div>` : ""}

        <div class="quran-fonts">
          <label class="quran-font">
            <span>${esc(x.fontAr)}</span>
            <input type="range" min="0.85" max="1.6" step="0.05" value="${Number(prefs.fontArabic) || 1}"
              data-quran-font="fontArabic" aria-label="${esc(x.fontAr)}" />
          </label>
          <label class="quran-font">
            <span>${esc(x.fontTr)}</span>
            <input type="range" min="0.85" max="1.5" step="0.05" value="${Number(prefs.fontTranslation) || 1}"
              data-quran-font="fontTranslation" aria-label="${esc(x.fontTr)}" />
          </label>
        </div>

        <div class="row" style="gap:8px;margin-top:8px">
          <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="quran-prev-surah">
            ${icon("arrowRight", "ic--sm")} ${esc(x.prevSurah)}
          </button>
          <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="quran-next-surah">
            ${esc(x.nextSurah)} ${icon("arrowLeft", "ic--sm")}
          </button>
        </div>

        ${ts.on && ts.edition && ts.edition.lang === "ur" ? `<p class="quran-audio-note">${esc(x.translationAudioNote)}</p>` : ""}
      </section>

      ${opening.basmalah ? `<p class="quran-basmalah" dir="rtl" lang="ar">${esc(opening.basmalah)}</p>` : ""}

      <div class="stack quran-reader" id="ayah-list" style="margin-top:12px;--q-ar:${Number(prefs.fontArabic) || 1};--q-tr:${Number(prefs.fontTranslation) || 1}">
        ${ayahCards}
      </div>

      <div class="row quran-nav">
        <button type="button" class="btn btn--soft btn--tiny" style="flex:1" data-action="quran-prev-ayah">
          ${icon("arrowRight", "ic--sm")} ${esc(x.prevAyah)}
        </button>
        <button type="button" class="btn btn--primary btn--tiny" style="flex:1" data-action="quran-next-ayah">
          ${esc(x.nextAyah)} ${icon("arrowLeft", "ic--sm")}
        </button>
      </div>

      <div class="row" style="gap:8px;margin-top:12px">
        <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="quran-back">${icon("list", "ic--sm")} ${esc(x.allSurahs)}</button>
        <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="go" data-to="/quran-tajweed">${esc(x.tajweed)}</button>
      </div>

      <p class="center muted ur" style="font-size:10.5px;line-height:2;margin-top:14px">
        ${esc(q.footnote)} · ${esc(RECITER.name)}
      </p>
    `,
    mount(root, scroller) {
      const screen = scroller || document.querySelector(".screen");
      const target = jumpTo;
      focusTarget = null;
      const targetEl = target ? root.querySelector(`#qa-${surah.no}-${target}`) : null;

      if (targetEl) {
        try { targetEl.scrollIntoView({ block: "center" }); } catch (e) { /* older browsers */ }
        targetEl.classList.add("is-located");
      }

      if (!screen) return;

      const cards = [...root.querySelectorAll(".quran-ayah")];
      activeReader = {
        screen,
        surahNo: surah.no,
        saved: 0,
        positions: cards.map(el => ({
          n: Number(el.dataset.ayah),
          top: el.getBoundingClientRect().top + screen.scrollTop
        }))
      };

      let lastWrite = 0;
      screen.addEventListener("scroll", () => {
        const now = Date.now();
        if (now - lastWrite < 250) return;
        lastWrite = now;
        persistReaderPosition();
      }, { passive: true });
      if (targetEl) persistReaderPosition();
    }
  };
}

function failureView(q, x, error) {
  return {
    title: `${q.title} — Asghari Seekho Deen`,
    noRestore: true,
    html: `
      ${appbar({ title: q.title, sub: "Al-Qur'an", back: false })}
      <section class="glass card" style="margin-top:16px;text-align:center">
        <div class="orb orb--lg" style="margin:6px auto 10px;color:var(--tertiary)">${icon("info")}</div>
        <div class="t-md ur-ui">${esc(x.loadFailed)}</div>
        <p class="t-xs muted ur" style="line-height:2;margin-top:6px">${esc(x.loadFailedSub)}</p>
        <p class="t-xs muted latin" style="direction:ltr;margin-top:6px">${esc(error ? String(error.message || error) : "")}</p>
        <button type="button" class="btn btn--primary btn--block" style="margin-top:12px" data-action="go" data-to="/quran">${esc(x.back)}</button>
      </section>
    `
  };
}

export function render() {
  const s = get();
  const qd = quranData();
  const q = QURAN_UI[s.lang] || QURAN_UI.ur;
  const x = QT[uiLang(s.lang)];
  if (!qd) return failureView(q, x, quranLoadError());

  const prefs = s.quran || {};
  if (prefs.mode === "read" && surahAt(prefs.surah)) return readView(s, qd, q, x);
  return browse(s, qd, q, x);
}

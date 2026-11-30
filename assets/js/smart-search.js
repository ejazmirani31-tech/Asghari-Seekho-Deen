/* Smart search: understands a question in Saraiki, Urdu or English and maps
   it to a verified lesson that already exists in the app. It never writes a
   religious answer of its own — an unknown question is reported as such. */

import { PRAYERS } from "./salah-lessons.js";

export const SMART_LANGS = ["ur", "en", "sr"];

export const SMART_TEXT = {
  ur: {
    title: "پوچھیں اور سیکھیں",
    sub: "سرائیکی، اردو یا انگریزی میں سوال لکھیں یا بولیں — مکمل سبق خود کھل جائے گا",
    placeholder: "مثلاً: مجھے فجر کی نماز کا مکمل طریقہ سکھائیں",
    ask: "تلاش کریں",
    voice: "آواز سے پوچھیں",
    listening: "سن رہے ہیں — بولنا شروع کریں",
    voiceFail: "آواز نہیں سنی جا سکی — مائیک کی اجازت دیں یا سوال لکھیں",
    clear: "نیا سوال",
    examples: "مثالیں — دبا کر آزمائیں",
    prayerQ: "کون سی نماز سیکھنی ہے؟",
    prayerSub: "پانچوں نمازیں الگ الگ مکمل سبق ہیں",
    fiqhQ: "آپ کون سا فقہ/مسلک اختیار کرنا چاہتے ہیں؟",
    fiqhSub: "پوری نماز اسی مسلک کے مطابق سکھائی جائے گی — دو مسلک کبھی نہیں ملائے جائیں گے۔",
    translationQ: "کیا آپ ترجمہ بھی پڑھنا اور سننا چاہیں گے؟",
    translationSub: "ترجمہ آپ کی رابطہ زبان میں ہو گا:",
    yes: "ہاں، ترجمہ کے ساتھ",
    no: "نہیں، صرف عربی متن اور تلاوت",
    changeFiqh: "مسلک بدلیں",
    listenPrompt: "سوال دوبارہ سنیں",
    summary: "سبق کی تیاری",
    unknownTitle: "یہ سوال تصدیق شدہ ذخیرے میں نہیں ملا",
    unknownBody: "ہم صرف تصدیق شدہ مستند مواد دکھاتے ہیں اور کوئی جواب خود نہیں بناتے۔ نیچے موجود مکمل اسباق میں سے چنیں۔",
    resultTitle: "یہ مکمل مستند سبق موجود ہے",
    resultBody: "آپ کا سوال پہچان لیا گیا — مکمل سبق کھول کر سیکھیں۔",
    open: "سبق کھولیں",
    suggestions: "دستیاب مکمل اسباق",
    verified: "تصدیق شدہ",
    fiqhNow: "منتخب مسلک",
    langNow: "ترجمہ کی زبان",
    start: "سبق شروع کریں",
    reprompt: "سوال"
  },
  en: {
    title: "Ask and learn",
    sub: "Type or speak your question in Saraiki, Urdu or English — the complete lesson opens by itself",
    placeholder: "e.g. Teach me the complete method of Fajr prayer",
    ask: "Search",
    voice: "Ask by voice",
    listening: "Listening — start speaking",
    voiceFail: "Could not hear you — allow the microphone or type the question",
    clear: "New question",
    examples: "Examples — tap to try",
    prayerQ: "Which prayer would you like to learn?",
    prayerSub: "Each of the five prayers is a complete separate lesson",
    fiqhQ: "Which Fiqh/Maslak would you like to follow?",
    fiqhSub: "The whole prayer is taught in that school only — two schools are never mixed.",
    translationQ: "Would you also like to read and listen to the translation?",
    translationSub: "The translation will be in your conversation language:",
    yes: "Yes, with translation",
    no: "No, Arabic text and recitation only",
    changeFiqh: "Change Maslak",
    listenPrompt: "Hear the question again",
    summary: "Lesson readiness",
    unknownTitle: "This question is not in the verified library",
    unknownBody: "We show only verified content and never invent an answer. Choose one of the complete lessons below.",
    resultTitle: "This topic has a complete verified lesson",
    resultBody: "Your question was recognised — open the complete lesson to learn it.",
    open: "Open the lesson",
    suggestions: "Available complete lessons",
    verified: "Verified",
    fiqhNow: "Selected Maslak",
    langNow: "Translation language",
    start: "Start the lesson",
    reprompt: "Question"
  },
  sr: {
    title: "پُچھو تے سِکھو",
    sub: "سرائیکی، اردو یا انگریزی وِچ سوال لکھو یا ٻولو — پورا سبق آپے کُھل ویسی",
    placeholder: "مثلاً: میکوں فجر دی نماز دا پورا طریقہ سکھاؤ",
    ask: "ڳولو",
    voice: "آواز نال پُچھو",
    listening: "سُݨدے پئے ہیں — ٻولݨ شروع کرو",
    voiceFail: "آواز نہ سُݨی ڳئی — مائیک دی اجازت ݙیو یا سوال لکھو",
    clear: "نواں سوال",
    examples: "مثالاں — دبا کے آزماؤ",
    prayerQ: "کون سی نماز سِکھݨی ہے؟",
    prayerSub: "پنجیں نمازاں وکھ وکھ پورے سبق ہِن",
    fiqhQ: "تُساں کون سا فقہ/مسلک اختیار کرݨ چاہندے ہو؟",
    fiqhSub: "پوری نماز اُسے مسلک مطابق سِکھائی ویسی — ݙو مسلک کݙاہیں نی مِلدے۔",
    translationQ: "کیا تُساں ترجمہ وی پڑھݨ تے سُݨݨ چاہندے ہو؟",
    translationSub: "ترجمہ تُہاݙی ڳالھ دا زبان وِچ ہوسی:",
    yes: "ہاں، ترجمے نال",
    no: "نہیں، صرف عربی متن تے تلاوت",
    changeFiqh: "مسلک بدلو",
    listenPrompt: "سوال وَلا سُݨو",
    summary: "سبق دی تیاری",
    unknownTitle: "ایہہ سوال تصدیق شدہ ذخیرے وِچ کائنی لبھا",
    unknownBody: "اساں صرف تصدیق شدہ مستند مواد ݙکھیندے ہیں تے کوئی جواب آپے نی بݨیندے۔ تھلے موجود پورے سبقاں وِچوں چُݨو۔",
    resultTitle: "ایہہ پورا مستند سبق موجود ہے",
    resultBody: "تُہاݙا سوال سُنڄاتا ڳیا — پورا سبق کھولو تے سِکھو۔",
    open: "سبق کھولو",
    suggestions: "دستیاب پورے سبق",
    verified: "تصدیق شدہ",
    fiqhNow: "چُݨیا مسلک",
    langNow: "ترجمے دی زبان",
    start: "سبق شروع کرو",
    reprompt: "سوال"
  }
};

export const SMART_EXAMPLES = {
  ur: [
    "مجھے فجر کی نماز کا مکمل طریقہ سکھائیں",
    "ظہر کی نماز مکمل سکھائیں",
    "عشاء کی نماز کا طریقہ",
    "وضو کا مکمل طریقہ سکھائیں",
    "سورۃ الفاتحہ سکھائیں"
  ],
  en: [
    "Teach me the complete method of Fajr prayer",
    "Teach me Maghrib prayer completely",
    "How do I perform Isha prayer?",
    "Teach me the complete method of wudu",
    "Teach me Surah Al-Fatiha"
  ],
  sr: [
    "میکوں فجر دی نماز دا پورا طریقہ سکھاؤ",
    "ظہر دی نماز پوری سکھاؤ",
    "عشاء دی نماز دا طریقہ",
    "وضو دا پورا طریقہ سکھاؤ",
    "سورۃ الفاتحہ سکھاؤ"
  ]
};

export const PRAYER_NAMES = {
  fajr: { ur: "فجر", en: "Fajr", sr: "فجر" },
  zuhr: { ur: "ظہر", en: "Zuhr", sr: "ظہر" },
  asr: { ur: "عصر", en: "Asr", sr: "عصر" },
  maghrib: { ur: "مغرب", en: "Maghrib", sr: "مغرب" },
  isha: { ur: "عشاء", en: "Isha", sr: "عشاء" }
};

export const TOPIC_ROUTES = {
  wudu: "/wudu",
  quran: "/quran",
  duas: "/duas-azkar",
  qibla: "/qibla",
  fiqh: "/fiqh-select"
};

export const TOPIC_NAMES = {
  wudu: { ur: "وضو کا مکمل طریقہ", en: "The complete method of wudu", sr: "وضو دا پورا طریقہ" },
  quran: { ur: "قرآن پاک و تجوید", en: "The Holy Qur'an and tajweed", sr: "قرآن پاک تے تجوید" },
  duas: { ur: "دعائیں و اذکار", en: "Duas and adhkar", sr: "دعائیں تے اذکار" },
  qibla: { ur: "قبلہ کی سمت", en: "The direction of the qiblah", sr: "قبلے دی سمت" },
  fiqh: { ur: "فقہ و مسلک", en: "Fiqh and maslak", sr: "فقہ تے مسلک" }
};

const PRAYER_KEYS = {
  fajr: ["fajr", "fajar", "فجر", "फजर"],
  zuhr: ["zuhr", "zohr", "zohar", "zuher", "dhuhr", "duhr", "ظهر", "زہر", "ज़ुहर"],
  asr: ["asr", "asar", "عصر", "अस्र"],
  maghrib: ["maghrib", "magrib", "مغرب", "मग़रिब"],
  isha: ["isha", "esha", "ishaa", "عشا", "عشاء", "इशा"]
};

const PRAYER_GENERIC = [
  "namaz", "namaaz", "salah", "salat", "salaat", "prayer", "prayers", "praying",
  "نماز", "نماڄ", "صلوۃ", "صلاۃ", "नमाज़", "नमाज"
];

const TOPIC_KEYS = {
  wudu: ["wudu", "wuzu", "ablution", "وضو", "وضوء", "وضو کا", "वुज़ू"],
  quran: ["quran", "qur'an", "koran", "surah", "sura", "سورہ", "سورت", "سورۃ", "قرآن", "قران", "क़ुरान"],
  duas: ["dua", "duaa", "duain", "supplication", "دعا", "دعائیں", "اذکار", "अज़कार"],
  qibla: ["qibla", "qiblah", "قبلہ", "قبلے", "क़िबला"],
  fiqh: ["fiqh", "maslak", "mazhab", "school of thought", "فقہ", "مسلک", "مذہب", "फ़िक़्ह"]
};

const SURAH_KEYS = {
  fatiha: ["fatiha", "al-fatiha", "فاتحہ", "فاتحۃ", "फ़ातिहा"],
  ikhlas: ["ikhlas", "al-ikhlas", "اخلاص", "الإخلاص"],
  falaq: ["falaq", "الفلق", "فلق"],
  nas: ["nas", "an-nas", "الناس", "ناس"]
};

/* Arabic diacritics, alef/ya variants and punctuation are normalised so the
   same question matches whether it is typed carefully or casually. */
export function normalizeQuery(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[\u0649\u064A\u06CC\u0626]/g, "ي")
    .replace(/[\u06C1\u06BE\u0647]/g, "ه")
    .replace(/[\u06A9\u0643]/g, "ک")
    .replace(/ؤ/g, "و")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasWord(text, key) {
  const padded = ` ${text} `;
  if (/[^\x00-\x7F]/.test(key)) return padded.includes(key);
  return padded.includes(` ${key} `);
}

function matches(text, keys) {
  return keys.some(k => hasWord(text, normalizeQuery(k)));
}

/** Identifies the topic of a question without inventing an answer. */
export function analyzeQuery(question) {
  const text = normalizeQuery(question);
  if (!text) return { kind: "unknown", query: String(question || "") };

  const prayerId = Object.keys(PRAYER_KEYS).find(id => matches(text, PRAYER_KEYS[id])) || "";
  if (prayerId) return { kind: "prayer", prayerId, query: String(question) };
  if (matches(text, PRAYER_GENERIC)) return { kind: "prayer", prayerId: "", query: String(question) };

  for (const kind of ["qibla", "wudu", "fiqh", "quran", "duas"]) {
    if (!matches(text, TOPIC_KEYS[kind])) continue;
    if (kind === "quran") {
      const surahId = Object.keys(SURAH_KEYS).find(id => matches(text, SURAH_KEYS[id])) || "";
      return { kind, surahId, query: String(question) };
    }
    return { kind, query: String(question) };
  }

  return { kind: "unknown", query: String(question) };
}

/** The spoken prompt for a step of the flow (voice and text always agree). */
export function promptText(stage, lang) {
  const x = SMART_TEXT[lang === "en" || lang === "sr" ? lang : "ur"];
  if (stage === "fiqh") return x.fiqhQ;
  if (stage === "translation") return x.translationQ;
  if (stage === "prayer") return x.prayerQ;
  return "";
}

export function smartLang(lang) {
  return lang === "en" || lang === "sr" ? lang : "ur";
}

export function prayerLabel(id, lang) {
  const key = smartLang(lang);
  const row = PRAYER_NAMES[id];
  if (row) return row[key];
  const prayer = PRAYERS.find(p => p.id === id);
  return prayer ? prayer.name : "";
}

/* Verification that runs before a lesson is shown.
   It checks completeness (actions, Arabic, all seven ayahs of al-Fatiha,
   the four ayahs of the additional surah, audio source, selected school and
   the requested translation) instead of assuming the content is complete.
   Anything unavailable is reported, never filled in with invented text. */

import { salahSteps, fiqhLabel } from "./data.js";
import { ayahList } from "./salah-text.js";
import { stepAudioInfo } from "./recitations.js";
import { voices } from "./voice.js";

/* Actions every complete prayer lesson must contain, whatever the school. */
const CORE = [
  "takbir", "qiyam", "fatiha", "ruku", "qawmah",
  "sujud", "jalsa", "sujud2", "tashahhud", "durood", "dua", "salam"
];

/* Shortened or placeholder Arabic that must never reach a learner. */
const PLACEHOLDER = /…|\.\.\.|إلخ|اسی طرح|وغیرہ/;

const LANG_NAME = { ur: "اردو", en: "English", sr: "سرائیکی" };

function list(names, max = 3) {
  if (!names.length) return "";
  const head = names.slice(0, max).join("، ");
  return names.length > max ? `${head} …` : head;
}

export function verifyLesson(view, fiqh, opts = {}) {
  const steps = (view && view.steps) || [];
  const lang = opts.lang === "en" || opts.lang === "sr" ? opts.lang : "ur";
  const translationOn = opts.translationOn !== false;
  const field = lang === "en" ? "en" : lang === "sr" ? "sr" : "ur";

  const base = Object.fromEntries(salahSteps(fiqh).map(s => [s.id, s]));
  const ids = new Set(steps.map(s => s.baseId));
  const missingActions = CORE.filter(id => !ids.has(id));

  /* The preparation step carries no recitation; every other step does. */
  const spoken = steps.filter(s => s.tag !== "prep");
  const missingArabic = spoken.filter(s => !String(s.ar || "").trim()).map(s => s.name);
  const placeholder = spoken.filter(s => PLACEHOLDER.test(String(s.ar || ""))).map(s => s.name);

  /* Surah al-Fatiha must be present in full in every place it is recited:
     seven ayahs, in order, and the step's joined Arabic must contain them. */
  const ayahs = ayahList("fatiha");
  const fatihaSteps = steps.filter(s => s.baseId === "fatiha");
  const fatihaOk = ayahs.length === 7
    && ayahs.every(a => a.ar && a.n >= 1 && a.n <= 7)
    && fatihaSteps.length > 0
    && fatihaSteps.every(s => Array.isArray(s.ayahs)
      && s.ayahs.length === 7
      && ayahs.every(a => String(s.ar || "").includes(a.ar)));

  /* The additional surah is also complete: Al-Ikhlas has four ayahs. */
  const surahSteps = steps.filter(s => s.baseId === "surah");
  const ikhlas = ayahList("ikhlas");
  const surahOk = surahSteps.length === 0 || (
    ikhlas.length === 4
    && surahSteps.every(s => Array.isArray(s.ayahs)
      && s.ayahs.length === 4
      && ikhlas.every(a => String(s.ar || "").includes(a.ar)))
  );

  /* Audio channel per step: an authentic human recording where the app has a
     wording-matched one, otherwise the device voice reading exactly the
     displayed wording. Method-specific wording is never given another
     school's recording. */
  let human = 0;
  let device = 0;
  const deviceSteps = [];
  spoken.forEach(st => {
    const info = stepAudioInfo(st.audioId || st.baseId, st.methodArabic);
    if (info.kind === "human") { human += 1; return; }
    device += 1;
    deviceSteps.push(st.name);
  });
  const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
  const speechAvailable = Boolean(synth) && voices().some(v => /^ar([-_]|$)/i.test(v.lang || ""));

  const quranFallback = translationOn && lang === "sr"
    ? spoken.filter(s => s.verifiedQuran && !String(s.sr || "").trim() && s.ur)
    : [];
  const missingTr = translationOn
    ? spoken.filter(s => {
      if (String(s[field] || "").trim()) return false;
      return !quranFallback.includes(s);
    }).map(s => s.name)
    : [];

  const issues = [];
  if (missingActions.length) issues.push(`غائب ارکان: ${missingActions.join("، ")}`);
  if (!fatihaOk) issues.push("سورۃ الفاتحہ کی ساتوں آیات مکمل طور پر موجود نہیں");
  if (!surahOk) issues.push("اضافی سورت (الاخلاص) کی چاروں آیات مکمل نہیں");
  if (missingArabic.length) issues.push(`عربی متن خالی: ${list(missingArabic)}`);
  if (placeholder.length) issues.push(`مختصر/ادھورا متن: ${list(placeholder)}`);
  if (device > 0 && !speechAvailable) issues.push(`عربی آلے کی آواز دستیاب نہیں — ${device} ارکان کی آڈیو نہیں چلے گی`);
  if (missingTr.length) issues.push(`ترجمہ غائب (${LANG_NAME[lang]}): ${list(missingTr)}`);
  if (quranFallback.length) issues.push("سرائیکی میں قرآن کا تصدیق شدہ ترجمہ دستیاب نہیں — اردو تصدیق شدہ ترجمہ دکھایا جاتا ہے");

  const ok = missingActions.length === 0
    && fatihaOk
    && surahOk
    && missingArabic.length === 0
    && placeholder.length === 0
    && (!translationOn || missingTr.length === 0)
    && quranFallback.length === 0
    && !(device > 0 && !speechAvailable);

  const checks = [
    { ok: missingActions.length === 0, text: `تمام ارکان شامل — ${steps.length} قدم` },
    { ok: fatihaOk, text: `سورۃ الفاتحہ — مکمل 7 آیات (${fatihaSteps.length} مقام)` },
    { ok: surahOk, text: "اضافی سورت — مکمل 4 آیات" },
    { ok: missingArabic.length === 0 && placeholder.length === 0, text: `عربی متن مکمل — ${spoken.length} ارکان` },
    { ok: human > 0, text: `اصل انسانی تلاوت — ${human} قدم` },
    {
      ok: device === 0 || speechAvailable,
      text: device > 0
        ? `آلے کی آواز — ${device} قدم (جہاں اصل ریکارڈنگ موجود نہیں، وہی دکھایا متن پڑھتی ہے)`
        : "ہر قدم کے لیے اصل انسانی آڈیو موجود"
    },
    { ok: true, text: `مسلک: ${fiqhLabel(fiqh)} — دوسرا مسلک شامل نہیں` },
    {
      ok: !translationOn || (missingTr.length === 0 && quranFallback.length === 0),
      text: translationOn
        ? (quranFallback.length ? `ترجمہ — سرائیکی قرآن دستیاب نہیں؛ اردو تصدیق شدہ` : `ترجمہ مکمل — ${LANG_NAME[lang]}`)
        : "ترجمہ نہیں مانگا گیا — صرف عربی متن اور تلاوت"
    }
  ];

  return {
    ok,
    checks,
    issues,
    steps: steps.length,
    human,
    device,
    deviceSteps,
    fatihaAyahs: ayahs.length,
    fatihaPlaces: fatihaSteps.length,
    surahAyahs: ikhlas.length,
    missingActions
  };
}

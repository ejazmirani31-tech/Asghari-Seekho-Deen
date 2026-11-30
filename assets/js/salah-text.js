/* Complete Qur'anic text for the surahs recited inside a prayer lesson.
   Al-Fatiha and Al-Ikhlas come from the app's verified Uthmani mushaf data
   (the same 114-surah dataset used by the Complete Qur'an module). The same
   ayah order drives the Arabic, the translations and the audio clips, so a
   prayer can never show a shortened or re-ordered surah. */

import { SURAHS, AYAH_TRANSLATIONS } from "./data.js";
import { SALAH_SURAHS } from "./salah-quran-data.js";
import { quranUrl } from "./voice.js";

const BY_ID = Object.fromEntries(SURAHS.map(s => [s.id, s]));
const VERIFIED = SALAH_SURAHS || {};

export function surahMeta(id) {
  return VERIFIED[id] || null;
}

/** Every ayah of one surah with its translation and global audio number. */
export function ayahList(id) {
  const verified = VERIFIED[id];
  if (verified) {
    return verified.ayahs.map(a => ({
      n: a.n,
      ar: a.ar,
      ur: a.ur || "",
      en: a.en || "",
      /* No verified Saraiki Qur'an translation is bundled; the UI reports
         that and can show the verified Urdu text instead. */
      sr: "",
      global: a.global,
      verified: true
    }));
  }

  const surah = BY_ID[id];
  if (!surah) return [];
  return surah.ayahs.map(a => {
    const tr = AYAH_TRANSLATIONS[`${id}:${a.n}`] || {};
    return {
      n: a.n,
      ar: a.parts.map(p => p.t).join("").trim(),
      ur: a.urdu || "",
      en: tr.en || "",
      sr: tr.sr || "",
      global: surah.offset + a.n - 1,
      verified: false
    };
  });
}

export function surahArabic(id) {
  return ayahList(id).map(a => a.ar).join(" ");
}

export function surahTranslation(id, lang) {
  const key = lang === "en" ? "en" : lang === "sr" ? "sr" : "ur";
  return ayahList(id).map(a => a[key]).filter(Boolean).join(" ");
}

export function surahTranslationAvailable(id, lang) {
  return Boolean(surahTranslation(id, lang));
}

/** One audio clip per ayah, in order, so a surah plays from start to end. */
export function surahClips(id) {
  return ayahList(id).map(a => ({ src: quranUrl(a.global) }));
}

/** Translation plus the language actually shown, so a missing Saraiki
    Qur'an translation can fall back to the verified Urdu text honestly. */
export function ayahTranslationInfo(ayah, lang) {
  const key = lang === "en" ? "en" : lang === "sr" ? "sr" : "ur";
  if (ayah[key]) return { text: ayah[key], lang: key, fallback: false };
  if (key === "sr" && ayah.verified && ayah.ur) {
    return { text: ayah.ur, lang: "ur", fallback: true };
  }
  return { text: "", lang: key, fallback: false };
}

export function ayahTranslation(ayah, lang) {
  return ayahTranslationInfo(ayah, lang).text;
}

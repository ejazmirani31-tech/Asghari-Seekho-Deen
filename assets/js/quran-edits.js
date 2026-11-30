/* Qur'an translation overrides and authorized Urdu translation recordings.
   The Arabic scripture and bundled translations are never modified; an Admin
   override only replaces the displayed translation for one ayah, and audio is
   played only when an owner-supplied recording exists. */

import { mediaUrl } from "./media.js";

export const AUDIO_VOICE = "shamshad";
const MAX_AUDIO_BYTES = 8 * 1024 * 1024;
const AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|wav|webm)(?:[?#]|$)/i;
const AUDIO_MIME = /^audio\//i;

export const ayahKey = (surahNo, ayahNo) => `${Number(surahNo)}:${Number(ayahNo)}`;

export function editsOf(state) {
  const e = state && state.quranEdits;
  if (!e || typeof e !== "object") return { translations: {}, audio: {}, updatedAt: 0 };
  return {
    translations: e.translations && typeof e.translations === "object" ? e.translations : {},
    audio: e.audio && typeof e.audio === "object" ? e.audio : {},
    updatedAt: Number(e.updatedAt) || 0
  };
}

export function translationOverride(state, surahNo, ayahNo, lang) {
  const rec = editsOf(state).translations[ayahKey(surahNo, ayahNo)];
  if (!rec || typeof rec !== "object") return "";
  const value = rec[lang];
  return typeof value === "string" ? value : "";
}

/** The text the reader should show: owner override when present, else the
    verified bundled translation. */
export function translationTextFor(state, surahNo, ayahNo, ayah, edition) {
  if (!edition || !ayah) return "";
  const own = translationOverride(state, surahNo, ayahNo, edition.lang);
  return own || ayah[edition.field] || "";
}

/** A playable, authorized recording. Hidden, unauthorized and empty records
    are treated exactly like "no recording" so the UI never shows a fake player. */
export function audioEntryFor(state, surahNo, ayahNo) {
  const rec = editsOf(state).audio[ayahKey(surahNo, ayahNo)];
  if (!rec || typeof rec !== "object" || rec.visible === false) return null;
  if (rec.authorized === false) return null;
  if (!rec.mediaKey && !rec.url) return null;
  return rec;
}

export function audioCountForSurah(state, surah) {
  if (!surah || !Array.isArray(surah.ayahs)) return 0;
  return surah.ayahs.reduce((n, a) => n + (audioEntryFor(state, surah.no, a.n) ? 1 : 0), 0);
}

export function hasAnyAudio(state) {
  return Object.keys(editsOf(state).audio).length > 0;
}

/** Next ayah (in either direction) inside this surah that has a recording. */
export function nextAudioAyah(state, surah, from, dir = 1) {
  if (!surah || !Array.isArray(surah.ayahs)) return null;
  const step = dir < 0 ? -1 : 1;
  let n = Number(from) + step;
  while (n >= 1 && n <= surah.ayahs.length) {
    if (audioEntryFor(state, surah.no, n)) return n;
    n += step;
  }
  return null;
}

export async function resolveAudioSrc(entry) {
  if (!entry) return "";
  if (entry.mediaKey) {
    const url = await mediaUrl(entry.mediaKey);
    return url || "";
  }
  if (entry.url) return entry.url;
  return "";
}

export function validateAudioUrl(raw) {
  const text = String(raw || "").trim();
  if (!text) return { ok: false, reason: "empty" };
  let url;
  try { url = new URL(text); } catch (e) { return { ok: false, reason: "invalid" }; }
  if (!/^https?:$/.test(url.protocol)) return { ok: false, reason: "protocol" };
  if (!AUDIO_EXT.test(url.pathname)) return { ok: false, reason: "not-audio" };
  return { ok: true, url: url.href };
}

export function validateAudioFile(file) {
  if (!file || !file.size) return { ok: false, reason: "empty" };
  if (file.size > MAX_AUDIO_BYTES) return { ok: false, reason: "size" };
  if (!AUDIO_MIME.test(file.type || "") && !AUDIO_EXT.test(file.name || "")) {
    return { ok: false, reason: "not-audio" };
  }
  return { ok: true };
}

export function audioValidationMessage(reason) {
  if (reason === "empty") return "منتخب فائل خالی ہے — دوبارہ منتخب کریں";
  if (reason === "size") return "فائل 8MB سے بڑی ہے";
  if (reason === "not-audio") return "صرف آڈیو فائل یا آڈیو URL درست ہے (mp3, m4a, wav, ogg)";
  if (reason === "protocol") return "URL صرف http یا https ہو سکتا ہے";
  if (reason === "invalid") return "URL درست نہیں";
  return "آڈیو دستیاب نہیں";
}

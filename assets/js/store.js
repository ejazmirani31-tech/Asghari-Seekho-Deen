/* Tiny observable store backed by localStorage. */

import { PLAYLIST } from "./data.js";
import { islamicDefaults } from "./islamic.js";

const KEY = "asghari-seekho-deen.v2";

function baseState() {
  return {
    onboarded: false,
    lang: "ur",
    access: {
      ownerHash: "",
      ownerSalt: "",
      ownerMobile: "",
      ownerName: "",
      ownerSince: 0,
      users: [],
      pendingMobile: "",
      requests: [],
      activeSession: null,
      log: []
    },
    fiqh: "hanafi",
    user: { name: "", guest: true, signedIn: false, owner: false },
    bookmarks: [
      { id: "fatiha:2", kind: "ayah", surah: "fatiha", ayah: 2, label: "سورۃ الفاتحہ — آیت 2" },
      { id: "dua:travel", kind: "dua", ref: "travel", label: "سفر کی دعا" }
    ],
    wudu: { done: [] },
    salah: {
      step: 0, done: [], media: {}, images: {}, image: "",
      translationAsked: false,
      translation: "unset",
      audioPaused: false,
      lesson: { prayer: "fajr", partId: "", step: 0, done: [], completed: false }
    },
    smart: {
      query: "",
      stage: "idle",
      intent: null,
      lang: "ur",
      fiqhAsked: false,
      translation: "yes",
      onlyArabic: false,
      active: false,
      listening: false,
      voice: false,
      error: ""
    },
    /* Complete Qur'an reader preferences. The Arabic text is never part of
       this state: only the reading position and presentation are saved. */
    quran: {
      asked: false,
      translation: "unset",
      lang: "ur",
      langPinned: false,
      mode: "surahs",
      surah: 1,
      ayah: 1,
      juz: 1,
      lastSurah: 1,
      lastAyah: 1,
      lastReadAt: 0,
      fontArabic: 1,
      fontTranslation: 1,
      playThrough: false
    },
    /* Owner-managed Qur'an translation overrides and authorized Urdu
       translation recordings (metadata only; audio blobs live in IndexedDB). */
    quranEdits: { translations: {}, audio: {}, updatedAt: 0 },
    surah: "fatiha",
    tjRule: null,
    playingAyah: null,
    ayahPaused: false,
    translationAyah: null,
    translationPaused: false,
    translationPlayThrough: false,
    speakingId: null,
    quiz: { index: 0, answers: {}, revealed: false, startedAt: null, finishedAt: null },
    quizHistory: [],
    tasbeeh: {},
    content: { tasbeeh: {} },
    audio: { trackId: "sana", playing: false, elapsed: 0, speed: 1 },
    settings: {
      notifications: false, tajweed: true, autoplay: false, fontScale: 1, theme: "auto", brightness: 100,
      palette: { preset: "noor", primary: "", accent: "", bg: "", surface: "" },
      typography: {
        urdu: "", arabic: "", latin: "", saraiki: "",
        size: 1, textColor: "", headingColor: ""
      }
    },
    tasbeehActive: "",
    saraiki: Object.fromEntries(PLAYLIST.map(t => [t.id, t.saraiki])),
    islamic: { ...islamicDefaults(), media: { asma: {}, prophet: {} } },
    islamicTab: "asma",
    recorder: null,
    tracks: PLAYLIST.map(t => ({ id: t.id, status: "live" })),
    practice: { recording: false, recKey: "", at: 0 },
    reviewFilter: "all",
    duaCat: "سب",
    /* Only real activity is counted here: { "YYYY-MM-DD": actions }. */
    activity: { days: {} }
  };
}

function clone(obj) {
  if (typeof structuredClone === "function") {
    try { return structuredClone(obj); } catch (e) { /* fall through */ }
  }
  return JSON.parse(JSON.stringify(obj));
}

function merge(base, saved) {
  if (!saved || typeof saved !== "object") return base;
  const out = Array.isArray(base) ? saved : { ...base };
  if (Array.isArray(base) || Array.isArray(saved)) return saved;
  for (const k of Object.keys(saved)) {
    const b = base[k];
    const s = saved[k];
    out[k] = b && typeof b === "object" && !Array.isArray(b) && s && typeof s === "object" && !Array.isArray(s)
      ? merge(b, s)
      : s;
  }
  return out;
}

/* A half-finished quiz older than a couple of hours is not resumed: the timer
   would show a nonsense multi-day duration. */
function sanitize(state) {
  const q = state.quiz;
  if (q && q.startedAt && !q.finishedAt && Date.now() - Number(q.startedAt) > 2 * 60 * 60 * 1000) {
    state.quiz = { index: 0, answers: {}, revealed: false, startedAt: null, finishedAt: null };
  }
  if (state.settings && state.settings.notifications && state.settings.notifyDay == null) {
    state.settings.notifyDay = "";
  }
  return state;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return baseState();
    return sanitize(merge(baseState(), JSON.parse(raw)));
  } catch (e) {
    return baseState();
  }
}

let state = load();
const listeners = new Set();

export function get() {
  return state;
}

export function update(mutator, opts = {}) {
  const draft = clone(state);
  mutator(draft);
  state = draft;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  if (!opts.silent) listeners.forEach(fn => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function resetStore() {
  state = baseState();
  try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  listeners.forEach(fn => fn(state));
}

/* ---------------- real activity ---------------- */

export function dayKey(ts = Date.now()) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Mutates a draft: records one or more completed actions for today. */
export function markActivity(draft, n = 1) {
  if (!draft.activity || typeof draft.activity !== "object") draft.activity = { days: {} };
  if (!draft.activity.days || typeof draft.activity.days !== "object") draft.activity.days = {};
  const key = dayKey();
  draft.activity.days[key] = (Number(draft.activity.days[key]) || 0) + n;
  draft.activity.lastAt = Date.now();
}

/** Streak, today's count and the last seven days — all from recorded activity. */
export function activitySummary(days = state.activity && state.activity.days) {
  const map = days || {};
  const one = 86400000;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const keyAt = (offset) => dayKey(today.getTime() - offset * one);
  const todayCount = Number(map[keyAt(0)]) || 0;
  let streak = 0;
  let offset = todayCount > 0 ? 0 : 1;
  while ((Number(map[keyAt(offset)]) || 0) > 0 && offset < 3650) {
    streak += 1;
    offset += 1;
  }
  const week = Array.from({ length: 7 }, (_, i) => {
    const back = 6 - i;
    const date = new Date(today.getTime() - back * one);
    let label = "";
    try {
      label = new Intl.DateTimeFormat("ur-PK", { weekday: "short" }).format(date);
    } catch (e) { label = String(date.getDay()); }
    return { key: keyAt(back), label, count: Number(map[keyAt(back)]) || 0 };
  });
  const weekTotal = week.reduce((n, d) => n + d.count, 0);
  const total = Object.values(map).reduce((n, v) => n + (Number(v) || 0), 0);
  return { todayCount, streak, week, weekTotal, total, days: Object.keys(map).length };
}

export function isBookmarked(id) {
  return state.bookmarks.some(b => b.id === id);
}

export function toggleBookmark(entry, opts = {}) {
  let added = false;
  update(s => {
    const i = s.bookmarks.findIndex(b => b.id === entry.id);
    if (i >= 0) s.bookmarks.splice(i, 1);
    else { s.bookmarks.unshift(entry); added = true; }
  }, opts);
  return added;
}

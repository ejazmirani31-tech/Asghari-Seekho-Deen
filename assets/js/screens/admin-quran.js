/* Owner-only editor for the Qur'an section.
   - Translation text overrides (Urdu / English) — the Arabic never changes.
   - Authorized Urdu translation recordings (Shamshad) per ayah: upload a file,
     add an audio URL, replace, hide from users or delete.
   - Changes are staged and written only by "Save Changes"; the saved data lives
     in the app database (localStorage + IndexedDB) and survives refresh and
     logout on this device. */

import { icon } from "../icons.js";
import { appbar, esc, toast } from "../ui.js";
import { get, update } from "../store.js";
import { ownerUnlocked } from "../access.js";
import { surahAt, ayahAt, TRANSLATION_OPTIONS } from "../quran-data.js";
import {
  editsOf, ayahKey, audioEntryFor, translationOverride,
  validateAudioUrl, validateAudioFile, audioValidationMessage,
  resolveAudioSrc, AUDIO_VOICE
} from "../quran-edits.js";
import { putMedia, deleteMedia } from "../media.js";
import { playAudioUrl, stopVoice } from "../voice.js";

const PAGE_SIZE = 10;
const KEY = "asghari-seekho-deen.v2";

let draft = null;          // { translations, audio }
let dirty = false;
let saving = false;
let authorized = false;
let currentSurah = 1;
let currentPage = 0;
let editLang = "ur";
let previewKey = "";
let pendingNewMedia = new Set();
let bulkText = "";
let importNote = "";
let uploadedNote = "";

const clone = obj => {
  if (typeof structuredClone === "function") {
    try { return structuredClone(obj); } catch (e) { /* fall through */ }
  }
  return JSON.parse(JSON.stringify(obj));
};

function snapshot() {
  const e = editsOf(get());
  return {
    translations: clone(e.translations),
    audio: clone(e.audio)
  };
}

function ensureDraft() {
  if (!draft) draft = snapshot();
  return draft;
}

function rerender() {
  /* The store is the app's render trigger; writing the same state re-mounts
     the screen without persisting any staged change. */
  update(() => {});
}

function markDirty() {
  dirty = true;
  paintStatus();
}

function paintStatus() {
  const el = document.querySelector("[data-qd-status]");
  if (!el) return;
  if (saving) {
    el.textContent = "محفوظ ہو رہا ہے…";
    el.className = "qadmin-status is-saving";
    return;
  }
  el.textContent = dirty ? "غیر محفوظ تبدیلیاں — Save Changes دبائیں" : "تمام تبدیلیاں محفوظ ہیں";
  el.className = `qadmin-status ${dirty ? "is-dirty" : "is-saved"}`;
  document.querySelectorAll("[data-qd-save]").forEach(b => { b.disabled = saving; });
}

function entryOf(key) {
  const e = ensureDraft().audio[key];
  if (!e || typeof e !== "object") return null;
  return e;
}

function hasSource(entry) {
  return Boolean(entry && (entry.mediaKey || entry.url));
}

function statusText(entry) {
  if (!hasSource(entry)) return "آڈیو دستیاب نہیں";
  if (entry.visible === false) return "صارفین کے لیے چھپا ہوا";
  return entry.mediaKey ? "اپ لوڈ شدہ مجاز ریکارڈنگ" : "آڈیو URL محفوظ";
}

function audioCount(edits = ensureDraft()) {
  return Object.values(edits.audio).filter(e => e && (e.mediaKey || e.url)).length;
}

function translationCount(edits = ensureDraft()) {
  return Object.values(edits.translations).filter(e => e && (e.ur || e.en)).length;
}

/* ---------- staged editing ---------- */

function setTranslation(key, lang, value) {
  const text = String(value || "").trim();
  const rec = { ...(ensureDraft().translations[key] || {}) };
  if (text) rec[lang] = text;
  else delete rec[lang];
  rec.updatedAt = Date.now();
  if (rec.ur || rec.en) ensureDraft().translations[key] = rec;
  else delete ensureDraft().translations[key];
  markDirty();
}

function resetTranslation(key) {
  const rec = ensureDraft().translations[key];
  if (!rec) return;
  delete ensureDraft().translations[key];
  markDirty();
  rerender();
  toast("اصل ترجمہ بحال — Save Changes دبائیں");
}

function setAudioUrl(key, raw) {
  if (!authorized) return toast("پہلے مجاز شمشاد ریکارڈنگ کی تصدیق کریں");
  const text = String(raw || "").trim();
  if (!text) {
    const entry = entryOf(key);
    if (entry && entry.mediaKey) {
      ensureDraft().audio[key] = { ...entry, url: "", updatedAt: Date.now() };
      markDirty();
      toast("URL ہٹا دیا — اپ لوڈ شدہ فائل برقرار ہے");
    } else {
      removeAudio(key, true);
    }
    return;
  }
  const check = validateAudioUrl(text);
  if (!check.ok) return toast(audioValidationMessage(check.reason));
  ensureDraft().audio[key] = {
    ...(entryOf(key) || {}),
    url: check.url,
    voice: AUDIO_VOICE,
    authorized: true,
    visible: entryOf(key)?.visible !== false,
    updatedAt: Date.now()
  };
  markDirty();
  rerender();
  toast("URL تیار — Save Changes دبائیں");
}

async function uploadAudio(key, file) {
  if (!authorized) return toast("پہلے مجاز شمشاد ریکارڈنگ کی تصدیق کریں");
  const check = validateAudioFile(file);
  if (!check.ok) return toast(audioValidationMessage(check.reason));

  const mediaKey = `quran-tr-${key.replace(":", "-")}-${Date.now()}`;
  const row = document.querySelector(`[data-qd-row="${key}"]`);
  if (row) row.classList.add("is-busy");
  if (row) row.dataset.busy = "اپ لوڈ ہو رہا ہے…";
  try {
    await putMedia(mediaKey, file);
  } catch (e) {
    if (row) row.classList.remove("is-busy");
    return toast("آڈیو محفوظ نہیں ہو سکی — اسٹوریج دستیاب نہیں");
  }
  const prev = entryOf(key);
  if (prev && prev.mediaKey && pendingNewMedia.has(prev.mediaKey)) {
    deleteMedia(prev.mediaKey);
    pendingNewMedia.delete(prev.mediaKey);
  }
  pendingNewMedia.add(mediaKey);
  ensureDraft().audio[key] = {
    ...(prev || {}),
    mediaKey,
    url: "",
    voice: AUDIO_VOICE,
    authorized: true,
    visible: prev ? prev.visible !== false : true,
    updatedAt: Date.now()
  };
  uploadedNote = `${key} کی آڈیو اپ لوڈ ہو گئی — Save Changes دبائیں`;
  markDirty();
  rerender();
  toast("آڈیو اپ لوڈ ہو گئی — Save Changes دبائیں");
}

function removeAudio(key, silent = false) {
  const entry = entryOf(key);
  if (!entry) return;
  if (!silent && !window.confirm("اس آیت کی اردو ترجمہ آڈیو حذف کریں؟")) return;
  if (entry.mediaKey && pendingNewMedia.has(entry.mediaKey)) {
    deleteMedia(entry.mediaKey);
    pendingNewMedia.delete(entry.mediaKey);
  }
  delete ensureDraft().audio[key];
  markDirty();
  rerender();
  toast(silent ? "آڈیو ہٹا دی گئی" : "آڈیو حذف کے لیے تیار — Save Changes دبائیں");
}

function toggleAudioVisibility(key) {
  const entry = entryOf(key);
  if (!entry) return;
  ensureDraft().audio[key] = { ...entry, visible: entry.visible === false, updatedAt: Date.now() };
  markDirty();
  rerender();
}

function importAudio() {
  if (!authorized) return toast("پہلے مجاز شمشاد ریکارڈنگ کی تصدیق کریں");
  let parsed;
  try { parsed = JSON.parse(bulkText); } catch (e) { return toast("JSON درست نہیں — نقشہ ایسا ہو: {\"1:1\":\"https://…mp3\"}"); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return toast("JSON میں سورت:آیت کا نقشہ درکار ہے");

  let added = 0;
  let invalid = 0;
  for (const [key, value] of Object.entries(parsed)) {
    const match = /^(\d{1,3}):(\d{1,3})$/.exec(String(key).trim());
    if (!match || !ayahAt(Number(match[1]), Number(match[2]))) { invalid += 1; continue; }
    const check = validateAudioUrl(value);
    if (!check.ok) { invalid += 1; continue; }
    ensureDraft().audio[`${Number(match[1])}:${Number(match[2])}`] = {
      ...(entryOf(key) || {}),
      url: check.url,
      voice: AUDIO_VOICE,
      authorized: true,
      visible: true,
      updatedAt: Date.now()
    };
    added += 1;
  }
  if (!added) {
    importNote = "کوئی درست اندراج نہیں ملا — URL اور آیت نمبر چیک کریں";
    rerender();
    return toast(importNote);
  }
  importNote = `${added} آڈیو URLs تیار${invalid ? ` · ${invalid} مسترد` : ""} — Save Changes دبائیں`;
  markDirty();
  rerender();
  toast(importNote);
}

async function saveChanges() {
  if (!ownerUnlocked()) return toast("صرف مالک تبدیلیاں محفوظ کر سکتا ہے");
  if (saving) return;
  const edits = ensureDraft();

  const translations = {};
  for (const [key, rec] of Object.entries(edits.translations)) {
    const ur = String(rec && rec.ur || "").trim();
    const en = String(rec && rec.en || "").trim();
    if (!ur && !en) continue;
    translations[key] = { ...(ur ? { ur } : {}), ...(en ? { en } : {}), updatedAt: Number(rec.updatedAt) || Date.now() };
  }

  const audio = {};
  for (const [key, rec] of Object.entries(edits.audio)) {
    if (!rec || (!rec.mediaKey && !rec.url)) continue;
    if (rec.authorized !== true) {
      toast("ہر آڈیو کے لیے مجاز شمشاد ریکارڈنگ کی تصدیق ضروری ہے");
      return;
    }
    audio[key] = {
      ...(rec.url ? { url: rec.url } : {}),
      ...(rec.mediaKey ? { mediaKey: rec.mediaKey } : {}),
      voice: AUDIO_VOICE,
      authorized: true,
      visible: rec.visible !== false,
      updatedAt: Number(rec.updatedAt) || Date.now()
    };
  }

  saving = true;
  paintStatus();
  const stamp = Date.now();
  const before = editsOf(get()).audio;

  try {
    update(s => {
      s.quranEdits = { translations, audio, updatedAt: stamp };
    });

    /* Verify the app database really accepted the write (quota/private mode
       failures must not look like success). */
    const raw = localStorage.getItem(KEY);
    const saved = raw && JSON.parse(raw).quranEdits;
    if (!saved || Number(saved.updatedAt) !== stamp) throw new Error("not persisted");

    const obsolete = new Set(pendingNewMedia);
    pendingNewMedia.clear();
    Object.values(before).forEach(rec => {
      if (rec && rec.mediaKey && !Object.values(audio).some(a => a.mediaKey === rec.mediaKey)) obsolete.add(rec.mediaKey);
    });
    Object.values(audio).forEach(a => obsolete.delete(a.mediaKey));
    await Promise.allSettled([...obsolete].map(key => deleteMedia(key)));

    saving = false;
    dirty = false;
    draft = snapshot();
    importNote = "";
    uploadedNote = "";
    toast("تبدیلیاں محفوظ ہو گئیں — صارفین کو فوراً نظر آئیں گی");
    rerender();
  } catch (e) {
    console.error("Quran admin save failed", e);
    saving = false;
    paintStatus();
    toast("محفوظ نہیں ہو سکا — اسٹوریج کی جگہ یا اجازت چیک کریں");
  }
}

function discardChanges() {
  if (!ownerUnlocked()) return;
  if (dirty && !window.confirm("غیر محفوظ تبدیلیاں ضائع کریں؟")) return;
  pendingNewMedia.forEach(key => deleteMedia(key));
  pendingNewMedia = new Set();
  draft = snapshot();
  dirty = false;
  importNote = "";
  uploadedNote = "";
  rerender();
  toast("تبدیلیاں منسوخ — محفوظ مواد برقرار ہے");
}

async function previewAudio(key, btn) {
  const entry = entryOf(key);
  if (!hasSource(entry)) return toast("اس آیت کی ترجمہ آڈیو دستیاب نہیں");
  if (previewKey === key) {
    stopVoice();
    previewKey = "";
    if (btn) btn.innerHTML = `${icon("play", "ic--sm")} سنیں`;
    return;
  }
  const src = await resolveAudioSrc(entry);
  if (!src) return toast("آڈیو ذریعہ نہیں ملا — فائل یا URL دوبارہ محفوظ کریں");
  previewKey = key;
  if (btn) btn.innerHTML = `${icon("stop", "ic--sm")} روکیں`;
  playAudioUrl(src, {
    onEnd: () => { previewKey = ""; if (btn && btn.isConnected) btn.innerHTML = `${icon("play", "ic--sm")} سنیں`; },
    onError: () => {
      previewKey = "";
      if (btn && btn.isConnected) btn.innerHTML = `${icon("play", "ic--sm")} سنیں`;
      toast("آڈیو نہیں چل سکی — URL یا فائل چیک کریں");
    }
  });
}

/* ---------- view ---------- */

function lockView() {
  return {
    title: "قرآن — صرف مالک",
    html: `
      ${appbar({ title: "قرآن ترجمہ و آڈیو", sub: "Owner only", back: true })}
      <section class="lock-panel">
        <span class="lock-panel__ring" aria-hidden="true">${icon("lock", "ic--lg")}</span>
        <h1 class="lock-panel__title">یہ صفحہ صرف سپر ایڈمن کے لیے ہے</h1>
        <p class="lock-panel__text">قرآن کا ترجمہ یا مجاز ترجمہ آڈیو صرف مالک تبدیل کر سکتا ہے۔ عام صارفین صرف پڑھ اور سن سکتے ہیں۔</p>
        <button type="button" class="btn btn--primary btn--block" data-action="go" data-to="/auth">${icon("shield")} مالک کے طور پر لاگ اِن</button>
      </section>
    `
  };
}

function rowHtml(surah, ayah) {
  const key = ayahKey(surah.no, ayah.n);
  const rec = entryOf(key);
  const override = ensureDraft().translations[key] || {};
  const edition = TRANSLATION_OPTIONS[editLang];
  const original = ayah[edition.field] || "";
  const value = editLang in override ? override[editLang] : original;
  const changed = Boolean(override[editLang]);
  const has = hasSource(rec);
  const hidden = rec && rec.visible === false;

  return `<article class="qadmin-ayah ${has ? "has-audio" : ""} ${hidden ? "is-hidden-audio" : ""}" data-qd-row="${key}">
    <div class="qadmin-ayah__head">
      <span class="ayah-medallion">${ayah.n}</span>
      <div class="grow">
        <div class="qadmin-ayah__title">آیت ${ayah.n} · ${esc(edition.label)} ترجمہ ${changed ? `<span class="qadmin-badge">ترمیم شدہ</span>` : ""}</div>
        <div class="qadmin-ayah__sub">${esc(surah.englishName)} · ${key}</div>
      </div>
      <span class="qadmin-audio-state ${has ? (hidden ? "is-hidden" : "is-ready") : "is-missing"}">
        ${has ? (hidden ? "چھپا ہوا" : "آڈیو موجود") : "آڈیو نہیں"}
      </span>
    </div>

    <p class="qadmin-ayah__ar" dir="rtl" lang="ar">${esc(ayah.ar)}</p>

    <label class="admin-field">
      <span class="admin-field__lbl">${esc(edition.label)} ترجمہ — ترمیم</span>
      <textarea class="admin-input" rows="3" data-qd-tr="${key}" data-lang="${editLang}">${esc(value)}</textarea>
    </label>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">
      ${changed ? `<button type="button" class="btn btn--ghost btn--tiny" data-qd-reset="${key}">${icon("refresh", "ic--sm")} اصل ترجمہ بحال</button>` : ""}
      <span class="t-xs muted">اصل: ${esc(original)}</span>
    </div>

    <div class="qadmin-audio">
      <div class="qadmin-audio__head">
        <span class="qadmin-audio__title">${icon("headphones", "ic--sm")} اردو ترجمہ آڈیو — شمشاد (مجاز)</span>
        <span class="tag ${has ? (hidden ? "tag--mute" : "") : ""}">${statusText(rec)}</span>
      </div>

      <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">
        <label class="btn btn--soft btn--tiny qadmin-file">
          ${icon("upload", "ic--sm")} ${has && rec.mediaKey ? "فائل تبدیل کریں" : "آڈیو اپ لوڈ کریں"}
          <input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm" data-qd-file="${key}" />
        </label>
        ${has ? `<button type="button" class="btn btn--ghost btn--tiny" data-qd-preview="${key}">${icon("play", "ic--sm")} سنیں</button>` : ""}
        ${has ? `<button type="button" class="btn btn--ghost btn--tiny" data-qd-visible="${key}">${icon("eye", "ic--sm")} ${hidden ? "دکھائیں" : "چھپائیں"}</button>` : ""}
        ${has ? `<button type="button" class="btn btn--ghost btn--tiny" data-qd-del="${key}">${icon("trash", "ic--sm")} حذف</button>` : ""}
      </div>

      <div class="qadmin-url">
        <input class="admin-input" type="url" inputmode="url" dir="ltr" placeholder="https://example.com/1-1.mp3"
          value="${esc(rec && rec.url || "")}" data-qd-url="${key}" aria-label="آڈیو URL" />
        <button type="button" class="btn btn--ghost btn--tiny" data-qd-url-save="${key}">URL محفوظ کریں</button>
      </div>
      <p class="t-xs muted">صرف مجاز شمشاد ریکارڈنگ کا URL درج کریں۔ فائل اسی آلے کے محفوظ اسٹور میں جاتی ہے؛ URL انٹرنیٹ سے چلتا ہے۔</p>
      ${has ? `<p class="qadmin-src latin" dir="ltr">${esc(rec.mediaKey ? "local upload: " + rec.mediaKey : rec.url)}</p>` : ""}
    </div>
  </article>`;
}

export function adminQuran() {
  if (!ownerUnlocked()) return lockView();
  ensureDraft();
  const surah = surahAt(currentSurah) || surahAt(1);
  if (!surah) return { title: "قرآن — ایڈمن", html: `${appbar({ title: "قرآن — ایڈمن", back: true })}<p class="t-sm muted">قرآن ڈیٹا لوڈ نہیں ہوا۔</p>` };
  const pages = Math.max(1, Math.ceil(surah.ayahs.length / PAGE_SIZE));
  currentPage = Math.max(0, Math.min(currentPage, pages - 1));
  const slice = surah.ayahs.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE);
  const edits = ensureDraft();
  const updated = Number(editsOf(get()).updatedAt) || 0;
  const savedAt = updated ? new Date(updated).toLocaleString("ur-PK") : "ابھی کچھ محفوظ نہیں";
  const audioTotal = audioCount(edits);

  return {
    title: "قرآن ترجمہ و آڈیو — ایڈمن",
    html: `
      ${appbar({
        title: "قرآن — ترجمہ و مجاز آڈیو",
        sub: "Super Admin · Shamshad recordings",
        back: true,
        right: `<div class="row" style="gap:6px">
          <span class="badge badge--good">مالک</span>
          <button type="button" class="btn btn--ghost btn--tiny" data-action="owner-lock" aria-label="ایڈمن پینل سے لاگ آؤٹ کریں">
            ${icon("lock", "ic--sm")} لاگ آؤٹ
          </button>
        </div>`
      })}

      <div class="glass glass--slate hero qadmin-hero">
        <div class="row row--between row--top">
          <div class="grow">
            <div class="eyebrow latin">Qur'an translation & authorized audio</div>
            <div class="t-lg ur-ui" style="margin-top:2px">ترجمہ تدوین اور شمشاد آڈیو</div>
            <p class="ur muted" style="font-size:11px;margin-top:3px">عربی متن کبھی تبدیل نہیں ہوتا۔ ترجمہ اور آڈیو محفوظ اسٹور میں جاتے ہیں؛ صارفین کو فوراً نظر آتے ہیں۔</p>
          </div>
          <span class="orb orb--lg orb--slate" aria-hidden="true">${icon("quran")}</span>
        </div>
        <div class="grid2" style="margin-top:12px">
          <div class="stat"><span class="stat__v num">${translationCount(edits)}</span><span class="stat__k">ترجمہ ترامیم</span></div>
          <div class="stat"><span class="stat__v num">${audioTotal}</span><span class="stat__k">مجاز آڈیو</span></div>
          <div class="stat"><span class="stat__v stat__v--ic ${get().quranEdits ? "is-ok" : ""}">${get().quranEdits ? icon("check", "ic--sm") : "—"}</span><span class="stat__k">محفوظ حالت</span></div>
          <div class="stat"><span class="stat__v" style="font-size:11px">${esc(savedAt)}</span><span class="stat__k">آخری محفوظ</span></div>
        </div>
      </div>

      <div class="glass card qadmin-savebar">
        <div class="row row--between" style="gap:8px;flex-wrap:wrap">
          <span class="qadmin-status ${dirty ? "is-dirty" : "is-saved"}" data-qd-status>${saving ? "محفوظ ہو رہا ہے…" : dirty ? "غیر محفوظ تبدیلیاں — Save Changes دبائیں" : "تمام تبدیلیاں محفوظ ہیں"}</span>
          <div class="row" style="gap:6px">
            <button type="button" class="btn btn--ghost btn--tiny" data-qd-discard>منسوخ</button>
            <button type="button" class="btn btn--primary btn--tiny" data-qd-save ${saving ? "disabled" : ""}>${icon("check", "ic--sm")} Save Changes</button>
          </div>
        </div>
      </div>

      <section class="glass card qadmin-picker">
        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end">
          <label class="admin-field grow" style="min-width:180px">
            <span class="admin-field__lbl">سورت منتخب کریں</span>
            <select class="admin-input" data-qd-surah>
              ${Array.from({ length: 114 }, (_, i) => {
                const n = i + 1;
                const s = surahAt(n);
                return `<option value="${n}" ${n === surah.no ? "selected" : ""}>${n}. ${esc(s ? s.englishName : "")} — ${esc(s ? String(s.name).replace(/^سُورَةُ\s*/, "") : "")}</option>`;
              }).join("")}
            </select>
          </label>
          <div class="seg qadmin-lang" role="tablist" aria-label="ترجمہ زبان">
            <button type="button" role="tab" aria-selected="${editLang === "ur"}" class="seg__btn ${editLang === "ur" ? "is-active" : ""}" data-qd-lang="ur">اردو</button>
            <button type="button" role="tab" aria-selected="${editLang === "en"}" class="seg__btn ${editLang === "en" ? "is-active" : ""}" data-qd-lang="en">English</button>
          </div>
        </div>
        <div class="row row--between" style="margin-top:10px;align-items:center;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn--ghost btn--tiny" data-qd-page="-1" ${currentPage === 0 ? "disabled" : ""}>${icon("arrowRight", "ic--sm")} پچھلی</button>
          <span class="t-xs muted">آیات ${currentPage * PAGE_SIZE + 1}–${Math.min(surah.ayahs.length, (currentPage + 1) * PAGE_SIZE)} / ${surah.ayahs.length}</span>
          <button type="button" class="btn btn--ghost btn--tiny" data-qd-page="1" ${currentPage >= pages - 1 ? "disabled" : ""}>اگلی ${icon("arrowLeft", "ic--sm")}</button>
        </div>
      </section>

      <section class="glass card qadmin-bulk">
        <div class="t-md ur-ui">${icon("link", "ic--sm")} بہت سی آیات کے آڈیو URLs ایک ساتھ</div>
        <p class="t-xs muted" style="line-height:1.9">نقشہ JSON میں چسپاں کریں، مثلاً <span class="latin" dir="ltr">{"1:1":"https://…/001001.mp3"}</span>۔ صرف مجاز شمشاد ریکارڈنگ کے URLs۔</p>
        <label class="admin-field">
          <span class="admin-field__lbl">آڈیو URL نقشہ</span>
          <textarea class="admin-input" rows="3" dir="ltr" data-qd-bulk placeholder='{"1:1":"https://example.com/1-1.mp3"}'>${esc(bulkText)}</textarea>
        </label>
        <div class="row row--between" style="gap:8px;flex-wrap:wrap">
          <label class="qadmin-check">
            <input type="checkbox" data-qd-authorize ${authorized ? "checked" : ""} />
            <span>میں تصدیق کرتا ہوں کہ اپ لوڈ/درج آڈیو <b>مجاز شمشاد</b> ریکارڈنگ ہے۔</span>
          </label>
          <button type="button" class="btn btn--soft btn--tiny" data-qd-import>${icon("upload", "ic--sm")} URLs شامل کریں</button>
        </div>
        ${importNote ? `<p class="qadmin-note">${esc(importNote)}</p>` : ""}
      </section>

      ${slice.map(a => rowHtml(surah, a)).join("")}

      <div class="glass card qadmin-savebar" style="margin-top:12px">
        <div class="row row--between" style="gap:8px;flex-wrap:wrap">
          <span class="t-xs muted">عربی متن محفوظ ہے · ترجمہ ${esc(TRANSLATION_OPTIONS[editLang].translator)}</span>
          <div class="row" style="gap:6px">
            <button type="button" class="btn btn--ghost btn--tiny" data-qd-discard>منسوخ</button>
            <button type="button" class="btn btn--primary btn--tiny" data-qd-save ${saving ? "disabled" : ""}>${icon("check", "ic--sm")} سنبھالیں / Save</button>
          </div>
        </div>
      </div>

      <section class="glass card qadmin-appearance">
        <div class="row row--between" style="gap:8px;flex-wrap:wrap">
          <div class="grow">
            <div class="t-md ur-ui">${icon("sliders", "ic--sm")} قارئین کے لیے سائز، رنگ اور زبان</div>
            <p class="t-xs muted" style="line-height:1.9">عربی/ترجمہ فونٹ سائز، متن و سرخی کے رنگ، تھیم اور رابطہ زبان وہیں سے محفوظ ہوتے ہیں۔</p>
          </div>
          <button type="button" class="btn btn--soft btn--tiny" data-action="go" data-to="/settings">ترتیبات کھولیں ${icon("chevron")}</button>
        </div>
      </section>

      <p class="t-xs muted ur" style="font-size:10.5px;line-height:2;margin-top:12px">
        محفوظ کردہ ترجمہ/آڈیو اسی آلے کے ایپ ڈیٹا بیس (localStorage + IndexedDB) میں رہتا ہے، ری فریش، لاگ آؤٹ اور ایپ بند کرنے کے بعد بھی۔ دوسرے آلے پر منتقلی کے لیے ہر آلے پر الگ محفوظ کرنا ہوگا۔
      </p>
      <p class="t-xs muted ur" style="font-size:10.5px;line-height:2;margin-top:4px">
        نوٹ: عربی قرآن اور اصل ترجمہ فائلیں تبدیل نہیں ہوتیں؛ یہ ترامیم اوپر کی اوور رائیڈ ہیں اور کسی بھی وقت اصل پر واپس کی جا سکتی ہیں۔
      </p>
    `,
    mount(root) {
      const select = root.querySelector("[data-qd-surah]");
      if (select) {
        select.addEventListener("change", () => {
          if (dirty && !window.confirm("غیر محفوظ تبدیلیاں ضائع کر کے دوسری سورت کھولیں؟")) {
            select.value = String(currentSurah);
            return;
          }
          if (dirty) discardChanges();
          currentSurah = Number(select.value) || 1;
          currentPage = 0;
          rerender();
        });
      }

      root.querySelectorAll("[data-qd-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
          editLang = btn.dataset.qdLang === "en" ? "en" : "ur";
          rerender();
        });
      });

      root.querySelectorAll("[data-qd-page]").forEach(btn => {
        btn.addEventListener("click", () => {
          currentPage += Number(btn.dataset.qdPage) || 0;
          rerender();
        });
      });

      root.querySelectorAll("[data-qd-save]").forEach(btn => {
        btn.addEventListener("click", saveChanges);
      });

      root.querySelectorAll("[data-qd-discard]").forEach(btn => {
        btn.addEventListener("click", discardChanges);
      });

      root.querySelectorAll("[data-qd-tr]").forEach(area => {
        area.addEventListener("input", () => setTranslation(area.dataset.qdTr, area.dataset.lang, area.value));
      });

      root.querySelectorAll("[data-qd-reset]").forEach(btn => {
        btn.addEventListener("click", () => resetTranslation(btn.dataset.qdReset));
      });

      root.querySelectorAll("[data-qd-file]").forEach(input => {
        input.addEventListener("change", () => {
          const file = input.files && input.files[0];
          input.value = "";
          if (file) uploadAudio(input.dataset.qdFile, file);
        });
      });

      root.querySelectorAll("[data-qd-url]").forEach(input => {
        input.addEventListener("change", () => setAudioUrl(input.dataset.qdUrl, input.value));
      });
      root.querySelectorAll("[data-qd-url-save]").forEach(btn => {
        btn.addEventListener("click", () => {
          const input = root.querySelector(`[data-qd-url="${btn.dataset.qdUrlSave}"]`);
          setAudioUrl(btn.dataset.qdUrlSave, input ? input.value : "");
        });
      });

      root.querySelectorAll("[data-qd-preview]").forEach(btn => {
        btn.addEventListener("click", () => previewAudio(btn.dataset.qdPreview, btn));
      });

      root.querySelectorAll("[data-qd-visible]").forEach(btn => {
        btn.addEventListener("click", () => toggleAudioVisibility(btn.dataset.qdVisible));
      });

      root.querySelectorAll("[data-qd-del]").forEach(btn => {
        btn.addEventListener("click", () => removeAudio(btn.dataset.qdDel));
      });

      const bulk = root.querySelector("[data-qd-bulk]");
      if (bulk) bulk.addEventListener("input", () => { bulkText = bulk.value; });

      const auth = root.querySelector("[data-qd-authorize]");
      if (auth) auth.addEventListener("change", () => { authorized = auth.checked; });

      const importBtn = root.querySelector("[data-qd-import]");
      if (importBtn) importBtn.addEventListener("click", importAudio);

      paintStatus();
    }
  };
}

export function quranAdminHasUnsaved() {
  return dirty && ownerUnlocked();
}

/* Closing the tab with staged edits asks first, so the owner cannot lose a
   surah of work by an accidental browser close. */
if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", (event) => {
    if (!quranAdminHasUnsaved()) return;
    event.preventDefault();
    event.returnValue = "";
  });
}

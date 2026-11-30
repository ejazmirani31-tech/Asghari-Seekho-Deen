/* Media store for Admin recordings and replacement Namaz images.
   Blobs live in IndexedDB so localStorage stays small; app state keeps only
   the media key, and screens resolve the blob to an object URL. */

const DB_NAME = "asghari-media";
const STORE = "files";

const URL_MAP = new Map();
let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "key" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("IndexedDB failed"));
  });
  return dbPromise;
}

export async function putMedia(key, blob) {
  if (!key || !blob) throw new Error("empty media");
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put({ key, blob, type: blob.type || "", at: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error("media write failed"));
  });
  const cached = URL_MAP.get(key);
  if (cached) {
    URL.revokeObjectURL(cached);
    URL_MAP.delete(key);
  }
}

export async function getMedia(key) {
  if (!key) return null;
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const req = tx.objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("media read failed"));
    });
  } catch (e) {
    return null;
  }
}

export async function mediaUrl(key) {
  if (!key) return "";
  if (URL_MAP.has(key)) return URL_MAP.get(key);
  const rec = await getMedia(key);
  if (!rec || !rec.blob) return "";
  const url = URL.createObjectURL(rec.blob);
  URL_MAP.set(key, url);
  return url;
}

export async function deleteMedia(key) {
  if (!key) return;
  const cached = URL_MAP.get(key);
  if (cached) {
    URL.revokeObjectURL(cached);
    URL_MAP.delete(key);
  }
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (e) { /* already gone */ }
}

/* Shrink a picked photo before saving so the app stays fast on phones. */
export async function compressImage(file, maxSide = 900, quality = 0.82) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("image read failed"));
    reader.readAsDataURL(file);
  });

  const img = await new Promise((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("image decode failed"));
    el.src = dataUrl;
  });

  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
  canvas.height = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unavailable");
  ctx.fillStyle = "#f5f7f2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise(resolve => canvas.toBlob(b => resolve(b), "image/jpeg", quality));
  if (!blob) throw new Error("image encode failed");
  return blob;
}

/* Replace <img data-media="key"> and <audio data-media-audio="key"> sources
   once their locally stored blob URLs are ready. */
export function hydrateMedia(root = document) {
  root.querySelectorAll("img[data-media]").forEach(img => {
    const key = img.getAttribute("data-media");
    if (!key || img.dataset.mediaLoaded === key) return;
    img.dataset.mediaLoaded = key;
    mediaUrl(key).then(url => {
      if (url && img.isConnected) img.src = url;
    });
  });
  root.querySelectorAll("audio[data-media-audio]").forEach(audio => {
    const key = audio.getAttribute("data-media-audio");
    if (!key || audio.dataset.mediaLoaded === key) return;
    audio.dataset.mediaLoaded = key;
    mediaUrl(key).then(url => {
      if (url && audio.isConnected) audio.src = url;
    });
  });
}

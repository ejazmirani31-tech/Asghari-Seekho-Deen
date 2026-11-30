/* Owner-controlled access for the local app.
   The owner sets a passcode; everyone else registers with name, father's name,
   mobile and a password. Registrations stay pending until the owner approves
   them in the admin panel; only approved accounts can log in.
   Passwords are stored as salted PBKDF2-SHA256 hashes (never plain text).
   Everything stays on this device (localStorage) — a local lock, not a server. */

import { get, update } from "./store.js";

const SALT = "asghari-seekho-deen:owner:v1";
const OWNER_MS = 2 * 60 * 60 * 1000; // an owner unlock lasts two hours
const PBKDF2_ROUNDS = 150000;

function toHex(bytes) {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, "0")).join("");
}

/* Password input is normalised so one password keeps working whether its digits
   arrived as ASCII or as Urdu/Arabic-Indic numerals (common on mobile keyboards)
   and whether it was typed with a stray leading/trailing space. */
function normalizePassword(value) {
  let text = String(value == null ? "" : value);
  try { text = text.normalize("NFKC"); } catch (e) { /* older engines */ }
  return text.trim().replace(/[\u0660-\u0669\u06F0-\u06F9]/g, d => {
    const code = d.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function passwordVariants(value) {
  const list = [normalizePassword(value), String(value == null ? "" : value)];
  return list.filter((p, i) => p && list.indexOf(p) === i);
}

function fallbackHash(str) {
  let h1 = 0x811c9dc5;
  let h2 = 0x1000193;
  for (let i = 0; i < str.length; i += 1) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0;
  }
  return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

export async function hashPasscode(pass) {
  const text = `${SALT}:${String(pass)}`;
  try {
    const bytes = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", bytes);
    return toHex(new Uint8Array(buf));
  } catch (e) {
    return fallbackHash(text);
  }
}

export function ownerConfigured() {
  return Boolean(get().access.ownerHash);
}

export function ownerUnlocked() {
  const since = get().access.ownerSince || 0;
  return Boolean(since) && Date.now() - since < OWNER_MS;
}

export function ownerMinutesLeft() {
  const since = get().access.ownerSince || 0;
  if (!since) return 0;
  return Math.max(0, Math.ceil((OWNER_MS - (Date.now() - since)) / 60000));
}

export function logAccess(text) {
  update(s => {
    s.access.log.unshift({ at: Date.now(), text });
    s.access.log = s.access.log.slice(0, 30);
  });
}

export function ownerMobileNumber() {
  return get().access.ownerMobile || "";
}

export async function setupOwner(name, mobile, password) {
  const salt = randomSalt();
  const hash = await hashUserPassword(normalizePassword(password), salt, "owner");
  const cleanMobile = normalizeMobile(mobile);
  update(s => {
    s.access.ownerHash = hash;
    s.access.ownerSalt = salt;
    s.access.ownerMobile = cleanMobile;
    s.access.ownerName = name;
    s.access.ownerSince = Date.now();
    s.access.activeSession = null;
    s.user = { name, guest: false, signedIn: true, owner: true };
    s.onboarded = true;
  });
  logAccess(`مالک کا ایڈمن اکاؤنٹ مقرر ہوا (${name} · ${maskMobile(cleanMobile)})`);
}

export async function loginOwner(mobile, password) {
  const a = get().access;
  const cleanMobile = normalizeMobile(mobile);
  const pass = String(password || "");
  if (!pass) return { ok: false, error: "پاس ورڈ لکھیں" };

  /* Legacy passcode-only owner: verify the old hash, then upgrade the record
     to mobile + salted PBKDF2 password. */
  if (a.ownerHash && !a.ownerSalt) {
    let matched = "";
    for (const variant of passwordVariants(pass)) {
      if (sameHash(await hashPasscode(variant), a.ownerHash)) { matched = variant; break; }
    }
    if (!matched) return { ok: false, error: "پاس ورڈ غلط ہے" };
    if (!/^03\d{9}$/.test(cleanMobile)) return { ok: false, error: "ایڈمن موبائل نمبر درست لکھیں" };
    const salt = randomSalt();
    const hash = await hashUserPassword(matched, salt, "owner");
    update(s => {
      s.access.ownerSalt = salt;
      s.access.ownerHash = hash;
      s.access.ownerMobile = cleanMobile;
      s.access.ownerSince = Date.now();
      s.user = { name: s.access.ownerName || "مالک", guest: false, signedIn: true, owner: true };
      s.onboarded = true;
    });
    logAccess("مالک کے پرانے پاس کوڈ کو موبائل + پاس ورڈ میں اپ گریڈ کیا گیا");
    return { ok: true };
  }

  if (!/^03\d{9}$/.test(cleanMobile)) return { ok: false, error: "ایڈمن موبائل نمبر درست لکھیں" };
  if (!a.ownerMobile || cleanMobile !== a.ownerMobile) {
    return { ok: false, error: "یہ ایڈمن موبائل نمبر نہیں ہے" };
  }

  if (!(await passwordMatches(pass, a.ownerSalt, a.ownerHash, "owner"))) {
    return { ok: false, error: "پاس ورڈ غلط ہے" };
  }

  update(s => {
    s.access.ownerSince = Date.now();
    s.user = { name: s.access.ownerName || "مالک", guest: false, signedIn: true, owner: true };
    s.onboarded = true;
  });
  logAccess("مالک نے ایڈمن پینل کھولا");
  return { ok: true };
}

export function lockOwner() {
  update(s => {
    s.access.ownerSince = 0;
    if (s.user.owner) s.user = { name: "", guest: true, signedIn: false, owner: false };
  });
  logAccess("ایڈمن پینل لاک ہو گیا");
}

/* ---------------- registration & approved login ---------------- */

export function normalizeMobile(value) {
  const digits = String(value || "").replace(/[^\d+]/g, "");
  if (digits.startsWith("+92")) return `0${digits.slice(3)}`;
  if (digits.startsWith("92") && digits.length === 12) return `0${digits.slice(2)}`;
  return digits;
}

export function maskMobile(value) {
  const m = normalizeMobile(value);
  if (m.length !== 11) return m;
  return `${m.slice(0, 4)}•••${m.slice(-2)}`;
}

function randomSalt() {
  const bytes = new Uint8Array(16);
  try {
    crypto.getRandomValues(bytes);
  } catch (e) {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return toHex(bytes);
}

function fallbackPasswordHash(password, salt) {
  let out = `${salt}:${String(password)}`;
  for (let i = 0; i < 3000; i += 1) out = fallbackHash(out);
  return out;
}

/* Verifies a password against a stored hash. A hash may have been written on a
   page without SubtleCrypto (non-secure origin), which used the slower fallback
   derivation, so both derivations are tried: a correct password must not fail
   because of where it was set. */
async function passwordMatches(password, salt, expected, scope = "user") {
  if (!salt || !expected) return false;
  for (const variant of passwordVariants(password)) {
    if (sameHash(await hashUserPassword(variant, salt, scope), expected)) return true;
    if (sameHash(fallbackPasswordHash(variant, salt), expected)) return true;
  }
  return false;
}

async function hashUserPassword(password, salt, scope = "user") {
  const text = String(password);
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", enc.encode(text), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: enc.encode(`asghari-${scope}:${salt}`), iterations: PBKDF2_ROUNDS, hash: "SHA-256" },
      key,
      256
    );
    return toHex(new Uint8Array(bits));
  } catch (e) {
    return fallbackPasswordHash(text, salt);
  }
}

function sameHash(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function usersList() {
  const a = get().access;
  return Array.isArray(a.users) ? a.users : [];
}

export function findUserByMobile(mobile) {
  const m = normalizeMobile(mobile);
  return usersList().find(u => u.mobile === m) || null;
}

/** Registers (or re-registers a rejected) account as pending approval. */
export async function registerUser({ name, father, mobile, password }) {
  const cleanName = String(name || "").trim();
  const cleanFather = String(father || "").trim();
  const cleanMobile = normalizeMobile(mobile);
  const pass = normalizePassword(password);

  if (cleanName.length < 2) return { ok: false, error: "اپنا نام لکھیں" };
  if (cleanFather.length < 2) return { ok: false, error: "والد کا نام لکھیں" };
  if (!/^03\d{9}$/.test(cleanMobile)) return { ok: false, error: "موبائل نمبر 03xxxxxxxxx کی صورت میں لکھیں" };
  if (pass.length < 6) return { ok: false, error: "پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے" };

  const existing = findUserByMobile(cleanMobile);
  if (existing && existing.status === "approved") {
    return { ok: false, error: "یہ موبائل نمبر پہلے سے منظور شدہ ہے — لاگ اِن کریں" };
  }
  if (existing && existing.status === "pending") {
    return { ok: false, error: "یہ موبائل نمبر پہلے سے ایڈمن کی منظوری کا انتظار کر رہا ہے" };
  }

  const salt = randomSalt();
  const hash = await hashUserPassword(pass, salt);
  const now = Date.now();
  const id = existing ? existing.id : `usr-${now.toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  update(s => {
    if (!Array.isArray(s.access.users)) s.access.users = [];
    if (existing) {
      const u = s.access.users.find(x => x.id === existing.id);
      Object.assign(u, {
        name: cleanName,
        father: cleanFather,
        mobile: cleanMobile,
        salt,
        hash,
        status: "pending",
        at: now,
        decidedAt: 0
      });
    } else {
      s.access.users.unshift({
        id,
        name: cleanName,
        father: cleanFather,
        mobile: cleanMobile,
        salt,
        hash,
        status: "pending",
        at: now,
        decidedAt: 0
      });
    }
    s.access.pendingMobile = cleanMobile;
    s.access.users = s.access.users.slice(0, 200);
  });

  logAccess(`نئی رجسٹریشن: ${cleanName} (${maskMobile(cleanMobile)})`);
  return { ok: true, id };
}

/** The most recent registration made on this device, for the status card. */
export function myRegistration() {
  const a = get().access;
  if (!a.pendingMobile) return null;
  return usersList().find(u => u.mobile === a.pendingMobile) || null;
}

export function pendingUsers() {
  return usersList().filter(u => u.status === "pending");
}

export function approvedUsers() {
  return usersList().filter(u => u.status === "approved");
}

export function rejectedUsers() {
  return usersList().filter(u => u.status === "rejected");
}

/** Logs in only an approved account with the matching password. */
export async function loginUser(mobile, password) {
  const cleanMobile = normalizeMobile(mobile);
  const pass = normalizePassword(password);
  if (!/^03\d{9}$/.test(cleanMobile)) return { ok: false, error: "موبائل نمبر درست لکھیں" };
  if (!pass) return { ok: false, error: "پاس ورڈ لکھیں" };

  const u = findUserByMobile(cleanMobile);
  if (!u) return { ok: false, error: "یہ موبائل نمبر رجسٹرڈ نہیں ہے" };
  if (u.status === "pending") {
    return { ok: false, error: "آپ کی رجسٹریشن ابھی ایڈمن کی منظوری کا انتظار کر رہی ہے" };
  }
  if (u.status !== "approved") {
    return { ok: false, error: "آپ کی رجسٹریشن مسترد ہو گئی ہے" };
  }

  if (!(await passwordMatches(pass, u.salt, u.hash, "user"))) {
    return { ok: false, error: "پاس ورڈ غلط ہے" };
  }

  update(s => {
    s.access.activeSession = { userId: u.id, name: u.name, mobile: u.mobile, at: Date.now() };
    s.access.pendingMobile = u.mobile;
    s.user = { name: u.name, guest: false, signedIn: true, owner: false };
    s.onboarded = true;
  });
  logAccess(`لاگ اِن: ${u.name} (${maskMobile(u.mobile)})`);
  return { ok: true, user: { name: u.name, mobile: u.mobile } };
}

/** Owner-only: pending → approved. */
export function approveUser(id) {
  if (!ownerUnlocked()) return false;
  const found = usersList().find(u => u.id === id);
  if (!found) return false;
  update(s => {
    const u = s.access.users.find(x => x.id === id);
    if (!u) return;
    u.status = "approved";
    u.decidedAt = Date.now();
  });
  logAccess(`منظور شدہ رجسٹریشن: ${found.name}`);
  return true;
}

/** Owner-only: pending/approved → rejected (revokes access immediately). */
export function rejectUser(id) {
  if (!ownerUnlocked()) return false;
  const found = usersList().find(u => u.id === id);
  if (!found) return false;
  update(s => {
    const u = s.access.users.find(x => x.id === id);
    if (!u) return;
    u.status = "rejected";
    u.decidedAt = Date.now();
    if (s.access.activeSession && s.access.activeSession.userId === id) {
      s.access.activeSession = null;
      if (!s.user.owner) {
        s.user = { name: "", guest: true, signedIn: false, owner: false };
        s.onboarded = false;
      }
    }
  });
  logAccess(`مسترد: ${found.name}`);
  return true;
}

/* ---------------- session ---------------- */

export function sessionActive() {
  const a = get().access;
  const ses = a.activeSession;
  if (!ses) return null;
  const u = usersList().find(x => x.id === ses.userId);
  if (!u || u.status !== "approved") return null;
  return ses;
}

export function sessionMinutesLeft() {
  return sessionActive() ? -1 : 0;
}

/** Ends the current member session. Only the owner page calls this. */
export function endSession() {
  if (!ownerUnlocked()) return false;
  const ses = sessionActive() || get().access.activeSession;
  update(s => {
    s.access.activeSession = null;
    if (!s.user.owner) {
      s.user = { name: "", guest: true, signedIn: false, owner: false };
      s.onboarded = false;
    }
  });
  logAccess(`سیشن ختم: ${ses ? ses.name : "—"}`);
  return true;
}

/** Sign a member out on this device without revoking their approval. */
export function signOutMember() {
  update(s => {
    if (s.user.owner) return;
    s.access.activeSession = null;
    s.user = { name: "", guest: true, signedIn: false, owner: false };
    s.onboarded = false;
  });
  logAccess("صارف لاگ آؤٹ");
}

/* On boot: drop a session whose account is no longer approved. */
export function expireAccess() {
  const a = get().access;
  const ses = a.activeSession;
  if (!ses || sessionActive()) return false;
  update(s => {
    s.access.activeSession = null;
    if (!s.user.owner) {
      s.user = { name: "", guest: true, signedIn: false, owner: false };
      s.onboarded = false;
    }
  });
  logAccess(`رسائی ختم: ${ses.name || "—"}`);
  return true;
}

export function fmtAccessTime(ts) {
  try {
    return new Intl.DateTimeFormat("ur-PK", {
      day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
    }).format(new Date(ts));
  } catch (e) {
    return "";
  }
}

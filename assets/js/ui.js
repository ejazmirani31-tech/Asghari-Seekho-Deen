/* Shared glass UI fragments. */

import { icon } from "./icons.js";
import { T, NAV, BRAND } from "./data.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

let toastTimer = null;

export function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), 2400);
}

/* Every learning feature has its own page; this list drives the home hub and
   the desktop navigation so both always point at the same routes. */
export const FEATURES = [
  { id: "quran", to: "/quran", icon: "quran", ur: "قرآن پاک", en: "The Qur'an", sub: "Qur'an · 114 سورتیں", accent: "var(--brand-700)", soft: "var(--brand-50)" },
  { id: "salah", to: "/salah", icon: "mosque", ur: "نماز سیکھیں", en: "Learn Salah", sub: "Prayer · قدم بہ قدم", accent: "var(--brand-800)", soft: "var(--brand-50)" },
  { id: "wudu", to: "/wudu", icon: "droplet", ur: "وضو سیکھیں", en: "Learn Wudu", sub: "Wudu · مراحل", accent: "var(--brand-700)", soft: "var(--brand-50)" },
  { id: "tasbeeh", to: "/tasbeeh", icon: "tasbeeh", ur: "تسبیح و ذکر", en: "Tasbeeh", sub: "Tasbeeh · گنتی", accent: "var(--brand-600)", soft: "var(--brand-100)" },
  { id: "asma", to: "/asma", icon: "asma", ur: "اللہ کے نام", en: "Names of Allah", sub: "Asma ul Husna", accent: "var(--brand-800)", soft: "var(--brand-50)" },
  { id: "prophet", to: "/prophet-names", icon: "prophet", ur: "نبی ﷺ کے نام", en: "Names of the Prophet ﷺ", sub: "Names & titles", accent: "var(--brand-700)", soft: "var(--brand-100)" },
  { id: "stories", to: "/stories", icon: "story", ur: "اسلامی کہانیاں", en: "Islamic stories", sub: "Stories", accent: "var(--brand-800)", soft: "var(--brand-50)" },
  { id: "duas", to: "/masnoon-duas", icon: "dua", ur: "مسنون دعائیں", en: "Masnoon duas", sub: "Masnoon duas", accent: "var(--brand-700)", soft: "var(--brand-100)" },
  { id: "qibla", to: "/qibla", icon: "qibla", ur: "قبلہ کی سمت", en: "Qibla", sub: "Qibla compass", accent: "var(--brand-800)", soft: "var(--brand-50)" },
  { id: "ramadan", to: "/ramadan", icon: "ramadan", ur: "رمضان کلینڈر", en: "Ramadan calendar", sub: "Sehri & Iftar", accent: "var(--brand-700)", soft: "var(--brand-50)" }
];

const SIDENAV_TEXT = {
  ur: { learn: "سیکھنا", library: "کتب خانہ", more: "مزید", owner: "مالک", home: "ہوم", adhkar: "اذکار و دعائیں", audio: "آڈیو لائبریری", progress: "میری پیش رفت", settings: "پروفائل و ترتیبات", admin: "ایڈمن پینل", content: "اسلامی مواد کی تدوین" },
  en: { learn: "Learn", library: "Library", more: "More", owner: "Owner", home: "Home", adhkar: "Adhkar & duas", audio: "Audio library", progress: "My progress", settings: "Profile & settings", admin: "Admin panel", content: "Content editor" }
};

const BRAND_MARK = `<span class="brandmark" aria-hidden="true">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M7 21V11.4C7 9 9.2 7.4 12 7.4s5 1.6 5 4V21"/><path d="M4.5 21h15"/><path d="M12 3v2.2"/><path d="M10.4 4.6 12 3l1.6 1.6"/>
  </svg>
</span>`;

export function appbar({ title, sub = "", back = false, right = "" }) {
  const backBtn = back
    ? `<button class="iconbtn iconbtn--ghost" type="button" data-action="back" aria-label="واپس">${icon("arrowRight")}</button>`
    : "";
  return `<header class="appbar">
    ${backBtn}
    <div class="appbar__titles">
      <div class="appbar__title ur-ui">${title}</div>
      ${sub ? `<div class="appbar__sub latin">${sub}</div>` : ""}
    </div>
    ${right}
  </header>`;
}

/* Desktop navigation. Mobile keeps the bottom bar, so this is hidden below
   1024px by the stylesheet. */
export function sidenav(route, { owner = false, lang = "ur" } = {}) {
  const t = SIDENAV_TEXT[lang] || SIDENAV_TEXT.ur;
  const name = f => (lang === "en" ? f.en : f.ur);
  const learn = [
    { to: "/home", icon: "home", ur: t.home },
    ...FEATURES.slice(0, 4).map(f => ({ to: f.to, icon: f.icon, ur: name(f) }))
  ];
  const library = FEATURES.slice(4).map(f => ({ to: f.to, icon: f.icon, ur: name(f) }));
  const tools = [
    { to: "/duas-azkar", icon: "dua", ur: t.adhkar },
    { to: "/audio-playlist", icon: "audio", ur: t.audio },
    { to: "/progress", icon: "target", ur: t.progress },
    { to: "/settings", icon: "gear", ur: t.settings }
  ];
  const link = n => `<button type="button" class="sidenav__link ${route === n.to ? "is-active" : ""}"
    data-action="go" data-to="${n.to}" ${route === n.to ? 'aria-current="page"' : ""}>
      ${icon(n.icon)}<span>${n.ur}</span>
    </button>`;
  return `<aside class="sidenav" id="sidenav" aria-label="مرکزی مینو">
    <button type="button" class="sidenav__close" data-action="nav-close" aria-label="مینو بند کریں">${icon("close")}</button>
    <div class="sidenav__brand">
      ${BRAND_MARK}
      <div>
        <div class="sidenav__name">اصغری سیکھو دین</div>
        <div class="sidenav__tag">Seekho Deen</div>
      </div>
    </div>
    <div class="sidenav__label">${t.learn}</div>
    ${learn.map(link).join("")}
    <div class="sidenav__label">${t.library}</div>
    ${library.map(link).join("")}
    <div class="sidenav__label">${t.more}</div>
    ${tools.map(link).join("")}
    <div class="sidenav__label">${t.owner}</div>
    ${link({ to: "/admin", icon: "admin", ur: t.admin })}
    ${link({ to: "/admin-islamic", icon: "layers", ur: t.content })}
    <div class="sidenav__foot">${BRAND.dedication}</div>
  </aside>`;
}

export function tabbar(active, lang = "ur") {
  const t = T[lang] || T.ur;
  return `<nav class="tabbar" aria-label="بنیادی مینو">
    ${NAV.map(n => `
      <button type="button" class="tab ${n.id === active ? "is-active" : ""}"
        data-action="go" data-to="${n.route}" ${n.id === active ? 'aria-current="page"' : ""}>
        ${icon(n.icon)}
        <span class="tab__label">${esc(t[n.id] || n.id)}</span>
      </button>`).join("")}
  </nav>`;
}

export function progress(pct, cls = "") {
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="progress ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100">
    <span class="progress__fill" style="width:${p}%"></span>
  </div>`;
}

export function ring(pct, key = "مکمل", cls = "") {
  const p = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="ring ${cls}" style="--p:${p}">
    <div class="ring__inner">
      <div class="ring__val num">${p}٪</div>
      <span class="ring__key">${esc(key)}</span>
    </div>
  </div>`;
}

export function seg(items, active, action = "seg") {
  return `<div class="seg" role="tablist">
    ${items.map(i => `<button type="button" role="tab" aria-selected="${i.id === active}"
      class="seg__btn ${i.id === active ? "is-active" : ""}"
      data-action="${action}" data-value="${i.id}">${i.label}</button>`).join("")}
  </div>`;
}

export function emptyState(ic, text) {
  return `<div class="empty">${icon(ic)}<p>${text}</p></div>`;
}

export function sectionHead(title, linkLabel = "", to = "") {
  return `<div class="section__head">
    <div class="section__title">${title}</div>
    ${linkLabel ? `<button type="button" class="section__link" data-action="go" data-to="${to}">${linkLabel}${icon("chevron", "ic--sm")}</button>` : ""}
  </div>`;
}

export function dedication() {
  const m = BRAND.memorial;
  return `<section class="nx-memorial" aria-label="${esc(m.title)}">
    <div class="nx-memorial__latin">${esc(m.latin)}</div>
    <h2 class="nx-memorial__title">${esc(m.title)}</h2>
    <ul class="nx-memorial__names">
      ${m.people.map(p => `<li>
        <span class="nx-memorial__name">${esc(p.name)}</span>
        ${p.detail ? `<span class="nx-memorial__detail">${esc(p.detail)}</span>` : ""}
      </li>`).join("")}
    </ul>
    <p class="nx-memorial__dua">${esc(m.dua)}</p>
  </section>`;
}

export function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

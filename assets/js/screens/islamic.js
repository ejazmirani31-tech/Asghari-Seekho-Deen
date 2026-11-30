import { icon } from "../icons.js";
import { appbar, esc, dedication, emptyState } from "../ui.js";
import { get } from "../store.js";

function hero(iconName, title, sub, extra = "") {
  return `<section class="ish-hero glass">
    <span class="ish-hero__ic" aria-hidden="true">${icon(iconName, "ic--lg")}</span>
    <div class="grow">
      <div class="eyebrow latin">${sub}</div>
      <h1 class="ish-hero__title">${title}</h1>
      ${extra}
    </div>
  </section>`;
}

function nameCard(kind, x, s) {
  const key = `name-${kind}-${x.id}`;
  const live = s.speakingId === key;
  return `<article class="ish-name">
    <span class="ish-name__no num">${esc(x.no)}</span>
    <button type="button" class="ish-name__audio ${live ? "is-playing" : ""}"
      data-action="ish-audio" data-kind="${kind}" data-id="${esc(x.id)}"
      aria-label="${esc(x.ar)} — سنیں" title="سنیں">
      ${icon(live ? "stop" : "volume", "ic--sm")}
    </button>
    <div class="ish-name__ar" dir="rtl">${esc(x.ar)}</div>
    <div class="ish-name__ur">${esc(x.ur)}</div>
    <div class="ish-name__en latin">${esc(x.en)}</div>
  </article>`;
}

export function asma() {
  const s = get();
  const items = s.islamic.asma;
  return {
    title: "اللہ کے 99 نام — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "اللہ کے 99 نام",
        sub: "Asma ul Husna",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${items.length}</span></span>`
      })}
      ${hero("asma", "اللہ کے خوبصورت نام", "Asma ul Husna", `<p class="ish-hero__sub">عربی نام، اردو معنی اور انگریزی مفہوم — دل کو سکون دینے والے نام۔</p>`)}
      ${items.length ? `<div class="ish-names">
        ${items.map(x => nameCard("asma", x, s)).join("")}
      </div>` : emptyState("asma", "اللہ کے ناموں کا مواد ابھی شامل نہیں — ایڈمن پینل سے نام، معانی اور تلاوت شامل کی جا سکتی ہے۔")}
      ${dedication()}
    `
  };
}

export function prophetNames() {
  const s = get();
  const items = s.islamic.prophet;
  return {
    title: "نبی کریم ﷺ کے نام — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "نبی کریم ﷺ کے نام",
        sub: "Names & titles",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${items.length}</span></span>`
      })}
      ${hero("prophet", "محمد ﷺ کے نام و القاب", "Asma un Nabi ﷺ", `<p class="ish-hero__sub">آپ ﷺ کے نام، القاب اور ان کے معانی — ادب و محبت کے ساتھ۔</p>`)}
      ${items.length ? `<div class="ish-names ish-names--prophet">
        ${items.map(x => nameCard("prophet", x, s)).join("")}
      </div>` : emptyState("prophet", "نبی کریم ﷺ کے نام و القاب کا مواد ابھی شامل نہیں — ایڈمن پینل سے شامل کیا جا سکتا ہے۔")}
      <p class="ish-foot">ﷺ — صلی اللہ علیہ وسلم</p>
      ${dedication()}
    `
  };
}

export function stories() {
  const items = get().islamic.stories;
  return {
    title: "اسلامی کہانیاں — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "اسلامی کہانیاں",
        sub: "Stories of the prophets",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${items.length}</span></span>`
      })}
      ${hero("story", "قرآن و سیرت کی کہانیاں", "Islamic stories", `<p class="ish-hero__sub">انبیائے کرام کی زندگیوں سے سبق — عربی آیت، اردو اور انگریزی بیان کے ساتھ۔</p>`)}
      ${items.length ? `<div class="stack">
        ${items.map((st, i) => `<article class="glass card ish-story">
          <div class="ish-story__head">
            <span class="ish-story__no num">${i + 1}</span>
            <h2 class="ish-story__title">${esc(st.title)}</h2>
          </div>
          ${st.ar ? `<p class="ish-ar" dir="rtl">${esc(st.ar)}</p>` : ""}
          ${st.ur ? `<div class="ish-label">اردو</div><p class="ish-ur">${esc(st.ur)}</p>` : ""}
          ${st.en ? `<div class="ish-label latin">English</div><p class="ish-en latin">${esc(st.en)}</p>` : ""}
        </article>`).join("")}
      </div>` : emptyState("story", "اسلامی کہانیاں ابھی شامل نہیں — ایڈمن پینل سے کہانی، آیت اور ترجمہ شامل کیا جا سکتا ہے۔")}
      ${dedication()}
    `
  };
}

export function masnoon() {
  const items = get().islamic.duas;
  return {
    title: "مسنون دعائیں — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "مسنون دعائیں",
        sub: "Masnoon duas",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${items.length}</span></span>`
      })}
      ${hero("heart", "نبی ﷺ کی سکھائی دعائیں", "Masnoon duas", `<p class="ish-hero__sub">روزمرہ کی دعائیں — عربی متن، اردو ترجمہ اور انگریزی مفہوم کے ساتھ۔</p>`)}
      ${items.length ? `<div class="stack">
        ${items.map((d, i) => `<article class="glass card ish-dua">
          <div class="ish-dua__head">
            <span class="ish-story__no num">${i + 1}</span>
            <div class="grow">
              <div class="ish-dua__title">${esc(d.title)}</div>
              ${d.ref ? `<div class="ish-dua__ref">${esc(d.ref)}</div>` : ""}
            </div>
          </div>
          <p class="ish-ar" dir="rtl">${esc(d.ar)}</p>
          <p class="ish-ur">${esc(d.ur)}</p>
          <p class="ish-en latin">${esc(d.en)}</p>
        </article>`).join("")}
      </div>` : emptyState("heart", "مسنون دعائیں ابھی شامل نہیں — ایڈمن پینل سے عربی متن، ترجمہ اور حوالہ شامل کیا جا سکتا ہے۔")}
      ${dedication()}
    `
  };
}

export function ramadan() {
  const r = get().islamic.ramadan;
  return {
    title: "رمضان کلینڈر — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "رمضان کلینڈر",
        sub: "Sehri & Iftar",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${r.year}</span></span>`
      })}
      ${hero("ramadan", "رمضان المبارک", `Ramadan ${r.year}`, `<p class="ish-hero__sub">${esc(r.city)} · سحری و افطار کے اوقات</p>`)}
      ${r.days && r.days.length ? `<div class="glass card ramadan-card">
        <div class="ramadan-head" aria-hidden="true">
          <span>رمضان</span><span>تاریخ</span><span>سحری</span><span>افطار</span>
        </div>
        <div class="ramadan-list">
          ${r.days.map(d => `<div class="ramadan-row">
            <span class="ramadan-day">${esc(d.ramadanDate)}</span>
            <span class="ramadan-date">${esc(d.gregorianDate)}</span>
            <span class="ramadan-time num">${esc(d.sehri)}</span>
            <span class="ramadan-time num">${esc(d.iftar)}</span>
          </div>`).join("")}
        </div>
      </div>` : emptyState("ramadan", "اس سال کے سحری و افطار کے اوقات ابھی شامل نہیں — ایڈمن پینل سے اپ لوڈ ہوں گے تو یہ جدول خودبخود ظاہر ہوگا۔")}
      ${r.note ? `<p class="ish-foot">${esc(r.note)}</p>` : ""}
      ${dedication()}
    `
  };
}

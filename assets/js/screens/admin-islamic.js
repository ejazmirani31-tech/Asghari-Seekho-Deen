import { icon } from "../icons.js";
import { appbar, esc } from "../ui.js";
import { get } from "../store.js";
import { ownerUnlocked } from "../access.js";

const TABS = [
  { id: "asma", label: "99 نام" },
  { id: "prophet", label: "نبی ﷺ کے نام" },
  { id: "stories", label: "کہانیاں" },
  { id: "duas", label: "دعائیں" },
  { id: "ramadan", label: "رمضان" }
];

function input(kind, item, field, label) {
  return `<label class="admin-field">
    <span class="admin-field__lbl">${label}</span>
    <input class="admin-input" type="text" value="${esc(item[field] || "")}"
      data-ish-kind="${kind}" data-ish-id="${esc(item.id)}" data-ish-field="${field}" />
  </label>`;
}

function area(kind, item, field, label, rows = 3) {
  return `<label class="admin-field">
    <span class="admin-field__lbl">${label}</span>
    <textarea class="admin-input" rows="${rows}"
      data-ish-kind="${kind}" data-ish-id="${esc(item.id)}" data-ish-field="${field}">${esc(item[field] || "")}</textarea>
  </label>`;
}

function deleteBtn(kind, item) {
  return `<button type="button" class="btn btn--ghost btn--tiny" data-action="ish-del"
    data-kind="${kind}" data-id="${esc(item.id)}">${icon("trash", "ic--sm")} حذف</button>`;
}

function moveBtns(kind, item) {
  return `<span class="row" style="gap:4px">
    <button type="button" class="iconbtn iconbtn--ghost" data-action="ish-move" data-dir="-1"
      data-kind="${kind}" data-id="${esc(item.id)}" aria-label="اوپر لے جائیں">${icon("chevronUp", "ic--sm")}</button>
    <button type="button" class="iconbtn iconbtn--ghost" data-action="ish-move" data-dir="1"
      data-kind="${kind}" data-id="${esc(item.id)}" aria-label="نیچے لے جائیں">${icon("chevronDown", "ic--sm")}</button>
  </span>`;
}

function audioRow(kind, item, isRec, hasAudio, isPlaying) {
  return `<div class="ish-admin-audio">
    <button type="button" class="btn btn--soft btn--tiny" data-action="ish-audio"
      data-kind="${kind}" data-id="${esc(item.id)}">
      ${icon(isPlaying ? "stop" : "volume", "ic--sm")} سنیں
    </button>
    <button type="button" class="btn btn--ghost btn--tiny ${isRec ? "is-recording" : ""}"
      data-action="record-audio" data-target="${kind}"
      data-id="${esc(item.id)}" data-field="ar">
      ${icon("mic", "ic--sm")} ${isRec ? "ریکارڈنگ روکیں" : "ریکارڈ کریں"}
    </button>
    ${hasAudio ? `<span class="tag">آڈیو محفوظ</span>` : `<span class="t-xs muted">ابھی آواز محفوظ نہیں</span>`}
  </div>`;
}

function nameRows(kind, list) {
  const s = get();
  const rec = s.recorder;
  const media = (s.islamic.media && s.islamic.media[kind]) || {};
  return list.map((item, i) => {
    const isRec = Boolean(rec && rec.target === kind && rec.id === item.id && rec.field === "ar");
    const isPlaying = s.speakingId === `name-${kind}-${item.id}`;
    return `<div class="ish-admin-row">
      <div class="row row--between" style="align-items:center">
        <span class="badge badge--soft"><span class="num">${esc(item.no || i + 1)}</span></span>
        <span class="row" style="gap:4px;align-items:center">${moveBtns(kind, item)}${deleteBtn(kind, item)}</span>
      </div>
      ${input(kind, item, "ar", "عربی")}
      ${input(kind, item, "ur", "اردو معنی")}
      ${input(kind, item, "en", "English meaning")}
      ${audioRow(kind, item, isRec, Boolean(media[item.id]), isPlaying)}
    </div>`;
  }).join("");
}

function cardRows(kind, list) {
  return list.map((item, i) => `<div class="ish-admin-row">
    <div class="row row--between" style="align-items:center">
      <span class="badge badge--soft"><span class="num">${i + 1}</span></span>
      <span class="row" style="gap:4px;align-items:center">${moveBtns(kind, item)}${deleteBtn(kind, item)}</span>
    </div>
    <label class="admin-field">
      <span class="admin-field__lbl">عنوان</span>
      <input class="admin-input" type="text" value="${esc(item.title || "")}"
        data-ish-kind="${kind}" data-ish-id="${esc(item.id)}" data-ish-field="title" />
    </label>
    ${area(kind, item, "ar", "عربی متن / آیت", 2)}
    ${area(kind, item, "ur", "اردو", 4)}
    ${area(kind, item, "en", "English", 4)}
    ${kind === "duas" ? `<label class="admin-field">
      <span class="admin-field__lbl">حوالہ</span>
      <input class="admin-input" type="text" value="${esc(item.ref || "")}"
        data-ish-kind="${kind}" data-ish-id="${esc(item.id)}" data-ish-field="ref" />
    </label>` : ""}
  </div>`).join("");
}

function ramadanEditor(r) {
  return `<div class="glass card">
    <div class="card__head">
      <div>
        <div class="t-md ur-ui">رمضان کلینڈر</div>
        <div class="t-xs muted">سال، شہر، تاریخیں اور سحری/افطار کے اوقات</div>
      </div>
      <span class="badge badge--soft"><span class="num">${r.days.length}</span></span>
    </div>

    <div class="grid2" style="gap:8px">
      <label class="admin-field">
        <span class="admin-field__lbl">سال</span>
        <input class="admin-input" type="text" value="${esc(r.year || "")}" data-ramadan-meta="year" />
      </label>
      <label class="admin-field">
        <span class="admin-field__lbl">شہر</span>
        <input class="admin-input" type="text" value="${esc(r.city || "")}" data-ramadan-meta="city" />
      </label>
    </div>
    <label class="admin-field">
      <span class="admin-field__lbl">نوٹ</span>
      <textarea class="admin-input" rows="2" data-ramadan-meta="note">${esc(r.note || "")}</textarea>
    </label>

    <div class="row row--between" style="margin:10px 0">
      <span class="t-xs muted">ہر دن الگ سے قابلِ ترمیم ہے</span>
      <button type="button" class="btn btn--primary btn--tiny" data-action="ramadan-add-day">
        ${icon("plus", "ic--sm")} دن شامل کریں
      </button>
    </div>

    ${r.days.map(d => `<div class="ramadan-admin-row">
      <div class="row row--between" style="align-items:center">
        <span class="badge badge--soft"><span class="num">${esc(d.no)}</span></span>
        <button type="button" class="btn btn--ghost btn--tiny" data-action="ramadan-del-day" data-id="${esc(d.id)}">
          ${icon("trash", "ic--sm")} حذف
        </button>
      </div>
      <div class="ramadan-admin-grid">
        <label class="admin-field">
          <span class="admin-field__lbl">رمضان تاریخ</span>
          <input class="admin-input" type="text" value="${esc(d.ramadanDate || "")}"
            data-ramadan-id="${esc(d.id)}" data-ramadan-field="ramadanDate" />
        </label>
        <label class="admin-field">
          <span class="admin-field__lbl">گریگورین تاریخ</span>
          <input class="admin-input" type="text" value="${esc(d.gregorianDate || "")}"
            data-ramadan-id="${esc(d.id)}" data-ramadan-field="gregorianDate" />
        </label>
        <label class="admin-field">
          <span class="admin-field__lbl">سحری</span>
          <input class="admin-input" type="time" value="${esc(d.sehri || "")}"
            data-ramadan-id="${esc(d.id)}" data-ramadan-field="sehri" />
        </label>
        <label class="admin-field">
          <span class="admin-field__lbl">افطار</span>
          <input class="admin-input" type="time" value="${esc(d.iftar || "")}"
            data-ramadan-id="${esc(d.id)}" data-ramadan-field="iftar" />
        </label>
      </div>
    </div>`).join("")}
  </div>`;
}

export function adminIslamic() {
  if (!ownerUnlocked()) {
    return {
      title: "اسلامی مواد — صرف مالک",
      html: `
        ${appbar({
          title: "اسلامی مواد",
          sub: "Owner only",
          back: true,
          right: `<span class="badge badge--soft">${icon("lock", "ic--sm")} محفوظ</span>`
        })}
        <section class="lock-panel">
          <span class="lock-panel__ring" aria-hidden="true">${icon("lock", "ic--lg")}</span>
          <h1 class="lock-panel__title">یہ مواد صرف مالک بدل سکتا ہے</h1>
          <p class="lock-panel__text">ایڈمن پینل کھولنے کے لیے مالک کا موبائل اور پاس ورڈ درکار ہے۔</p>
          <button type="button" class="btn btn--primary btn--block" data-action="go" data-to="/auth">
            ${icon("shield")} مالک کے طور پر لاگ اِن
          </button>
        </section>
      `
    };
  }

  const s = get();
  const tab = s.islamicTab || "asma";
  const ish = s.islamic;

  let body = "";
  if (tab === "asma" || tab === "prophet") {
    const list = ish[tab];
    body = `<div class="glass card">
      <div class="card__head">
        <div>
          <div class="t-md ur-ui">${tab === "asma" ? "اللہ کے 99 نام" : "نبی ﷺ کے نام"}</div>
          <div class="t-xs muted">اضافہ، ترمیم اور حذف — تبدیلی فوراً ایپ میں نظر آتی ہے</div>
        </div>
        <button type="button" class="btn btn--soft btn--tiny" data-action="ish-add" data-kind="${tab}">
          ${icon("plus", "ic--sm")} شامل کریں
        </button>
      </div>
      ${nameRows(tab, list)}
    </div>`;
  } else if (tab === "stories" || tab === "duas") {
    const list = ish[tab];
    body = `<div class="glass card">
      <div class="card__head">
        <div>
          <div class="t-md ur-ui">${tab === "stories" ? "اسلامی کہانیاں" : "مسنون دعائیں"}</div>
          <div class="t-xs muted">عنوان، عربی، اردو اور انگریزی متن</div>
        </div>
        <button type="button" class="btn btn--soft btn--tiny" data-action="ish-add" data-kind="${tab}">
          ${icon("plus", "ic--sm")} شامل کریں
        </button>
      </div>
      ${cardRows(tab, list)}
    </div>`;
  } else {
    body = ramadanEditor(ish.ramadan);
  }

  return {
    title: "اسلامی مواد — ایڈمن",
    html: `
      ${appbar({
        title: "اسلامی مواد",
        sub: "Content editor",
        back: true,
        right: `<div class="row" style="gap:6px">
          <span class="badge badge--good">مالک</span>
          <button type="button" class="btn btn--ghost btn--tiny" data-action="owner-lock" aria-label="ایڈمن پینل سے لاگ آؤٹ کریں">
            ${icon("lock", "ic--sm")} لاگ آؤٹ
          </button>
        </div>`
      })}

      <div class="glass card" style="margin-bottom:12px">
        <div class="row" style="gap:10px;align-items:center">
          <span class="ish-hero__ic" aria-hidden="true">${icon("book", "ic--sm")}</span>
          <div class="grow">
            <div class="t-md ur-ui">نئے اسلامی سیکشن</div>
            <div class="t-xs muted">99 نام · نبی ﷺ کے نام · کہانیاں · دعائیں · رمضان کلینڈر</div>
          </div>
        </div>
        <div class="grid2" style="margin-top:10px">
          <div class="stat"><span class="stat__v num">${ish.asma.length}</span><span class="stat__k">اللہ کے نام</span></div>
          <div class="stat"><span class="stat__v num">${ish.prophet.length}</span><span class="stat__k">نبی ﷺ کے نام</span></div>
          <div class="stat"><span class="stat__v num">${ish.stories.length}</span><span class="stat__k">کہانیاں</span></div>
          <div class="stat"><span class="stat__v num">${ish.duas.length}</span><span class="stat__k">دعائیں</span></div>
        </div>
      </div>

      <div class="seg ish-seg" role="tablist" aria-label="اسلامی مواد">
        ${TABS.map(x => `<button type="button" role="tab" aria-selected="${tab === x.id}"
          class="seg__btn ${tab === x.id ? "is-active" : ""}"
          data-action="ish-tab" data-value="${x.id}">${x.label}</button>`).join("")}
      </div>

      ${body}

      <p class="t-xs muted ur" style="font-size:10.5px;line-height:2;margin-top:12px">
        تبدیلیاں اسی آلے کے ایپ ڈیٹا میں محفوظ ہوتی ہیں اور فوراً صارفین کو نظر آتی ہیں؛ نیا ورژن ڈاؤن لوڈ کرنے کی ضرورت نہیں۔
      </p>
    `
  };
}

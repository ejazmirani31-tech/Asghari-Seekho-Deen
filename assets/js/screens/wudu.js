import { wuduSteps, WUDU_DUA, fiqhBadge, fiqhLabel } from "../data.js";
import { icon } from "../icons.js";
import { appbar, progress } from "../ui.js";
import { get } from "../store.js";

export function render() {
  const s = get();
  const steps = wuduSteps(s.fiqh);
  /* Steps completed under another method are not counted in this one. */
  const done = (s.wudu.done || []).filter(id => steps.some(st => st.id === id));
  const pct = Math.round((done.length / steps.length) * 100);

  return {
    title: "وضو کا طریقہ — Asghari Seekho Deen",
    html: `
      ${appbar({
        title: "وضو کا طریقہ",
        sub: `Wudu · ${steps.length} steps`,
        back: true,
        right: fiqhBadge(s.fiqh)
      })}

      <section class="wudu-hero">
        <img class="wudu-hero__img" src="./assets/images/redesign/wudu-water.jpg" alt="صاف پانی کے قطرے اور لہریں" />
        <span class="wudu-hero__veil" aria-hidden="true"></span>

        <div class="wudu-hero__eyebrow">Purification</div>
        <div class="wudu-hero__title">ہر نماز کی کنجی</div>
        <p class="wudu-hero__sub">${fiqhLabel(s.fiqh)} طریقے کے مطابق ترتیب — ہر مرحلے پر ${icon("check", "ic--sm")} دبا کر مکمل کریں۔</p>

        <div class="row" style="gap:8px;margin-top:10px">
          <span class="pill">${icon("droplet", "ic--sm")} <span class="num">${done.length}</span> / <span class="num">${steps.length}</span> مکمل</span>
          <span class="pill pill--warm">پانی کم استعمال کریں</span>
        </div>

        <div class="drop-track" aria-hidden="true">
          ${steps.map(step => `<span class="drop-track__drop ${done.includes(step.id) ? "is-done" : ""}"></span>`).join("")}
        </div>

        <div class="wudu-progress">
          <div class="wudu-progress__row">
            <span>وضو کی تکمیل</span>
            <span class="wudu-progress__val">${pct}٪</span>
          </div>
          ${progress(pct)}
        </div>

        <span class="wudu-hero__wave" aria-hidden="true"></span>
      </section>

      <div class="section-kicker">
        ${icon("wudu", "ic--sm")} مراحلِ وضو
        <button type="button" class="btn btn--ghost btn--tiny" data-action="wudu-reset" style="margin-inline-start:auto">${icon("refresh", "ic--sm")} دوبارہ شروع</button>
      </div>

      <div class="mini-note" style="margin-top:10px">
        ${icon("info", "ic--sm")}
        <p>${s.fiqh === "jafari"
          ? "جعفری طریقہ: چہرہ اور بازو دھونا فرض ہیں، سر اور پاؤں پر مسح کیا جاتا ہے — اس لیے یہاں کان/گردن کا مسح نہیں، پاؤں کا مسح ہے۔"
          : `${fiqhLabel(s.fiqh)}: یہ ${steps.length} مرحلے اسی ترتیب سے مکمل کریں؛ ہر مرحلے کی تصویر اور دعا ساتھ دی گئی ہے۔`}</p>
      </div>

      <div class="wudu-steps">
        ${steps.map((step, i) => {
          const isDone = done.includes(step.id);
          return `<article class="wudu-step ${isDone ? "is-done" : ""}">
            <span class="wudu-step__drop num">${isDone ? icon("check", "ic--sm") : i + 1}</span>
            <div class="wudu-step__body">
              <div class="wudu-step__title">${step.title}</div>
              <div class="wudu-step__viz" aria-hidden="true">
                <span class="wudu-step__art">${icon(step.icon || "droplet", "ic--lg")}</span>
                <span class="wudu-step__water"></span>
              </div>
              <p class="wudu-step__text">${step.text}</p>
              <p class="wudu-step__ar" dir="rtl">${step.arabic}</p>
            </div>
            <button type="button" class="wudu-step__check" data-action="wudu-toggle" data-id="${step.id}"
              aria-label="مرحلہ مکمل کریں" aria-pressed="${isDone}">${icon("check")}</button>
          </article>`;
        }).join("")}
      </div>

      <section class="wudu-dua">
        <span class="corner corner--tl" aria-hidden="true"></span>
        <span class="corner corner--tr" aria-hidden="true"></span>
        <div class="namaz-card-head">
          <div>
            <h3>وضو کے بعد کی دعا</h3>
            <p>مسنون · صحیح روایت</p>
          </div>
          <span class="badge badge--soft">مسنون</span>
        </div>
        <p class="ar center" dir="rtl" style="font-size:calc(19px * var(--ar-scale));line-height:2.1">${WUDU_DUA.arabic}</p>
        <p class="ur" style="font-size:12px;margin-top:8px">${WUDU_DUA.urdu}</p>
      </section>

      <div class="row" style="gap:10px;margin-top:16px">
        <button type="button" class="btn btn--soft" style="flex:1" data-action="go" data-to="/home">ہوم</button>
        <button type="button" class="btn btn--primary" style="flex:1.4" data-action="go" data-to="/salah">
          نماز سیکھیں ${icon("arrowLeft")}
        </button>
      </div>
    `
  };
}

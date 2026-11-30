/* Tasbeeh & dhikr — a focused counter page built on the app's existing
   verified azkar (DUAS) and the same saved counters the duas screen uses. */

import { DUAS } from "../data.js";
import { icon } from "../icons.js";
import { appbar, esc, progress } from "../ui.js";
import { get } from "../store.js";

function activeEntry(s) {
  const id = s.tasbeehActive || DUAS[0].id;
  return DUAS.find(d => d.id === id) || DUAS[0];
}

export function tasbeeh() {
  const s = get();
  const item = activeEntry(s);
  const count = Number(s.tasbeeh[item.id]) || 0;
  const target = Math.max(1, Number(item.count) || 1);
  const rounds = Math.floor(count / target);
  const within = count % target;
  const pct = Math.round((within / target) * 100);
  const total = Object.values(s.tasbeeh || {}).reduce((n, v) => n + (Number(v) || 0), 0);

  return {
    title: "تسبیح و ذکر — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "تسبیح و ذکر",
        sub: "Tasbeeh & dhikr",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${total}</span></span>`
      })}

      <section class="tasbeeh-hero">
        <div class="tasbeeh-hero__top">
          <div>
            <div class="eyebrow tasbeeh-hero__eyebrow">${icon("tasbeeh", "ic--sm")} Dhikr counter</div>
            <div class="tasbeeh-hero__title">${esc(item.title)}</div>
            <div class="tasbeeh-hero__cat">${esc(item.cat)} · ${esc(item.ref)}</div>
          </div>
          <button type="button" class="iconbtn iconbtn--ghost tasbeeh-hero__reset"
            data-action="tasbeeh-zero" data-id="${esc(item.id)}" aria-label="گنتی صفر کریں">
            ${icon("refresh")}
          </button>
        </div>

        <p class="tasbeeh-hero__ar" dir="rtl">${esc(item.arabic)}</p>
        <p class="tasbeeh-hero__ur">${esc(item.urdu)}</p>

        <div class="tasbeeh-dial">
          <div class="tasbeeh-dial__now">
            <b class="num">${count}</b>
            <span>کل گنتی</span>
          </div>
          <div class="tasbeeh-dial__meta">
            <div class="tasbeeh-dial__row">
              <span>ہدف</span><b class="num">${target}</b>
            </div>
            <div class="tasbeeh-dial__row">
              <span>مکمل دور</span><b class="num">${rounds}</b>
            </div>
            ${progress(pct)}
            <div class="tasbeeh-dial__hint">${within} / ${target} — ${pct}٪</div>
          </div>
        </div>

        <button type="button" class="tasbeeh-tap" data-action="tasbeeh" data-id="${esc(item.id)}">
          ${icon("plus")}
          <span>ایک بار پڑھا</span>
        </button>
      </section>

      <div class="section-kicker">
        ${icon("tasbeeh", "ic--sm")} اذکار چنیں
        <span class="t-xs muted" style="margin-inline-start:auto">${DUAS.length} اذکار</span>
      </div>

      <div class="tasbeeh-list">
        ${DUAS.map(d => {
          const c = Number(s.tasbeeh[d.id]) || 0;
          const done = c >= Math.max(1, Number(d.count) || 1);
          return `<button type="button" class="tasbeeh-item ${d.id === item.id ? "is-active" : ""} ${done ? "is-done" : ""}"
            data-action="tasbeeh-select" data-id="${esc(d.id)}">
            <span class="tasbeeh-item__n num">${c}</span>
            <span class="grow">
              <span class="tasbeeh-item__t">${esc(d.title)}</span>
              <span class="tasbeeh-item__s">${esc(d.cat)} · ہدف ${esc(d.count)}</span>
            </span>
            ${done ? icon("check") : icon("chevron", "chev")}
          </button>`;
        }).join("")}
      </div>

      <button type="button" class="glass card card--sm row" style="width:100%;text-align:start;margin-top:14px"
        data-action="go" data-to="/audio-playlist">
        <span class="orb orb--sm" aria-hidden="true">${icon("audio")}</span>
        <span class="grow">
          <span class="mihrab__title" style="display:block">آڈیو لائبریری</span>
          <span class="mihrab__meta" style="display:block">اذکار و تسبیحات کی اصل انسانی آواز</span>
        </span>
        ${icon("chevron", "chev")}
      </button>

      <p class="center muted ur" style="font-size:10.5px;margin-top:14px">گنتی اسی آلے پر محفوظ رہتی ہے · اذکار مستند روایات سے</p>
    `
  };
}

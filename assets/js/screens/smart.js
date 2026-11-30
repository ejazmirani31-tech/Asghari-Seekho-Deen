/* Smart search screen: question → recognised topic → Maslak → translation
   preference → the complete step-by-step lesson. Every word of religious
   content comes from the app's verified lesson data. */

import { FIQH, fiqhBadge, fiqhLabel } from "../data.js";
import { PRAYERS, fardCount, defaultPart, buildLesson } from "../salah-lessons.js";
import {
  SMART_TEXT, SMART_EXAMPLES, SMART_LANGS, TOPIC_ROUTES, TOPIC_NAMES,
  smartLang, prayerLabel
} from "../smart-search.js";
import { verifyLesson } from "../salah-verify.js";
import { icon } from "../icons.js";
import { appbar, esc } from "../ui.js";
import { get } from "../store.js";

const FIQH_NAME = {
  jafari: { ur: "اہلِ تشیع (جعفری)", en: "Ahl-e-Tashi (Ja'fari)", sr: "اہلِ تشیع (جعفری)" }
};

function fiqhName(id, lang) {
  return (FIQH_NAME[id] && FIQH_NAME[id][smartLang(lang)]) || fiqhLabel(id);
}

function promptCard(title, sub, stage, x, voice) {
  return `<section class="glass smart-prompt" style="margin-top:12px">
    <div class="row row--top" style="gap:10px">
      <span class="orb orb--sm" aria-hidden="true">${icon(stage === "fiqh" ? "shield" : stage === "translation" ? "volume" : "compass")}</span>
      <div class="grow">
        <div class="t-md ur-ui">${esc(title)}</div>
        <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(sub)}</p>
      </div>
      <button type="button" class="orb orb--xs" data-action="smart-speak" data-stage="${stage}"
        aria-label="${esc(x.listenPrompt)}">${icon(voice ? "pause" : "volume", "ic--sm")}</button>
    </div>
  </section>`;
}

export function smart() {
  const s = get();
  const lang = smartLang(s.lang);
  const x = SMART_TEXT[lang];
  const smart = s.smart || {};
  const stage = smart.stage || "idle";
  const intent = smart.intent || null;
  const query = smart.query || "";
  const prayerId = intent && intent.prayerId ? intent.prayerId : "";

  const preview = prayerId
    ? buildLesson(s.fiqh, prayerId, defaultPart(s.fiqh, prayerId))
    : null;
  const check = preview
    ? verifyLesson(preview, s.fiqh, { lang, translationOn: smart.translation !== "no" })
    : null;

  const form = `
    <form data-form="smart-search" class="smart-search glass" role="search">
      <div class="smart-search__field">
        ${icon("search", "smart-search__ic")}
        <input id="smart-q" name="q" type="search" value="${esc(query)}"
          placeholder="${esc(x.placeholder)}" autocomplete="off" spellcheck="false"
          aria-label="${esc(x.placeholder)}" />
        <button type="button" class="smart-mic ${smart.listening ? "is-on" : ""}" data-action="smart-voice"
          aria-label="${esc(x.voice)}" aria-pressed="${Boolean(smart.listening)}">
          ${icon(smart.listening ? "pause" : "mic", "ic--sm")}
        </button>
      </div>
      <div class="row" style="gap:8px;margin-top:10px">
        <button type="submit" class="btn btn--primary" style="flex:1.4">
          ${icon("spark", "ic--sm")} ${esc(x.ask)}
        </button>
        <button type="button" class="btn btn--soft" style="flex:1" data-action="smart-reset">
          ${icon("refresh", "ic--sm")} ${esc(x.clear)}
        </button>
      </div>
      ${smart.listening ? `<p class="smart-search__state">${icon("mic", "ic--sm")} ${esc(x.listening)}</p>` : ""}
      ${smart.error ? `<p class="smart-search__state is-warn">${icon("info", "ic--sm")} ${esc(x.voiceFail)}</p>` : ""}
    </form>`;

  let body = "";

  if (stage === "fiqh") {
    body = `
      ${promptCard(x.fiqhQ, x.fiqhSub, "fiqh", x, s.speakingId === "smart-fiqh")}
      <div class="stack stack--sm" style="margin-top:12px" role="radiogroup" aria-label="${esc(x.fiqhQ)}">
        ${FIQH.map(f => `
          <button type="button" role="radio" aria-checked="false" class="choice"
            data-action="smart-fiqh" data-value="${f.id}">
            <span class="choice__mark" aria-hidden="true">${fiqhName(f.id, lang).slice(0, 1)}</span>
            <span class="grow">
              <span class="row" style="gap:8px;align-items:center">
                <span class="choice__name">${esc(fiqhName(f.id, lang))}</span>
                ${fiqhBadge(f.id)}
              </span>
              <span class="choice__latin" style="display:block">${f.latin}</span>
              <span class="choice__sample" style="display:block">${f.note}</span>
            </span>
            <span class="choice__radio">${icon("check")}</span>
          </button>`).join("")}
      </div>
      <div class="mini-note" style="margin-top:12px">
        ${icon("shield", "ic--sm")}
        <p>${esc(x.fiqhSub)}</p>
      </div>`;
  } else if (stage === "translation") {
    body = `
      ${promptCard(x.translationQ, x.translationSub, "translation", x, s.speakingId === "smart-translation")}
      <div class="glass card" style="margin-top:12px">
        <div class="smart-kv">
          <span class="smart-kv__k">${esc(x.fiqhNow)}</span>
          <span class="smart-kv__v">${esc(fiqhName(s.fiqh, lang))} ${fiqhBadge(s.fiqh)}</span>
          <button type="button" class="btn btn--ghost btn--tiny" data-action="smart-change-fiqh">${esc(x.changeFiqh)}</button>
        </div>
        <div class="smart-kv">
          <span class="smart-kv__k">${esc(x.langNow)}</span>
          <span class="smart-kv__v">${lang === "en" ? "English" : lang === "sr" ? "سرائیکی" : "اردو"}</span>
          <span class="tag">${esc(x.verified)}</span>
        </div>
        ${check ? `<div class="smart-kv">
          <span class="smart-kv__k">${esc(x.summary)}</span>
          <span class="smart-kv__v">
            <span class="num" dir="ltr">${check.steps}</span> قدم ·
            فاتحہ <span class="num" dir="ltr">${check.fatihaAyahs}/7</span> ·
            <span class="num" dir="ltr">${check.human}</span> انسانی تلاوت
          </span>
        </div>` : ""}
      </div>

      <div class="stack stack--sm" style="margin-top:12px">
        <button type="button" class="choice is-answer" data-action="smart-translation" data-value="yes">
          <span class="choice__mark" aria-hidden="true">${icon("volume")}</span>
          <span class="grow">
            <span class="choice__name">${esc(x.yes)}</span>
            <span class="choice__sample" style="display:block">${esc(x.translationSub)} ${lang === "en" ? "English" : lang === "sr" ? "سرائیکی" : "اردو"}</span>
          </span>
          <span class="choice__radio">${icon("check")}</span>
        </button>
        <button type="button" class="choice is-answer" data-action="smart-translation" data-value="no">
          <span class="choice__mark" aria-hidden="true">${icon("quran")}</span>
          <span class="grow">
            <span class="choice__name">${esc(x.no)}</span>
            <span class="choice__sample" style="display:block">${esc(x.translationQ)}</span>
          </span>
          <span class="choice__radio">${icon("check")}</span>
        </button>
      </div>

      <div class="mini-note" style="margin-top:12px">
        ${icon("shield", "ic--sm")}
        <p>قرآن، سورتیں، دعائیں اور تسبیحات کا اصل عربی متن کبھی تبدیل نہیں ہوتا — صرف ترجمہ کی زبان بدلتی ہے۔</p>
      </div>`;
  } else if (stage === "prayer") {
    body = `
      ${promptCard(x.prayerQ, x.prayerSub, "prayer", x, s.speakingId === "smart-prayer")}
      <div class="prayer-grid">
        ${PRAYERS.map(p => `
          <button type="button" class="prayer-card" data-action="smart-prayer" data-value="${p.id}">
            <span class="prayer-card__name">${esc(prayerLabel(p.id, lang))}</span>
            <span class="prayer-card__fard"><span class="num">${fardCount(s.fiqh, p.id)}</span> فرض</span>
            <span class="prayer-card__time">${p.time}</span>
          </button>`).join("")}
      </div>`;
  } else if (stage === "result" && intent && TOPIC_ROUTES[intent.kind]) {
    const topic = (TOPIC_NAMES[intent.kind] || {})[lang] || TOPIC_NAMES[intent.kind].ur;
    body = `
      <section class="glass card" style="margin-top:12px">
        <div class="row row--top" style="gap:10px">
          <span class="orb orb--sm" aria-hidden="true">${icon("check")}</span>
          <div class="grow">
            <div class="t-md ur-ui">${esc(x.resultTitle)}</div>
            <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.resultBody)}</p>
            <div class="tag" style="margin-top:8px">${esc(topic)}</div>
          </div>
        </div>
        <button type="button" class="btn btn--primary btn--block" style="margin-top:12px"
          data-action="smart-open" data-to="${TOPIC_ROUTES[intent.kind]}" data-surah="${esc(intent.surahId || "")}">
          ${esc(x.open)} ${icon("arrowLeft")}
        </button>
      </section>`;
  } else if (stage === "unknown") {
    body = `
      <section class="glass card" style="margin-top:12px">
        <div class="row row--top" style="gap:10px">
          <span class="orb orb--sm" aria-hidden="true">${icon("info")}</span>
          <div class="grow">
            <div class="t-md ur-ui">${esc(x.unknownTitle)}</div>
            <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.unknownBody)}</p>
          </div>
        </div>
        <div class="section-kicker" style="margin-top:12px">${icon("spark", "ic--sm")} ${esc(x.suggestions)}</div>
        <div class="smart-examples">
          ${PRAYERS.map(p => `<button type="button" class="smart-chip" data-action="smart-prayer" data-value="${p.id}">
            ${icon("mosque", "ic--sm")}<span>${esc(prayerLabel(p.id, lang))}</span></button>`).join("")}
        </div>
      </section>`;
  } else if (stage === "started") {
    body = `
      <section class="glass card" style="margin-top:12px">
        <div class="row row--top" style="gap:10px">
          <span class="orb orb--sm" aria-hidden="true">${icon("check")}</span>
          <div class="grow">
            <div class="t-md ur-ui">${esc(x.summary)}</div>
            <p class="t-xs muted ur" style="line-height:2;margin-top:2px">
              ${prayerId ? esc(prayerLabel(prayerId, lang)) : ""} · ${esc(fiqhName(s.fiqh, lang))} · ${esc(x.verified)}
            </p>
          </div>
        </div>
        <div class="row" style="gap:8px;margin-top:12px">
          <button type="button" class="btn btn--primary" style="flex:1.3" data-action="smart-open" data-to="/salah">
            ${esc(x.open)} ${icon("arrowLeft")}
          </button>
          <button type="button" class="btn btn--soft" style="flex:1" data-action="smart-reset">${esc(x.clear)}</button>
        </div>
      </section>`;
  } else {
    body = `
      <section class="glass card" style="margin-top:12px">
        <div class="row row--top" style="gap:10px">
          <span class="orb orb--sm" aria-hidden="true">${icon("search")}</span>
          <div class="grow">
            <div class="t-md ur-ui">${esc(x.title)}</div>
            <p class="t-xs muted ur" style="line-height:2;margin-top:2px">${esc(x.sub)}</p>
            <div class="smart-langs">
              ${SMART_LANGS.map(id => `<span class="smart-lang ${id === lang ? "is-on" : ""}">${id === "en" ? "English" : id === "sr" ? "سرائیکی" : "اردو"}</span>`).join("")}
              <span class="smart-lang">${icon("mic", "ic--sm")}</span>
            </div>
          </div>
        </div>
      </section>
      <div class="section-kicker" style="margin-top:14px">${icon("spark", "ic--sm")} ${esc(x.examples)}</div>
      <div class="smart-examples">
        ${SMART_EXAMPLES[lang].map(q => `<button type="button" class="smart-chip" data-action="smart-example" data-value="${esc(q)}">
          ${icon("search", "ic--sm")}<span>${esc(q)}</span></button>`).join("")}
      </div>`;
  }

  return {
    title: `${x.title} — Asghari Seekho Deen`,
    html: `
      ${appbar({
        title: x.title,
        sub: "Smart search · Saraiki · Urdu · English",
        back: true,
        right: `<span class="badge badge--soft">${icon("spark", "ic--sm")} ${esc(x.verified)}</span>`
      })}
      ${form}
      ${body}
      <p class="center muted ur" style="font-size:10.5px;line-height:2;margin-top:16px">
        صرف تصدیق شدہ مواد · اصل عربی متن میں کوئی تبدیلی نہیں · اختلافی مسائل میں اپنے مفتی سے رجوع کریں
      </p>
    `
  };
}

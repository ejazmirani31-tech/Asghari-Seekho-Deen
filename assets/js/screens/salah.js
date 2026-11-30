import {
  SALAH_TIPS, TRANSLATION_LANGS, salahSteps,
  salahImageFor, t, fiqhBadge, fiqhLabel
} from "../data.js";
import { PRAYERS, prayerParts, fardCount, lessonView } from "../salah-lessons.js";
import { icon, prayerIcon } from "../icons.js";
import { appbar, progress, esc } from "../ui.js";
import { get } from "../store.js";
import { posturePhoto } from "../postures.js";
import { playerCard } from "./audio.js";
import { verifyLesson } from "../salah-verify.js";
import { ayahTranslationInfo, surahMeta } from "../salah-text.js";
import { stepAudioInfo } from "../recitations.js";

export function salah() {
  const s = get();
  const v = lessonView(s);
  const { prayer, part, parts, steps, index, step, done, completed } = v;
  const isLast = index === steps.length - 1;
  const pct = Math.round((done.length / steps.length) * 100);
  const imageKey = salahImageFor(s.salah, s.fiqh, step.baseId || "qiyam");
  const audioKey = `lesson-${index}-ar`;

  /* The learner is asked once whether they want a translation. The answer is
     independent of Smart Search, and the language always follows the app's
     communication language. */
  const smart = s.smart || {};
  const asked = Boolean(s.salah.translationAsked) || Boolean(smart.active);
  const translationOn = asked && (smart.active
    ? smart.translation !== "no"
    : s.salah.translation !== "no");
  const lessonLang = smart.active && ["ur", "en", "sr"].includes(smart.lang) ? smart.lang : (s.lang || "ur");
  const langKey = lessonLang === "en" ? "en" : lessonLang === "sr" ? "sr" : "ur";
  const langCode = langKey === "en" ? "en" : langKey === "sr" ? "skr" : "ur";
  const langDir = langKey === "en" ? "ltr" : "rtl";
  const trLang = TRANSLATION_LANGS.find(l => l.id === langKey) || TRANSLATION_LANGS[0];
  const audioInfo = stepAudioInfo(step.audioId || step.baseId, step.methodArabic);
  const audioPlaying = s.speakingId === audioKey;
  const audioPaused = audioPlaying && Boolean(s.salah.audioPaused);

  let trText = step[langKey] || "";
  let trFallback = false;
  if (!trText && step.verifiedQuran && langKey === "sr" && step.ur) {
    trText = step.ur;
    trFallback = true;
  }
  const trLabel = trFallback ? "اردو — تصدیق شدہ" : trLang.label;
  const trCode = trFallback ? "ur" : langCode;
  const trDir = trFallback ? "rtl" : langDir;
  const trKey = `lesson-${index}-${langKey}`;
  const trActive = s.speakingId === trKey;
  const verify = verifyLesson(v, s.fiqh, { lang: langKey, translationOn });

  return {
    title: `${prayer.name} سیکھیں — Asghari Seekho Deen`,
    html: `
      ${appbar({
        title: `${prayer.name} — قدم بہ قدم`,
        sub: `${fiqhLabel(s.fiqh)} · ${part.name} · ${part.rakats} رکعت`,
        right: fiqhBadge(s.fiqh)
      })}

      ${!asked ? `<section class="glass card" style="margin-top:2px;margin-bottom:12px" aria-label="ترجمہ کا انتخاب">
        <div class="row row--between" style="align-items:flex-start;gap:8px">
          <div class="grow">
            <div class="t-md ur-ui">ترجمہ چاہیے؟</div>
            <p class="ur muted" style="font-size:11px;line-height:2;margin-top:2px">
              آپ جس زبان میں بات کرتے ہیں (${trLang.label}) اسی میں ترجمہ دکھایا اور سنایا جائے گا۔
              اصل عربی متن اور اس کی تلاوت ہر صورت برقرار رہے گی۔
            </p>
          </div>
          <span class="tag">${trLang.label}</span>
        </div>
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <button type="button" class="btn btn--primary btn--tiny" style="flex:1.3"
            data-action="lesson-translation" data-value="yes">ہاں — ترجمہ دکھائیں</button>
          <button type="button" class="btn btn--soft btn--tiny" style="flex:1"
            data-action="lesson-translation" data-value="no">نہیں — صرف عربی</button>
        </div>
      </section>` : ""}

      <div class="prayer-grid" style="margin-top:2px">
        ${PRAYERS.map(p => {
          const others = prayerParts(s.fiqh, p.id).filter(x => x.kind !== "fard");
          return `<button type="button" class="prayer-card ${p.id === prayer.id ? "is-active" : ""}"
            data-action="lesson-prayer" data-value="${p.id}" aria-pressed="${p.id === prayer.id}">
            <span class="prayer-card__name"><span class="prayer-card__glyph" aria-hidden="true">${icon(prayerIcon(p.id), "ic--sm")}</span>${p.name}</span>
            <span class="prayer-card__fard"><span class="num">${fardCount(s.fiqh, p.id)}</span> فرض</span>
            <span class="prayer-card__time">${p.time}</span>
            <span class="prayer-card__extra">${others.length
              ? others.map(x => `${x.name} ${x.count || x.rakats}`).join("<br />")
              : "—"}</span>
          </button>`;
        }).join("")}
      </div>

      <div class="namaz-order" style="margin-top:10px" role="group" aria-label="${prayer.name} کے حصے">
        ${parts.map(p => `
          <button type="button" class="chip ${p.id === part.id ? "is-active" : ""}"
            data-action="lesson-part" data-value="${p.id}">
            ${p.name} <span class="num">${p.count || p.rakats}</span>
          </button>`).join("")}
      </div>

      <section class="namaz-hero" style="margin-top:12px">
        <span class="namaz-hero__pattern" aria-hidden="true"></span>
        <span class="namaz-hero__arch" aria-hidden="true"></span>

        <div class="namaz-hero__grid">
          <div class="namaz-hero__frame">
            ${imageKey
              ? `<img src="${posturePhoto(s.fiqh, step.posture)}" data-media="${esc(imageKey)}" alt="${step.name} — ${fiqhLabel(s.fiqh)} طریقہ" />`
              : `<img src="${posturePhoto(s.fiqh, step.posture)}" alt="${step.name} — بالغ مرد، ${fiqhLabel(s.fiqh)} طریقہ" />`}
          </div>
          <div class="namaz-hero__info">
            <div class="namaz-hero__step">${part.name} · رکعت <span class="num" dir="ltr">${step.rakat} / ${step.ofRakats}</span></div>
            <div class="namaz-hero__name">${step.name}</div>
            <span class="namaz-hero__badge" dir="rtl">${step.arabicName}</span>
            <span class="namaz-hero__rule" aria-hidden="true"></span>
            <p class="namaz-hero__note">${step.note}</p>
            <div class="namaz-hero__step" style="margin-top:8px">قدم <span class="num" dir="ltr">${index + 1} / ${steps.length}</span></div>
          </div>
        </div>

        <div class="namaz-nav">
          <button type="button" class="iconbtn" data-action="lesson-prev" aria-label="پچھلا قدم" ${index === 0 ? "disabled" : ""}>${icon("arrowRight")}</button>
          <div class="namaz-beads" role="group" aria-label="سبق کے قدم">
            ${steps.map((st, i) => `
              <button type="button" data-action="lesson-step" data-value="${i}" aria-label="${st.name}"
                class="${i === index ? "is-active" : done.includes(st.key) ? "is-done" : ""}"></button>`).join("")}
          </div>
          <button type="button" class="iconbtn" data-action="lesson-next" aria-label="اگلا قدم">${icon("arrowLeft")}</button>
        </div>
      </section>

      <section class="tasbeeh-panel" style="margin-top:12px">
        <div class="row row--between" style="margin-bottom:2px">
          <div class="grow">
            <div class="eyebrow latin" style="color:var(--gold-soft)">${part.name} · رکعت ${step.rakat} · ${step.name}</div>
            <div class="t-xs muted latin" style="margin-top:2px">${prayer.name} — ${step.arabicName}</div>
          </div>
          <span class="tag">${!step.ar ? "بغیر تلاوت" : audioInfo.kind === "human" ? "اصل آڈیو" : "آلے کی آواز"}</span>
        </div>

        ${step.ayahs && step.ayahs.length
          ? quranBlock(s, step, index, translationOn, langKey, langCode, langDir)
          : step.ar ? `
          <p class="ar center lesson-arabic" lang="ar" dir="rtl">${step.ar}</p>
          <p class="latin t-xs muted center" style="line-height:1.7">${step.translit}</p>
        ` : ""}

        ${step.ar ? `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <button type="button" class="btn btn--soft btn--tiny" data-action="lesson-play"
            aria-label="${audioPlaying ? (audioPaused ? "تلاوت جاری رکھیں" : "تلاوت روکیں") : "تلاوت سنیں"}">
            ${icon(audioPaused ? "play" : audioPlaying ? "pause" : "volume", "ic--sm")}
            ${audioPlaying ? (audioPaused ? "جاری رکھیں" : "روکیں") : "تلاوت سنیں"}
          </button>
          <button type="button" class="btn btn--ghost btn--tiny" data-action="lesson-replay">
            ${icon("repeat", "ic--sm")} دوبارہ
          </button>
          ${audioPlaying ? `<button type="button" class="btn btn--ghost btn--tiny" data-action="lesson-stop">
            ${icon("stop", "ic--sm")} بند کریں
          </button>` : ""}
        </div>
        <p class="t-xs muted" style="margin-top:6px;line-height:1.8">
          ${esc(audioInfo.label)} — ${esc(audioInfo.detail)}
        </p>` : `<div class="mini-note" style="margin-top:10px">
          ${icon("info", "ic--sm")}
          <p>یہ قدم عمل سکھاتا ہے؛ اس میں کوئی تلاوت نہیں۔ اگلے قدم سے عربی متن اور آڈیو شروع ہوتی ہے۔</p>
        </div>`}

        ${asked && !translationOn ? `<div class="mini-note" style="margin-top:10px">
          ${icon("info", "ic--sm")}
          <p>ترجمہ بند ہے — صرف اصل عربی متن اور تلاوت۔
            <button type="button" class="btn btn--ghost btn--tiny" style="margin-top:6px"
              data-action="lesson-translation" data-value="yes">ترجمہ شامل کریں</button>
          </p>
        </div>` : ""}

        ${translationOn ? (trText ? `<div class="tasbeeh__tr">
          <div class="tasbeeh__row is-primary" data-lang="${langKey}" lang="${trCode}" dir="${trDir}">
            <span class="tasbeeh__lbl">${trLabel}</span>
            <p class="tasbeeh__txt">${esc(trText)}</p>
            <button type="button" class="tasbeeh__play ${trActive ? "is-playing" : ""}"
              data-action="lesson-audio" data-lang="${langKey}"
              aria-label="${trLabel} ترجمہ ${trActive && !s.salah.audioPaused ? "روکیں" : "سنیں"}">
              ${icon(trActive ? (s.salah.audioPaused ? "play" : "pause") : "volume", "ic--sm")}
            </button>
            <button type="button" class="tasbeeh__play" data-action="lesson-audio-replay" data-lang="${langKey}"
              aria-label="${trLabel} ترجمہ دوبارہ سنیں">
              ${icon("repeat", "ic--sm")}
            </button>
          </div>
          ${trFallback ? `<p class="t-xs muted" style="margin-top:8px;line-height:1.9">
            سرائیکی میں قرآن کا تصدیق شدہ ترجمہ ابھی دستیاب نہیں؛ اوپر اردو کا تصدیق شدہ ترجمہ دکھایا گیا ہے۔
          </p>` : ""}
        </div>` : `<div class="mini-note" style="margin-top:10px">
          ${icon("info", "ic--sm")}
          <p>اس زبان میں اس رکن کا تصدیق شدہ ترجمہ دستیاب نہیں — عربی متن اور تلاوت مکمل ہیں۔</p>
        </div>`) : ""}

        ${step.urdu ? `<p class="ur lesson-method">
          <span class="lesson-method__lbl">طریقہ:</span> ${esc(step.urdu)}
        </p>` : ""}

        ${step.note ? `<div class="mini-note" style="margin-top:10px">
          ${icon("info", "ic--sm")}
          <p>${step.note}</p>
        </div>` : ""}
      </section>

      ${verifyCard(verify)}

      <div class="stack--sm stack" style="margin-top:12px">
        <div class="row" style="gap:8px">
          <button type="button" class="btn btn--soft" style="flex:1" data-action="lesson-prev" ${index === 0 ? "disabled" : ""}>
            ${icon("arrowRight")} پچھلا
          </button>
          <button type="button" class="btn btn--primary" style="flex:1.4" data-action="lesson-next">
            ${isLast ? "سبق مکمل کریں" : "اگلا قدم"} ${icon("arrowLeft")}
          </button>
        </div>
        <div class="row" style="gap:8px">
          <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="lesson-replay">
            ${icon("volume", "ic--sm")} یہ قدم دوبارہ سنیں
          </button>
          <button type="button" class="btn btn--ghost btn--tiny" style="flex:1" data-action="lesson-restart">
            ${icon("repeat", "ic--sm")} پہلے سے شروع کریں
          </button>
        </div>
      </div>

      ${completed ? `
        <div class="glass card" style="margin-top:12px;text-align:center">
          <div class="orb orb--lg" style="margin:4px auto 8px;color:var(--tertiary)">${icon("check")}</div>
          <div class="t-md ur-ui">مبارک ہو — ${prayer.name} کی ${part.name} مکمل ہو گئی</div>
          <p class="ur muted" style="font-size:11px;margin-top:6px">
            آپ نے ${steps.length} قدم طے کیے۔ کسی بھی قدم پر واپس جا کر دہرا سکتے ہیں۔
          </p>
          <div class="row" style="gap:8px;margin-top:12px">
            <button type="button" class="btn btn--soft btn--tiny" style="flex:1" data-action="lesson-restart">دوبارہ شروع کریں</button>
            <button type="button" class="btn btn--primary btn--tiny" style="flex:1" data-action="lesson-step" data-value="0">پہلا قدم دیکھیں</button>
          </div>
        </div>` : ""}

      <div class="section-kicker">
        ${icon(prayerIcon(prayer.id), "ic--sm")} ${prayer.name} · ${part.name}
        <span class="t-xs muted" style="margin-inline-start:auto;font-family:'Plus Jakarta Sans',sans-serif">${done.length}/${steps.length} · ${pct}٪</span>
      </div>
      ${progress(pct, "progress--sm")}

      <div class="glass card" style="margin-top:16px">
        <div class="namaz-card-head">
          <div>
            <h3>${t("salah.tips", s.lang)}</h3>
            <p>${t("salah.tipsSub", s.lang)}</p>
          </div>
          <span class="set-ic" aria-hidden="true">${icon("spark", "ic--sm")}</span>
        </div>
        <ul class="tips">${SALAH_TIPS.map(tip => `<li>${tip}</li>`).join("")}</ul>
      </div>

      <button type="button" class="duas-foot" style="width:100%;text-align:start;margin-top:14px" data-action="go" data-to="/salah-extended">
        <span class="orb orb--sm" aria-hidden="true">${icon("mic")}</span>
        <span class="grow">
          <span class="mihrab__title" style="display:block">${t("salah.practice", s.lang)}</span>
          <span class="mihrab__meta" style="display:block">${t("salah.practiceSub", s.lang)}</span>
        </span>
        ${icon("chevron", "chev")}
      </button>

      <p class="center muted ur" style="font-size:10.5px;margin-top:14px">طریقہ: ${fiqhLabel(s.fiqh)} · اختلافی مسائل میں اپنے مفتی سے رجوع کریں</p>
    `
  };
}

export function salahExtended() {
  const s = get();
  const steps = salahSteps(s.fiqh);
  const done = s.salah.done || [];
  const pct = Math.round((done.length / steps.length) * 100);
  const recording = s.practice.recording;
  const recKey = s.practice.recKey || "";
  const bars = Array.from({ length: 16 }, () => "<span></span>").join("");

  return {
    title: "نماز مکمل مع لائیو آڈیو، مشق و ایڈمن",
    html: `
      ${appbar({
        title: "لائیو آڈیو و مشق",
        sub: "Salah lab · audio & practice",
        back: true,
        right: `<span class="badge badge--jafari">${icon("volume", "ic--sm")}</span>`
      })}

      <div class="glass glass--aqua hero">
        <div class="row row--between row--top">
          <div class="grow">
            <div class="eyebrow latin">Practice studio</div>
            <div class="t-lg ur-ui" style="margin-top:2px">سنو، دہراؤ، پھر پڑھو</div>
            <p class="ur muted" style="font-size:11px;margin-top:2px">مرد قاری کی آواز کے ساتھ ہر رکن کی مشق — ریکارڈنگ مقامی طور پر رہتی ہے۔</p>
          </div>
          <div class="streak">${icon("flame")} <span class="num">${done.length}/${steps.length}</span></div>
        </div>
        <div style="margin-top:12px">${progress(pct)}</div>
      </div>

      ${playerCard("mt")}

      <div class="glass card record ${recording ? "is-recording" : ""}" style="margin-top:14px;text-align:center">
        <div class="row row--between">
          <div class="t-md ur-ui">آواز میں مشق</div>
          <span class="tag">${recording ? "ریکارڈنگ جاری" : recKey ? "محفوظ شدہ" : "تیار"}</span>
        </div>

        <div class="orb orb--lg ${recording ? "is-playing" : ""}" data-action="record" role="button" tabindex="0"
          aria-label="${recording ? "ریکارڈنگ روکیں" : "ریکارڈنگ شروع کریں"}" style="margin:14px auto 0">
          ${icon(recording ? "stop" : recKey ? "repeat" : "mic")}
        </div>

        <div class="record__timer num" data-record-time style="margin-top:10px">
          ${recording ? "0.0s" : recKey ? "ریکارڈ شدہ" : "00:00"}
        </div>

        <div class="wave" style="justify-content:center;margin-top:10px">${bars}</div>

        <p class="ur muted" style="font-size:11px;margin-top:8px">
          ${recording
            ? "ریکارڈ ہو رہا ہے… واضح آواز میں «سبحان ربی العظیم» پڑھیں، پھر روکنے کے لیے دبائیں"
            : recKey
              ? "اپنی ریکارڈنگ سنیں اور اصل تلاوت سے موازنہ کریں — کوئی خودکار نمبر نہیں لگایا جاتا"
              : "مائیک دبائیں اور رکوع کی تسبیح تین بار پڑھیں؛ ریکارڈنگ اسی آلے پر محفوظ رہے گی"}
        </p>

        ${recKey && !recording
          ? `<audio controls preload="metadata" data-media-audio="${esc(recKey)}" style="width:100%;margin-top:10px"></audio>
             <button type="button" class="btn btn--ghost btn--tiny" style="margin-top:8px" data-action="practice-reset">ریکارڈنگ حذف کریں</button>`
          : ""}
      </div>

      <div class="glass card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">ارکان کی مشق</div>
            <div class="t-xs muted">ہر رکن کو مکمل نشان زد کریں</div>
          </div>
          <span class="badge badge--soft"><span class="num">${done.length}</span>/${steps.length}</span>
        </div>

        <div class="list">
          ${steps.map((st, i) => `
            <button type="button" class="rowitem" data-action="salah-done" data-id="${st.id}" style="width:100%">
              <span class="rowitem__ic" style="border-radius:12px">${icon(done.includes(st.id) ? "check" : "mosque", "ic--sm")}</span>
              <span class="rowitem__body">
                <span class="rowitem__title" style="display:block">${st.name}</span>
                <span class="rowitem__sub">${i + 1}. ${st.arabicName}</span>
              </span>
              <span class="check" style="${done.includes(st.id) ? "" : "background:rgba(115,119,124,.08);border-color:rgba(115,119,124,.2);color:transparent"}">${icon("check", "ic--sm")}</span>
            </button>`).join("")}
        </div>
      </div>

      <div class="row" style="gap:10px;margin-top:16px">
        <button type="button" class="btn btn--soft" style="flex:1" data-action="go" data-to="/salah">ارکان دیکھیں</button>
        <button type="button" class="btn btn--primary" style="flex:1.3" data-action="go" data-to="/duas-azkar">دعائیں سیکھیں ${icon("arrowLeft")}</button>
      </div>
    `,
    mount(root) {
      if (window.__practiceTimer) { clearInterval(window.__practiceTimer); window.__practiceTimer = null; }
      const el = root.querySelector("[data-record-time]");
      if (!el || !recording) return;
      const start = Number(s.practice.startedAt) || Date.now();
      const tick = () => { el.textContent = `${((Date.now() - start) / 1000).toFixed(1)}s`; };
      tick();
      window.__practiceTimer = setInterval(tick, 200);
      setTimeout(() => { clearInterval(window.__practiceTimer); }, 300000);
    }
  };
}

/* ---- a complete Qur'anic surah inside a prayer, ayah by ayah ---- */
function quranBlock(s, step, index, translationOn, langKey, langCode, langDir) {
  const ayahs = Array.isArray(step.ayahs) && step.ayahs.length ? step.ayahs : [];
  const surahId = step.baseId === "surah" ? "ikhlas" : "fatiha";
  const meta = step.surah || surahMeta(surahId);
  const expected = surahId === "fatiha" ? 7 : 4;
  const allKey = `lesson-${index}-ar`;
  const playingAll = s.speakingId === allKey;
  const pausedAll = playingAll && Boolean(s.salah.audioPaused);
  const latinName = surahId === "fatiha" ? "Surah Al-Fatiha" : "Surah Al-Ikhlas";

  return `
    <div class="fatiha-block">
      <div class="row row--between" style="align-items:center;gap:8px">
        <div class="grow">
          <div class="eyebrow latin" style="color:var(--gold-soft)">${latinName}</div>
          <div class="t-xs" style="color:rgba(251,247,236,.72);margin-top:2px">
            ${meta ? meta.name : ""} — مکمل سورت — <span class="num" dir="ltr">${ayahs.length}/${expected}</span> آیات
          </div>
        </div>
        <button type="button" class="btn btn--ghost btn--tiny" data-action="lesson-play"
          aria-label="مکمل سورت ${playingAll && !pausedAll ? "روکیں" : "سنیں"}">
          ${icon(pausedAll ? "play" : playingAll ? "pause" : "volume", "ic--sm")} مکمل تلاوت
        </button>
      </div>

      ${translationOn && langKey === "sr" ? `<p class="t-xs muted" style="margin-top:8px;line-height:1.9">
        سرائیکی میں اس سورت کا تصدیق شدہ ترجمہ ابھی دستیاب نہیں؛ ہر آیت کے ساتھ اردو کا تصدیق شدہ ترجمہ دکھایا گیا ہے۔
      </p>` : ""}

      <ol class="fatiha-list">
        ${ayahs.map(a => {
          const key = `ayah-${surahId}-${a.n}`;
          const playing = s.speakingId === key;
          const paused = playing && Boolean(s.salah.audioPaused);
          const tr = ayahTranslationInfo(a, langKey);
          return `<li class="fatiha-ayah ${playing ? "is-playing" : ""}">
            <div class="fatiha-ayah__head">
              <span class="ayah-medallion">${a.n}</span>
              <button type="button" class="orb orb--xs" data-action="lesson-ayah"
                data-surah="${surahId}" data-n="${a.n}"
                aria-label="آیت ${a.n} ${playing && !paused ? "روکیں" : "سنیں"}">
                ${icon(paused ? "play" : playing ? "pause" : "volume", "ic--sm")}
              </button>
              <button type="button" class="tasbeeh__play" data-action="lesson-ayah-replay"
                data-surah="${surahId}" data-n="${a.n}" aria-label="آیت ${a.n} دوبارہ سنیں">
                ${icon("repeat", "ic--sm")}
              </button>
            </div>
            <p class="ar" lang="ar" dir="rtl">${a.ar}</p>
            ${translationOn && tr.text ? `<p class="fatiha-ayah__tr" lang="${tr.fallback ? "ur" : langCode}" dir="${tr.fallback ? "rtl" : langDir}">${esc(tr.text)}</p>` : ""}
          </li>`;
        }).join("")}
      </ol>

      <p class="latin t-xs muted" style="line-height:1.8;margin-top:8px">${esc(step.translit || "")}</p>
    </div>`;
}

/* ---- verification summary shown with every lesson ---- */
function verifyCard(check) {
  return `<section class="glass card verify-card" aria-label="سبق کی تصدیق">
    <div class="row row--between" style="align-items:flex-start;gap:8px">
      <div class="grow">
        <div class="t-md ur-ui">سبق کی تصدیق</div>
        <div class="t-xs muted">ارکان، عربی متن، سات آیاتِ فاتحہ اور آڈیو — دکھانے سے پہلے جانچ</div>
      </div>
      <span class="tag ${check.ok ? "is-ok" : "is-warn"}">${check.ok ? "مکمل" : "نوٹ"}</span>
    </div>

    <ul class="verify-list">
      ${check.checks.map(c => `<li class="${c.ok ? "is-ok" : "is-warn"}">
        ${icon(c.ok ? "check" : "info", "ic--sm")}<span>${esc(c.text)}</span>
      </li>`).join("")}
    </ul>

    ${check.issues.length ? `<div class="mini-note" style="margin-top:10px">
      ${icon("info", "ic--sm")}
      <p>${esc(check.issues.join(" · "))}</p>
    </div>` : ""}
  </section>`;
}

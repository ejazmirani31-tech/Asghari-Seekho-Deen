import { SURAHS, SURAH_BY_ID, TAJWEED, AYAH_TRANSLATIONS, QURAN_UI, SURAH_I18N, fiqhBadge } from "../data.js";
import { icon } from "../icons.js";
import { appbar, emptyState, esc } from "../ui.js";
import { get, isBookmarked } from "../store.js";
import { RECITER } from "../voice.js";

function ayahArabic(ayah, showTajweed) {
  return ayah.parts.map(part => {
    if (!part.r || !showTajweed) return part.t;
    return `<span class="tj tj--${part.r}" data-action="tj-rule" data-value="${part.r}">${part.t}</span>`;
  }).join("");
}

/* The reader's language decides the translation text, its script's font and
   its writing direction. Urdu lives on the ayah itself, the rest beside it. */
function translationFor(surahId, ayah, lang) {
  if (lang === "ur") return ayah.urdu;
  const entry = AYAH_TRANSLATIONS[`${surahId}:${ayah.n}`];
  return (entry && entry[lang]) || ayah.urdu;
}

export function render() {
  const s = get();
  const lang = s.lang || "ur";
  const q = QURAN_UI[lang] || QURAN_UI.ur;
  const dir = lang === "en" ? "ltr" : "rtl";
  const htmlLang = lang === "sr" ? "skr" : lang;

  const surah = SURAH_BY_ID[s.surah] || SURAHS[0];
  const info = SURAH_I18N[surah.id] || {};
  const meaning = (info.meaning && info.meaning[lang]) || surah.meaning;
  const place = (info.place && info.place[lang]) || surah.place;
  const activeRule = s.tjRule ? TAJWEED[s.tjRule] : null;

  return {
    title: `${q.title} — Asghari Seekho Deen`,
    html: `
      ${appbar({
        title: q.title,
        sub: "Al-Qur'an · Tajweed",
        right: `<div class="row" style="gap:6px">${fiqhBadge(s.fiqh)}<button class="iconbtn iconbtn--ghost" type="button" data-action="go" data-to="/settings" aria-label="${esc(q.settings)}">${icon("sliders")}</button></div>`
      })}

      <div class="glass card" style="margin-bottom:12px">
        <div class="row row--between" style="align-items:center;gap:10px">
          <div class="grow">
            <div class="t-md ur-ui">تجوید مشق — چار سورتیں</div>
            <div class="t-xs muted ur">یہاں صرف چار مشہور سورتوں کی تجوید مشق ہے۔ تمام 114 سورتیں، اردو و انگریزی ترجمہ اور آیت بہ آیت تلاوت مکمل قرآن میں موجود ہیں۔</div>
          </div>
          <button type="button" class="btn btn--primary btn--tiny" data-action="go" data-to="/quran">مکمل قرآن ${icon("arrowLeft", "ic--sm")}</button>
        </div>
      </div>

      <section class="quran-hero">
        <img class="quran-hero__img" src="./assets/images/redesign/quran-rehal.jpg" alt="رَحل پر رکھا ہوا مزین قرآنِ مجید" />
        <span class="quran-hero__veil" aria-hidden="true"></span>
        <span class="quran-hero__arch" aria-hidden="true"></span>

        <div class="quran-hero__title" dir="rtl">القرآن الكريم</div>
        <div class="quran-hero__sub">${esc(q.title)} — آرام سے پڑھیں، ترجمہ ساتھ دیکھیں</div>
        <div class="quran-hero__meta">
          <span class="pill">${icon("book", "ic--sm")} ${surah.name}</span>
          <span class="badge badge--soft">${esc(place)} · ${surah.ayahs.length} ${q.ayahUnit}</span>
        </div>
      </section>

      <div class="stack--sm stack" style="margin-top:12px">
        <label class="field__wrap">
          ${icon("search")}
          <input id="ayah-search" class="quran-ui" type="search" dir="${dir}" placeholder="${esc(q.search)}" aria-label="${esc(q.searchAria)}" />
          <span class="tag quran-ui">${esc(q.tag)}</span>
        </label>

        <div class="surah-rail" role="tablist" aria-label="${esc(q.surahs)}">
          ${SURAHS.map(x => `
            <button type="button" role="tab" aria-selected="${surah.id === x.id}"
              class="surah-pill ${surah.id === x.id ? "is-active" : ""}"
              data-action="surah" data-value="${x.id}">${lang === "en" ? x.latin : x.name.replace("سورۃ ", "")}</button>`).join("")}
        </div>
      </div>

      <div class="glass card card--sm" style="margin-top:12px">
        <div class="row row--between">
          <span class="ayah-card__surah">${surah.name}</span>
          <span class="badge badge--soft">${meaning}</span>
        </div>
        <div class="tajweed-strip">
          <span class="tajweed-strip__hint">${esc(q.hint)}</span>
          <div class="legend">
            ${Object.entries(TAJWEED).map(([k, v]) => `
              <button type="button" class="legend__item" data-action="tj-rule" data-value="${k}">
                <span class="dot dot--${k}"></span>${v.name}
              </button>`).join("")}
          </div>
        </div>

        ${activeRule ? `
          <div class="mini-note" style="margin-top:9px">
            ${icon("spark", "ic--sm")}
            <p><strong>${activeRule.name}</strong> — ${activeRule.desc}</p>
          </div>` : ""}
      </div>

      <div class="stack" style="margin-top:12px" id="ayah-list">
        ${surah.ayahs.map(a => {
          const id = `${surah.id}:${a.n}`;
          const saved = isBookmarked(id);
          const active = s.playingAyah === id;
          const paused = active && s.ayahPaused;
          const translation = translationFor(surah.id, a, lang);
          return `<article class="ayah-card" data-ayah="${a.n}">
            <span class="corner corner--tl" aria-hidden="true"></span>
            <span class="corner corner--br" aria-hidden="true"></span>

            <div class="ayah-card__head">
              <span class="ayah-medallion">${a.n}</span>
              <div class="ayah-card__meta">
                <span class="ayah-card__surah">${surah.name}</span>
                <span class="ayah-card__label">${esc(q.ayah)} ${a.n}</span>
              </div>
              <div class="ayah-card__tools">
                <button type="button" class="orb orb--xs ${active && !paused ? "is-playing" : ""}" data-action="ayah-play" data-id="${id}" aria-label="${esc(active ? (paused ? q.resume : q.pause) : q.listen)}">
                  ${icon(active && !paused ? "pause" : "play", "ic--sm")}
                </button>
                <button type="button" class="orb orb--xs orb--white" data-action="bookmark"
                  data-id="${id}" data-kind="ayah" data-surah="${surah.id}" data-ayah="${a.n}"
                  data-label="${surah.name} — ${esc(q.ayah)} ${a.n}" aria-label="bookmark" aria-pressed="${saved}"
                  style="${saved ? "color:var(--tertiary)" : ""}">
                  ${icon("bookmark", "ic--sm")}
                </button>
              </div>
            </div>

            <p class="ayah__ar">${ayahArabic(a, s.settings.tajweed)}</p>
            <div class="ayah-rule" aria-hidden="true"><span></span></div>
            <p class="ayah__ur" data-lang="${lang}" lang="${htmlLang}" dir="${dir}">${esc(translation)}</p>

            ${active ? `
              <div class="ayah__player" dir="${dir}" role="group" aria-label="${esc(q.listen)}">
                <span class="ayah__player-tag quran-ui">${esc(paused ? q.paused : q.playing)}</span>
                <div class="row" style="gap:6px">
                  <button type="button" class="pill pill--soft quran-ui" data-action="ayah-play" data-id="${id}">
                    ${icon(paused ? "play" : "pause", "ic--sm")} ${esc(paused ? q.resume : q.pause)}
                  </button>
                  <button type="button" class="pill pill--mute quran-ui" data-action="ayah-stop">
                    ${icon("stop", "ic--sm")} ${esc(q.stop)}
                  </button>
                </div>
              </div>` : ""}

            <div class="ayah__actions">
              <button type="button" class="pill pill--mute quran-ui" data-action="copy"
                data-text="${esc(translation)}">
                ${icon("copy", "ic--sm")} ${esc(q.copy)}
              </button>
              <span class="t-xs muted latin">${surah.latin} · ${a.n}</span>
            </div>
          </article>`;
        }).join("")}
      </div>

      <div id="ayah-empty" style="display:none">${emptyState("search", esc(q.empty))}</div>

      <div class="quran-note card--sm row row--between" style="margin-top:14px;padding:14px 16px">
        <div>
          <div class="ayah-card__surah">${esc(q.practiceTitle)}</div>
          <div class="ayah-card__label">${esc(q.practiceSub)}</div>
        </div>
        <button type="button" class="btn btn--soft btn--tiny quran-ui" data-action="go" data-to="/quiz-interactive">
          ${esc(q.practiceBtn)} ${icon("arrowLeft")}
        </button>
      </div>

      <p class="center muted quran-ui" style="font-size:10.5px;margin-top:16px">${esc(q.footnote)} · ${lang === "en" ? RECITER.latin : RECITER.name}</p>
    `,
    mount(root) {
      const input = root.querySelector("#ayah-search");
      if (!input) return;
      const list = root.querySelector("#ayah-list");
      const empty = root.querySelector("#ayah-empty");
      input.addEventListener("input", () => {
        const q = input.value.trim();
        let hits = 0;
        list.querySelectorAll("[data-ayah]").forEach(card => {
          const ok = !q || card.textContent.includes(q);
          card.style.display = ok ? "" : "none";
          if (ok) hits += 1;
        });
        empty.style.display = hits ? "none" : "";
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") e.preventDefault();
      });
    }
  };
}

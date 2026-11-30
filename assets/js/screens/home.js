import { SURAH_BY_ID, wuduSteps, fiqhBadge, FIQH_BY_ID } from "../data.js";
import { lessonView } from "../salah-lessons.js";
import { icon } from "../icons.js";
import { progress, esc, dedication } from "../ui.js";
import { get, activitySummary } from "../store.js";

/* The home screen is the app's shop window, so it has a real English face as
   well as the Urdu one. Religious text (the ayah, the memorial) keeps its own
   direction and script in both cases. */
const TEXT = {
  ur: {
    dir: "rtl",
    salam: "السلام علیکم",
    fiqhSuffix: "مسلک",
    streak: "دن مسلسل",
    salah: "نماز",
    learnSalah: "نماز سیکھیں",
    openQuran: "قرآن کھولیں",
    search: "کیا سیکھنا چاہتے ہیں؟",
    searchAria: "اسلامی تعلیم تلاش کریں",
    examples: ["وضو کا طریقہ", "فجر کی نماز", "سورۃ الفاتحہ", "رمضان کے اوقات"],
    pathways: "سیکھنے کے دروازے",
    pathwaysSub: "Learning pathways",
    progressLink: "پیش رفت",
    verse: "آج کا سبق",
    verseSub: "Verse of the day",
    listen: "تلاوت سنیں",
    pause: "روکیں",
    bookmarkAria: "بک مارک",
    continueRecite: "تلاوت جاری رکھیں",
    lastPlace: "آخری مقام",
    startQuran: "قرآن پڑھنا شروع کریں",
    startQuranSub: "سورۃ الفاتحہ سے آغاز",
    fullSalah: "نماز مکمل سیکھیں",
    stepsDone: "ارکان مکمل",
    wuduMethod: "وضو کا طریقہ",
    wuduStepsDone: "مراحل مکمل",
    streakStat: "مسلسل دن",
    actionsToday: "آج کے اعمال",
    wuduStat: "وضو کے مراحل",
    savedTitle: "حال ہی میں محفوظ",
    savedSub: "Bookmarks",
    savedDua: "محفوظ دعا",
    savedAyah: "محفوظ آیت",
    everyday: "روزمرہ",
    everydaySub: "Every day",
    duas: "دعائیں و اذکار",
    qibla: "قبلہ",
    audio: "آڈیو",
    practice: "مشق",
    profileAria: "پروفائل و ترتیبات"
  },
  en: {
    dir: "ltr",
    salam: "Assalamu alaikum",
    fiqhSuffix: "school",
    streak: "day streak",
    salah: "Salah",
    learnSalah: "Learn Salah",
    openQuran: "Open the Qur'an",
    search: "What would you like to learn?",
    searchAria: "Search Islamic learning",
    examples: ["How to perform wudu", "Fajr prayer", "Surah Al-Fatihah", "Ramadan timings"],
    pathways: "Learning pathways",
    pathwaysSub: "Eight guided routes",
    progressLink: "Progress",
    verse: "Verse of the day",
    verseSub: "Surah Al-Ikhlas 112:1",
    listen: "Listen",
    pause: "Pause",
    bookmarkAria: "Bookmark",
    continueRecite: "Continue reciting",
    lastPlace: "Last position",
    startQuran: "Start reading the Qur'an",
    startQuranSub: "Begin with Surah Al-Fatihah",
    fullSalah: "Learn the full Salah",
    stepsDone: "steps complete",
    wuduMethod: "How to perform wudu",
    wuduStepsDone: "steps complete",
    streakStat: "Day streak",
    actionsToday: "Actions today",
    wuduStat: "Wudu steps",
    savedTitle: "Recently saved",
    savedSub: "Bookmarks",
    savedDua: "Saved dua",
    savedAyah: "Saved ayah",
    everyday: "Every day",
    everydaySub: "Quick access",
    duas: "Duas & adhkar",
    qibla: "Qibla",
    audio: "Audio",
    practice: "Practice",
    profileAria: "Profile & settings"
  }
};

const PATHWAYS = {
  ur: [
    { id: "quran", to: "/quran", icon: "quran", title: "قرآن پاک", sub: "114 سورتیں · تجوید" },
    { id: "salah", to: "/salah", icon: "mosque", title: "نماز سیکھیں", sub: "پانچ نمازیں · قدم بہ قدم" },
    { id: "wudu", to: "/wudu", icon: "droplet", title: "وضو سیکھیں", sub: "مرحلہ وار · آسان" },
    { id: "duas", to: "/masnoon-duas", icon: "dua", title: "مسنون دعائیں", sub: "روزمرہ کی دعائیں" },
    { id: "tasbeeh", to: "/tasbeeh", icon: "tasbeeh", title: "تسبیح و ذکر", sub: "گنتی اور اذکار" },
    { id: "stories", to: "/stories", icon: "story", title: "اسلامی کہانیاں", sub: "انبیاء کے واقعات" },
    { id: "asma", to: "/asma", icon: "asma", title: "اللہ کے نام", sub: "99 خوبصورت نام" },
    { id: "prophet", to: "/prophet-names", icon: "prophet", title: "نبی ﷺ کے نام", sub: "نام و القاب" }
  ],
  en: [
    { id: "quran", to: "/quran", icon: "quran", title: "The Qur'an", sub: "114 surahs · complete text" },
    { id: "salah", to: "/salah", icon: "mosque", title: "Learn Salah", sub: "Five prayers · step by step" },
    { id: "wudu", to: "/wudu", icon: "droplet", title: "Learn Wudu", sub: "Guided steps · illustrated" },
    { id: "duas", to: "/masnoon-duas", icon: "dua", title: "Masnoon duas", sub: "Everyday supplications" },
    { id: "tasbeeh", to: "/tasbeeh", icon: "tasbeeh", title: "Tasbeeh & dhikr", sub: "Counter and adhkar" },
    { id: "stories", to: "/stories", icon: "story", title: "Islamic stories", sub: "Lessons from the prophets" },
    { id: "asma", to: "/asma", icon: "asma", title: "Names of Allah", sub: "The 99 beautiful names" },
    { id: "prophet", to: "/prophet-names", icon: "prophet", title: "Names of the Prophet ﷺ", sub: "Names and titles" }
  ]
};

const ENGLISH_FIQH = { hanafi: "Hanafi", "ahle-hadith:": "Ahl-e-Hadith", "ahle-hadith": "Ahl-e-Hadith", jafari: "Ja'fari" };

function dateLine(lang) {
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ur-PK", {
      weekday: "long", day: "numeric", month: "long"
    }).format(new Date());
  } catch (e) {
    return "";
  }
}

function brandMark() {
  return `<span class="nx-brand__mark" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M7 21V11.4C7 9 9.2 7.4 12 7.4s5 1.6 5 4V21"/><path d="M4.5 21h15"/><path d="M12 3v2.2"/><path d="M10.4 4.6 12 3l1.6 1.6"/>
    </svg>
  </span>`;
}

function tile(p) {
  return `<button type="button" class="nx-tile is-${p.id}" data-action="go" data-to="${p.to}">
    <span class="nx-tile__ic">${icon(p.icon)}</span>
    <span class="nx-tile__t">${esc(p.title)}</span>
    <span class="nx-tile__s">${esc(p.sub)}</span>
  </button>`;
}

function continueCard({ ic, title, sub, pct, to }) {
  return `<button type="button" class="nx-continue" data-action="go" data-to="${to}">
    <span class="nx-continue__ic" aria-hidden="true">${icon(ic)}</span>
    <span class="nx-continue__body">
      <span class="nx-continue__t">${esc(title)}</span>
      <span class="nx-continue__s">${esc(sub)}</span>
      ${typeof pct === "number" ? progress(pct, "progress--sm") : ""}
    </span>
    ${icon("chevron", "chev")}
  </button>`;
}

/* Sahih International (the same verified edition bundled in quran.json). */
const IKHLAS_EN = "Say, \"He is Allah, [who is] One,\"";

export function render() {
  const s = get();
  const lang = s.lang === "en" ? "en" : "ur";
  const x = TEXT[lang];
  const pathways = PATHWAYS[lang];
  const name = s.user.name || (lang === "en" ? "Student" : "طالبِ علم");
  const initial = String(name).trim().charAt(0) || (lang === "en" ? "S" : "ط");
  const surah = SURAH_BY_ID["ikhlas"];
  const ayah = surah.ayahs[0];
  const ayahId = "ikhlas:1";
  const wuduList = wuduSteps(s.fiqh);
  const wuduDone = wuduList.filter(st => (s.wudu.done || []).includes(st.id)).length;
  const wuduPct = Math.round((wuduDone / wuduList.length) * 100);
  const lesson = lessonView(s);
  const salahPct = Math.round(((lesson.done || []).length / lesson.steps.length) * 100);
  const act = activitySummary(s.activity && s.activity.days);
  const lastRead = s.quran && s.quran.lastSurah ? `${s.quran.lastSurah}:${s.quran.lastAyah}` : "";
  const saved = (s.bookmarks || []).slice(0, 3);
  const playing = s.playingAyah === ayahId && !s.ayahPaused;
  const fiqh = (FIQH_BY_ID[s.fiqh] || {}).latin || "";
  const fiqhName = lang === "en" ? (ENGLISH_FIQH[s.fiqh] || fiqh) : (FIQH_BY_ID[s.fiqh] || {}).name;
  const ayahTranslation = lang === "en" ? IKHLAS_EN : ayah.urdu;

  return {
    title: lang === "en" ? "Home — Asghari Seekho Deen" : "مرکزی صفحہ — اصغری سیکھو دین",
    html: `
      <section class="nx-hero">
        <img class="nx-hero__bg" src="./assets/images/redesign/hero-mosque.jpg" alt="" aria-hidden="true" />
        <span class="nx-hero__veil" aria-hidden="true"></span>
        <div class="nx-hero__inner">
          <div class="nx-hero__top">
            <div class="nx-brand">
              ${brandMark()}
              <div>
                <div class="nx-brand__name">اصغری سیکھو دین</div>
                <div class="nx-brand__latin">Asghari Seekho Deen</div>
              </div>
            </div>
            <button type="button" class="nx-avatar" data-action="go" data-to="/settings" aria-label="${esc(x.profileAria)}">${esc(initial)}</button>
          </div>

          <div class="nx-hero__main">
            <p class="nx-hero__salam">${esc(x.salam)}</p>
            <h1 class="nx-hero__title">${esc(name)}</h1>
            <p class="nx-hero__date">${dateLine(lang)} · ${esc(fiqhName)} ${esc(x.fiqhSuffix)}</p>
            <div class="nx-hero__meta">
              <span class="nx-chip">${icon("flame")} <span class="num">${act.streak}</span> ${esc(x.streak)}</span>
              <span class="nx-chip">${icon("target")} ${esc(x.salah)} <span class="num">${salahPct}٪</span></span>
              ${fiqhBadge(s.fiqh)}
            </div>
            <div class="nx-hero__cta">
              <button type="button" class="nx-btn nx-btn--gold" data-action="go" data-to="/salah">
                ${esc(x.learnSalah)} ${icon("arrowLeft", "ic--sm")}
              </button>
              <button type="button" class="nx-btn nx-btn--ghost" data-action="go" data-to="/quran">${esc(x.openQuran)}</button>
            </div>
          </div>
        </div>
      </section>

      <form class="nx-search" data-form="home-search" role="search">
        <label class="nx-search__field">
          ${icon("search")}
          <input name="q" type="search" placeholder="${esc(x.search)}" aria-label="${esc(x.searchAria)}" autocomplete="off" />
        </label>
        <button type="submit" class="nx-search__go" aria-label="${esc(x.searchAria)}">${icon("arrowLeft")}</button>
      </form>

      <div class="nx-chips">
        ${x.examples.map(q => `<button type="button" data-action="home-chip" data-value="${esc(q)}">${esc(q)}</button>`).join("")}
      </div>

      <div class="nx-head">
        <h2 class="nx-head__title">${esc(x.pathways)}<span class="nx-head__sub">${esc(x.pathwaysSub)}</span></h2>
        <button type="button" class="nx-head__link" data-action="go" data-to="/progress">${esc(x.progressLink)} ${icon("chevron", "ic--sm")}</button>
      </div>
      <div class="nx-grid">
        ${pathways.map(tile).join("")}
      </div>

      <div class="nx-head">
        <h2 class="nx-head__title">${esc(x.verse)}<span class="nx-head__sub">${esc(x.verseSub)}</span></h2>
      </div>

      <div class="nx-split">
        <section class="nx-ayah">
          <div class="nx-ayah__top">
            <div>
              <div class="nx-ayah__label">Ayah of the day</div>
              <div class="nx-ayah__surah">${esc(surah.name)} · ${esc(surah.latin)}</div>
            </div>
            <span class="nx-ayah__medallion num">1</span>
          </div>
          <p class="nx-ayah__ar" dir="rtl" lang="ar">قُلْ هُوَ اللَّهُ أَحَدٌ</p>
          <p class="nx-ayah__ur" ${lang === "en" ? 'dir="ltr" lang="en"' : 'dir="rtl" lang="ur"'}>${esc(ayahTranslation)}</p>
          <div class="nx-ayah__bar">
            <button type="button" class="btn btn--soft btn--sm" data-action="ayah-play" data-id="${ayahId}">
              ${icon(playing ? "pause" : "play", "ic--sm")} ${esc(playing ? x.pause : x.listen)}
            </button>
            <button type="button" class="iconbtn iconbtn--ghost" data-action="bookmark"
              data-id="${ayahId}" data-kind="ayah" data-surah="ikhlas" data-ayah="1"
              data-label="سورۃ الاخلاص — آیت 1" aria-label="${esc(x.bookmarkAria)}">
              ${icon("bookmark")}
            </button>
          </div>
        </section>

        <div class="nx-side">
          ${lastRead
            ? continueCard({ ic: "book", title: x.continueRecite, sub: `${x.lastPlace} — ${lastRead}`, to: "/quran" })
            : continueCard({ ic: "quran", title: x.startQuran, sub: x.startQuranSub, to: "/quran" })}
          ${continueCard({ ic: "mosque", title: x.fullSalah, sub: `${lesson.done.length}/${lesson.steps.length} ${x.stepsDone}`, pct: salahPct, to: "/salah" })}
          ${continueCard({ ic: "droplet", title: x.wuduMethod, sub: `${wuduDone}/${wuduList.length} ${x.wuduStepsDone}`, pct: wuduPct, to: "/wudu" })}
        </div>
      </div>

      <div class="nx-stats">
        <div class="nx-stat"><span class="nx-stat__v num">${act.streak}</span><span class="nx-stat__k">${esc(x.streakStat)}</span></div>
        <div class="nx-stat"><span class="nx-stat__v num">${act.todayCount}</span><span class="nx-stat__k">${esc(x.actionsToday)}</span></div>
        <div class="nx-stat"><span class="nx-stat__v num">${wuduPct}٪</span><span class="nx-stat__k">${esc(x.wuduStat)}</span></div>
      </div>

      ${saved.length ? `
        <div class="nx-head">
          <h2 class="nx-head__title">${esc(x.savedTitle)}<span class="nx-head__sub">${esc(x.savedSub)}</span></h2>
        </div>
        <div class="nx-side">
          ${saved.map(b => `<button type="button" class="nx-continue" data-action="go" data-to="${b.kind === "dua" ? "/duas-azkar" : "/quran"}">
            <span class="nx-continue__ic" aria-hidden="true">${icon("bookmark")}</span>
            <span class="nx-continue__body">
              <span class="nx-continue__t">${esc(b.label || b.id)}</span>
              <span class="nx-continue__s">${esc(b.kind === "dua" ? x.savedDua : x.savedAyah)}</span>
            </span>
            ${icon("chevron", "chev")}
          </button>`).join("")}
        </div>` : ""}

      <div class="nx-head">
        <h2 class="nx-head__title">${esc(x.everyday)}<span class="nx-head__sub">${esc(x.everydaySub)}</span></h2>
      </div>
      <div class="nx-quick">
        <button type="button" data-action="go" data-to="/duas-azkar">${icon("dua")} ${esc(x.duas)}</button>
        <button type="button" data-action="go" data-to="/qibla">${icon("qibla")} ${esc(x.qibla)}</button>
        <button type="button" data-action="go" data-to="/audio-playlist">${icon("audio")} ${esc(x.audio)}</button>
        <button type="button" data-action="go" data-to="/quiz-interactive">${icon("quiz")} ${esc(x.practice)}</button>
      </div>

      ${dedication()}
    `
  };
}

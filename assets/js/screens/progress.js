import { ACHIEVEMENTS, QUIZ, fiqhBadge, fiqhLabel, wuduSteps } from "../data.js";
import { lessonView } from "../salah-lessons.js";
import { icon } from "../icons.js";
import { appbar, progress, ring, emptyState, sectionHead } from "../ui.js";
import { get, activitySummary } from "../store.js";

export function progressScreen() {
  const s = get();
  const act = activitySummary(s.activity && s.activity.days);
  const peak = Math.max(4, ...act.week.map(d => d.count));
  const weekly = act.week.map(d => ({ ...d, pct: Math.round((d.count / peak) * 100) }));
  const today = 6;
  const bestQuiz = (s.quizHistory || []).reduce((best, h) => Math.max(best, Math.round((h.score / h.total) * 100)), 0);

  const wuduList = wuduSteps(s.fiqh);
  const wuduDone = wuduList.filter(st => (s.wudu.done || []).includes(st.id)).length;
  const lesson = lessonView(s);
  const lessonDone = (lesson.done || []).length;
  const tasbeehTotal = Object.values(s.tasbeeh || {}).reduce((n, v) => n + (Number(v) || 0), 0);
  const wuduPct = Math.round((wuduDone / wuduList.length) * 100);
  const lessonPct = Math.round((lessonDone / lesson.steps.length) * 100);
  const overall = Math.round((wuduPct + lessonPct + bestQuiz) / 3);

  const earned = {
    first: act.total > 0,
    wudu: wuduDone === wuduList.length,
    streak: act.streak >= 7,
    quiz: bestQuiz >= 80
  };

  return {
    title: "بک مارکس اور تعلیمی پیش رفت — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "پیش رفت و بک مارکس",
        sub: "Progress & bookmarks",
        back: true,
        right: fiqhBadge(s.fiqh)
      })}

      <div class="glass glass--aqua hero">
        <div class="row row--between row--top">
          <div class="grow">
            <div class="eyebrow latin">Weekly rhythm</div>
            <div class="t-lg ur-ui" style="margin-top:2px">ماشاءاللہ، جاری رکھیں</div>
            <div class="streak" style="margin-top:8px">${icon("flame")} <span class="num">${act.streak}</span> دن مسلسل</div>
            <p class="ur muted" style="font-size:11px;margin-top:6px">اس ہفتے <span class="num">${act.weekTotal}</span> اعمال — آج <span class="num">${act.todayCount}</span></p>
          </div>
          ${ring(overall, "مجموعی")}
        </div>
      </div>

      <div class="glass glass--raised card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">ہفتہ وار معمول</div>
            <div class="t-xs muted">روزانہ 10 اعمال کا ہدف</div>
          </div>
          <span class="badge badge--soft">${icon("calendar", "ic--sm")} اس ہفتے</span>
        </div>

        <div class="bars" role="img" aria-label="ہفتہ وار سرگرمی">
          ${weekly.map((w, i) => `
            <div class="bar ${i === today ? "bar--today" : ""}" title="${w.count} اعمال">
              <div class="bar__track"><span class="bar__fill" style="height:${w.pct}%"></span></div>
              <span class="bar__label">${w.label}</span>
            </div>`).join("")}
        </div>

        <div class="divider" style="margin:12px 0 10px"></div>

        <div class="row row--between">
          <div class="stat"><span class="stat__v num">${act.total}</span><span class="stat__k">کل اعمال</span></div>
          <div class="stat"><span class="stat__v num">${act.days}</span><span class="stat__k">فعال دن</span></div>
          <div class="stat"><span class="stat__v num">${bestQuiz}٪</span><span class="stat__k">بہترین کوئز</span></div>
        </div>
      </div>

      <div class="glass card" style="margin-top:14px">
        <div class="card__head">
          <div class="t-md ur-ui">میرا خلاصہ</div>
          <span class="pill pill--mute">${icon("target", "ic--sm")} ${fiqhLabel(s.fiqh)}</span>
        </div>
        <div class="stack stack--sm">
          ${[
            ["وضو کے مراحل", wuduPct],
            ["نماز کا سبق", lessonPct],
            ["کوئز", bestQuiz]
          ].map(([k, v]) => `
            <div>
              <div class="row row--between t-xs" style="margin-bottom:5px">
                <span class="ur-ui">${k}</span><span class="num muted">${v}٪</span>
              </div>
              ${progress(v)}
            </div>`).join("")}
        </div>
      </div>

      <div style="margin-top:18px">
        ${sectionHead("محفوظ شدہ بک مارکس", "قرآن کھولیں", "/quran")}
        <div class="glass card" style="margin-top:9px">
          ${s.bookmarks.length ? `<div class="list">
            ${s.bookmarks.map(b => `
              <div class="rowitem">
                <button type="button" class="rowitem__ic" data-action="go" data-to="${b.kind === "dua" ? "/duas-azkar" : "/quran"}" aria-label="کھولیں">
                  ${icon(b.kind === "dua" ? "heart" : "quran", "ic--sm")}
                </button>
                <button type="button" class="rowitem__body" style="text-align:start" data-action="go" data-to="${b.kind === "dua" ? "/duas-azkar" : "/quran"}">
                  <span class="rowitem__title" style="display:block">${b.label}</span>
                  <span class="rowitem__sub">${b.kind === "dua" ? "دعا" : "آیت"} · محفوظ شدہ</span>
                </button>
                <button type="button" class="iconbtn iconbtn--ghost" data-action="unbookmark" data-id="${b.id}" aria-label="ہٹائیں">
                  ${icon("bookmark")}
                </button>
              </div>`).join("")}
          </div>` : emptyState("bookmark", "ابھی کوئی بک مارک نہیں — قرآن یا دعاؤں سے محفوظ کریں۔")}
        </div>
      </div>

      <div style="margin-top:18px">
        ${sectionHead("اعزازات", "سب دیکھیں", "/progress")}
        <div class="grid2" style="margin-top:9px">
          ${ACHIEVEMENTS.map(a => `
            <div class="ach ${earned[a.id] ? "" : "is-locked"}">
              <span class="ach__ic">${icon(earned[a.id] ? a.icon : "lock")}</span>
              <span class="ach__title">${a.title}</span>
              <span class="ach__sub">${earned[a.id] ? "حاصل کر لیا" : a.sub}</span>
            </div>`).join("")}
        </div>
      </div>

      <div class="glass glass--slate card card--sm row" style="margin-top:16px">
        <span class="orb orb--sm orb--slate" aria-hidden="true">${icon("help")}</span>
        <div class="grow">
          <div class="t-sm strong ur-ui">کوئز میں اپنی پہچان آزمائیں</div>
          <div class="t-xs muted">${QUIZ.length} سوالات · ${bestQuiz}٪ بہترین نتیجہ</div>
        </div>
        <button type="button" class="btn btn--soft btn--tiny" data-action="go" data-to="/quiz-interactive">شروع</button>
      </div>
    `
  };
}

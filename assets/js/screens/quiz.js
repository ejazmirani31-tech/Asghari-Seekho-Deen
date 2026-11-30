import { QUIZ, fiqhBadge, fiqhLabel } from "../data.js";
import { icon } from "../icons.js";
import { appbar, progress, ring, emptyState, fmtTime } from "../ui.js";
import { get } from "../store.js";

function scoreOf(s) {
  return QUIZ.reduce((n, q) => n + (s.quiz.answers[q.id] === q.answer ? 1 : 0), 0);
}

function elapsedOf(s) {
  if (!s.quiz.startedAt) return 0;
  const end = s.quiz.finishedAt || Date.now();
  return Math.max(1, Math.round((end - s.quiz.startedAt) / 1000));
}

export function quizInteractive() {
  const s = get();
  const i = Math.min(s.quiz.index || 0, QUIZ.length - 1);
  const q = QUIZ[i];
  const chosen = s.quiz.answers[q.id];
  const answered = chosen !== undefined;
  const revealed = answered && s.quiz.revealed;
  const isCorrect = chosen === q.answer;
  const isLast = i === QUIZ.length - 1;
  const pct = Math.round((i / QUIZ.length) * 100);

  const option = (opt, idx) => {
    let cls = "opt";
    if (revealed) {
      if (idx === q.answer) cls += " is-correct";
      else if (idx === chosen) cls += " is-wrong";
      else cls += " is-dim";
    }
    return `<button type="button" class="${cls}" data-action="quiz-answer" data-choice="${idx}" ${revealed ? "disabled" : ""}>
      <span class="opt__key">${idx + 1}</span>
      <span class="grow">${opt}</span>
      ${revealed && idx === q.answer ? `<span class="check">${icon("check", "ic--sm")}</span>` : ""}
      ${revealed && idx === chosen && !isCorrect ? `<span class="check" style="background:rgba(186,26,26,.12);border-color:rgba(186,26,26,.3);color:#d9534d">${icon("close", "ic--sm")}</span>` : ""}
    </button>`;
  };

  return {
    title: "انٹرایکٹو پریکٹس اور کوئز — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "مشق اور کوئز",
        sub: "Interactive practice",
        right: fiqhBadge(s.fiqh)
      })}

      <div class="glass card card--sm" style="padding:14px">
        <div class="row row--between">
          <div class="row" style="gap:8px">
            <span class="orb orb--xs orb--white" aria-hidden="true">${icon("help", "ic--sm")}</span>
            <span class="t-sm strong ur-ui">سوال <span class="num">${i + 1}</span> از <span class="num">${QUIZ.length}</span></span>
          </div>
          <span class="tag num">${pct}٪</span>
        </div>
        <div style="margin-top:9px">${progress(pct)}</div>
      </div>

      <article class="glass glass--raised card" style="margin-top:14px">
        <div class="row row--between" style="margin-bottom:10px">
          <span class="badge badge--soft">${fiqhLabel(s.fiqh)}</span>
          <span class="tag">${icon("clock", "ic--sm")} <span class="num" data-quiz-clock>00:00</span></span>
        </div>

        <h1 class="ur" style="font-size:19px;line-height:2.05;font-weight:700">${q.q}</h1>
        <p class="t-xs muted" style="margin-top:4px">ایک جواب منتخب کریں</p>

        <div class="stack--sm stack" style="margin-top:14px">
          ${q.options.map(option).join("")}
        </div>

        ${revealed ? `
          <div class="feedback ${isCorrect ? "feedback--good" : "feedback--bad"}" style="margin-top:12px">
            <span class="orb orb--xs ${isCorrect ? "orb--white" : "orb--amber"}" aria-hidden="true">${icon(isCorrect ? "check" : "info", "ic--sm")}</span>
            <div>
              <div class="t-sm strong ur-ui">${isCorrect ? "درست جواب!" : `درست جواب: ${q.options[q.answer]}`}</div>
              <div class="feedback__text">${q.exp}</div>
            </div>
          </div>` : ""}
      </article>

      <div style="margin-top:14px">
        ${revealed
          ? `<button type="button" class="btn btn--primary btn--block" data-action="quiz-next">
               ${isLast ? "نتیجہ دیکھیں" : "اگلا سوال"} ${icon("arrowLeft")}
             </button>`
          : `<button type="button" class="btn btn--soft btn--block" disabled>${icon("target")} جواب منتخب کریں</button>`}
      </div>

      <div class="glass card card--sm row" style="margin-top:14px">
        <span class="rowitem__ic">${icon("spark")}</span>
        <div class="grow">
          <div class="t-sm strong ur-ui">یاد رکھیں</div>
          <div class="t-xs muted">ہر جواب کے بعد مختصر وضاحت پڑھیں — سیکھنے کا اصل حصہ یہی ہے۔</div>
        </div>
      </div>

      <button type="button" class="btn btn--ghost btn--block btn--tiny" style="margin-top:14px" data-action="quiz-restart">
        ${icon("refresh", "ic--sm")} کوئز دوبارہ شروع کریں
      </button>
    `,
    mount(root) {
      const clock = root.querySelector("[data-quiz-clock]");
      if (!clock) return;
      const start = s.quiz.startedAt || Date.now();
      const paintClock = () => { clock.textContent = fmtTime((Date.now() - start) / 1000); };
      paintClock();
      const iv = setInterval(paintClock, 1000);
      window.__quizClock = iv;
      setTimeout(() => clearInterval(iv), 600000);
    }
  };
}

export function quizResults() {
  const s = get();
  const total = QUIZ.length;
  const score = scoreOf(s);
  const pct = Math.round((score / total) * 100);
  const answered = Object.keys(s.quiz.answers).length;

  if (!answered) {
    return {
      title: "کوئز نتائج و رزلٹ کارڈ — اصغری سیکھو دین",
      html: `
        ${appbar({ title: "کوئز نتائج", sub: "Result card", back: true })}
        <div class="glass card" style="margin-top:20px">
          ${emptyState("trophy", "ابھی کوئی کوئز مکمل نہیں ہوا۔ پہلے پانچ سوالات حل کریں۔")}
          <button type="button" class="btn btn--primary btn--block" style="margin-top:10px" data-action="go" data-to="/quiz-interactive">
            کوئز شروع کریں ${icon("arrowLeft")}
          </button>
        </div>`
    };
  }

  const verdict = pct >= 80 ? "ماشاءاللہ — بہترین!" : pct >= 50 ? "اچھی کوشش — تھوڑی مشق باقی ہے" : "دوبارہ کوشش کریں، آپ ضرور کامیاب ہوں گے";
  const elapsed = elapsedOf(s);

  return {
    title: "کوئز نتائج و رزلٹ کارڈ — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "نتائج و رزلٹ کارڈ",
        sub: "Result & progress",
        back: true,
        right: fiqhBadge(s.fiqh)
      })}

      <div class="glass glass--aqua card" style="margin-top:6px;text-align:center;padding:20px">
        <div class="eyebrow latin">Your result</div>
        <div class="result__ring">
          ${ring(pct, "درست", "ring--lg")}
          <span class="result__medal">${icon("award", "ic--lg")}</span>
        </div>
        <div class="t-lg ur-ui" style="margin-top:14px">${verdict}</div>
        <p class="ur muted" style="font-size:11.5px;margin-top:2px">آپ نے ${total} میں سے ${score} سوالات درست کیے</p>

        <div class="row row--center" style="gap:8px;margin-top:12px">
          <span class="pill"><span class="num">${score}</span> درست</span>
          <span class="pill pill--warm"><span class="num">${total - score}</span> غلط</span>
          <span class="pill pill--mute">${icon("clock", "ic--sm")} ${fmtTime(elapsed)}</span>
        </div>
      </div>

      <div class="glass glass--raised card" style="margin-top:14px">
        <div class="card__head">
          <div class="t-md ur-ui">رزلٹ کارڈ</div>
          <span class="badge badge--soft">${fiqhLabel(s.fiqh)}</span>
        </div>
        <div class="result-row"><span class="result-row__k">کل سوالات</span><span class="result-row__v num">${total}</span></div>
        <div class="result-row"><span class="result-row__k">درست جوابات</span><span class="result-row__v num">${score}</span></div>
        <div class="result-row"><span class="result-row__k">غلط جوابات</span><span class="result-row__v num">${total - score}</span></div>
        <div class="result-row"><span class="result-row__k">کامیابی کا تناسب</span><span class="result-row__v num">${pct}٪</span></div>
        <div class="result-row"><span class="result-row__k">کل وقت</span><span class="result-row__v num">${fmtTime(elapsed)}</span></div>
        <div class="result-row"><span class="result-row__k">طریقہ</span><span class="result-row__v">${fiqhLabel(s.fiqh)}</span></div>
      </div>

      <div class="glass glass--amber card card--sm row" style="margin-top:14px">
        <span class="orb orb--sm orb--amber" aria-hidden="true">${icon("spark")}</span>
        <div class="grow">
          <div class="t-sm strong ur-ui">اگلا قدم</div>
          <div class="t-xs muted">جوابات کی تفصیل پڑھیں اور کمزور نکات دہرائیں۔</div>
        </div>
      </div>

      <div class="stack--sm stack" style="margin-top:14px">
        <button type="button" class="btn btn--primary btn--block" data-action="go" data-to="/quiz-review">
          جوابات کی تفصیل دیکھیں ${icon("arrowLeft")}
        </button>
        <div class="btn-row">
          <button type="button" class="btn btn--soft" data-action="quiz-restart">دوبارہ کوشش</button>
          <button type="button" class="btn btn--soft" data-action="go" data-to="/progress">پیش رفت</button>
        </div>
      </div>
    `
  };
}

export function quizReview() {
  const s = get();
  const filter = s.reviewFilter || "all";
  const rows = QUIZ.map((q, i) => {
    const chosen = s.quiz.answers[q.id];
    const answered = chosen !== undefined;
    const correct = chosen === q.answer;
    return { q, i, chosen, answered, correct };
  });
  const filtered = rows.filter(r => filter === "all" ? true : filter === "wrong" ? !r.correct : r.correct);
  const score = scoreOf(s);

  return {
    title: "تمام سوالات کی مفصل جوابی تفاصیل",
    html: `
      ${appbar({
        title: "جوابی تفاصیل",
        sub: "Detailed review",
        back: true,
        right: `<span class="badge badge--soft"><span class="num">${score}</span>/${QUIZ.length}</span>`
      })}

      <div class="chiprow" style="margin-top:4px" role="tablist" aria-label="فلٹر">
        ${[
          { id: "all", label: "سب سوالات" },
          { id: "wrong", label: "غلط جوابات" },
          { id: "correct", label: "درست جوابات" }
        ].map(f => `<button type="button" role="tab" aria-selected="${filter === f.id}"
          class="chip ${filter === f.id ? "is-active" : ""}" data-action="review-filter" data-value="${f.id}">${f.label}</button>`).join("")}
      </div>

      <div class="stack" style="margin-top:12px">
        ${filtered.length ? filtered.map(({ q, i, chosen, answered, correct }) => `
          <article class="review-q">
            <div class="row row--top" style="gap:9px">
              <span class="review-q__no num">${i + 1}</span>
              <div class="grow">
                <div class="review-q__title">${q.q}</div>
                <div class="review-q__ans ${correct ? "" : "amber"}" style="color:${correct ? "#27865d" : "#4f6f5c"}">
                  ${icon(correct ? "check" : "info", "ic--sm")}
                  آپ کا جواب: ${answered ? q.options[chosen] : "نہیں دیا گیا"}
                </div>
                ${correct ? "" : `<div class="review-q__ans" style="color:var(--primary-deep)">
                  ${icon("target", "ic--sm")} درست جواب: ${q.options[q.answer]}
                </div>`}
                <p class="review-q__exp">${q.exp}</p>
              </div>
              <span class="badge ${correct ? "badge--good" : "badge--jafari"}">${correct ? "درست" : "غلط"}</span>
            </div>
          </article>`).join("") : emptyState("search", "اس فلٹر میں کوئی سوال نہیں۔")}
      </div>

      <div class="btn-row" style="margin-top:16px">
        <button type="button" class="btn btn--soft" data-action="quiz-restart">دوبارہ کوشش</button>
        <button type="button" class="btn btn--primary" data-action="go" data-to="/progress">پیش رفت دیکھیں ${icon("arrowLeft")}</button>
      </div>
    `
  };
}

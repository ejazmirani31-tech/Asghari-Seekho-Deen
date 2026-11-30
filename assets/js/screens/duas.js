import { DUAS, DUAS_CATS, fiqhBadge } from "../data.js";
import { icon } from "../icons.js";
import { appbar, emptyState } from "../ui.js";
import { get, isBookmarked } from "../store.js";

export function duasAzkar() {
  const s = get();
  const cat = s.duaCat || "سب";
  const list = cat === "سب" ? DUAS : DUAS.filter(d => d.cat === cat);

  return {
    title: "دعائیں، اذکار اور بنیادی تعلیمات",
    html: `
      ${appbar({
        title: "دعائیں و اذکار",
        sub: "Duas & remembrance",
        back: true,
        right: fiqhBadge(s.fiqh)
      })}

      <section class="azkar-hero">
        <img class="azkar-hero__img" src="./assets/images/redesign/duas-garden.jpg" alt="پُرسکون اسلامی صحن، فوارہ اور فانوس" />
        <span class="azkar-hero__veil" aria-hidden="true"></span>
        <span class="azkar-hero__pattern" aria-hidden="true"></span>

        <div class="mosque-hero__eyebrow">Daily remembrance</div>
        <div class="azkar-hero__title">دل کی طمانیت</div>
        <p class="azkar-hero__sub">صبح و شام، کھانے، سفر اور روزمرہ کی مسنون دعائیں۔</p>

        <div class="row" style="gap:7px;margin-top:12px;flex-wrap:wrap">
          <span class="pill"><span class="num">${DUAS.length}</span> دعائیں</span>
          <span class="pill">${icon("bookmark", "ic--sm")} <span class="num">${s.bookmarks.length}</span> محفوظ</span>
        </div>

        <div class="tasbeeh-ring" aria-hidden="true">
          <span>${icon("dua")}</span>
        </div>
      </section>

      <div class="azkar-cats" role="tablist" aria-label="دعاؤں کی اقسام">
        ${DUAS_CATS.map(c => `
          <button type="button" role="tab" aria-selected="${cat === c}"
            class="azkar-cat ${cat === c ? "is-active" : ""}" data-action="dua-cat" data-value="${c}">${c}</button>`).join("")}
      </div>

      <div class="stack" style="margin-top:6px">
        ${list.length ? list.map(d => {
          const saved = isBookmarked(`dua:${d.id}`);
          const count = s.tasbeeh[d.id] || 0;
          return `<article class="dua-card">
            <span class="dua-card__orn" aria-hidden="true"></span>

            <div class="dua-card__head">
              <div>
                <div class="dua-card__title">${d.title}</div>
                <div class="dua-card__ref">${d.ref}</div>
              </div>
              <span class="badge badge--soft">${d.cat}</span>
            </div>

            <p class="dua__ar" dir="rtl">${d.arabic}</p>
            <p class="dua__ur">${d.urdu}</p>

            <div class="tasbeeh-count">
              <div class="tasbeeh-count__bead"><span>${count}</span></div>
              <div class="tasbeeh-count__meta">
                <div class="tasbeeh-count__key">تسبیح گنتی</div>
                <div class="tasbeeh-count__val num">${count} / ${d.count}</div>
              </div>
              <div class="row" style="gap:6px">
                <button type="button" class="orb orb--xs orb--white" data-action="copy"
                  data-text="${d.arabic.replace(/"/g, "&quot;")}" aria-label="کاپی">${icon("copy", "ic--sm")}</button>
                <button type="button" class="orb orb--xs orb--white" data-action="bookmark"
                  data-id="dua:${d.id}" data-kind="dua" data-ref="${d.id}" data-label="${d.title}"
                  aria-label="محفوظ کریں"
                  style="${saved ? "color:var(--tertiary)" : ""}">${icon("bookmark", "ic--sm")}</button>
                <button type="button" class="orb orb--xs orb--amber" data-action="tasbeeh" data-id="${d.id}" aria-label="گنتی بڑھائیں">
                  ${icon("plus", "ic--sm")}
                </button>
              </div>
            </div>
          </article>`;
        }).join("") : emptyState("dua", "اس قسم میں کوئی دعا نہیں ملی۔")}
      </div>

      <div class="duas-foot">
        <span class="set-ic" aria-hidden="true">${icon("mosque", "ic--sm")}</span>
        <div class="grow">
          <div class="set-title">بنیادی تعلیمات</div>
          <div class="set-sub">ایمان، طہارت، نماز، روزہ، زکوٰۃ اور حج کے مختصر نکات</div>
        </div>
        <button type="button" class="btn btn--soft btn--tiny" data-action="go" data-to="/salah">دیکھیں</button>
      </div>

      <p class="center muted ur" style="font-size:10.5px;margin-top:14px">اذکار مستند روایات سے · ترجمہ سادہ اردو</p>
    `
  };
}

import {
  PLAYLIST, SALAH_STEPS, TRANSLATION_LANGS, FIQH, tasbeehFor, t,
  salahSteps, tasbeehOverrideFor, salahMediaFor, salahImageFor, fiqhLabel
} from "../data.js";
import { posturePhoto } from "../postures.js";
import { icon } from "../icons.js";
import { appbar, esc } from "../ui.js";
import { get } from "../store.js";
import {
  ownerUnlocked, pendingUsers, approvedUsers, sessionActive, fmtAccessTime
} from "../access.js";

export function admin() {
  const s = get();

  if (!ownerUnlocked()) {
    return {
      title: "ایڈمن پینل — صرف مالک",
      html: `
        ${appbar({
          title: "ایڈمن پینل",
          sub: "Owner only",
          back: true,
          right: `<span class="badge badge--soft">${icon("lock", "ic--sm")} محفوظ</span>`
        })}

        <section class="lock-panel">
          <span class="lock-panel__ring" aria-hidden="true">${icon("lock", "ic--lg")}</span>
          <h1 class="lock-panel__title">یہ پینل صرف مالک کے لیے ہے</h1>
          <p class="lock-panel__text">ایڈمن پینل کھولنے کے لیے مالک کا پاس کوڈ درکار ہے۔ دوسرے صارفین صرف رسائی کی درخواست بھیج سکتے ہیں۔</p>
          <button type="button" class="btn btn--primary btn--block" data-action="go" data-to="/auth">
            ${icon("shield")} مالک کے طور پر لاگ اِن
          </button>
          <button type="button" class="btn btn--soft btn--block btn--sm" style="margin-top:9px" data-action="go" data-to="/home">
            ہوم پر واپس
          </button>
        </section>
      `
    };
  }

  const pending = s.tracks.filter(t => t.status !== "live");
  const uploaded = s.tracks.filter(t => t.mediaKey);
  const liveCount = s.tracks.filter(t => t.status === "live").length;
  const requests = pendingUsers();
  const approved = approvedUsers();
  const session = sessionActive();
  const log = s.access.log.slice(0, 6);
  /* Every action resolved for the selected school of thought. */
  const steps = salahSteps(s.fiqh);

  return {
    title: "ایڈمن پینل: سرائیکی ترجمہ و آڈیو مینجمنٹ",
    html: `
      ${appbar({
        title: t("admin.title", s.lang),
        sub: t("admin.sub", s.lang),
        back: true,
        right: `<div class="row" style="gap:6px">
          <span class="badge badge--good">مالک</span>
          <button type="button" class="btn btn--ghost btn--tiny" data-action="owner-lock" aria-label="ایڈمن پینل سے لاگ آؤٹ کریں">
            ${icon("lock", "ic--sm")} لاگ آؤٹ
          </button>
        </div>`
      })}

      <div class="glass glass--slate hero">
        <div class="row row--between row--top">
          <div class="grow">
            <div class="eyebrow latin">Saraiki translation & audio</div>
            <div class="t-lg ur-ui" style="margin-top:2px">مواد کی دیکھ بھال</div>
            <p class="ur muted" style="font-size:11px;margin-top:2px">ترجمہ درست کریں، آڈیو شامل کریں اور شائع کریں — تبدیلیاں اسی آلے پر محفوظ ہیں۔</p>
          </div>
          <span class="orb orb--lg orb--slate orb--float" aria-hidden="true">${icon("dashboard", "ic")}</span>
        </div>

        <div class="grid2" style="margin-top:14px">
          <div class="stat"><span class="stat__v num">${PLAYLIST.length}</span><span class="stat__k">کل آڈیو ٹریکس</span></div>
          <div class="stat"><span class="stat__v num">${liveCount}</span><span class="stat__k">شائع شدہ</span></div>
          <div class="stat"><span class="stat__v num">${Object.keys(s.saraiki).length}</span><span class="stat__k">سرائیکی تراجم</span></div>
          <div class="stat"><span class="stat__v num">${pending.length}</span><span class="stat__k">زیرِ التوا</span></div>
        </div>
      </div>

      <button type="button" class="glass card card--sm row" style="width:100%;text-align:start;margin-top:14px" data-action="go" data-to="/admin-islamic">
        <span class="ish-card__ic" aria-hidden="true">${icon("book", "ic--sm")}</span>
        <span class="grow">
          <span class="mihrab__title" style="display:block">اسلامی مواد کی تدوین</span>
          <span class="mihrab__meta" style="display:block">99 نام · نبی ﷺ کے نام · کہانیاں · دعائیں · رمضان کلینڈر</span>
        </span>
        ${icon("chevron", "chev")}
      </button>

      <button type="button" class="glass card card--sm row" style="width:100%;text-align:start;margin-top:10px" data-action="go" data-to="/admin-quran">
        <span class="ish-card__ic" aria-hidden="true">${icon("quran", "ic--sm")}</span>
        <span class="grow">
          <span class="mihrab__title" style="display:block">قرآن — ترجمہ و مجاز آڈیو</span>
          <span class="mihrab__meta" style="display:block">ترجمہ ترمیم · شمشاد ریکارڈنگ اپ لوڈ/URL · Save Changes</span>
        </span>
        ${icon("chevron", "chev")}
      </button>

      <button type="button" class="glass card card--sm row" style="width:100%;text-align:start;margin-top:10px" data-action="go" data-to="/settings">
        <span class="ish-card__ic" aria-hidden="true">${icon("sliders", "ic--sm")}</span>
        <span class="grow">
          <span class="mihrab__title" style="display:block">فونٹ سائز، رنگ اور زبان</span>
          <span class="mihrab__meta" style="display:block">پوری ایپ کے لیے مستقل ترتیبات — تبدیلیاں فوراً محفوظ ہوتی ہیں</span>
        </span>
        ${icon("chevron", "chev")}
      </button>

      <div class="glass card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">رجسٹریشن کی منظوری</div>
            <div class="t-xs muted">منظور یا مسترد کرنے کا اختیار صرف اسی پینل کے پاس ہے</div>
          </div>
          <span class="badge badge--soft"><span class="num">${requests.length}</span></span>
        </div>

        ${requests.length ? requests.map(r => `
          <div class="access-req">
            <div class="row row--between" style="align-items:flex-start">
              <div class="grow">
                <div class="access-req__name">${esc(r.name)}</div>
                <div class="access-req__meta">والد: ${esc(r.father)}</div>
                <div class="access-req__meta">${esc(r.mobile)} · ${fmtAccessTime(r.at)}</div>
              </div>
              <span class="badge badge--jafari">زیرِ التوا</span>
            </div>
            <div class="access-req__actions">
              <button type="button" class="btn btn--primary btn--tiny" data-action="approve-user" data-id="${r.id}">منظور کریں</button>
              <button type="button" class="btn btn--ghost btn--tiny" data-action="reject-user" data-id="${r.id}">مسترد</button>
            </div>
          </div>`).join("") : `<p class="t-xs muted ur" style="font-size:11px">کوئی زیرِ التوا رجسٹریشن نہیں۔</p>`}

        ${approved.length ? `
          <div class="access-log" style="margin-top:10px">
            <div class="t-xs muted" style="margin-bottom:4px">منظور شدہ اکاؤنٹس</div>
            ${approved.map(u => `<div class="access-log__row">
              <span>${esc(u.name)} · ${esc(u.mobile)}</span>
              <button type="button" class="btn btn--ghost btn--tiny" data-action="reject-user" data-id="${u.id}">رسائی واپس لیں</button>
            </div>`).join("")}
          </div>` : ""}

        ${session ? `
          <div class="access-req access-req--active">
            <div class="row row--between" style="align-items:center">
              <div class="grow">
                <div class="access-req__name">فعال لاگ اِن — ${esc(session.name)}</div>
                <div class="access-req__meta">${esc(session.mobile || "")} · منظور شدہ</div>
              </div>
              <button type="button" class="btn btn--warm btn--tiny" data-action="end-session">لاگ اِن ختم کریں</button>
            </div>
          </div>` : ""}

        ${log.length ? `
          <div class="access-log">
            ${log.map(l => `<div class="access-log__row"><span>${esc(l.text)}</span><time>${fmtAccessTime(l.at)}</time></div>`).join("")}
          </div>` : ""}

        <p class="t-xs muted ur" style="font-size:10.5px;margin-top:10px">صرف منظور شدہ موبائل نمبر اور پاس ورڈ سے لاگ اِن ممکن ہے۔</p>
      </div>

      <div class="glass card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">${t("admin.tasbeeh", s.lang)}</div>
            <div class="t-xs muted">${t("admin.tasbeehSub", s.lang)}</div>
          </div>
          <span class="badge badge--soft"><span class="num">${steps.length}</span></span>
        </div>

        <div class="admin-field" style="margin-top:10px">
          <span class="admin-field__lbl">طریقہ — ہر طریقے کا مواد، آڈیو اور تصویر الگ محفوظ ہوتی ہے</span>
          <div class="seg" role="tablist" aria-label="فقہی طریقہ">
            ${FIQH.map(f => `<button type="button" role="tab" aria-selected="${s.fiqh === f.id}"
              class="seg__btn ${s.fiqh === f.id ? "is-active" : ""}"
              data-action="set-fiqh" data-value="${f.id}">${f.name}</button>`).join("")}
          </div>
          <p class="t-xs muted ur" style="font-size:10.5px;margin-top:6px">
            اب آپ <b>${fiqhLabel(s.fiqh)}</b> طریقے کے ارکان دیکھ اور تبدیل کر رہے ہیں — دوسرے طریقوں کا مواد محفوظ رہے گا۔
          </p>
        </div>

        ${steps.map((step, i) => {
          const tb = tasbeehFor(step, tasbeehOverrideFor(s.content, s.fiqh, step.id));
          const isFile = tb.audio.startsWith("data:");
          const removed = Boolean(tb.removed);
          const stepMedia = salahMediaFor(s.salah, s.fiqh, step.id);
          const imageKey = salahImageFor(s.salah, s.fiqh, step.id);
          const rec = s.recorder;
          return `<div class="admin-row">
            <div class="row row--between" style="gap:8px">
              <div class="t-sm strong ur-ui">${i + 1}. ${step.name}</div>
              <select class="admin-select" data-tasbeeh-assign="${step.id}" data-fiqh="${s.fiqh}" aria-label="${t("admin.action", s.lang)}">
                ${steps.map(o => `<option value="${o.id}" ${o.id === step.id ? "selected" : ""}>${o.name}</option>`).join("")}
              </select>
            </div>

            <div class="admin-media" style="margin-top:8px">
              ${imageKey
                ? `<img class="admin-thumb" src="./assets/images/namaz/qiyam.jpg" data-media="${esc(imageKey)}" alt="${step.name} — ${fiqhLabel(s.fiqh)}" />`
                : `<img class="admin-thumb" src="${posturePhoto(s.fiqh, step.posture)}" alt="${step.name} — ${fiqhLabel(s.fiqh)}" />`}
              <div class="grow">
                <label class="btn btn--soft btn--tiny" style="width:100%">
                  ${icon("upload", "ic--sm")} ${fiqhLabel(s.fiqh)} · ${step.name} کی تصویر
                  <input type="file" accept="image/*" data-salah-image="${step.id}" data-fiqh="${s.fiqh}" hidden />
                </label>
                ${imageKey
                  ? `<button type="button" class="btn btn--ghost btn--tiny" style="margin-top:6px" data-action="salah-image-reset" data-step="${step.id}" data-fiqh="${s.fiqh}">
                       ${icon("refresh", "ic--sm")} اصل خاکہ بحال کریں
                     </button>`
                  : `<span class="t-xs muted" style="display:block;margin-top:4px">ڈیفالٹ تصویر (بالغ مرد) — صرف ${fiqhLabel(s.fiqh)} کے لیے؛ نئی تصویر بھی بالغ مرد کی اور اسی رکن کے مطابق ہو</span>`}
              </div>
            </div>

            ${removed
              ? `<div class="mini-note" style="margin-top:8px">${icon("info", "ic--sm")}<p>${t("admin.removed", s.lang)}</p></div>`
              : ""}

            <label class="admin-field">
              <span class="admin-field__lbl">${t("admin.arabic", s.lang)}</span>
              <textarea class="admin-input" rows="2" data-step="${step.id}" data-fiqh="${s.fiqh}" data-tasbeeh-field="ar">${esc(tb.ar)}</textarea>
            </label>

            <label class="admin-field">
              <span class="admin-field__lbl">${t("admin.urdu", s.lang)}</span>
              <textarea class="admin-input" rows="2" data-step="${step.id}" data-fiqh="${s.fiqh}" data-tasbeeh-field="urdu">${esc(tb.urdu)}</textarea>
            </label>

            <label class="admin-field">
              <span class="admin-field__lbl">${t("admin.en", s.lang)}</span>
              <textarea class="admin-input" rows="2" data-step="${step.id}" data-fiqh="${s.fiqh}" data-tasbeeh-field="en">${esc(tb.en)}</textarea>
            </label>

            <label class="admin-field">
              <span class="admin-field__lbl">${t("admin.sr", s.lang)}</span>
              <textarea class="admin-input" rows="2" data-step="${step.id}" data-fiqh="${s.fiqh}" data-tasbeeh-field="sr">${esc(tb.sr)}</textarea>
            </label>

            <div class="admin-field">
              <span class="admin-field__lbl">ترجمہ کی آڈیو — الگ الگ سنیں یا ریکارڈ کریں</span>
              <div class="admin-audio-list">
                ${TRANSLATION_LANGS.map(l => {
                  const playKey = `tr-${step.id}-${l.id}`;
                  const isRec = Boolean(rec && rec.target === "step" && rec.id === step.id && rec.field === l.id && (rec.fiqh || s.fiqh) === s.fiqh);
                  return `<div class="admin-audio-line">
                    <span class="admin-audio-line__lbl">${l.label}</span>
                    <button type="button" class="btn btn--soft btn--tiny"
                      data-action="step-audio" data-step="${step.id}" data-lang="${l.id}">
                      ${icon(s.speakingId === playKey ? "stop" : "volume", "ic--sm")} سنیں
                    </button>
                    <button type="button" class="btn btn--ghost btn--tiny ${isRec ? "is-recording" : ""}"
                      data-action="record-audio" data-target="step" data-id="${step.id}" data-field="${l.id}" data-fiqh="${s.fiqh}">
                      ${icon("mic", "ic--sm")} ${isRec ? "روکیں" : "ریکارڈ"}
                    </button>
                    ${stepMedia[l.id] ? `<span class="tag">محفوظ</span>` : ""}
                  </div>`;
                }).join("")}
              </div>
            </div>

            <div class="admin-field">
              <span class="admin-field__lbl">${t("admin.audio", s.lang)}</span>
              <div class="row" style="gap:8px">
                <input class="admin-input grow" type="text" value="${isFile ? "" : esc(tb.audio)}"
                  placeholder="${t("admin.audioUrl", s.lang)}"
                  data-step="${step.id}" data-fiqh="${s.fiqh}" data-tasbeeh-field="audio" />
                <button type="button" class="btn btn--soft btn--tiny" data-action="tasbeeh-play" data-id="${step.id}">
                  ${icon("play", "ic--sm")}
                </button>
              </div>
              <div class="row" style="gap:8px;margin-top:6px">
                <label class="btn btn--ghost btn--tiny">
                  ${icon("upload", "ic--sm")} ${t("admin.upload", s.lang)}
                  <input type="file" accept="audio/*" data-tasbeeh-audio="${step.id}" data-fiqh="${s.fiqh}" hidden />
                </label>
                <button type="button" class="btn btn--ghost btn--tiny" data-action="tasbeeh-reset" data-id="${step.id}" data-fiqh="${s.fiqh}">
                  ${icon("refresh", "ic--sm")} ${t("admin.reset", s.lang)}
                </button>
                <button type="button" class="btn btn--ghost btn--tiny" data-action="tasbeeh-remove" data-id="${step.id}" data-fiqh="${s.fiqh}">
                  ${icon("trash", "ic--sm")} ${t("admin.remove", s.lang)}
                </button>
                ${isFile ? `<span class="tag">فائل محفوظ</span>` : ""}
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>

      <div class="glass glass--raised card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">نیا آڈیو شامل کریں</div>
            <div class="t-xs muted">MP3 یا M4A · زیادہ سے زیادہ 8MB</div>
          </div>
          <span class="rowitem__ic" style="width:34px;height:34px">${icon("upload", "ic--sm")}</span>
        </div>

        <label class="uploader">
          <input type="file" accept="audio/*" data-admin-upload aria-label="آڈیو فائل منتخب کریں" />
          ${icon("upload", "ic--lg")}
          <span class="t-sm strong ur-ui">فائل منتخب کریں یا یہاں چھوڑیں</span>
          <span class="t-xs muted">فائل اسی آلے پر محفوظ ہو گی اور نیچے سنی جا سکے گی</span>
        </label>

        ${uploaded.length ? `<div class="divider" style="margin:14px 0 10px"></div>
          <div class="t-sm strong ur-ui" style="margin-bottom:6px">اپ لوڈ شدہ آڈیو — اسی آلے پر محفوظ</div>
          ${uploaded.map(x => `<div class="admin-audio-line" style="margin-top:6px">
            <span class="admin-audio-line__lbl">${esc(x.title || x.id)}</span>
            <button type="button" class="btn btn--soft btn--tiny" data-action="admin-track-play" data-media="${esc(x.mediaKey)}">
              ${icon("play", "ic--sm")} سنیں
            </button>
            <button type="button" class="btn btn--ghost btn--tiny" data-action="admin-track-del" data-id="${esc(x.id)}">
              ${icon("trash", "ic--sm")} حذف
            </button>
          </div>`).join("")}
        ` : ""}
      </div>

      <div class="glass card" style="margin-top:14px">
        <div class="card__head">
          <div>
            <div class="t-md ur-ui">سرائیکی تراجم</div>
            <div class="t-xs muted">ترمیم خودکار محفوظ ہوتی ہے</div>
          </div>
          <span class="status status--live">شائع شدہ</span>
        </div>

        ${PLAYLIST.map(t => {
          const track = s.tracks.find(x => x.id === t.id) || { status: "live" };
          return `<div class="admin-row">
            <div class="row row--between">
              <div class="t-sm strong ur-ui">${t.title}</div>
              <span class="status status--${track.status === "live" ? "live" : "pending"}">
                ${track.status === "live" ? "شائع" : "زیرِ التوا"}
              </span>
            </div>
            <div class="t-xs muted" style="font-family:'Amiri',serif;font-size:13px;line-height:1.9;margin-top:2px">${t.arabic}</div>
            <textarea class="admin-input" data-admin-key="${t.id}" rows="2"
              aria-label="${t.title} کا سرائیکی ترجمہ" placeholder="سرائیکی ترجمہ لکھیں">${esc(s.saraiki[t.id] ?? t.saraiki)}</textarea>
          </div>`;
        }).join("")}
      </div>

      ${pending.length ? `
        <div class="glass card" style="margin-top:14px">
          <div class="card__head">
            <div class="t-md ur-ui">زیرِ التوا اندراجات</div>
            <span class="badge badge--jafari">${pending.length}</span>
          </div>
          <div class="list">
            ${pending.map(t => `<div class="rowitem">
              <span class="rowitem__ic">${icon("headphones", "ic--sm")}</span>
              <span class="rowitem__body">
                <span class="rowitem__title" style="display:block">${esc(t.title)}</span>
                <span class="rowitem__sub">آڈیو اپ لوڈ — جائزے کا انتظار</span>
              </span>
              <span class="status status--pending">قطار</span>
            </div>`).join("")}
          </div>
        </div>` : ""}

      <div class="glass glass--amber card card--sm" style="margin-top:14px">
        <div class="row" style="gap:10px">
          ${icon("info", "ic--sm")}
          <p class="ur" style="font-size:11px">اپ لوڈ شدہ آڈیو اور تراجم اسی آلے کے محفوظ اسٹوریج (IndexedDB + localStorage) میں رہتے ہیں — کوئی سرور یا کلاؤڈ اپ لوڈ نہیں ہوتا، اور ڈیٹا صاف کرنے پر یہ بھی حذف ہو جاتے ہیں۔</p>
        </div>
      </div>

      <button type="button" class="btn btn--primary btn--block" style="margin-top:14px" data-action="admin-publish">
        ${icon("check")} تبدیلیاں شائع کریں
      </button>

      <button type="button" class="btn btn--ghost btn--block btn--sm" style="margin-top:9px" data-action="go" data-to="/audio-playlist">
        ${icon("headphones", "ic--sm")} پلیسٹ میں دیکھیں
      </button>
    `
  };
}

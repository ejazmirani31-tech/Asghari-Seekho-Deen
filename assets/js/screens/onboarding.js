import { BRAND, LANGUAGES, FIQH, fiqhBadge } from "../data.js";
import { icon } from "../icons.js";
import { appbar, esc } from "../ui.js";
import { get } from "../store.js";
import {
  ownerConfigured, ownerUnlocked, ownerMinutesLeft, ownerMobileNumber, sessionActive,
  myRegistration, fmtAccessTime
} from "../access.js";

function steps(n, total = 4) {
  return `<div class="seed-dots" aria-hidden="true">${Array.from({ length: total }, (_, i) =>
    `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>`;
}

export function splash() {
  return {
    title: `${BRAND.name} — اصغری سیکھو دین`,
    html: `<div class="splash">
      <span class="splash__halo"></span>
      <div class="splash__mark" aria-hidden="true"><span>ا</span></div>
      <div class="splash__bismillah" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <h1 class="splash__brand">${BRAND.name}</h1>
      <div class="splash__latin">${BRAND.latin}</div>
      <p class="splash__tag">${BRAND.tagline}</p>

      <div class="splash__dedication">
        <b>صدقۂ جاریہ</b>
        <span>${BRAND.dedication}</span>
      </div>

      <div class="splash__cta">
        <button type="button" class="btn btn--primary btn--block" data-action="go" data-to="/language">
          شروع کریں ${icon("arrowLeft")}
        </button>
      </div>

      <div class="splash__loader" aria-hidden="true"><i></i></div>
      <div class="splash__foot latin">Sadqah Jariyah · v${BRAND.version}</div>
    </div>`
  };
}

export function language() {
  const s = get();
  return {
    title: "زبان کا انتخاب — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "زبانِ رابطہ",
        sub: "Interface language",
        back: true,
        right: `<span class="pill pill--mute"><span class="num">1 / 4</span></span>`
      })}

      <div class="onboard__head">
        <h1 class="onboard__title">اپنی زبان منتخب کریں</h1>
        <p class="onboard__sub">اسباق اردو اور عربی میں ہیں، سرائیکی آڈیو ترجمے کے ساتھ — آپ بعد میں تبدیلی کر سکتے ہیں۔</p>
      </div>

      <div class="stack stack--sm" style="margin-top:16px" role="radiogroup" aria-label="زبان">
        ${LANGUAGES.map(l => `
          <button type="button" role="radio" aria-checked="${s.lang === l.id}"
            class="choice ${s.lang === l.id ? "is-active" : ""}"
            data-action="set-lang" data-value="${l.id}">
            <span class="choice__mark" aria-hidden="true">${l.mark}</span>
            <span class="grow">
              <span class="choice__name" style="display:block">${l.name}</span>
              <span class="choice__latin" style="display:block">${l.latin}</span>
              <span class="choice__sample" style="display:block">${l.sample}</span>
            </span>
            <span class="choice__radio">${icon("check")}</span>
          </button>`).join("")}
      </div>

      <div class="mini-note" style="margin-top:14px">
        ${icon("info", "ic--sm")}
        <p>ترجمہ اور تلفظ اردو میں رہے گا؛ سرائیکی آڈیو پلیسٹ الگ سے دستیاب ہے۔</p>
      </div>

      <div class="row row--between" style="margin-top:18px">
        ${steps(1)}
        <button type="button" class="btn btn--primary btn--sm" data-action="go" data-to="/fiqh-select">
          آگے بڑھیں ${icon("arrowLeft")}
        </button>
      </div>

      <p class="center muted ur" style="font-size:10.5px;margin-top:16px">${BRAND.dedication}</p>
    `
  };
}

export function fiqhSelect() {
  const s = get();
  return {
    title: "فقہی طریقہ کا انتخاب — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "فقہی طریقہ",
        sub: "Methodology",
        back: true,
        right: `<span class="pill pill--mute"><span class="num">2 / 4</span></span>`
      })}

      <div class="onboard__head">
        <h1 class="onboard__title">اپنا فقہی طریقہ چنیں</h1>
        <p class="onboard__sub">نماز، وضو اور دعاؤں کی تفصیلات آپ کے منتخب کردہ طریقے کے مطابق دکھائی جائیں گی۔</p>
      </div>

      <div class="stack stack--sm" style="margin-top:16px" role="radiogroup" aria-label="فقہی طریقہ">
        ${FIQH.map(f => `
          <button type="button" role="radio" aria-checked="${s.fiqh === f.id}"
            class="choice ${s.fiqh === f.id ? "is-active" : ""}"
            data-action="set-fiqh" data-value="${f.id}">
            <span class="choice__mark" aria-hidden="true">${f.name.slice(0, 1)}</span>
            <span class="grow">
              <span class="row" style="gap:8px;align-items:center">
                <span class="choice__name">${f.name}</span>
                ${fiqhBadge(f.id)}
              </span>
              <span class="choice__latin" style="display:block">${f.latin}</span>
              <span class="choice__sample" style="display:block">${f.note}</span>
              <span class="fiqh__badge-row">${f.tags.map(t => `<span class="tag ur-ui">${t}</span>`).join("")}</span>
            </span>
            <span class="choice__radio">${icon("check")}</span>
          </button>`).join("")}
      </div>

      <div class="mini-note" style="margin-top:14px">
        ${icon("shield", "ic--sm")}
        <p>مسائل مستند کتب سے لیے گئے ہیں۔ اختلافی مسائل میں اپنے مستند مفتی سے رجوع کریں۔</p>
      </div>

      <div class="row row--between" style="margin-top:18px">
        ${steps(2)}
        <button type="button" class="btn btn--primary btn--sm" data-action="go" data-to="/auth">
          آگے بڑھیں ${icon("arrowLeft")}
        </button>
      </div>
    `
  };
}

export function auth() {
  const s = get();
  const ses = sessionActive();
  const reg = myRegistration();
  const pending = reg && reg.status === "pending" ? reg : null;
  const rejected = reg && reg.status === "rejected" ? reg : null;
  const approved = reg && reg.status === "approved" ? reg : null;

  return {
    title: "لاگ ان و رجسٹریشن — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "لاگ اِن",
        sub: "Registration & approval",
        back: true,
        right: `<span class="badge badge--soft">${icon("lock", "ic--sm")} محفوظ</span>`
      })}

      <div class="auth__hero">
        <div class="splash__mark" aria-hidden="true"><span>ا</span></div>
        <h1 class="t-xl ur-ui" style="margin-top:16px">رسائی کا دروازہ</h1>
        <p class="onboard__sub" style="margin-top:2px">نئے صارف رجسٹریشن بھیجیں — منظوری کے بعد ہی لاگ اِن ہو گا۔</p>
      </div>

      <div class="auth__or" style="margin:18px 0">صارف اکاؤنٹ</div>

      ${ses ? `
        <div class="glass card access-card">
          <div class="access-card__head">
            <span class="set-ic" aria-hidden="true">${icon("user", "ic--sm")}</span>
            <div class="grow">
              <div class="access-card__title">فعال اکاؤنٹ — ${esc(ses.name)}</div>
              <div class="access-card__sub">${esc(ses.mobile || "")} · لاگ اِن</div>
            </div>
            <span class="badge badge--good">منظور</span>
          </div>
          <p class="ur" style="font-size:11px;line-height:2;margin-top:10px;color:var(--muted)">
            یہ لاگ اِن صرف ایڈمن ختم کر سکتا ہے — آپ کی منظوری برقرار رہے گی۔
          </p>
          <button type="button" class="btn btn--primary btn--block btn--sm" style="margin-top:10px" data-action="go" data-to="/home">
            سیکھنا جاری رکھیں ${icon("arrowLeft")}
          </button>
        </div>
      ` : `
        ${pending ? `
          <div class="glass card access-card">
            <div class="access-card__head">
              <span class="set-ic" aria-hidden="true">${icon("clock", "ic--sm")}</span>
              <div class="grow">
                <div class="access-card__title">رجسٹریشن زیرِ غور ہے</div>
                <div class="access-card__sub">${esc(pending.name)} · ${esc(pending.mobile)}</div>
              </div>
              <span class="badge badge--soft">منظوری کا انتظار</span>
            </div>
            <p class="ur" style="font-size:11px;line-height:2;margin-top:10px;color:var(--muted)">
              آپ کی رجسٹریشن منظوری کے لیے پہنچ گئی ہے۔ منظوری سے پہلے لاگ اِن ممکن نہیں — منظوری کے بعد اسی موبائل نمبر اور پاس ورڈ سے لاگ اِن کریں۔
            </p>
            <div class="access-req__meta" style="margin-top:6px">${fmtAccessTime(pending.at)}</div>
          </div>
        ` : ""}

        ${rejected ? `
          <div class="glass card access-card" style="margin-top:12px">
            <div class="access-card__head">
              <span class="set-ic" aria-hidden="true">${icon("info", "ic--sm")}</span>
              <div class="grow">
                <div class="access-card__title">رجسٹریشن مسترد ہو گئی</div>
                <div class="access-card__sub">${esc(rejected.name)} · ${esc(rejected.mobile)}</div>
              </div>
              <span class="badge badge--warm">مسترد</span>
            </div>
            <p class="ur" style="font-size:11px;line-height:2;margin-top:10px;color:var(--muted)">
              آپ کی رجسٹریشن ایڈمن نے مسترد کر دی ہے، اس لیے لاگ اِن ممکن نہیں۔ مزید معلومات کے لیے ایڈمن سے رابطہ کریں یا نیچے سے نئی رجسٹریشن بھیجیں۔
            </p>
          </div>
        ` : ""}

        ${approved ? `
          <div class="mini-note" style="margin-bottom:2px">
            ${icon("check", "ic--sm")}
            <p>یہ اکاؤنٹ منظور شدہ ہے — اسی موبائل نمبر اور پاس ورڈ سے لاگ اِن کریں۔</p>
          </div>
        ` : ""}

        <form data-form="user-login" class="glass card access-card" novalidate>
          <div class="access-card__head">
            <span class="set-ic" aria-hidden="true">${icon("lock", "ic--sm")}</span>
            <div class="grow">
              <div class="access-card__title">صارف لاگ اِن</div>
              <div class="access-card__sub">منظور شدہ موبائل نمبر اور پاس ورڈ</div>
            </div>
            <span class="badge badge--soft">صرف منظور شدہ</span>
          </div>

          <label class="field" style="margin-top:12px">
            <span class="field__label">موبائل نمبر</span>
            <span class="field__wrap">${icon("phone", "ic--sm")}
              <input name="mobile" type="tel" inputmode="numeric" autocomplete="username" maxlength="11"
                placeholder="03xxxxxxxxx" value="${reg ? esc(reg.mobile) : ""}" required />
            </span>
          </label>
          <label class="field">
            <span class="field__label">پاس ورڈ</span>
            <span class="field__wrap">${icon("lock", "ic--sm")}
              <input name="password" type="password" autocomplete="current-password" placeholder="••••••" required />
            </span>
          </label>

          <button type="submit" class="btn btn--primary btn--block" style="margin-top:8px">
            لاگ اِن کریں ${icon("arrowLeft")}
          </button>
          <p class="field__hint ur-ui">زیرِ التوا یا مسترد شدہ اکاؤنٹ لاگ اِن نہیں کر سکتا۔</p>
        </form>

        <details class="glass card access-card" style="margin-top:12px" ${rejected ? "open" : ""}>
          <summary class="row" style="gap:10px;align-items:center;cursor:pointer;list-style:none">
            <span class="set-ic" aria-hidden="true">${icon("user", "ic--sm")}</span>
            <span class="grow">
              <span class="access-card__title" style="display:block">نیا اکاؤنٹ بنائیں</span>
              <span class="access-card__sub" style="display:block">نام، والد کا نام، موبائل اور اپنا پاس ورڈ</span>
            </span>
            <span class="badge badge--soft">رجسٹریشن</span>
          </summary>

          <form data-form="user-register" style="margin-top:12px" novalidate>
            <label class="field">
              <span class="field__label">آپ کا نام</span>
              <span class="field__wrap">${icon("user", "ic--sm")}
                <input name="name" type="text" autocomplete="name" placeholder="اپنا نام لکھیں" required />
              </span>
            </label>
            <label class="field">
              <span class="field__label">والد کا نام</span>
              <span class="field__wrap">${icon("user", "ic--sm")}
                <input name="father" type="text" autocomplete="off" placeholder="والد کا نام لکھیں" required />
              </span>
            </label>
            <label class="field">
              <span class="field__label">موبائل نمبر</span>
              <span class="field__wrap">${icon("phone", "ic--sm")}
                <input name="mobile" type="tel" inputmode="numeric" autocomplete="tel" maxlength="11"
                  placeholder="03xxxxxxxxx" required />
              </span>
            </label>
            <label class="field">
              <span class="field__label">اپنا پاس ورڈ (کم از کم 6 حروف)</span>
              <span class="field__wrap">${icon("lock", "ic--sm")}
                <input name="password" type="password" autocomplete="new-password" placeholder="••••••" required />
              </span>
            </label>

            <button type="submit" class="btn btn--primary btn--block" style="margin-top:8px">
              رجسٹریشن بھیجیں ${icon("arrowLeft")}
            </button>
            <p class="field__hint ur-ui">رجسٹریشن منظوری کے لیے جائے گی — منظوری کے بعد ہی لاگ اِن ہو گا۔</p>
          </form>
        </details>
      `}

      <div class="glass card access-card" style="margin-top:12px">
        <div class="access-card__head">
          <span class="set-ic" aria-hidden="true">${icon("shield", "ic--sm")}</span>
          <div class="grow">
            <div class="access-card__title">ایڈمن پینل</div>
            <div class="access-card__sub">${ownerConfigured() ? "صرف مالک — موبائل اور پاس ورڈ" : "پہلی بار مالک کا اکاؤنٹ مقرر کریں"}</div>
          </div>
          <span class="badge badge--soft">${ownerUnlocked() ? "کھلا" : "محفوظ"}</span>
        </div>
        <button type="button" class="btn ${ownerUnlocked() ? "btn--primary" : "btn--soft"} btn--block btn--sm" style="margin-top:10px"
          data-action="go" data-to="${ownerUnlocked() ? "/admin" : "/owner"}">
          ${icon("shield", "ic--sm")} ${ownerUnlocked() ? "ایڈمن پینل کھولیں" : "مالک لاگ اِن"}
        </button>
        <p class="field__hint ur-ui" style="margin-top:7px">عام صارفین ایڈمن پینل نہیں کھول سکتے۔</p>
      </div>

      <div class="mini-note" style="margin-top:14px">
        ${icon("shield", "ic--sm")}
        <p>پاس ورڈ ہیش (PBKDF2) کر کے اسی آلے پر محفوظ ہوتا ہے؛ یہ مقامی حفاظت ہے، سرور اکاؤنٹ نہیں۔</p>
      </div>
    `
  };
}

/* Owner access page. It is linked from the main menu and the sign-in screen;
   the owner authenticates here and only then is the admin panel loaded. */
export function owner() {
  const s = get();
  const unlocked = ownerUnlocked();
  const configured = ownerConfigured();
  const mins = ownerMinutesLeft();

  return {
    title: "مالک رسائی",
    html: `
      ${appbar({
        title: "مالک رسائی",
        sub: "Owner access",
        back: true,
        right: unlocked
          ? `<span class="badge badge--good">مالک</span>`
          : `<span class="badge badge--soft">${icon("lock", "ic--sm")} محفوظ</span>`
      })}

      ${unlocked ? `
        <div class="glass card access-card" style="margin-top:18px">
          <div class="access-card__head">
            <span class="set-ic" aria-hidden="true">${icon("shield", "ic--sm")}</span>
            <div class="grow">
              <div class="access-card__title">رسائی فعال ہے</div>
              <div class="access-card__sub">${esc(s.user.name || "مالک")} · ${mins} منٹ باقی</div>
            </div>
            <span class="badge badge--good">مالک</span>
          </div>
          <div class="row" style="gap:8px;margin-top:12px">
            <button type="button" class="btn btn--primary btn--sm" style="flex:1.3" data-action="go" data-to="/admin">
              ${icon("shield", "ic--sm")} ایڈمن پینل
            </button>
            <button type="button" class="btn btn--soft btn--sm" style="flex:1" data-action="owner-lock">
              ${icon("lock", "ic--sm")} لاک کریں
            </button>
          </div>
        </div>
      ` : configured ? `
        <form data-form="owner-login" class="glass card access-card" style="margin-top:18px" novalidate>
          <div class="access-card__head">
            <span class="set-ic" aria-hidden="true">${icon("lock", "ic--sm")}</span>
            <div class="grow">
              <div class="access-card__title">مالکِ ایپ</div>
              <div class="access-card__sub">موبائل اور پاس ورڈ سے رسائی</div>
            </div>
            <span class="badge badge--soft">صرف آپ</span>
          </div>
          <label class="field" style="margin-top:12px">
            <span class="field__label">موبائل نمبر</span>
            <span class="field__wrap">${icon("phone", "ic--sm")}
              <input name="mobile" type="tel" inputmode="numeric" maxlength="11" autocomplete="username"
                placeholder="03xxxxxxxxx" value="${esc(ownerMobileNumber())}" />
            </span>
          </label>
          <label class="field">
            <span class="field__label">پاس ورڈ</span>
            <span class="field__wrap">${icon("lock", "ic--sm")}
              <input name="pass" type="password" autocomplete="current-password" placeholder="••••••" />
            </span>
          </label>
          <button type="submit" class="btn btn--primary btn--block" style="margin-top:8px">
            لاگ اِن ${icon("arrowLeft")}
          </button>
          <button type="button" class="btn btn--ghost btn--tiny" style="margin-top:8px" data-action="owner-reset">
            پاس ورڈ بھول گئے؟ نیا اکاؤنٹ مقرر کریں
          </button>
        </form>
      ` : `
        <form data-form="owner-setup" class="glass card access-card" style="margin-top:18px" novalidate>
          <div class="access-card__head">
            <span class="set-ic" aria-hidden="true">${icon("shield", "ic--sm")}</span>
            <div class="grow">
              <div class="access-card__title">پہلی بار — مالک کا اکاؤنٹ</div>
              <div class="access-card__sub">موبائل اور پاس ورڈ صرف آپ کو معلوم ہوں گے</div>
            </div>
            <span class="badge badge--jafari">سیٹ اپ</span>
          </div>

          <label class="field" style="margin-top:12px">
            <span class="field__label">آپ کا نام</span>
            <span class="field__wrap">${icon("user", "ic--sm")}
              <input name="name" type="text" autocomplete="name" placeholder="مالک کا نام" value="${esc(s.user.name || "")}" />
            </span>
          </label>
          <label class="field">
            <span class="field__label">موبائل نمبر</span>
            <span class="field__wrap">${icon("phone", "ic--sm")}
              <input name="mobile" type="tel" inputmode="numeric" maxlength="11" autocomplete="username" placeholder="03xxxxxxxxx" />
            </span>
          </label>
          <label class="field">
            <span class="field__label">پاس ورڈ (کم از کم 6 حروف)</span>
            <span class="field__wrap">${icon("lock", "ic--sm")}
              <input name="pass" type="password" autocomplete="new-password" placeholder="••••••" />
            </span>
          </label>
          <label class="field">
            <span class="field__label">پاس ورڈ دوبارہ لکھیں</span>
            <span class="field__wrap">${icon("check", "ic--sm")}
              <input name="confirm" type="password" autocomplete="new-password" placeholder="••••••" />
            </span>
          </label>

          <button type="submit" class="btn btn--primary btn--block" style="margin-top:8px">
            اکاؤنٹ محفوظ کریں ${icon("arrowLeft")}
          </button>
        </form>
      `}
    `
  };
}

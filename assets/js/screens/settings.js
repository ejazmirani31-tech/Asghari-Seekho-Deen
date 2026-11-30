import { BRAND, LANGUAGES, FIQH, fiqhBadge } from "../data.js";
import { icon } from "../icons.js";
import { appbar, esc } from "../ui.js";
import { RECITER } from "../voice.js";
import { get, activitySummary } from "../store.js";
import { ownerUnlocked, sessionActive } from "../access.js";
import { THEME_PRESETS, resolvePalette } from "../theme.js";
import { FONT_OPTIONS, SIZE_STEPS, SIZE_MIN, SIZE_MAX, resolveTypography } from "../typography.js";
import { DISPLAY_MODES, BRIGHTNESS_MIN, BRIGHTNESS_MAX, resolveDisplay } from "../display.js";

function fontRow(kind, label, latin, value) {
  const list = FONT_OPTIONS[kind];
  const current = list.some(f => f.id === value) ? value : list[0].id;
  return `
    <label class="type-field">
      <span class="type-field__label">${label}<span class="type-field__latin">${latin}</span></span>
      <select class="type-select" data-type-font="${kind}" aria-label="${label}">
        ${list.map(f => `<option value="${f.id}" ${f.id === current ? "selected" : ""}>${f.label} — ${f.latin}</option>`).join("")}
      </select>
    </label>`;
}

function typeColorRow(key, label, latin, value) {
  return `
    <label class="theme-color">
      <span class="theme-color__label">
        <span>${label}</span>
        <span class="theme-color__latin">${latin}</span>
      </span>
      <span class="theme-color__control">
        <input type="color" data-type-color="${key}" value="${value || "#202c27"}" aria-label="${label}" />
        <code class="theme-color__hex" data-type-hex="${key}">${value ? value.toUpperCase() : "خودکار"}</code>
      </span>
    </label>`;
}

function colorRow(key, label, latin, value) {
  return `
    <label class="theme-color">
      <span class="theme-color__label">
        <span>${label}</span>
        <span class="theme-color__latin">${latin}</span>
      </span>
      <span class="theme-color__control">
        <input type="color" data-theme-color="${key}" value="${value}" aria-label="${label}" />
        <code class="theme-color__hex" data-palette-hex="${key}">${value.toUpperCase()}</code>
      </span>
    </label>`;
}

export function settings() {
  const s = get();
  const palette = resolvePalette(s.settings);
  const typo = resolveTypography(s.settings);
  const display = resolveDisplay(s.settings);
  const displayMode = DISPLAY_MODES.find(m => m.id === display.mode) || DISPLAY_MODES[0];
  const owner = ownerUnlocked();
  const session = sessionActive();
  const act = activitySummary(s.activity && s.activity.days);
  /* A reminder only counts as on when the browser actually granted it. */
  const notifyOn = Boolean(s.settings.notifications)
    && typeof window !== "undefined" && "Notification" in window
    && Notification.permission === "granted";

  return {
    title: "پروفائل اور ترتیبات — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "پروفائل و ترتیبات",
        sub: "Profile & settings",
        right: `<button type="button" class="iconbtn iconbtn--ghost" data-action="go" data-to="/progress" aria-label="پیش رفت">${icon("target")}</button>`
      })}

      <section class="set-hero">
        <span class="set-hero__pattern" aria-hidden="true"></span>
        <span class="set-hero__arch" aria-hidden="true"></span>
        <div class="row" style="gap:12px">
          <div class="avatar" aria-hidden="true">${(s.user.name || "ط").trim().slice(0, 1)}</div>
          <div class="grow">
            <div class="set-hero__name">${esc(s.user.name || "طالبِ علم")}</div>
            <div class="set-hero__sub">${s.user.signedIn ? "لاگ ان شدہ اکاؤنٹ" : "مہمان رسائی — اسی آلے پر محفوظ"}</div>
            <div class="row" style="gap:6px;margin-top:7px;flex-wrap:wrap">
              ${fiqhBadge(s.fiqh)}
              <span class="tag">${s.lang === "ur" ? "اردو" : s.lang === "en" ? "English" : s.lang === "ar" ? "العربية" : "سرائیکی"}</span>
              <span class="tag">${icon("flame", "ic--sm")} <span class="num">${act.streak}</span> دن</span>
              ${owner ? `<span class="badge badge--good">مالک</span>` : session ? `<span class="badge badge--soft">منظور شدہ سیشن</span>` : ""}
            </div>
          </div>
          <span class="orb orb--sm" aria-hidden="true">${icon("star", "ic--sm")}</span>
        </div>
      </section>

      <div class="set-group">
        <div class="set-group__head">${icon("edit")}<span class="set-group__title">پروفائل</span></div>
        <div class="set-group__body">
          <label class="field">
            <span class="field__label">نام — پیش رفت کارڈ پر دکھائی دے گا</span>
            <span class="field__wrap">${icon("edit", "ic--sm")}
              <input data-field="name" type="text" value="${esc(s.user.name || "")}" placeholder="اپنا نام لکھیں" />
            </span>
          </label>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("globe")}<span class="set-group__title">زبانِ رابطہ</span></div>
        <div class="set-group__body">
          <div class="seg" role="tablist" aria-label="زبان">
            ${LANGUAGES.map(l => `<button type="button" role="tab" aria-selected="${s.lang === l.id}"
              class="seg__btn ${s.lang === l.id ? "is-active" : ""}"
              data-action="set-lang" data-value="${l.id}">${l.name}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("shield")}<span class="set-group__title">فقہی طریقہ</span></div>
        <div class="set-group__body">
          <div class="seg" role="tablist" aria-label="فقہی طریقہ">
            ${FIQH.map(f => `<button type="button" role="tab" aria-selected="${s.fiqh === f.id}"
              class="seg__btn ${s.fiqh === f.id ? "is-active" : ""}"
              data-action="set-fiqh" data-value="${f.id}">${f.name}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("volume")}<span class="set-group__title">آواز و قاری</span></div>
        <div class="set-group__body">
          <div class="set-row" style="padding-top:2px">
            <span class="set-ic" aria-hidden="true">${icon("volume", "ic--sm")}</span>
            <div class="set-body">
              <div class="set-title">${RECITER.name}</div>
              <div class="set-sub latin" style="direction:ltr">${RECITER.latin}</div>
            </div>
            <button type="button" class="btn btn--soft btn--tiny" data-action="test-voice">
              ${icon("play", "ic--sm")} آزمائیں
            </button>
          </div>
          <div class="set-row">
            <span class="set-ic" aria-hidden="true">${icon("headphones", "ic--sm")}</span>
            <div class="set-body">
              <div class="set-title">نماز و دعا کی آواز</div>
              <div class="set-sub">اصل انسانی تلاوت — حصن المسلم</div>
            </div>
            <span class="badge badge--soft">مرد</span>
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("sliders")}<span class="set-group__title">ترجیحات</span></div>
        <div class="set-group__body">
          <div class="set-row">
            <span class="set-ic">${icon("sun", "ic--sm")}</span>
            <div class="set-body">
              <div class="set-title">روزانہ یاد دہانی</div>
              <div class="set-sub">${notifyOn ? "ہر روز ایک مختصر اطلاع — براؤزر کی اجازت کے ساتھ" : "اطلاع کی اجازت دیں تو روزانہ یاد دہانی آئے گی"}</div>
            </div>
            <button type="button" class="toggle ${notifyOn ? "is-on" : ""}" data-action="toggle"
              data-key="notifications" aria-pressed="${notifyOn}" aria-label="یاد دہانی"></button>
          </div>

          <div class="set-row">
            <span class="set-ic">${icon("spark", "ic--sm")}</span>
            <div class="set-body">
              <div class="set-title">تجوید کی رنگت</div>
              <div class="set-sub">مد، غنہ اور قلقلہ نمایاں کریں</div>
            </div>
            <button type="button" class="toggle ${s.settings.tajweed ? "is-on" : ""}" data-action="toggle"
              data-key="tajweed" aria-pressed="${s.settings.tajweed}" aria-label="تجوید"></button>
          </div>

          <div class="set-row">
            <span class="set-ic">${icon("headphones", "ic--sm")}</span>
            <div class="set-body">
              <div class="set-title">آڈیو خودکار چلائیں</div>
              <div class="set-sub">سبق کھلتے ہی تلاوت شروع ہو</div>
            </div>
            <button type="button" class="toggle ${s.settings.autoplay ? "is-on" : ""}" data-action="toggle"
              data-key="autoplay" aria-pressed="${s.settings.autoplay}" aria-label="خودکار آڈیو"></button>
          </div>

        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("book")}<span class="set-group__title">فونٹ اور متن</span></div>
        <div class="set-group__body">
          <div class="type-grid">
            ${fontRow("urdu", "اردو فونٹ", "Urdu", typo.urdu)}
            ${fontRow("arabic", "عربی فونٹ", "Arabic", typo.arabic)}
            ${fontRow("latin", "انگریزی فونٹ", "English", typo.latin)}
            ${fontRow("saraiki", "سرائیکی فونٹ", "Saraiki", typo.saraiki)}
          </div>

          <div class="type-size">
            <div class="row row--between" style="margin-bottom:7px">
              <span class="set-title">متن کا سائز</span>
              <span class="type-size__value" data-type-size-label>${Math.round(typo.size * 100)}%</span>
            </div>
            <input type="range" class="type-range" data-type-size min="${SIZE_MIN}" max="${SIZE_MAX}"
              step="0.05" value="${typo.size}" aria-label="متن کا سائز" />
            <div class="seg" role="tablist" aria-label="سائز">
              ${SIZE_STEPS.map(st => {
                const active = Math.abs(st.value - typo.size) < 0.02;
                return `<button type="button" role="tab" aria-selected="${active}"
                  class="seg__btn ${active ? "is-active" : ""}"
                  data-action="type-size" data-type-size-step data-value="${st.value}">${st.label}</button>`;
              }).join("")}
            </div>
          </div>

          <div class="type-colors">
            ${typeColorRow("text", "متن کا رنگ", "Text", typo.textColor)}
            ${typeColorRow("heading", "عنوان کا رنگ", "Headings", typo.headingColor)}
          </div>

          <div class="type-preview" data-type-preview aria-hidden="true">
            <div class="type-preview__head"><span>زندہ پیش نظارہ</span><span class="latin">Live</span></div>
            <p class="type-preview__heading">اسلامی تعلیمات — آسان انداز میں</p>
            <p class="type-preview__line" style="font-family:var(--font-urdu)">اردو: دین سوکھے انداز نال سکھو۔</p>
            <p class="type-preview__line type-preview__ar" style="font-family:var(--font-arabic)" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <p class="type-preview__line" style="font-family:var(--font-saraiki)" dir="rtl">سرائیکی: دین سوکھے انداز نال سکھو۔</p>
            <p class="type-preview__line type-preview__en" style="font-family:var(--font-latin)" dir="ltr">English: Learn the deen with ease.</p>
          </div>

          <div class="row row--between" style="margin-top:12px;gap:8px;flex-wrap:wrap">
            <span class="set-sub">فونٹ، سائز اور رنگ فوراً پوری ایپ پر لاگو ہوتے ہیں</span>
            <button type="button" class="btn btn--ghost btn--tiny" data-action="type-reset">
              ${icon("refresh", "ic--sm")} ڈیفالٹ متن
            </button>
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("sun")}<span class="set-group__title">برائٹنس اور ڈسپلے</span></div>
        <div class="set-group__body">
          <div class="seg seg--wrap" role="tablist" aria-label="ڈسپلے موڈ">
            ${DISPLAY_MODES.map(o => `<button type="button" role="tab"
              aria-selected="${(s.settings.theme || "auto") === o.id}"
              class="seg__btn ${(s.settings.theme || "auto") === o.id ? "is-active" : ""}"
              data-action="theme" data-value="${o.id}">${o.label}</button>`).join("")}
          </div>

          <div class="set-row" style="display:block;padding-top:12px">
            <div class="row row--between" style="margin-bottom:7px">
              <div class="set-body">
                <div class="set-title">چمک</div>
                <div class="set-sub">ایپ کی چمک — اسکرین کی ہارڈ ویئر چمک نہیں</div>
              </div>
              <span class="type-size__value" data-display-brightness-label>${Math.round(display.brightness)}%</span>
            </div>
            <input type="range" class="type-range" data-display-brightness
              min="${BRIGHTNESS_MIN}" max="${BRIGHTNESS_MAX}" step="1" value="${display.brightness}"
              aria-label="ایپ کی چمک" />
          </div>

          <div class="theme-preview" data-display-preview aria-hidden="true">
            <div class="theme-preview__head">
              <span>زندہ پیش نظارہ</span>
              <span class="latin" data-display-mode-label>${displayMode.label}</span>
            </div>
            <div class="theme-preview__card">
              <span class="theme-preview__title">کارڈ کی سطح</span>
              <span class="theme-preview__text">متن، بٹن اور چپ اسی چمک پر نظر آتے ہیں۔</span>
              <div class="theme-preview__row">
                <span class="theme-preview__btn">بٹن</span>
                <span class="theme-preview__chip">چپ</span>
                <span class="theme-preview__ic">${icon("star", "ic--sm")}</span>
              </div>
            </div>
          </div>

          <p class="set-sub" style="margin-top:9px;line-height:1.9">
            یہ صرف ایپ کی چمک ہے — آلے کی اسکرین کی چمک تبدیل نہیں ہوتی۔ 0% پر بھی متن پڑھنے کے قابل رہتا ہے۔
          </p>

          <div class="row row--between" style="margin-top:10px;gap:8px;flex-wrap:wrap">
            <span class="set-sub">فوری لاگو · محفوظ رہتا ہے</span>
            <button type="button" class="btn btn--ghost btn--tiny" data-action="display-reset">
              ${icon("refresh", "ic--sm")} ڈسپلے ڈیفالٹ
            </button>
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("droplet")}<span class="set-group__title">تھیم اور رنگ</span></div>
        <div class="set-group__body">
          <div class="theme-presets" role="group" aria-label="تیار شدہ تھیم">
            ${THEME_PRESETS.map(t => `
              <button type="button" class="theme-preset ${palette.preset === t.id ? "is-active" : ""}"
                data-action="theme-preset" data-value="${t.id}" aria-pressed="${palette.preset === t.id}">
                <span class="theme-preset__dots" aria-hidden="true">
                  <i style="background:${t.primary}"></i>
                  <i style="background:${t.accent}"></i>
                  <i style="background:${t.bg};box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)"></i>
                </span>
                <span class="theme-preset__name">${t.name}</span>
                <span class="theme-preset__latin">${t.latin}</span>
              </button>`).join("")}
          </div>

          <div class="theme-colors">
            ${colorRow("primary", "بنیادی رنگ", "Primary", palette.primary)}
            ${colorRow("accent", "ثانوی رنگ", "Accent", palette.accent)}
            ${colorRow("bg", "پس منظر", "Background", palette.bg)}
            ${colorRow("surface", "کارڈ سطح", "Surface", palette.surface)}
          </div>

          <div class="theme-preview" data-theme-preview aria-hidden="true">
            <div class="theme-preview__head"><span>زندہ پیش نظارہ</span><span class="latin">Live</span></div>
            <div class="theme-preview__card">
              <span class="theme-preview__title">کارڈ کی سطح</span>
              <span class="theme-preview__text">متن ہمیشہ پڑھا جا سکے — رنگ بدلیں اور یہیں دیکھیں۔</span>
              <div class="theme-preview__row">
                <span class="theme-preview__btn">بٹن</span>
                <span class="theme-preview__chip">چپ</span>
                <span class="theme-preview__ic">${icon("star", "ic--sm")}</span>
              </div>
            </div>
          </div>

          <div class="row row--between" style="margin-top:12px;gap:8px;flex-wrap:wrap">
            <span class="set-sub">تبدیلیاں فوراً پوری ایپ پر لاگو ہوتی ہیں</span>
            <button type="button" class="btn btn--ghost btn--tiny" data-action="theme-reset">
              ${icon("refresh", "ic--sm")} ڈیفالٹ رنگ
            </button>
          </div>
        </div>
      </div>

      <div class="set-group">
        <div class="set-group__head">${icon("heart")}<span class="set-group__title">صدقۂ جاریہ</span></div>
        <div class="set-group__body">
          <p class="ur" style="font-size:12px;line-height:2.1;color:var(--ink-2)">${BRAND.dedication}</p>
          <div class="divider" style="margin:11px 0"></div>
          <div class="row row--between"><span class="set-sub">ورژن</span><span class="set-sub num">${BRAND.version}</span></div>
          <div class="row row--between" style="margin-top:4px">
            <span class="set-sub">بنڈل شناخت</span>
            <span class="set-sub latin" style="direction:ltr">${BRAND.bundle}</span>
          </div>
        </div>
      </div>

      <div class="stack--sm stack" style="margin-top:16px">
        ${session && !owner ? `
          <div class="mini-note">
            ${icon("clock", "ic--sm")}
            <p>یہ منظور شدہ سیشن صرف ایڈمن ختم کر سکتا ہے — آپ خود لاگ آؤٹ نہیں ہو سکتے۔</p>
          </div>` : `
          <div class="btn-row">
            <button type="button" class="btn btn--ghost btn--sm" data-action="sign-out">${icon("logout", "ic--sm")} لاگ آؤٹ</button>
            ${owner ? `<button type="button" class="btn btn--ghost btn--sm" data-action="reset-demo">${icon("refresh", "ic--sm")} ڈیمو ری سیٹ</button>` : ""}
          </div>`}
      </div>

      <p class="center muted ur" style="font-size:10px;margin-top:13px">تمام ڈیٹا اسی آلے میں محفوظ ہے · کوئی ٹریکنگ نہیں</p>
    `,
    mount() { /* inputs persist silently through the delegated input handler */ }
  };
}

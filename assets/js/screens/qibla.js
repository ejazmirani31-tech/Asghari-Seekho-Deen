import { icon } from "../icons.js";
import { appbar } from "../ui.js";

const KAABA = { lat: 21.422487, lon: 39.826206 };

function qiblaBearing(lat, lon) {
  const toRad = d => (d * Math.PI) / 180;
  const φ1 = toRad(lat);
  const φ2 = toRad(KAABA.lat);
  const Δλ = toRad(KAABA.lon - lon);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function angleDiff(a, b) {
  return Math.abs(((a - b + 540) % 360) - 180);
}

export function qibla() {
  return {
    title: "قبلہ کی سمت — اصغری سیکھو دین",
    html: `
      ${appbar({
        title: "قبلہ کی سمت",
        sub: "Qibla direction",
        back: true,
        right: `<span class="badge badge--soft">${icon("qibla", "ic--sm")} قبلہ</span>`
      })}

      <section class="qibla-hero glass">
        <div class="eyebrow latin">Qibla compass</div>
        <h1 class="ish-hero__title">خانہ کعبہ کی سمت</h1>
        <p class="ish-hero__sub">مقام اور فون کے کمپاس سے قبلہ کا درست رخ معلوم کریں۔</p>
      </section>

      <section class="glass card qibla-card">
        <div class="qibla-dial" id="qiblaDial" aria-hidden="true">
          <span class="qibla-dial__ring"></span>
          <span class="qibla-dial__tick qibla-dial__tick--n"></span>
          <span class="qibla-dial__card qibla-dial__card--n">N</span>
          <span class="qibla-dial__card qibla-dial__card--e">E</span>
          <span class="qibla-dial__card qibla-dial__card--s">S</span>
          <span class="qibla-dial__card qibla-dial__card--w">W</span>
          <span class="qibla-needle" id="qiblaNeedle">
            <span class="qibla-needle__tip">${icon("kaaba", "ic--sm")}</span>
          </span>
          <span class="qibla-center">${icon("qibla", "ic--sm")}</span>
        </div>

        <div class="qibla-readout">
          <span class="qibla-deg num" id="qiblaDeg">—</span>
          <span class="qibla-state" id="qiblaState">مقام حاصل کریں</span>
        </div>

        <div class="qibla-actions">
          <button type="button" class="btn btn--primary btn--sm" id="qiblaLocate">
            ${icon("qibla", "ic--sm")} مقام حاصل کریں
          </button>
          <button type="button" class="btn btn--soft btn--sm" id="qiblaCompass">
            ${icon("refresh", "ic--sm")} کمپاس فعال کریں
          </button>
        </div>

        <p class="field__hint ur-ui" id="qiblaHint">پہلے مقام حاصل کریں، پھر کمپاس فعال کریں۔ فون کو سیدھا رکھیں۔</p>
      </section>

      <div class="mini-note">
        ${icon("info", "ic--sm")}
        <p>کمپاس مقناطیسی میدان سے متاثر ہوتا ہے — دھاتی اشیاء، چارجنگ کیبل اور مقناطیس سے دور رکھیں۔ اگر کمپاس دستیاب نہ ہو تو ڈائل شمال کی سمت سے قبلہ کا زاویہ دکھاتا ہے۔</p>
      </div>
    `,
    mount() {
      mountQibla();
    }
  };
}

let cleanupCompass = null;

function mountQibla() {
  if (cleanupCompass) { cleanupCompass(); cleanupCompass = null; }

  const dial = document.getElementById("qiblaDial");
  const needle = document.getElementById("qiblaNeedle");
  const degEl = document.getElementById("qiblaDeg");
  const stateEl = document.getElementById("qiblaState");
  const hintEl = document.getElementById("qiblaHint");
  const locateBtn = document.getElementById("qiblaLocate");
  const compassBtn = document.getElementById("qiblaCompass");
  if (!dial || !needle || !degEl || !stateEl || !locateBtn || !compassBtn) return;

  let bearing = null;
  let heading = null;

  const paint = () => {
    if (bearing == null) return;
    needle.style.transform = `rotate(${bearing}deg)`;
    dial.style.transform = heading == null ? "rotate(0deg)" : `rotate(${-heading}deg)`;
    degEl.textContent = `${Math.round(bearing)}°`;
    if (heading == null) {
      stateEl.textContent = "شمال کی سمت سے قبلہ کا زاویہ — کمپاس فعال کریں";
      stateEl.className = "qibla-state";
      return;
    }
    const diff = angleDiff(bearing, heading);
    if (diff <= 6) {
      stateEl.textContent = "آپ قبلہ کی سمت میں ہیں";
      stateEl.className = "qibla-state is-aligned";
    } else {
      stateEl.textContent = `فون کو ${Math.round(diff)}° ${((bearing - heading + 360) % 360) > 180 ? "بائیں" : "دائیں"} گھمائیں`;
      stateEl.className = "qibla-state";
    }
  };

  const onOrientation = (e) => {
    let h = null;
    if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading;
    else if (typeof e.alpha === "number" && (e.absolute || e.type === "deviceorientationabsolute")) {
      h = (360 - e.alpha) % 360;
    }
    if (h == null || !Number.isFinite(h)) return;
    heading = h;
    paint();
  };

  let listening = false;
  const listen = () => {
    if (listening) return;
    listening = true;
    window.addEventListener("deviceorientationabsolute", onOrientation, true);
    window.addEventListener("deviceorientation", onOrientation, true);
    cleanupCompass = () => {
      window.removeEventListener("deviceorientationabsolute", onOrientation, true);
      window.removeEventListener("deviceorientation", onOrientation, true);
      listening = false;
    };
  };

  locateBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      hintEl.textContent = "اس آلے پر لوکیشن دستیاب نہیں۔";
      return;
    }
    hintEl.textContent = "مقام حاصل کیا جا رہا ہے…";
    locateBtn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        bearing = qiblaBearing(pos.coords.latitude, pos.coords.longitude);
        locateBtn.disabled = false;
        hintEl.textContent = `مقام: ${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)} — قبلہ کا زاویہ شمال سے ${Math.round(bearing)}°۔`;
        paint();
      },
      (err) => {
        locateBtn.disabled = false;
        hintEl.textContent = err.code === 1
          ? "لوکیشن کی اجازت نہیں دی گئی۔ براؤزر کی سیٹنگز سے اجازت دیں۔"
          : "مقام حاصل نہیں ہو سکا — دوبارہ کوشش کریں۔";
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  });

  compassBtn.addEventListener("click", async () => {
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== "granted") {
          hintEl.textContent = "کمپاس کی اجازت نہیں دی گئی۔";
          return;
        }
      }
      listen();
      hintEl.textContent = "کمپاس فعال — فون کو آہستہ گھمائیں۔";
      window.setTimeout(() => {
        if (heading == null) {
          hintEl.textContent = "اس براؤزر پر کمپاس ڈیٹا دستیاب نہیں — شمال کی سمت سے زاویہ استعمال کریں۔";
        }
      }, 1800);
    } catch (e) {
      hintEl.textContent = "کمپاس فعال نہیں ہو سکا — شمال کی سمت سے زاویہ استعمال کریں۔";
    }
  });

  paint();
}

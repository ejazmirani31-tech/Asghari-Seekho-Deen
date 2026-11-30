/* PWA glue: service-worker registration, install prompt and honest online /
   offline feedback. Everything here is progressive — in a browser without
   support (or on file://) the app keeps working exactly as before. */

const DISMISS_KEY = "asghari-pwa-install-dismissed";

let deferredPrompt = null;
let banner = null;
let installTimer = null;

function toast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-on");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("is-on"), 2600);
}

const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.matchMedia("(display-mode: minimal-ui)").matches ||
  window.navigator.standalone === true;

function showBanner() {
  if (!banner || isStandalone() || !navigator.onLine) return;
  if (localStorage.getItem(DISMISS_KEY) === "1") return;
  banner.hidden = false;
  requestAnimationFrame(() => banner.classList.add("is-on"));
}

function hideBanner() {
  if (!banner) return;
  banner.classList.remove("is-on");
  setTimeout(() => { banner.hidden = true; }, 260);
}

function makeBanner() {
  const wrap = document.createElement("div");
  wrap.className = "pwa-install";
  wrap.id = "pwa-install";
  wrap.hidden = true;
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-label", "ایپ انسٹال کریں");
  wrap.innerHTML = `
    <img class="pwa-install__icon" src="./assets/icons/icon-192.png" alt="" width="46" height="46" />
    <div class="pwa-install__body">
      <strong>ایپ انسٹال کریں</strong>
      <span>ہوم اسکرین پر — آف لائن بھی دستیاب</span>
    </div>
    <button type="button" class="btn btn--primary btn--tiny pwa-install__go">انسٹال</button>
    <button type="button" class="pwa-install__x" aria-label="بند کریں">×</button>
  `;
  document.body.appendChild(wrap);

  wrap.querySelector(".pwa-install__go").addEventListener("click", async () => {
    if (!deferredPrompt) {
      hideBanner();
      toast("انسٹال کا اختیار ابھی دستیاب نہیں — براؤزر مینو سے «Add to Home screen» استعمال کریں");
      return;
    }
    const prompt = deferredPrompt;
    deferredPrompt = null;
    hideBanner();
    try {
      prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice && choice.outcome === "accepted") toast("ایپ انسٹال ہو رہی ہے…");
      else toast("انسٹال منسوخ — آپ بعد میں دوبارہ کوشش کر سکتے ہیں");
    } catch (err) {
      toast("انسٹال شروع نہیں ہو سکا — براؤزر مینو استعمال کریں");
    }
  });

  wrap.querySelector(".pwa-install__x").addEventListener("click", () => {
    localStorage.setItem(DISMISS_KEY, "1");
    hideBanner();
  });

  return wrap;
}

function initInstall() {
  banner = makeBanner();

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    /* Exposed only so QA/tests can confirm the browser really offered install. */
    window.__pwaInstallPrompt = true;
    clearTimeout(installTimer);
    installTimer = setTimeout(showBanner, 1600);
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    window.__pwaInstallPrompt = false;
    localStorage.removeItem(DISMISS_KEY);
    hideBanner();
    toast("ایپ انسٹال ہو گئی — ہوم اسکرین سے کھولیں");
  });

  /* If the browser never fires beforeinstallprompt (iOS Safari, desktop
     Firefox), we keep quiet instead of showing a button that cannot work. */
  setTimeout(() => {
    if (!deferredPrompt && !isStandalone()) {
      const nav = document.querySelector(".sidenav__foot");
      if (nav && !nav.querySelector(".pwa-hint")) {
        nav.insertAdjacentHTML("beforeend",
          `<div class="pwa-hint">اینڈرائیڈ کروم میں مینو → «Install app» سے ایپ انسٹال کریں۔</div>`);
      }
    }
  }, 9000);
}

/* ---- online / offline state ---- */
function netFlag() {
  let el = document.getElementById("net-flag");
  if (!el) {
    el = document.createElement("div");
    el.id = "net-flag";
    el.className = "net-flag";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML = `<span class="net-flag__dot" aria-hidden="true"></span><span>آف لائن — محفوظ مواد دستیاب ہے</span>`;
    document.body.appendChild(el);
  }
  return el;
}

function paintNet() {
  const el = netFlag();
  el.classList.toggle("is-on", !navigator.onLine);
  if (!navigator.onLine) hideBanner();
}

function initNetwork() {
  paintNet();
  window.addEventListener("offline", () => {
    paintNet();
    hideBanner();
    toast("انٹرنیٹ نہیں — محفوظ شدہ سبق اور تلاوت دستیاب رہے گی");
  });
  window.addEventListener("online", () => {
    paintNet();
    toast("انٹرنیٹ بحال — آپ کی محفوظ ترتیبات برقرار ہیں");
    if (deferredPrompt) setTimeout(showBanner, 600);
  });
}

/* ---- service worker ---- */
function initSW() {
  if (!("serviceWorker" in navigator)) return;
  const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!secure) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).then((reg) => {
      window.__pwaSW = "registered";
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        if (!sw) return;
        sw.addEventListener("statechange", () => {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            toast("نیا ورژن ڈاؤن لوڈ ہو گیا — اگلی بار کھولنے پر فعال ہوگا");
          }
        });
      });
    }).catch(() => {
      window.__pwaSW = "failed";
    });
  });
}

export function initPWA() {
  initInstall();
  initNetwork();
  initSW();
}

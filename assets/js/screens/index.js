import * as onboarding from "./onboarding.js";
import * as home from "./home.js";
import * as quran from "./quran.js";
import * as quranComplete from "./quran-complete.js";
import { loadQuran } from "../quran-data.js";
import * as wudu from "./wudu.js";
import * as salah from "./salah.js";
import * as duas from "./duas.js";
import * as tasbeeh from "./tasbeeh.js";
import * as audio from "./audio.js";
import * as islamic from "./islamic.js";
import * as qibla from "./qibla.js";
import * as quiz from "./quiz.js";
import * as progress from "./progress.js";
import * as settings from "./settings.js";
import * as smart from "./smart.js";

/* The admin screens are never part of the normal bundle: they are fetched only
   after the owner authenticates, so a regular user never receives that code. */
let adminModule = null;
let adminIslamicModule = null;
let adminQuranModule = null;

async function loadAdmin() {
  if (!adminModule) adminModule = await import("./admin.js");
  return adminModule;
}

async function loadAdminIslamic() {
  if (!adminIslamicModule) adminIslamicModule = await import("./admin-islamic.js");
  return adminIslamicModule;
}

async function loadAdminQuran() {
  if (!adminQuranModule) adminQuranModule = await import("./admin-quran.js");
  return adminQuranModule;
}

/* The complete Qur'an is bundled, so a failed read still renders the reader's
   error card instead of sending the reader back to the home screen. */
async function loadQuranRoute() {
  try { await loadQuran(); } catch (err) { console.error("quran data load failed", err); }
}

export const ROUTES = {
  "/splash": { render: onboarding.splash, flush: true },
  "/language": { render: onboarding.language },
  "/fiqh-select": { render: onboarding.fiqhSelect },
  "/auth": { render: onboarding.auth },
  "/owner": { render: onboarding.owner },

  "/home": { render: home.render, tab: "home" },
  "/smart": { render: smart.smart },
  "/quran": { load: loadQuranRoute, render: quranComplete.render, tab: "quran" },
  "/quran-tajweed": { render: quran.render },
  "/wudu": { render: wudu.render },
  "/salah": { render: salah.salah, tab: "salah" },
  "/salah-extended": { render: salah.salahExtended },
  "/duas-azkar": { render: duas.duasAzkar },
  "/tasbeeh": { render: tasbeeh.tasbeeh },
  "/audio-playlist": { render: audio.audioPlaylist },
  "/asma": { render: islamic.asma },
  "/prophet-names": { render: islamic.prophetNames },
  "/stories": { render: islamic.stories },
  "/masnoon-duas": { render: islamic.masnoon },
  "/qibla": { render: qibla.qibla },
  "/ramadan": { render: islamic.ramadan },
  "/admin-islamic": { load: loadAdminIslamic, render: () => adminIslamicModule.adminIslamic() },
  "/admin-quran": {
    load: async () => { await loadQuranRoute(); await loadAdminQuran(); },
    render: () => adminQuranModule.adminQuran()
  },
  "/quiz-interactive": { render: quiz.quizInteractive, tab: "quiz" },
  "/quiz-results": { render: quiz.quizResults },
  "/quiz-review": { render: quiz.quizReview },
  "/progress": { render: progress.progressScreen },
  "/settings": { render: settings.settings, tab: "settings" },
  "/admin": { load: loadAdmin, render: () => adminModule.admin() }
};

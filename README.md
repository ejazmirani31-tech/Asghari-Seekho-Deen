# اصغری سیکھو دین — Asghari Seekho Deen

A local-first Urdu Islamic learning app. It works offline after the first visit and can be installed as an app on Android, iOS and desktop.

**Live app:** https://ejazmirani31-tech.github.io/Asghari-Seekho-Deen/

## What is inside

- Quran reader: 114 surahs, Arabic text, Urdu translation, tajweed view and ayah audio.
- Prayer and wudu lessons with posture images and madhhab (Hanafi, Shafi, Jafari) options.
- Duas, azkar, tasbeeh counter, Allah's names, prophet names, Islamic stories and Ramadan calendar.
- Qibla direction, quizzes, progress tracking and settings (theme, brightness, palette).
- Admin panel for Islamic content and Quran edits, open to the owner only.
- PWA: manifest, icons, service worker cache and HTTPS install support.

All user data (progress, settings, registrations) stays in the browser's local storage. There is no server and no database.

## Run locally

The app is plain HTML, CSS and JavaScript modules. No install step is needed.

```bash
# any static server works, for example:
python -m http.server 8080
# then open http://127.0.0.1:8080/
```

Open `index.html` through a server, not with `file://`, because the app uses ES modules and a service worker.

## Build the deployable bundle

```bash
bun tools/build-pwa.mjs
```

This writes `sw.js` (with a new cache version), `dist/public/` (the static site) and `dist/worker.js` + `dist/deploy.json` for the hosted deployment.

## Branches

- `main` — source code.
- `gh-pages` — built copy served by GitHub Pages. Update it after a source change by copying `index.html`, `manifest.webmanifest`, `sw.js` and `assets/` into the branch.

## Note

This app is a sadqah jariyah for the family of the late Haji Ghulam Asghar Mirani.

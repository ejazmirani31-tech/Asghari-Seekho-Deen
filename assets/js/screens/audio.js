import { PLAYLIST } from "../data.js";
import { icon } from "../icons.js";
import { appbar, fmtTime, emptyState, esc } from "../ui.js";
import { get } from "../store.js";
import { currentTrack } from "../player.js";
import { TRACK_RECORDINGS } from "../recitations.js";

const hasRecording = (id) => Boolean(TRACK_RECORDINGS[id] && TRACK_RECORDINGS[id].length);
const availableCount = PLAYLIST.filter(t => hasRecording(t.id)).length;

function waveBars(n = 16) {
  return Array.from({ length: n }, () => "<span></span>").join("");
}

export function playerCard(extra = "") {
  const s = get();
  const track = currentTrack();
  if (!hasRecording(track.id)) {
    return `<div class="empty ${extra}" style="margin-top:12px">
      ${icon("headphones")}
      <p>«${track.title}» کی اصل ریکارڈنگ ابھی اس ایپ میں موجود نہیں۔ نیچے دستیاب ٹریکس میں سے کوئی منتخب کریں۔</p>
      <span class="empty__hint">Recording not available · Admin → Audio</span>
    </div>`;
  }
  const pct = Math.min(100, (s.audio.elapsed / track.dur) * 100);

  return `<div class="glass glass--raised player ${extra} ${s.audio.playing ? "is-playing" : ""}" style="padding:14px;flex-wrap:wrap">
    <div class="player__art" aria-hidden="true">${icon("headphones", "ic--lg")}</div>

    <div class="player__meta">
      <div class="player__title" data-play-title>${track.title}</div>
      <div class="player__sub" data-play-saraiki>${s.saraiki[track.id] || track.saraiki}</div>
      <div class="player__bar" data-action="seek" role="slider" aria-label="پلے بیک" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}">
        <i data-play-fill style="width:${pct}%"></i>
      </div>
      <div class="player__time">
        <span class="num" data-play-time>${fmtTime(s.audio.elapsed)}</span>
        <span class="num" data-play-total>${fmtTime(track.dur)}</span>
      </div>
    </div>

    <button type="button" class="orb orb--sm ${s.audio.playing ? "is-playing" : ""}" data-action="audio-play" aria-label="چلائیں / روکیں">
      ${icon(s.audio.playing ? "pause" : "play")}
    </button>

    <div class="row row--between" style="width:100%;margin-top:10px;gap:8px">
      <div class="wave" aria-hidden="true">${waveBars()}</div>
      <div class="row" style="gap:6px">
        <button type="button" class="orb orb--xs orb--white" data-action="audio-prev" aria-label="پچھلا">${icon("arrowRight", "ic--sm")}</button>
        <button type="button" class="pill pill--mute" data-action="audio-speed" data-play-speed aria-label="رفتار">${s.audio.speed}×</button>
        <button type="button" class="orb orb--xs orb--white" data-action="audio-next" aria-label="اگلا">${icon("arrowLeft", "ic--sm")}</button>
      </div>
    </div>
  </div>`;
}

export function audioPlaylist() {
  const s = get();
  const active = s.audio.trackId;
  const total = PLAYLIST.reduce((sum, t) => sum + t.dur, 0);

  return {
    title: "سرائیکی آڈیو پلیسٹ: تمام ارکانِ نماز",
    html: `
      ${appbar({
        title: "سرائیکی آڈیو پلیسٹ",
        sub: "Saraiki audio lab",
        back: true,
        right: `<span class="pill pill--warm">${icon("headphones", "ic--sm")} <span class="num">${availableCount}/${PLAYLIST.length}</span> دستیاب</span>`
      })}

      <div class="glass glass--aqua hero" style="padding:16px">
        <div class="eyebrow latin" style="letter-spacing:.2em;color:var(--gold-700)">Listen & repeat</div>
        <div class="t-lg ur-ui" style="margin-top:2px">ہر رکن، اپنی زبان میں</div>
        <p class="ur muted" style="font-size:11.5px;margin-top:2px">عربی متن اصل انسانی تلاوت میں، ساتھ سادہ سرائیکی ترجمہ — سنیں، دہرائیں اور یاد کریں۔</p>
        <div class="row" style="gap:8px;margin-top:12px;flex-wrap:wrap">
          <span class="pill">${icon("clock", "ic--sm")} <span class="num">${fmtTime(total)}</span></span>
          <span class="pill pill--mute">${icon("volume", "ic--sm")} انسانی تلاوت</span>
          <span class="pill pill--warm">سرائیکی ترجمہ</span>
        </div>
      </div>

      ${playerCard("glass--raised")}

      <div class="stack--sm stack" style="margin-top:14px">
        ${PLAYLIST.map((t, i) => {
          const isActive = t.id === active;
          const ready = hasRecording(t.id);
          if (!ready) {
            return `<div class="glass card card--sm row is-missing" aria-disabled="true"
              style="width:100%;text-align:start;opacity:.78;border-style:dashed">
              <span class="surah-card__no">${String(i + 1).padStart(2, "0")}</span>
              <span class="grow">
                <span class="player__title" style="display:block">${t.title}</span>
                <span class="player__sub" style="display:block">${s.saraiki[t.id] || t.saraiki}</span>
                <span class="t-xs muted" style="display:block;margin-top:4px">اصل ریکارڈنگ ابھی دستیاب نہیں — ایڈمن پینل سے شامل کی جا سکتی ہے۔</span>
              </span>
              <span class="tag" style="color:var(--gold-700);background:var(--gold-100);border-color:var(--gold-line)">دستیاب نہیں</span>
            </div>`;
          }
          return `<button type="button" class="glass card card--sm row ${isActive ? "is-active" : ""}"
            data-action="audio-track" data-id="${t.id}"
            style="width:100%;text-align:start">
            <span class="surah-card__no">${isActive && s.audio.playing ? icon("volume", "ic--sm") : String(i + 1).padStart(2, "0")}</span>
            <span class="grow">
              <span class="player__title" style="display:block">${t.title}</span>
              <span class="player__sub" style="display:block" data-none>${s.saraiki[t.id] || t.saraiki}</span>
              <span class="t-xs muted latin" style="display:block;margin-top:3px;direction:rtl;text-align:start;font-family:'Amiri',serif;font-size:13px">${t.arabic}</span>
            </span>
            <span class="tag num">${fmtTime(t.dur)}</span>
            <span class="orb orb--xs ${isActive ? "" : "orb--white"}" aria-hidden="true">${icon(isActive && s.audio.playing ? "pause" : "play", "ic--sm")}</span>
          </button>`;
        }).join("")}
      </div>

      ${(() => {
        const local = (s.tracks || []).filter(x => x.mediaKey);
        return local.length ? `<div class="section-kicker" style="margin-top:16px">
          ${icon("upload", "ic--sm")} ایڈمن کی اپ لوڈ کردہ آڈیو
        </div>
        <div class="stack--sm stack" style="margin-top:6px">
          ${local.map(x => `<div class="glass card card--sm row" style="width:100%;text-align:start">
            <span class="surah-card__no">${icon("headphones", "ic--sm")}</span>
            <span class="grow">
              <span class="player__title" style="display:block">${esc(x.title || x.id)}</span>
              <span class="t-xs muted" style="display:block;margin-top:2px">اسی آلے پر محفوظ — ایڈمن پینل سے شامل شدہ</span>
            </span>
            <button type="button" class="btn btn--soft btn--tiny" data-action="admin-track-play" data-media="${esc(x.mediaKey)}">
              ${icon("play", "ic--sm")} سنیں
            </button>
          </div>`).join("")}
        </div>` : "";
      })()}

      <div class="empty" style="margin-top:16px">
        ${icon("download")}
        <p>آف لائن ڈاؤن لوڈ ابھی دستیاب نہیں۔ آڈیو لائبریری آن لائن سننے کے لیے تیار ہے، اور ڈاؤن لوڈ کی سہولت مواد مکمل ہونے پر فعال کی جائے گی۔</p>
        <span class="empty__hint">Offline download · coming with content</span>
      </div>

      ${availableCount < PLAYLIST.length ? emptyState("info", "کچھ ارکان کی انسانی ریکارڈنگ ابھی شامل نہیں — جب ایڈمن پینل سے آڈیو شامل ہوگی، وہی ٹریک خودبخود چلنے لگے گا۔") : ""}

      <p class="center muted ur" style="font-size:10.5px;margin-top:14px">آڈیو رضاکارانہ عطیہ ہے — دعا میں یاد رکھیں</p>
    `
  };
}

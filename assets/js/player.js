/* Shared recitation player.
   Quran ayahs use the male Alafasy recording; the listening tracks stream
   authentic human recordings of their Arabic phrase and show the Saraiki
   meaning underneath. Visual transport still runs so the playhead works. */

import { PLAYLIST, TRACK_BY_ID } from "./data.js";
import { get, update } from "./store.js";
import { fmtTime, toast } from "./ui.js";
import { playSequence, stopVoice } from "./voice.js";
import { TRACK_RECORDINGS } from "./recitations.js";

let timer = null;

export function currentTrack() {
  const s = get();
  return TRACK_BY_ID[s.audio.trackId] || PLAYLIST[0];
}

function playTrack(track) {
  const clips = TRACK_RECORDINGS[track.id];
  if (!clips || !clips.length) return;
  playSequence(clips, {
    onEnd: () => {
      const s = get();
      if (!s.audio.playing) return;
      if (s.audio.trackId !== track.id) return;
      const i = PLAYLIST.findIndex(t => t.id === track.id);
      if (i === PLAYLIST.length - 1) {
        update(st => { st.audio.playing = false; st.audio.elapsed = PLAYLIST[i].dur; });
        return;
      }
      const following = PLAYLIST[i + 1];
      update(st => { st.audio.trackId = following.id; st.audio.elapsed = 0; });
      playTrack(following);
    }
  });
}

export function startPlayer() {
  if (timer) return;
  timer = setInterval(() => {
    const s = get();
    if (!s.audio.playing) return;
    const track = TRACK_BY_ID[s.audio.trackId] || PLAYLIST[0];
    const next = s.audio.elapsed + s.audio.speed;
    if (next >= track.dur) { skip(1); return; }
    update(st => { st.audio.elapsed = next; }, { silent: true });
    paint();
  }, 1000);
}

export function paint() {
  const track = currentTrack();
  const s = get();
  const pct = Math.min(100, (s.audio.elapsed / track.dur) * 100);
  document.querySelectorAll("[data-play-fill]").forEach(el => { el.style.width = `${pct}%`; });
  document.querySelectorAll("[data-play-time]").forEach(el => { el.textContent = fmtTime(s.audio.elapsed); });
  document.querySelectorAll("[data-play-total]").forEach(el => { el.textContent = fmtTime(track.dur); });
  document.querySelectorAll("[data-play-title]").forEach(el => { el.textContent = track.title; });
  document.querySelectorAll("[data-play-ar]").forEach(el => { el.textContent = track.arabic; });
  document.querySelectorAll("[data-play-saraiki]").forEach(el => { el.textContent = s.saraiki[track.id] || track.saraiki; });
  document.querySelectorAll("[data-play-speed]").forEach(el => { el.textContent = `${s.audio.speed}×`; });
  document.querySelectorAll("[data-play-state]").forEach(el => {
    el.classList.toggle("is-playing", s.audio.playing);
  });
}

export function togglePlay() {
  const s = get();
  if (s.audio.playing) {
    update(st => { st.audio.playing = false; });
    stopVoice();
    return;
  }
  const track = currentTrack();
  /* Never show a playing transport for a phrase that has no recording. */
  if (!TRACK_RECORDINGS[track.id] || !TRACK_RECORDINGS[track.id].length) {
    toast(`«${track.title}» کی ریکارڈنگ ابھی دستیاب نہیں`);
    return;
  }
  update(st => {
    st.audio.playing = true;
    if (st.audio.elapsed >= track.dur - 1) st.audio.elapsed = 0;
  });
  playTrack(track);
}

export function selectTrack(id, autoplay = true) {
  const track = TRACK_BY_ID[id] || PLAYLIST[0];
  if (!TRACK_RECORDINGS[track.id] || !TRACK_RECORDINGS[track.id].length) {
    toast(`«${track.title}» کی ریکارڈنگ ابھی دستیاب نہیں`);
    return;
  }
  if (!autoplay) stopVoice();
  update(s => {
    s.audio.trackId = track.id;
    s.audio.elapsed = 0;
    s.audio.playing = autoplay;
  });
  if (autoplay) playTrack(track);
}

export function skip(dir = 1) {
  const s = get();
  const i = PLAYLIST.findIndex(t => t.id === s.audio.trackId);
  const ready = PLAYLIST.filter(t => TRACK_RECORDINGS[t.id] && TRACK_RECORDINGS[t.id].length);
  if (!ready.length) return;
  /* Step past tracks that have no recording instead of landing on silence. */
  let next = null;
  for (let step = 1; step <= PLAYLIST.length; step += 1) {
    const candidate = PLAYLIST[(i + dir * step + PLAYLIST.length * step) % PLAYLIST.length];
    if (TRACK_RECORDINGS[candidate.id] && TRACK_RECORDINGS[candidate.id].length) { next = candidate; break; }
  }
  if (!next) next = ready[0];
  update(st => { st.audio.trackId = next.id; st.audio.elapsed = 0; st.audio.playing = true; });
  playTrack(next);
}

export function seek(ratio) {
  const track = currentTrack();
  update(s => { s.audio.elapsed = Math.max(0, Math.min(1, ratio)) * track.dur; }, { silent: true });
  paint();
}

export function cycleSpeed() {
  update(s => {
    s.audio.speed = s.audio.speed === 1 ? 1.25 : s.audio.speed === 1.25 ? 1.5 : 1;
  });
}

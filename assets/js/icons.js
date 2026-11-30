/* ============================================================
   Icon system — one stroke language for the whole app.
   24×24 grid, 1.75 stroke, round caps/joins, ~2px optical
   padding. Every icon is drawn on the same grid so navigation,
   cards, buttons and menus share weight, proportion and
   alignment. Colour is always currentColor, so icons inherit
   the theme token of whatever surface they sit on.
   ============================================================ */

const P = {
  /* ---- navigation & structure ---- */
  home: '<path d="M3.5 10.6 12 3.6l8.5 7v9.1a1.3 1.3 0 0 1-1.3 1.3h-4.6v-6.1H9.4V21H4.8a1.3 1.3 0 0 1-1.3-1.3z"/>',
  dashboard:
    '<rect x="3.2" y="3.2" width="7.6" height="8.4" rx="2"/><rect x="13.2" y="3.2" width="7.6" height="5.4" rx="2"/><rect x="13.2" y="11.4" width="7.6" height="9.4" rx="2"/><rect x="3.2" y="14.4" width="7.6" height="6.4" rx="2"/>',
  search: '<circle cx="11" cy="11" r="6.6"/><path d="M15.9 15.9l4.4 4.4"/>',
  gear:
    '<circle cx="12" cy="12" r="3"/><path d="M19.1 14.6a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.1 14a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.1a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9 2 2 0 1 1 0 4 1.7 1.7 0 0 0-1.8 1.1z"/>',
  admin: '<path d="M12 3.2l7 2.6v5.5c0 4.2-3 7.6-7 9.3-4-1.7-7-5.1-7-9.3V5.8z"/><path d="M8.9 11.9l2.2 2.2 4-4.2"/>',
  shield: '<path d="M12 3.2l7 2.6v5.5c0 4.2-3 7.6-7 9.3-4-1.7-7-5.1-7-9.3V5.8z"/>',
  logout:
    '<path d="M14 4.6h4.1A1.4 1.4 0 0 1 19.5 6v12a1.4 1.4 0 0 1-1.4 1.4H14"/><path d="M10 8.5 6.1 12l3.9 3.5"/><path d="M6.1 12h9"/>',
  user: '<circle cx="12" cy="8.2" r="4"/><path d="M4.6 20.5a7.4 7.4 0 0 1 14.8 0"/>',
  lock: '<rect x="4.8" y="10.4" width="14.4" height="10.2" rx="3"/><path d="M8.4 10.4V7.9a3.6 3.6 0 0 1 7.2 0v2.5"/>',
  sliders:
    '<path d="M4 7h9.4M17.6 7H20M4 17h3.2M11.4 17H20"/><circle cx="15.4" cy="7" r="2.2"/><circle cx="8.6" cy="17" r="2.2"/>',
  link: '<path d="M10.5 13.5a3.7 3.7 0 0 0 5.2 0l2.9-2.9a3.7 3.7 0 0 0-5.2-5.2L11.8 7"/><path d="M13.5 10.5a3.7 3.7 0 0 0-5.2 0l-2.9 2.9a3.7 3.7 0 0 0 5.2 5.2l1.6-1.6"/>',

  /* ---- Qur'an, salah & prayer times ---- */
  quran:
    '<path d="M5 4.4h9.6A3.4 3.4 0 0 1 18 7.8V20H8.4A3.4 3.4 0 0 1 5 16.6z"/><path d="M8.4 20A3.4 3.4 0 0 1 12 16.6h6"/><path d="M8.6 8.4h5.4"/>',
  surah:
    '<path d="M12 6.4C10.3 5.1 8.2 4.6 4 4.6v13.7c4.2 0 6.3.5 8 1.9 1.7-1.4 3.8-1.9 8-1.9V4.6c-4.2 0-6.3.5-8 1.8z"/><path d="M12 6.4v13.8"/><path d="M7.1 8.8h2.2M7.1 11.6h2.2M14.7 8.8h2.2M14.7 11.6h2.2"/>',
  mosque:
    '<path d="M7 21V11.4C7 9 9.2 7.4 12 7.4s5 1.6 5 4V21"/><path d="M4.4 21h15.2"/><path d="M12 3v2.2"/><path d="M10.4 4.6 12 3l1.6 1.6"/>',
  fajr:
    '<path d="M3 19h18"/><path d="M7.4 16a4.6 4.6 0 0 1 9.2 0"/><path d="M12 3.4v4"/><path d="M9.4 5.9 12 3.3l2.6 2.6"/><path d="M4.6 12.6 3.2 14M19.4 12.6 20.8 14"/>',
  zuhr:
    '<circle cx="12" cy="12" r="4.1"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>',
  asr:
    '<circle cx="14" cy="9.4" r="3.5"/><path d="M14 3.6v1.8M18.9 5.5l-1.3 1.3M20.2 9.4h-1.8M9.1 5.5l1.3 1.3"/><path d="M3 16.2h18"/><path d="M5.6 20.2h12.8"/>',
  maghrib:
    '<path d="M3 17.4h18"/><path d="M7.4 14.2a4.6 4.6 0 0 1 9.2 0"/><path d="M12 3.6v3.8"/><path d="M9.4 5.9 12 8.5l2.6-2.6"/><path d="M3 20.9h18"/>',
  isha:
    '<path d="M20 15.2A7.8 7.8 0 0 1 9.4 4.4a7.8 7.8 0 1 0 10.6 10.8z"/><path d="M17.4 4.4l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z"/>',
  wudu:
    '<path d="M12 3.2c3 3.6 5.4 6.2 5.4 8.8a5.4 5.4 0 0 1-10.8 0c0-2.6 2.4-5.2 5.4-8.8z"/><path d="M3.6 19.6c2.8-1.3 5.6-1.3 8.4 0s5.6 1.3 8.4 0"/>',
  droplet: '<path d="M12 3.2c3.4 4.1 6 6.9 6 9.7a6 6 0 0 1-12 0c0-2.8 2.6-5.6 6-9.7z"/>',
  tasbeeh:
    '<circle cx="12" cy="10.4" r="6.6"/><circle cx="12" cy="3.8" r="1.4"/><circle cx="16.7" cy="5.7" r="1.4"/><circle cx="18.6" cy="10.4" r="1.4"/><circle cx="16.7" cy="15.1" r="1.4"/><circle cx="12" cy="17" r="1.4"/><circle cx="7.3" cy="15.1" r="1.4"/><circle cx="5.4" cy="10.4" r="1.4"/><circle cx="7.3" cy="5.7" r="1.4"/><path d="M12 17v3.6"/>',
  dua:
    '<path d="M10.6 3.4 6.5 11a5.7 5.7 0 0 0 5.5 8.4 5.7 5.7 0 0 0 5.5-8.4l-4.1-7.6"/><path d="M12 11.2c-1.3-1.5-3.4-.6-3.4 1.2 0 1.7 2.1 3.2 3.4 4.2 1.3-1 3.4-2.5 3.4-4.2 0-1.8-2.1-2.7-3.4-1.2z"/>',
  story:
    '<path d="M12 6.4C10.3 5.1 8.2 4.6 4 4.6v13.7c4.2 0 6.3.5 8 1.9 1.7-1.4 3.8-1.9 8-1.9V4.6c-4.2 0-6.3.5-8 1.8z"/><path d="M12 6.4v13.8"/><path d="M8.7 8.5l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7z"/>',
  book:
    '<path d="M12 6.4C10.3 5.1 8.2 4.6 4 4.6v13.7c4.2 0 6.3.5 8 1.9 1.7-1.4 3.8-1.9 8-1.9V4.6c-4.2 0-6.3.5-8 1.8z"/><path d="M12 6.4v13.8"/>',
  asma:
    '<path d="M12 2.9l2.7 2.7h3.8v3.8l2.7 2.6-2.7 2.7v3.8h-3.8L12 21.1l-2.7-2.6H5.5v-3.8L2.8 12l2.7-2.7V5.6h3.8z"/>',
  prophet:
    '<circle cx="12" cy="12" r="8.6"/><path d="M14.9 9.1a4.3 4.3 0 1 0 0 5.8"/><path d="M12 2.6v1.3M12 20.1v1.3M2.6 12h1.3M20.1 12h1.3"/>',
  qibla:
    '<circle cx="12" cy="12" r="8.8"/><rect x="9.9" y="9.9" width="4.2" height="4.2" rx="1.1"/><path d="M12 3.2v2.4M12 18.4v2.4M3.2 12h2.4M18.4 12h2.4"/>',
  kaaba:
    '<path d="M12 3.4 20 7.6v8.8L12 20.6 4 16.4V7.6z"/><path d="M4 7.6 12 11.8l8-4.2"/><path d="M12 11.8v8.8"/><path d="M7.4 9.9v5.4"/>',
  ramadan:
    '<rect x="3.3" y="5.4" width="17.4" height="15.2" rx="3.2"/><path d="M3.3 10.2h17.4"/><path d="M8.2 3.2v4.2M15.8 3.2v4.2"/><path d="M15.2 12.9a3 3 0 1 0 0 5.4 3.7 3.7 0 0 1 0-5.4z"/>',
  calendar:
    '<rect x="3.4" y="5.4" width="17.2" height="15.2" rx="3"/><path d="M3.4 10.2h17.2"/><path d="M8.2 3.2v4.2M15.8 3.2v4.2"/>',
  compass:
    '<circle cx="12" cy="12" r="8.8"/><path d="M15.2 8.8l-1.9 4.5-4.5 1.9 1.9-4.5z"/>',

  /* ---- audio ---- */
  audio: '<path d="M4 10v4M8 7.2v9.6M12 4.4v15.2M16 8v8M20 10.4v3.2"/>',
  headphones:
    '<path d="M4.6 15.2v-3a7.4 7.4 0 0 1 14.8 0v3"/><rect x="3.6" y="13.8" width="4" height="6.6" rx="2"/><rect x="16.4" y="13.8" width="4" height="6.6" rx="2"/>',
  play: '<path d="M8.2 5.6v12.8L18.4 12z"/>',
  pause: '<path d="M9 5.2v13.6M15 5.2v13.6"/>',
  stop: '<rect x="6.6" y="6.6" width="10.8" height="10.8" rx="2.2"/>',
  repeat:
    '<path d="M4 9.5A4.5 4.5 0 0 1 8.5 5H19"/><path d="M16.1 2.4 19 5l-2.9 2.6"/><path d="M20 14.5a4.5 4.5 0 0 1-4.5 4.5H5"/><path d="M7.9 21.6 5 19l2.9-2.6"/>',
  volume:
    '<path d="M4.2 10.1v3.8h2.9l4.1 3.5V6.6L7.1 10.1z"/><path d="M15.1 9.2a4 4 0 0 1 0 5.6"/><path d="M17.7 6.7a7.5 7.5 0 0 1 0 10.6"/>',
  mic: '<rect x="9.4" y="3.4" width="5.2" height="10" rx="2.6"/><path d="M6.2 11.4a5.8 5.8 0 0 0 11.6 0"/><path d="M12 17.2V21"/>',

  /* ---- actions & feedback ---- */
  check: '<path d="M4.6 12.5 9.4 17.4 19.4 6.6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5.2v13.6M5.2 12h13.6"/>',
  minus: '<path d="M5.2 12h13.6"/>',
  arrowLeft: '<path d="M19 12H5.2"/><path d="M11 5.9 4.9 12l6.1 6.1"/>',
  arrowRight: '<path d="M5 12h13.8"/><path d="M13 5.9 19.1 12 13 18.1"/>',
  chevron: '<path d="M15 5.2 8 12l7 6.8"/>',
  chevronDown: '<path d="M5.2 9 12 16l6.8-7"/>',
  chevronUp: '<path d="M5.2 15.2 12 8.2l6.8 7"/>',
  copy: '<rect x="8.6" y="8.6" width="11" height="11" rx="3"/><path d="M15.4 5.2A2.6 2.6 0 0 0 13 3.5H6.6A3.1 3.1 0 0 0 3.5 6.6V13a2.6 2.6 0 0 0 1.7 2.4"/>',
  share:
    '<circle cx="6" cy="12" r="2.6"/><circle cx="17.4" cy="6" r="2.6"/><circle cx="17.4" cy="18" r="2.6"/><path d="M8.4 10.8l6.6-3.5M8.4 13.2l6.6 3.5"/>',
  download: '<path d="M12 4v9.8"/><path d="M8 10.2l4 4 4-4"/><path d="M4.8 19.2h14.4"/>',
  upload: '<path d="M12 20V9.6"/><path d="M8 13.4l4-4 4 4"/><path d="M4.8 4.6h14.4"/>',
  trash:
    '<path d="M4.6 7h14.8"/><path d="M9.3 7V4.7h5.4V7"/><path d="M6.7 7l.9 12.1a1.9 1.9 0 0 0 1.9 1.8h5a1.9 1.9 0 0 0 1.9-1.8L17.3 7"/>',
  edit: '<path d="M4.6 19.4h3.6L19 8.6a2.4 2.4 0 0 0-3.4-3.4L4.6 16z"/><path d="M13.8 6.8l3.4 3.4"/>',
  eye: '<path d="M2.8 12S6.6 6.7 12 6.7 21.2 12 21.2 12 17.4 17.3 12 17.3 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>',
  list: '<path d="M8.6 6.5H20M8.6 12H20M8.6 17.5H20"/><path d="M4.2 6.5h.01M4.2 12h.01M4.2 17.5h.01"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  filter: '<path d="M4 6.6h16M6.8 12h10.4M9.8 17.4h3.4"/>',
  info: '<circle cx="12" cy="12" r="8.8"/><path d="M12 11.2v5.2"/><path d="M12 7.9h.01"/>',
  help: '<circle cx="12" cy="12" r="8.8"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.7 2.5c-.7.3-1.1.9-1.1 1.7v.4"/><path d="M12 17.2h.01"/>',
  quiz: '<path d="M20.4 4.4H3.6a1 1 0 0 0-1 1v10.8a1 1 0 0 0 1 1h4.2v4.2l4.4-4.2h8.2a1 1 0 0 0 1-1V5.4a1 1 0 0 0-1-1z"/><path d="M10.3 9a1.8 1.8 0 1 1 2.5 1.6c-.5.2-.8.7-.8 1.2v.3"/><path d="M12 14.5h.01"/>',
  refresh: '<path d="M20 11.2A8 8 0 1 0 17.6 17"/><path d="M20 4.8v6.4h-6.4"/>',
  send: '<path d="M20.8 3.6 3.2 10.8l7 2.6 2.6 7z"/><path d="M20.8 3.6 10.2 13.4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="M4.5 7.5 12 13l7.5-5.5"/>',
  phone: '<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M10.6 18h2.8"/>',
  users:
    '<circle cx="9" cy="8.6" r="3.2"/><path d="M3.4 19.4a5.6 5.6 0 0 1 11.2 0"/><path d="M15.6 5.8a3.2 3.2 0 0 1 0 6"/><path d="M17.2 14.4a5.4 5.4 0 0 1 3.4 5"/>',
  layers:
    '<path d="M12 3.4 3.6 7.9 12 12.4l8.4-4.5z"/><path d="M3.6 12.4 12 16.9l8.4-4.5"/><path d="M3.6 16.6 12 21.1l8.4-4.5"/>',
  bookmark: '<path d="M6.6 4.2h10.8v16.4L12 16.9l-5.4 3.7z"/>',
  clock: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7.4v4.9l3.3 1.9"/>',
  globe: '<circle cx="12" cy="12" r="8.8"/><path d="M3.2 12h17.6"/><ellipse cx="12" cy="12" rx="4.3" ry="8.8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>',
  moon: '<path d="M15.1 3.4a8.6 8.6 0 1 0 0 17.2 7.1 7.1 0 0 1 0-17.2z"/>',
  star: '<path d="M12 3.6l2.6 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.2 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  spark: '<path d="M12 3.2l2 5.3 5.3 2-5.3 2-2 5.3-2-5.3-5.3-2 5.3-2z"/>',
  flame: '<path d="M12 3.2c3.3 3.5 5.1 6.2 5.1 8.9a5.1 5.1 0 0 1-10.2 0c0-1.4.5-2.5 1.4-3.5.4 1 1 1.7 1.8 2 .1-2.5.7-4.5 1.9-7.4z"/>',
  trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 5H5.4v2a3 3 0 0 0 3 3"/><path d="M16 5h2.6v2a3 3 0 0 1-3 3"/><path d="M12 12v4"/><path d="M8.4 20h7.2"/><path d="M10 20v-2.4h4V20"/>',
  award: '<circle cx="12" cy="9" r="5.2"/><path d="M8.8 13.4 7.4 21 12 18.8 16.6 21l-1.4-7.6"/>',
  target: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1"/>',
  heart: '<path d="M12 20.4s-7.7-4.7-7.7-9.8A4.5 4.5 0 0 1 12 7.4a4.5 4.5 0 0 1 7.7 3.2c0 5.1-7.7 9.8-7.7 9.8z"/>',

  /* ---- wudu body guides ---- */
  hand: '<path d="M8.4 12.4V6.6a1.4 1.4 0 0 1 2.8 0v4.6"/><path d="M11.2 11.2V5.6a1.4 1.4 0 0 1 2.8 0v5.6"/><path d="M14 11.4V7a1.4 1.4 0 0 1 2.8 0v7.4"/><path d="M8.4 12.4l-1.2-1.8a1.5 1.5 0 0 0-2.4 1.7l2.9 5.2A5.6 5.6 0 0 0 12.6 20h1.6a3.4 3.4 0 0 0 3.4-3.4v-2.2"/>',
  mouth: '<path d="M4.5 12c2.2-2.4 4.7-3.6 7.5-3.6s5.3 1.2 7.5 3.6c-2.2 2.6-4.7 3.9-7.5 3.9S6.7 14.6 4.5 12z"/><path d="M7 12h10"/>',
  nose: '<path d="M13.6 4.4c0 3.2-.6 5.2-1.9 7.1-1.2 1.8-2.5 3-2.5 4.7 0 1.7 1.2 3 3.2 3h1.2"/><path d="M10.4 16.4c1.2.7 2.6.6 3.8-.2"/>',
  face: '<circle cx="12" cy="12" r="8.2"/><path d="M9 10.2h.01M15 10.2h.01"/><path d="M8.6 14.2c1 .9 2.2 1.3 3.4 1.3s2.4-.4 3.4-1.3"/>',
  arm: '<path d="M4.6 6.4l3.6 1.4 5.2-1.1a1.8 1.8 0 0 1 1.7 3l-1.7 1.5 3.5 3.3a2 2 0 0 1-1.5 3.4l-3.9.2-4.3 1.4a2 2 0 0 1-2.5-1.4L3.4 8.6a1.6 1.6 0 0 1 1.2-2.2z"/>',
  head: '<path d="M18.4 12.6a6.4 6.4 0 1 1-4.2-6"/><path d="M6.4 13.6c-1.6 1.6-1.4 4.2.6 5.4 1.9 1.1 4.4.4 5.4-1.6"/><path d="M5.8 8.8C7 5.6 9.6 4 12.4 4"/>',
  ear: '<path d="M15.8 10.4a4.2 4.2 0 1 0-7.5 2.6c1.3 1.5 1.8 2.4 1.8 4.2a3 3 0 0 0 5.6 1.4"/><path d="M8.8 9.2a2.6 2.6 0 0 1 2.6-2.4"/>',
  feet: '<path d="M8.6 4.6c1.4 0 2.3 1.5 2.3 3.5 0 2.2-.4 3.6-1.1 4.6-.5.7-1.7.7-2.2 0-.8-1.1-1.2-2.6-1.2-4.6 0-2 1-3.5 2.2-3.5z"/><path d="M7.4 14.4h2.6v3.4a1.4 1.4 0 0 1-2.8 0z"/><path d="M16.2 8.4c1.2 0 2 1.2 2 2.9 0 1.8-.3 3-1 3.8-.4.6-1.4.6-1.8 0-.6-.8-.9-2-.9-3.8 0-1.7.8-2.9 1.7-2.9z"/><path d="M15.2 17h2.4v2.2a1.2 1.2 0 0 1-2.4 0z"/>'
};

/* The five daily prayers share one naming scheme across the app. */
export const PRAYER_ICONS = {
  fajr: "fajr",
  zuhr: "zuhr",
  asr: "asr",
  maghrib: "maghrib",
  isha: "isha"
};

export const iconNames = Object.keys(P);

export function prayerIcon(id) {
  return PRAYER_ICONS[id] || "mosque";
}

export function icon(name, cls = "") {
  const d = P[name] || P.spark;
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}

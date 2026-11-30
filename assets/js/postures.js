/* Method-aware prayer posture illustrations.
   The three schools differ visibly in hand and body placement (hands below the
   navel, folded on the chest, or hanging at the sides; forehead on the ground or
   on a turbah), so each method gets its own drawing instead of one shared photo.
   An Admin upload replaces one method's image for one action only. */

const C = {
  ink: "#202c27",
  inkSoft: "#3c4a43",
  robe: "#ffffff",
  robeShade: "#e7ece7",
  cap: "#187a55",
  capShade: "#145c41",
  skin: "#e7c9ab",
  matTop: "#eef2ec",
  matEdge: "#d7ded7",
  turbah: "#b09a82"
};

const R = 18;

/* Arms: an outlined sleeve (ink stroke with a robe stroke on top) plus a hand. */
function sleeve(from, to, ctrl) {
  const d = ctrl
    ? `M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`
    : `M${from[0]} ${from[1]} L${to[0]} ${to[1]}`;
  return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="${C.robe}" stroke-width="11.5" stroke-linecap="round"/>`;
}

function hand([x, y], tilt = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt})">
    <ellipse rx="9.5" ry="7.2" fill="${C.skin}" stroke="${C.ink}" stroke-width="2.2"/>
    <path d="M-5 -1.5 Q0 1.5 5 -1.5" fill="none" stroke="${C.capShade}" stroke-width="1.1" opacity=".55"/>
  </g>`;
}

function head(cx, cy, turn = 0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${turn})">
    <circle r="${R}" fill="${C.skin}" stroke="${C.ink}" stroke-width="2.4"/>
    <path d="M${-R} 3 Q${-R + 9} 6 ${-R + 12} 2" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".55"/>
    <path d="M${-R + 1} -2 Q${-R - 5} 3 ${-R + 1} 8" fill="${C.skin}" stroke="${C.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="7" cy="2" r="1.7" fill="${C.ink}" opacity=".75"/>
    <path d="M-17 -7 Q0 -24 17 -7 Q9 -12 0 -12 Q-9 -12 -17 -7 Z" fill="${C.cap}" stroke="${C.ink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M-17 -7 Q-8 -11 0 -11 Q8 -11 17 -7" fill="none" stroke="${C.capShade}" stroke-width="1.4" opacity=".7"/>
  </g>`;
}

function backdrop() {
  return `<defs>
      <linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>
        <stop offset="1" stop-color="#e6f2eb" stop-opacity=".45"/>
      </linearGradient>
      <radialGradient id="pmat" cx="50%" cy="50%" r="60%">
        <stop offset="0" stop-color="${C.matTop}"/>
        <stop offset="1" stop-color="${C.matEdge}"/>
      </radialGradient>
    </defs>
    <ellipse cx="160" cy="266" rx="84" ry="15" fill="url(#pmat)"/>
    <ellipse cx="160" cy="266" rx="84" ry="15" fill="none" stroke="${C.matEdge}" stroke-width="1.6"/>
    <ellipse cx="156" cy="260" rx="50" ry="8" fill="${C.ink}" opacity=".12"/>`;
}

function feet([x, y], spread = 0) {
  return `<g>
    <path d="M${x - 13} ${y} q13 -9 26 0" fill="${C.ink}" opacity=".82"/>
    ${spread ? `<path d="M${x + spread - 13} ${y + 2} q13 -9 26 0" fill="${C.ink}" opacity=".7"/>` : ""}
  </g>`;
}

function standing(handSet) {
  const [a, b] = handSet.arms;
  return `${backdrop()}
    ${feet([150, 256])}
    <path d="M124 152 L106 252 Q150 266 194 252 L176 152 Z" fill="${C.robe}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M126 154 Q150 164 174 154" fill="none" stroke="${C.robeShade}" stroke-width="2.4"/>
    <path d="M132 90 Q150 78 168 90 L172 152 L128 152 Z" fill="${C.robe}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M150 74 L150 86" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/>
    <path d="M150 74 L150 86" stroke="${C.robe}" stroke-width="10" stroke-linecap="round"/>
    ${sleeve(a.from, a.to, a.ctrl)}
    ${sleeve(b.from, b.to, b.ctrl)}
    ${head(148, 52)}
    ${hand(a.to, a.tilt || 0)}
    ${hand(b.to, b.tilt || 0)}`;
}

const ARMS = {
  navel: {
    arms: [
      { from: [138, 96], to: [141, 148], ctrl: [126, 124], tilt: -18 },
      { from: [160, 96], to: [149, 152], ctrl: [158, 128], tilt: 12 }
    ]
  },
  chest: {
    arms: [
      { from: [138, 96], to: [137, 108], ctrl: [130, 100], tilt: -8 },
      { from: [160, 96], to: [149, 113], ctrl: [156, 104], tilt: 8 }
    ]
  },
  sides: {
    arms: [
      { from: [138, 96], to: [128, 158], ctrl: [124, 128], tilt: -6 },
      { from: [160, 96], to: [170, 158], ctrl: [174, 128], tilt: 6 }
    ]
  },
  ears: {
    arms: [
      { from: [138, 96], to: [122, 58], ctrl: [123, 72], tilt: -30 },
      { from: [160, 96], to: [178, 56], ctrl: [177, 70], tilt: 30 }
    ]
  },
  shoulders: {
    arms: [
      { from: [138, 96], to: [118, 92], ctrl: [126, 84], tilt: -24 },
      { from: [160, 96], to: [182, 90], ctrl: [172, 82], tilt: 24 }
    ]
  }
};

function qiyam(fiqh) {
  return standing(ARMS[fiqh === "hanafi" ? "navel" : fiqh === "jafari" ? "sides" : "chest"]);
}

function takbir(fiqh) {
  return standing(ARMS[fiqh === "ahle-hadith" ? "shoulders" : "ears"]);
}

/* After ruku the Hanafi and Ahl-e-Hadith hands are folded again like qiyam;
   the Shia stand with the hands at the sides. */
function qawmah(fiqh) {
  return standing(ARMS[fiqh === "hanafi" ? "navel" : fiqh === "jafari" ? "sides" : "chest"]);
}

function ruku() {
  return `${backdrop()}
    ${feet([196, 256])}
    <path d="M196 172 L200 258" stroke="${C.ink}" stroke-width="40" stroke-linecap="round"/>
    <path d="M196 172 L200 258" stroke="${C.robe}" stroke-width="35" stroke-linecap="round"/>
    <path d="M190 168 L122 128" stroke="${C.ink}" stroke-width="52" stroke-linecap="round"/>
    <path d="M190 168 L122 128" stroke="${C.robe}" stroke-width="47" stroke-linecap="round"/>
    <path d="M122 132 L102 138" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>
    <path d="M122 132 L102 138" stroke="${C.robe}" stroke-width="11.5" stroke-linecap="round"/>
    ${sleeve([134, 140], [186, 202], [164, 186])}
    ${sleeve([144, 150], [190, 210], [170, 196])}
    ${head(92, 136, -4)}
    ${hand([188, 204], 10)}
    ${hand([192, 212], 8)}`;
}

function sujud(fiqh) {
  const turbah = fiqh === "jafari";
  return `${backdrop()}
    ${feet([214, 254], 0)}
    <path d="M198 186 L212 252" stroke="${C.ink}" stroke-width="36" stroke-linecap="round"/>
    <path d="M198 186 L212 252" stroke="${C.robe}" stroke-width="31" stroke-linecap="round"/>
    <path d="M198 184 L132 204" stroke="${C.ink}" stroke-width="50" stroke-linecap="round"/>
    <path d="M198 184 L132 204" stroke="${C.robe}" stroke-width="45" stroke-linecap="round"/>
    ${sleeve([136, 212], [108, 246], [118, 236])}
    ${sleeve([148, 218], [120, 250], [132, 244])}
    ${head(92, 226, -8)}
    ${turbah ? `<ellipse cx="88" cy="252" rx="22" ry="6.5" fill="${C.turbah}" stroke="${C.ink}" stroke-width="2"/>` : ""}
    ${hand([106, 250], -6)}
    ${hand([118, 254], -6)}`;
}

function qadah({ turned = 0, secondFoot = false } = {}) {
  const hx = turned ? 190 : 182;
  return `${backdrop()}
    <path d="M186 214 L212 250" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/>
    <path d="M186 214 L212 250" stroke="${C.robe}" stroke-width="25" stroke-linecap="round"/>
    <path d="M188 216 L150 200" stroke="${C.ink}" stroke-width="38" stroke-linecap="round"/>
    <path d="M188 216 L150 200" stroke="${C.robe}" stroke-width="33" stroke-linecap="round"/>
    ${secondFoot ? `<path d="M188 220 L164 252" stroke="${C.ink}" stroke-width="28" stroke-linecap="round"/>
      <path d="M188 220 L164 252" stroke="${C.robe}" stroke-width="23" stroke-linecap="round"/>` : ""}
    <path d="M184 208 L182 152" stroke="${C.ink}" stroke-width="48" stroke-linecap="round"/>
    <path d="M184 208 L182 152" stroke="${C.robe}" stroke-width="43" stroke-linecap="round"/>
    <path d="M182 172 L142 200" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/>
    <path d="M182 172 L142 200" stroke="${C.robe}" stroke-width="11" stroke-linecap="round"/>
    ${sleeve([176, 168], [156, 200], [168, 190])}
    ${head(hx, 128, turned)}
    ${hand([144, 200], 8)}
    ${hand([158, 202], 8)}`;
}

const DRAWINGS = {
  qiyam,
  takbir,
  qawmah,
  ruku,
  sujud,
  qadah: (fiqh) => qadah({ secondFoot: fiqh === "jafari" }),
  jalsa: (fiqh) => qadah({ secondFoot: fiqh === "jafari" }),
  salam: () => qadah({ turned: 12 })
};

/* Real photographs of adult men, one per school and body position. */
export function posturePhoto(fiqh, posture) {
  const method = fiqh === "ahle-hadith" || fiqh === "jafari" ? fiqh : "hanafi";
  const key = DRAWINGS[posture] ? posture : "qiyam";
  return `./assets/images/namaz/men/${method}-${key}.jpg`;
}

/** Inline SVG for one method's action. `posture` is the body position. */
export function postureSvg(fiqh = "hanafi", posture = "qiyam", label = "") {
  const key = DRAWINGS[posture] ? posture : "qiyam";
  return `<svg class="posture-svg" viewBox="55 128 210 280" role="img" aria-label="${label}"
    xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <rect x="0" y="0" width="320" height="430" fill="url(#pbg)"/>
    <g transform="translate(0 116)">${DRAWINGS[key](fiqh)}</g>
  </svg>`;
}

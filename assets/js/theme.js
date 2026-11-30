/* ============================================================
   Theme & colour customiser
   Four base colours — primary, accent, background, surface — are expanded
   into the app's whole design-token set. The tokens are written as inline
   custom properties on <html>, so every screen (header, cards, buttons,
   icons, navigation) repaints instantly without touching component rules.
   Dark mode is resolved before the palette is built, so it keeps working.
   ============================================================ */

/* "Noor" — lapis blue, brass and warm parchment. It is the first entry so a
   store saved before the redesign (whose old "emerald" preset no longer
   exists) resolves to the new house palette instead of the retired green. */
export const THEME_PRESETS = [
  { id: "noor", name: "نور", latin: "Noor", primary: "#24365c", accent: "#a9812f", bg: "#f6f1e6", surface: "#fffdf8", darkBg: "#0b1220", darkSurface: "#131b2b" },
  { id: "emerald", name: "زمردی", latin: "Emerald", primary: "#187a55", accent: "#4f6f5c", bg: "#f5f7f2", surface: "#ffffff", darkBg: "#0a1512", darkSurface: "#111d18" },
  { id: "sapphire", name: "نیلم", latin: "Sapphire", primary: "#24558f", accent: "#4a6f9c", bg: "#f2f5fa", surface: "#ffffff", darkBg: "#0a1019", darkSurface: "#121a24" },
  { id: "amethyst", name: "ارجوانی", latin: "Amethyst", primary: "#6a3fa0", accent: "#8a63b8", bg: "#f6f2fb", surface: "#ffffff", darkBg: "#100d19", darkSurface: "#191525" },
  { id: "terracotta", name: "مٹی", latin: "Terracotta", primary: "#a8542f", accent: "#b8744f", bg: "#faf2ea", surface: "#ffffff", darkBg: "#140e0a", darkSurface: "#1f1711" },
  { id: "slate", name: "سلیٹ", latin: "Slate", primary: "#2f4858", accent: "#4c6b7a", bg: "#f1f4f6", surface: "#ffffff", darkBg: "#0b0f12", darkSurface: "#141a1e" },
  { id: "rose", name: "گلابی", latin: "Rose", primary: "#a33a55", accent: "#b56a7e", bg: "#faf2f4", surface: "#ffffff", darkBg: "#150d11", darkSurface: "#201418" }
];

export const DEFAULT_PALETTE = Object.freeze({ preset: "noor", primary: "", accent: "", bg: "", surface: "" });

const HEX_RE = /^#[0-9a-f]{6}$/i;
const WHITE = { r: 255, g: 255, b: 255 };
const BLACK = { r: 0, g: 0, b: 0 };
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function hexToRgb(value) {
  const hex = String(value || "").trim();
  if (!HEX_RE.test(hex)) return null;
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16)
  };
}

const cssRgb = c => `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)})`;
const cssRgba = (c, a) => `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${a})`;
const toHex = c => `#${[c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const liftHex = (hex, amount) => {
  const c = hexToRgb(hex);
  return c ? toHex(mix(c, WHITE, amount)) : hex;
};
const mix = (a, b, t) => ({
  r: a.r + (b.r - a.r) * t,
  g: a.g + (b.g - a.g) * t,
  b: a.b + (b.b - a.b) * t
});

function toHsl(c) {
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l: l * 100 };
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return { h, s: s * 100, l: l * 100 };
}

function fromHsl(h, s, l) {
  const hh = ((h % 360) + 360) % 360;
  const ss = clamp(s, 0, 100) / 100;
  const ll = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * ll - 1)) * ss;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = ll - c / 2;
  let r = 0, g = 0, b = 0;
  if (hh < 60) { r = c; g = x; }
  else if (hh < 120) { r = x; g = c; }
  else if (hh < 180) { g = c; b = x; }
  else if (hh < 240) { g = x; b = c; }
  else if (hh < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

function luminance(c) {
  const f = v => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}

export function contrastRatio(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

/* The darkest tint of the given hue that still reads at `target` against the
   surface. Used for ink, secondary text and muted labels so a user-picked
   background/surface can never make text unreadable. */
function readable(surface, target, hue, sat) {
  if (luminance(surface) > 0.42) {
    /* Walk down from the light end so muted text stays muted, and only go as
       dark as the requested contrast actually needs. */
    for (let l = 92; l >= 10; l -= 2) {
      const c = fromHsl(hue, sat, l);
      if (contrastRatio(c, surface) >= target) return c;
    }
    return fromHsl(hue, sat, 10);
  }
  for (let l = 24; l <= 96; l += 2) {
    const c = fromHsl(hue, sat, l);
    if (contrastRatio(c, surface) >= target) return c;
  }
  return WHITE;
}

/* Primary buttons put white text on the primary colour, so a very bright pick
   is deepened just enough to keep that text legible. */
function buttonBase(primary) {
  const { h, s, l } = toHsl(primary);
  let level = clamp(l, 12, 88);
  let rgb = fromHsl(h, s, level);
  let guard = 0;
  while (contrastRatio(rgb, WHITE) < 4.5 && level > 8 && guard < 60) {
    level -= 2;
    rgb = fromHsl(h, s, level);
    guard += 1;
  }
  return { h, s, l: level, rgb };
}

function buildTokens(p, dark) {
  const bg = hexToRgb(p.bg) || hexToRgb("#f5f7f2");
  const surface = hexToRgb(p.surface) || hexToRgb("#ffffff");
  const primary = hexToRgb(p.primary) || hexToRgb("#187a55");
  const accent = hexToRgb(p.accent) || primary;

  const base = buttonBase(primary);
  const h = base.h;
  const s = base.s;
  const l = base.l;
  const accentHsl = toHsl(accent);

  const ink = readable(surface, dark ? 12 : 13, h, 14);
  const ink2 = readable(surface, 7, h, 12);
  const muted = readable(surface, 4.6, h, 10);
  const line = dark ? cssRgba(WHITE, 0.09) : cssRgb(mix(surface, ink, 0.10));
  const line2 = dark ? cssRgba(WHITE, 0.16) : cssRgb(mix(surface, ink, 0.17));
  const lineSoft = dark ? cssRgba(WHITE, 0.06) : cssRgb(mix(surface, ink, 0.06));
  const tone = readable(surface, 4.5, accentHsl.h, Math.min(accentHsl.s, 55));
  const toneStrong = readable(surface, 4.0, accentHsl.h, Math.min(accentHsl.s, 60));
  const brand700 = cssRgb(base.rgb);

  const tokens = {
    "--brand-950": cssRgb(fromHsl(h, s, clamp(l - 19, 4, 96))),
    "--brand-900": cssRgb(fromHsl(h, s, clamp(l - 12, 6, 96))),
    "--brand-800": cssRgb(fromHsl(h, s, clamp(l - 8, 8, 96))),
    "--brand-700": brand700,
    "--brand-600": cssRgb(fromHsl(h, s, clamp(l + 4, 10, 96))),
    "--brand-500": cssRgb(fromHsl(h, s, clamp(l + 8, 12, 96))),
    "--brand-300": cssRgb(fromHsl(h, Math.min(s, 55), dark ? 70 : 76)),
    "--brand-100": dark ? cssRgba(primary, 0.26) : cssRgb(fromHsl(h, Math.min(s, 55), 92)),
    "--brand-50": dark ? cssRgba(primary, 0.14) : cssRgb(fromHsl(h, Math.min(s, 55), 96.5)),

    "--ivory": cssRgb(bg),
    "--ivory-2": dark ? cssRgb(mix(bg, BLACK, 0.35)) : cssRgb(mix(bg, primary, 0.06)),
    "--ivory-3": dark ? cssRgb(mix(bg, WHITE, 0.06)) : cssRgb(mix(bg, primary, 0.10)),
    "--paper": cssRgb(surface),
    "--sand": dark ? cssRgb(mix(bg, WHITE, 0.10)) : cssRgb(mix(bg, primary, 0.13)),

    "--ink": cssRgb(ink),
    "--ink-2": cssRgb(ink2),
    "--muted": cssRgb(muted),
    "--line": line,
    "--line-2": line2,
    "--line-soft": lineSoft,

    "--primary": brand700,
    "--primary-deep": cssRgb(fromHsl(h, s, clamp(l - 8, 8, 96))),
    "--primary-ink": cssRgb(fromHsl(h, s, clamp(l - 12, 6, 96))),
    "--primary-soft": dark ? cssRgba(primary, 0.24) : cssRgb(fromHsl(h, Math.min(s, 55), 93)),

    "--secondary": cssRgb(toneStrong),
    "--secondary-deep": cssRgb(tone),
    "--tertiary": cssRgb(toneStrong),
    "--tertiary-soft": dark ? cssRgba(accent, 0.22) : cssRgb(fromHsl(accentHsl.h, Math.min(accentHsl.s, 45), 94)),

    "--gold-700": cssRgb(tone),
    "--gold-600": cssRgb(toneStrong),
    "--gold": cssRgb(readable(surface, 3.2, accentHsl.h, Math.min(accentHsl.s, 55))),
    "--gold-300": dark ? cssRgb(fromHsl(accentHsl.h, Math.min(accentHsl.s, 45), 68)) : cssRgb(fromHsl(accentHsl.h, Math.min(accentHsl.s, 50), 78)),
    "--gold-100": dark ? cssRgba(accent, 0.20) : cssRgb(fromHsl(accentHsl.h, Math.min(accentHsl.s, 45), 94)),

    "--glass-1": cssRgb(surface),
    "--glass-2": cssRgb(dark ? mix(surface, WHITE, 0.03) : surface),
    "--glass-recess": dark ? cssRgba(WHITE, 0.05) : cssRgba(primary, 0.06)
  };

  /* Legacy variable names still referenced by the older sheets. */
  tokens["--gold-soft"] = tokens["--gold-300"];
  tokens["--gold-deep"] = tokens["--gold-700"];
  tokens["--gold-line"] = line;
  tokens["--gold-line-soft"] = lineSoft;
  tokens["--royal-950"] = tokens["--brand-950"];
  tokens["--royal-900"] = tokens["--brand-900"];
  tokens["--royal-800"] = tokens["--brand-800"];
  tokens["--royal-700"] = tokens["--brand-700"];
  tokens["--royal-600"] = tokens["--brand-600"];
  tokens["--royal-500"] = tokens["--brand-500"];
  tokens["--sky-500"] = tokens["--brand-300"];
  tokens["--sky-400"] = tokens["--brand-300"];
  tokens["--sky-200"] = tokens["--brand-100"];
  tokens["--sky-100"] = tokens["--brand-50"];

  return tokens;
}

export function resolvePalette(settings) {
  /* Accepts either a settings object or the whole store state. */
  const cfg = settings && settings.settings ? settings.settings : settings;
  const saved = (cfg && cfg.palette) || {};
  /* The retired green preset maps to the redesign's house palette. */
  const wanted = saved.preset === "emerald" ? "noor" : saved.preset;
  const preset = THEME_PRESETS.find(p => p.id === wanted) || THEME_PRESETS[0];
  const root = typeof document !== "undefined" ? document.documentElement : null;
  const dark = Boolean(root && root.dataset.theme === "dark");
  /* "Dim" is dark mode with a lifted, softer canvas: night reading without
     the near-black contrast of the full dark theme. */
  const dim = Boolean(root && root.dataset.display === "dim");
  const pick = (key, fallback) => (HEX_RE.test(String(saved[key] || "")) ? String(saved[key]) : fallback);
  return {
    preset: preset.id,
    primary: pick("primary", preset.primary),
    accent: pick("accent", preset.accent),
    bg: pick("bg", !dark ? preset.bg : dim ? liftHex(preset.darkBg, 0.24) : preset.darkBg),
    surface: pick("surface", !dark ? preset.surface : dim ? liftHex(preset.darkSurface, 0.17) : preset.darkSurface)
  };
}

export function applyPalette(settings) {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark";
  const palette = resolvePalette(settings);
  const tokens = buildTokens(palette, dark);
  for (const [name, value] of Object.entries(tokens)) root.style.setProperty(name, value);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? palette.bg : palette.primary);

  return { palette, tokens, dark };
}

/* Keeps the hex labels inside the Settings preview in sync while a colour is
   being picked, without re-rendering the page (which would close the picker). */
export function syncThemePreview(palette) {
  if (!palette) return;
  document.querySelectorAll("[data-palette-hex]").forEach(node => {
    const key = node.dataset.paletteHex;
    if (palette[key]) node.textContent = String(palette[key]).toUpperCase();
  });
}

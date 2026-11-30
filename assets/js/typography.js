/* ============================================================
   Typography settings
   Font family per script, a shared text-size scale, and optional text /
   heading colours. Everything is written to the same CSS custom properties
   the app already reads, so the change is instant and survives screen changes.
   ============================================================ */

export const FONT_OPTIONS = {
  urdu: [
    { id: "nastaliq", label: "نستعلیق", latin: "Nastaliq", stack: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Noto Naskh Arabic", serif' },
    { id: "naskh", label: "نسخ", latin: "Naskh", stack: '"Noto Naskh Arabic", "Noto Nastaliq Urdu", serif' },
    { id: "amiri", label: "امیری", latin: "Amiri", stack: '"Amiri", "Noto Naskh Arabic", serif' }
  ],
  arabic: [
    { id: "amiri", label: "امیری", latin: "Amiri", stack: '"Amiri", "Noto Naskh Arabic", serif' },
    { id: "naskh", label: "نسخ", latin: "Naskh", stack: '"Noto Naskh Arabic", "Amiri", serif' },
    { id: "traditional", label: "روایتی", latin: "Traditional", stack: '"Traditional Arabic", "Times New Roman", "Amiri", serif' }
  ],
  latin: [
    { id: "jakarta", label: "جکارتہ", latin: "Jakarta", stack: '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif' },
    { id: "system", label: "سسٹم", latin: "System", stack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
    { id: "serif", label: "سیرف", latin: "Serif", stack: 'Georgia, "Times New Roman", serif' }
  ],
  saraiki: [
    { id: "naskh", label: "نسخ", latin: "Naskh", stack: '"Noto Naskh Arabic", "Noto Nastaliq Urdu", serif' },
    { id: "nastaliq", label: "نستعلیق", latin: "Nastaliq", stack: '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Noto Naskh Arabic", serif' },
    { id: "amiri", label: "امیری", latin: "Amiri", stack: '"Amiri", "Noto Naskh Arabic", serif' }
  ]
};

export const SIZE_STEPS = [
  { id: "sm", value: 0.9, label: "چھوٹا" },
  { id: "md", value: 1, label: "درمیانہ" },
  { id: "lg", value: 1.12, label: "بڑا" },
  { id: "xl", value: 1.25, label: "بہت بڑا" }
];

export const SIZE_MIN = 0.85;
export const SIZE_MAX = 1.35;

export const DEFAULT_TYPOGRAPHY = Object.freeze({
  urdu: "",
  arabic: "",
  latin: "",
  saraiki: "",
  size: 1,
  textColor: "",
  headingColor: ""
});

const HEX_RE = /^#[0-9a-f]{6}$/i;
const BLACK = { r: 0, g: 0, b: 0 };
const WHITE = { r: 255, g: 255, b: 255 };

function hexToRgb(value) {
  const hex = String(value || "").trim();
  if (!HEX_RE.test(hex)) return null;
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16)
  };
}

function parseCssColor(value) {
  const hex = hexToRgb(value);
  if (hex) return hex;
  const nums = String(value || "").match(/[\d.]+/g);
  if (!nums || nums.length < 3) return null;
  return { r: Number(nums[0]), g: Number(nums[1]), b: Number(nums[2]) };
}

function luminance(c) {
  const f = v => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}

function ratio(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

const cssRgb = c => `rgb(${Math.round(c.r)} ${Math.round(c.g)} ${Math.round(c.b)})`;
const mix = (a, b, t) => ({ r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t });

/* Keeps a hand-picked text colour legible on the current card surface. */
function readableOn(hex, surface, target = 4.5) {
  const fg = hexToRgb(hex);
  const bg = parseCssColor(surface);
  if (!fg || !bg) return hex;
  const towards = luminance(bg) > 0.42 ? BLACK : WHITE;
  let cur = fg;
  for (let i = 0; i < 24 && ratio(cur, bg) < target; i += 1) cur = mix(cur, towards, 0.09);
  return cssRgb(cur);
}

function stackFor(kind, id) {
  const list = FONT_OPTIONS[kind] || [];
  const chosen = list.find(f => f.id === id) || list[0];
  return chosen ? chosen.stack : "inherit";
}

export function resolveTypography(settings) {
  const cfg = settings && settings.settings ? settings.settings : settings;
  const raw = (cfg && cfg.typography) || {};
  const fallbackSize = cfg && cfg.fontScale != null ? cfg.fontScale : 1;
  const size = Number(raw.size != null ? raw.size : fallbackSize);
  return {
    urdu: raw.urdu || "",
    arabic: raw.arabic || "",
    latin: raw.latin || "",
    saraiki: raw.saraiki || "",
    size: Math.min(SIZE_MAX, Math.max(SIZE_MIN, Number.isFinite(size) ? size : 1)),
    textColor: HEX_RE.test(String(raw.textColor || "")) ? raw.textColor : "",
    headingColor: HEX_RE.test(String(raw.headingColor || "")) ? raw.headingColor : ""
  };
}

export function applyTypography(settings, tokens) {
  const t = resolveTypography(settings);
  const root = document.documentElement;
  const style = root.style;
  const cs = getComputedStyle(root);
  /* The palette tokens are the source of truth; reading --ink back from the
     document would keep a previous custom text colour after a reset. */
  const surface = (tokens && tokens["--paper"]) || cs.getPropertyValue("--paper").trim() || "#ffffff";
  const baseInk = (tokens && tokens["--ink"]) || cs.getPropertyValue("--ink").trim() || "#202c27";

  style.setProperty("--font-urdu", stackFor("urdu", t.urdu));
  /* Interface strings keep their designed Naskh face until the user chooses
     a different Urdu font; then the whole Urdu UI follows that choice. */
  const urduUi = t.urdu ? stackFor("urdu", t.urdu) : '"Noto Naskh Arabic", "Amiri", serif';
  style.setProperty("--font-arabic-ui", urduUi);
  style.setProperty("--font-urdu-ui", urduUi);
  style.setProperty("--font-arabic", stackFor("arabic", t.arabic));
  style.setProperty("--font-latin", stackFor("latin", t.latin));
  style.setProperty("--font-saraiki", stackFor("saraiki", t.saraiki));

  style.setProperty("--type-scale", String(t.size));
  style.setProperty("--ur-scale", String(t.size));
  style.setProperty("--ar-scale", (1 + (t.size - 1) * 0.8).toFixed(3));

  style.setProperty("--ink", t.textColor ? readableOn(t.textColor, surface) : baseInk);

  if (t.headingColor) {
    style.setProperty("--heading", readableOn(t.headingColor, surface, 4.5));
    root.dataset.heading = "custom";
  } else {
    style.removeProperty("--heading");
    delete root.dataset.heading;
  }

  return t;
}

/* Updates the hex / percentage labels and size chips without re-rendering the
   screen, so dragging the slider never interrupts the gesture. */
export function syncTypographyControls(t) {
  if (!t) return;
  document.querySelectorAll("[data-type-hex]").forEach(node => {
    const key = node.dataset.typeHex === "heading" ? "headingColor" : "textColor";
    const value = t[key];
    node.textContent = value ? String(value).toUpperCase() : "خودکار";
  });
  document.querySelectorAll("[data-type-size-label]").forEach(node => {
    node.textContent = `${Math.round(t.size * 100)}%`;
  });
  document.querySelectorAll("[data-type-size-step]").forEach(btn => {
    const value = Number(btn.dataset.value);
    btn.classList.toggle("is-active", Math.abs(value - t.size) < 0.02);
    btn.setAttribute("aria-selected", String(Math.abs(value - t.size) < 0.02));
  });
}

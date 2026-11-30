/* ============================================================
   Brightness & display
   App-level brightness only: it dims the interface itself with a CSS filter.
   It never touches the device's physical screen brightness.
   ============================================================ */

export const DISPLAY_MODES = [
  { id: "auto", label: "آلے کے مطابق" },
  { id: "light", label: "روشن" },
  { id: "dim", label: "مدھم" },
  { id: "dark", label: "ڈارک" }
];

export const BRIGHTNESS_MIN = 0;
export const BRIGHTNESS_MAX = 100;

export const DEFAULT_DISPLAY = Object.freeze({ mode: "auto", brightness: 100 });

/* The floor keeps the interface readable at 0% instead of turning it black.
   Dark and dim already sit low, so they dim less to protect their text. */
const FLOOR_LIGHT = 0.62;
const FLOOR_LOW = 0.8;

function floorForMode() {
  if (typeof document === "undefined") return FLOOR_LIGHT;
  const display = document.documentElement.dataset.display;
  return display === "dark" || display === "dim" ? FLOOR_LOW : FLOOR_LIGHT;
}

export function resolveDisplay(settings) {
  const cfg = (settings && settings.settings) || settings || {};
  const mode = DISPLAY_MODES.some(m => m.id === cfg.theme) ? cfg.theme : DEFAULT_DISPLAY.mode;
  const raw = Number(cfg.brightness);
  const brightness = Math.min(BRIGHTNESS_MAX, Math.max(BRIGHTNESS_MIN, Number.isFinite(raw) ? raw : 100));
  const floor = floorForMode();
  const factor = floor + (1 - floor) * (brightness / 100);
  return { mode, brightness, factor };
}

export function applyDisplay(settings) {
  const display = resolveDisplay(settings);
  document.documentElement.style.setProperty("--app-brightness", display.factor.toFixed(3));
  return display;
}

export function syncDisplayControls(display) {
  if (!display) return;
  document.querySelectorAll("[data-display-brightness-label]").forEach(node => {
    node.textContent = `${Math.round(display.brightness)}%`;
  });
  document.querySelectorAll("[data-display-mode-label]").forEach(node => {
    const mode = DISPLAY_MODES.find(m => m.id === display.mode);
    node.textContent = mode ? mode.label : "";
  });
}

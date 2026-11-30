---
name: Oceanic Luminescence
colors:
  surface: '#f7f9ff'
  surface-dim: '#d7dae0'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f4f9'
  surface-container: '#ebeef4'
  surface-container-high: '#e5e8ee'
  surface-container-highest: '#dfe3e8'
  on-surface: '#181c20'
  on-surface-variant: '#3f4850'
  inverse-surface: '#2d3135'
  inverse-on-surface: '#eef1f6'
  outline: '#6f7881'
  outline-variant: '#bec8d1'
  surface-tint: '#006491'
  primary: '#00628e'
  on-primary: '#ffffff'
  primary-container: '#007cb2'
  on-primary-container: '#fcfcff'
  inverse-primary: '#8aceff'
  secondary: '#40627b'
  on-secondary: '#ffffff'
  secondary-container: '#bee1ff'
  on-secondary-container: '#42647e'
  tertiary: '#864f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#a86500'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c9e6ff'
  primary-fixed-dim: '#8aceff'
  on-primary-fixed: '#001e2f'
  on-primary-fixed-variant: '#004b6f'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#a8cbe7'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#274a62'
  tertiary-fixed: '#ffdcbc'
  tertiary-fixed-dim: '#ffb86c'
  on-tertiary-fixed: '#2c1600'
  on-tertiary-fixed-variant: '#683c00'
  background: '#f7f9ff'
  on-background: '#181c20'
  surface-variant: '#dfe3e8'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses a forward-thinking, serene Islamic educational experience for "Asghari Seekho Deen — اصغری سیکھو دین". The aesthetic completely moves away from antiquated visual tropes (such as literal architectural dome cutouts or flat arabesque tile stamps) and instead adopts an ultramodern, high-fidelity liquid glass aesthetic. 

The visual motif is driven by **liquid water bubbles, volumetric glassmorphism, caustic refractions, and deep oceanic calm**. The brand evokes clarity, purity, and spiritual transcendence through hydro-optic depth—symbolizing knowledge as living water (*Ma'a*). 

The experience balances contemplative depth with clinical UI discipline:
- Primary audience: Multilingual learners (Urdu, Arabic, English, Saraiki) seeking authenticated Islamic education with refined digital sensibilities.
- Core philosophy: Optical realism combined with modern translucent layer hierarchies. Glass elements are functional containers that organize Tashkeel-rich script, interactive Tajweed cues, and comparative Fiqh methodologies without visual friction.

## Colors

The system uses a calibrated light mode by default, anchored in crisp airy surfaces and clear readability. Surfaces are layered using refractive glass membranes rather than opaque color fills.

### Palette Architecture
- **Primary (`#0a94d3` - Deep Liquid Aqua):** Governs interactive elements, fluid indicators, active navigational hubs, and audio playheads.
- **Secondary (`#597b95` - Slate Blue):** Signifies spiritual growth, memorization completion, correct recitation feedback, and Hanafi methodology indicators.
- **Tertiary (`#c77909` - Warm Amber):** Reserved for Tajweed rules (Ghunnah, Ikhfa, Qalqalah), sacred verse callouts, Ja'fari methodology tags, and achievement badges.
- **Neutral (`#73777c` - Balanced Gray):** Forms the foundational structure. Clean neutral spaces allow specular reflections and luminous highlights to glow organically.

### Multi-Fiqh Differentiation Tokens
- **Hanafi Badge:** Soft slate tinted glass (`rgba(89, 123, 149, 0.15)` with `border: 1px solid rgba(89, 123, 149, 0.4)`).
- **Ahl-e-Hadith Badge:** Cyan sheen tinted glass (`rgba(10, 148, 211, 0.15)` with `border: 1px solid rgba(10, 148, 211, 0.4)`).
- **Ja'fari Badge:** Warm amber tinted glass (`rgba(199, 121, 9, 0.15)` with `border: 1px solid rgba(199, 121, 9, 0.4)`).

## Typography

The typographic hierarchy bridges RTL and LTR scripts with specialized vertical metrics:
- **Arabic Script (`Amiri`):** Given expanded vertical room (`2.0x` baseline factor) to prevent complex Tashkeel (harakat, tanween, dagger alif, and sajda marks) from clipping inside liquid glass cards.
- **Urdu & Saraiki Script (`Noto Nastaliq Urdu`):** Line heights are widened (`2.1x`) to accommodate descending Nastaliq nasta'liq cascades without intersecting top borders or overlapping adjacent lines.
- **UI & Latin Metrics (`Plus Jakarta Sans`):** Provides clean geometric crispness for analytics, timecodes, system toggles, and metadata navigation.

Ensure native RTL directionality (`dir="rtl"`) is explicitly injected when switching into Quranic and Urdu reading contexts, with proportional numerical tabular alignment for ayah counters.

## Layout & Spacing

The layout is built on a responsive 12-column grid that shifts into a single or dual-column floating glass stack on mobile viewports.

- **Mobile (< 768px):** 4 columns, `margin: 1rem`, `gutter: 1rem`. Floating bubble controls anchor to the lower ergonomic thumb zone with a safe-area offset.
- **Tablet (768px - 1024px):** 8 columns, `margin: 1.5rem`, `gutter: 1.25rem`. Side-by-side verse and translation breakdown.
- **Desktop (> 1024px):** 12 columns, max container width `1280px`, `margin: 2.5rem`, `gutter: 1.5rem`. Glass panels feature distinct depth planes over clean backgrounds with subtle radial caustic lighting spots.

## Elevation & Depth

Visual hierarchy does not use standard dropshadows or opaque gray borders. Elevation is achieved through **specular highlights, internal refractions, and background optical blurs**.

- **Atmospheric Canvas:** A base clean canvas with soft background radial light blooms.
- **Glassmorphic Surface (Tier 1):** `background: rgba(255, 255, 255, 0.75)`, `backdrop-filter: blur(24px) saturate(160%)`, `border: 1px solid rgba(10, 148, 211, 0.12)`.
- **Raised Interactive Cards (Tier 2):** `background: rgba(255, 255, 255, 0.9)`, `backdrop-filter: blur(32px)`, `border-top: 1px solid rgba(255, 255, 255, 0.8)`, `border-bottom: 1px solid rgba(10, 148, 211, 0.1)`, shadow: `0 20px 40px -10px rgba(10, 20, 30, 0.1)`.
- **Water-Bubble Spheres (Tier 3 - Floating Action):** 
  - `background: radial-gradient(100% 100% at 30% 20%, rgba(255, 255, 255, 0.9) 0%, rgba(10, 148, 211, 0.2) 60%, rgba(115, 119, 124, 0.3) 100%)`
  - `box-shadow: 0 12px 30px rgba(10, 148, 211, 0.2), inset 0 4px 12px rgba(255, 255, 255, 0.8), inset 0 -4px 12px rgba(10, 148, 211, 0.2)`
  - Subtly floats along the Y-axis using a soft sinusoidal animation (`transform: translateY(-4px)` over 4s ease-in-out infinite).

## Shapes

The design system employs a **Pill-shaped (Level 3)** roundedness strategy. Fluid geometry mimics surface tension in water droplets:
- Badges, segmented tab selectors, audio controls, and pill action buttons use maximum border-radius (full pills).
- Content cards and modal sheets use generous curvilinear radii (`2rem` / `32px`) to maintain the smooth organic feel of sculpted sea glass.
- Floating water action bubbles are strictly circular (`50%` radius with aspect-ratio `1/1`).

## Components

### 1. Water-Bubble Action Spheres
- **Implementation:** Spherical floating elements for audio recitation, recording submission, and bookmarking.
- **Styling:** Circular diameter (56px to 68px). Contains an internal specular glare spot (`width: 14px; height: 7px; background: rgba(255,255,255,0.8); filter: blur(1px); border-radius: 50%; transform: rotate(-25deg)` positioned top-left).
- **Interactions:** On hover or touch, increases scale (`1.05`) with expanded cyan radiance (`box-shadow: 0 0 25px rgba(10, 148, 211, 0.3)`).

### 2. Glassmorphic Ayah & Lesson Cards
- **Styling:** Dual-layer border highlighting (top and left white rim `rgba(255, 255, 255, 0.8)` transitioning to soft ambient edge `rgba(10, 148, 211, 0.1)` on bottom and right).
- **Inner Padding:** `1.5rem` desktop, `1.25rem` mobile.
- **Tajweed Annotation Highlighting:** Interactive text spans inside the card glow in their respective Tajweed rule color (Amber `#c77909`, Slate `#597b95`, Aqua `#0a94d3`) with a slight text-shadow halo (`0 0 8px currentColor`) when active.

### 3. Fiqh & Language Segmented Selectors
- **Container:** Recessed water channel pill (`background: rgba(115, 119, 124, 0.1); padding: 4px; border: 1px solid rgba(10, 148, 211, 0.15)`).
- **Active Pill Indicator:** Translucent liquid fill (`background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(12px); box-shadow: 0 2px 8px rgba(10, 20, 30, 0.1)`).
- **Typography:** Medium weight label font with instantaneous color shift to primary upon selection.

### 4. Fluid Progress Bars (Hifz & Revision)
- **Track:** 6px pill track filled with semi-opaque neutral (`rgba(115, 119, 124, 0.15)`).
- **Indicator:** Liquid gradient (`linear-gradient(90deg, #597b95, #0a94d3, #c77909)`). Features a dynamic glossy reflection pinhead at the leading edge.

### 5. Input Fields & Quran Search
- **Base:** Translucent pill capsules (`background: rgba(255, 255, 255, 0.8); border: 1px solid rgba(115, 119, 124, 0.2)`).
- **Focus State:** Aqua sheen outline (`border-color: #0a94d3; box-shadow: 0 0 16px rgba(10, 148, 211, 0.2)`).
- **Placeholder Text:** Low-luminance neutral (`rgba(115, 119, 124, 0.7)`).
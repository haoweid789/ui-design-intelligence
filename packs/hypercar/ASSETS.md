# ASSETS.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across navigation, configurator matrices, registry status badges, and telemetry controls. Keep strokes crisp (`weight="regular"` at `16px–20px`, `weight="bold"` only at `12px–14px` inside uppercase micro-badges). Never mix third-party icon libraries or insert raw Unicode emojis as UI icons.

Verified domain icon set: `Gauge`, `Wind`, `ShieldCheck`, `SealCheck`, `SlidersHorizontal`, `Command`, `Compass`, `ArrowRight`, `ArrowUp`, `CaretDown`, `Check`, `Copy`, `Moon`, `Sun`, `MagnifyingGlass`, `Faders`, `Fingerprint`, `Certificate`, `Wrench`, `FlagCheckered`, `X`.

---

## 2. Strict Anti-Cartoon-SVG Mandate

**ZERO CLIPART VEHICLE SVGs**: Never draw hypercar exteriors, wheel arches, headlights, carbon bodywork, cockpit interiors, or concrete gallery rooms using flat `<svg>` polygons, rectangles, or cartoon outline silhouettes.

Physical automotive subjects MUST be rendered with verified local studio `.webp` photography or 3D renders stored under `public/media/` (`fetchPriority="high"` on the Hero LCP image, explicit locked `aspect-ratio: 16 / 9` or `16 / 10` for `CLS === 0`, `object-fit: cover`, descriptive `alt` text, and calibrated cinema-black directional scrims guaranteeing WCAG AA/AAA text legibility).

Verified Hero Studio Plate:
- `/images/hero-cathedral.webp` — Exposed-carbon mid-engine hypercar resting under a narrow golden skylight shaft inside a cinema-black brutalist concrete cathedral with wet floor reflections.

---

## 3. Precision Technical SVG Craft (Telemetry Only)

Vector `<svg>` graphics are strictly reserved for **aerodynamic wind-tunnel telemetry curves, sparklines, and technical schematics**:
- Frame every telemetry stage with a `1px solid var(--border)` hairline and subtle top specular edge (`inset 0 1px 0 rgba(246, 245, 240, 0.14)`).
- Render labeled horizontal and vertical coordinate gridlines (`--chart-grid`) with `JetBrains Mono` `tabular-nums` tick markers.
- Place every inline SVG annotation inside an opaque `rx="0"` backdrop plinth (`fill="var(--hc-plinth)"`, `stroke="var(--border)"`) positioned clear of plotted paths so labels never collide with curves, dots, or neighboring text.
- Pause ambient SVG tracing animations when offscreen (`[data-offscreen="true"]`) and render static final curves under `prefers-reduced-motion: reduce`.

---

## 4. Six Palette-Locked Studio Media Prompt Templates

Use these brand-safe prompts when generating additional local `.webp` photography (zero text, zero watermarks, zero third-party emblems):

1. **Cathedral Flagship Hero (`16:9`)**: *"Original bespoke mid-engine carbon-fiber hypercar with sharp angular bodywork and warm amber blade DRLs parked centered inside a dark monolithic concrete cathedral, single dramatic shaft of warm champagne sunlight from ceiling aperture reflecting on wet obsidian floor, 35mm architectural studio photography, ultra-clean, zero logos, zero text."*
2. **Exposed Carbon Weave Macro (`4:3`)**: *"Extreme macro studio photograph of glossy diagonal 2x2 raw carbon-fiber weave meeting a satin anodized champagne-gold titanium fastener, raking low-key cinema-black studio lighting, razor depth of field, zero emblems."*
3. **Active Aero Rear Wing Detail (`16:9`)**: *"Close-up three-quarter rear studio study of an original sculpted carbon-fiber active rear wing and machined titanium exhaust outlets against pure cinema-black void, subtle warm rim light along sharp aerodynamic trailing edges, zero badges."*
4. **Cockpit Monolith Detail (`4:3`)**: *"Minimalist bespoke hypercar cockpit featuring milled matte titanium toggle switches, dark charcoal Alcantara console, subtle warm champagne-gold stitched seam, dramatic overhead spotlight in a dark studio, zero screens with text."*
5. **Carbon Ceramic Brake & Forged Wheel (`1:1`)**: *"Studio macro of a dark gunmetal forged monoblock wheel revealing a cross-drilled carbon-ceramic rotor and anodized champagne-gold six-piston caliper, dark concrete backdrop, crisp specular highlight, zero branding."*
6. **Limestone Gallery Daylight Plate (`16:9`)**: *"Minimalist architectural concrete and warm limestone gallery showroom bathed in soft diffused zenithal daylight, empty monolithic stone plinth floor ready for bespoke automotive exhibition, ultra-clean architectural photography."*

# ASSETS.md — Workstation Media, Icons & Studio Photography Rules (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across all UI chrome, configurator tiers, and telemetry badges:

- **Default Navigation & Chrome**: `weight="regular"` at `16px–18px` (`Desktop`, `Monitor`, `Headset`, `Package`, `SlidersHorizontal`, `Moon`, `Sun`).
- **Directional Chevrons & Active Controls**: `weight="bold"` at `13px–15px` (`CaretRight`, `CaretDown`, `Check`, `Lightning`, `Cpu`, `HardDrive`, `SpeakerHigh`).
- **Never** mix Lucide, Heroicons, emoji glyphs, or hand-coded single-letter fake icons.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**ZERO primitive clipart SVGs for physical hardware subjects.**
Never draw desktop towers, reference displays, laptops, keyboards, aluminum stands, mixed-reality headsets, rooms, or desks using flat `<svg>` rectangles, isometric polygons, or outline sketches.

- Every flagship hardware hero and product showcase MUST render verified local `.webp` studio photography or 3D industrial renders (such as `/images/hero-rig.webp`).
- Mandatory `<img>` performance & layout stability contract:
  - Hero LCP image: `fetchPriority="high"`, explicit container `aspect-ratio` (`CLS === 0`), `object-fit: cover`.
  - Below-fold product images: `loading="lazy"`, explicit `aspect-ratio`, descriptive `alt` text.
  - Directional contrast scrims (`--ws-scrim-hero`) whenever text overlays bright studio photography so WCAG 2.2 AA (>= 4.5:1) is guaranteed.
- **Forbidden Media Sources**: Never embed external stock placeholder URLs or bare unstyled boxes labeled as missing artwork.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When using `<svg>` strictly for **data visualizations** (`Sparkline.tsx`, thermal load bars, wattage curves):
- Enforce subtle `1px` specular framing (`inset 0 1px 0 rgba(255,255,255,0.12)` on dark cards) and crisp structural hairlines (`var(--border)`).
- Every numeric axis label or inline callout MUST use `font-variant-numeric: tabular-nums` and sit inside an opaque rounded backdrop pill (`rx="4"`) with generous coordinate spacing so labels never collide with strokes or neighboring numbers.
- Never leave half of a hero card empty with faint pulsing circles or decorative spinner rings.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these prompts when generating additional `.webp` industrial photography for `uikit-workstation` deployments (zero baked-in text, zero watermarks, zero third-party logos):

1. **Flagship Desktop Tower & Reference Display (Hero 16:9)**
   > Minimalist architectural product photograph of an anodized silver micro-perforated aluminum workstation tower beside a thin-bezel 32-inch matte dark display on a pale monolithic concrete desk, cool natural daylight from a side window, matte cool-white studio walls `#f4f6f9`, ultra-clean industrial design, zero text, zero logos, 8k commercial photography.
2. **Dark Studio Spatial Headset (16:9 Dark Contrast Band)**
   > Studio industrial render of a sleek matte obsidian mixed-reality headset with dark smoked glass front visor resting on a dark slate plinth `#0f172a`, subtle cool blue rim light `#0064e0`, dramatic architectural shadows, macro woven fabric strap texture, zero text, zero branding.
3. **Internal Thermal Architecture Cutaway (4:3 Spec Card)**
   > Clean isometric studio photograph of precision CNC-milled anodized aluminum vapor-chamber cooling fins and silent axial fan blades inside a workstation chassis, bright cool-white backdrop `#ffffff`, crisp technical lighting, subtle electric blue accent LED line, zero text.
4. **Reference 6K Display Color Calibration (16:9 Feature)**
   > Side-angle industrial studio photograph of an ultra-thin aluminum reference monitor mounted on a precision machined cantilever stand on a pale desk `#f4f6f9`, clean neutral studio shadow, minimalist hardware craft, zero text or logos.
5. **Enterprise Rack & Multi-Rig Studio Bay (16:9 Fleet Band)**
   > Architectural photograph of three identical brushed-aluminum workstation towers aligned symmetrically on a dark charcoal engineering lab bench `#0f172a`, crisp cool overhead strip lighting, subtle signal-blue status pins, ultra-sharp depth of field, zero logos.
6. **Machined Peripheral & USB4 Dock Detail (4:3 Accessory)**
   > Overhead flat-lay product photograph of a compact anodized aluminum USB4 workstation dock and braided charcoal cable on pure cool-white surface `#f4f6f9`, soft directional shadow, architectural precision, zero text.

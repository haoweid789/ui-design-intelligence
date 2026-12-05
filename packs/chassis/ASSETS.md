# ASSETS.md — Chassis Industrial Hardware Media & Asset Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hardware Product Photo / Editorial / Avatar visual** | Real local `<img>` from `public/media/chassis-*.webp` or `public/generated/chassis-*.webp` (auto-invoke `image-generator` if missing) | Empty gray boxes, CSS gradient rectangles pretending to be photos, or external stock placeholder URLs |
| **OAuth / SSO / Hardware Port & Companion Logos** | Crisp precision single-stroke or multi-path inline `<svg>` mark | Single plain text letters (`"G"`, `"A"`) or raw monochrome emojis |
| **Console & UI Controls (`12px`–`24px`)** | `@phosphor-icons/react` icons (`Faders`, `Disc`, `Equalizer`, `Waveform`, `SlidersHorizontal`, `Play`, `Pause`, `MagnifyingGlass`) bound to semantic CSS variables | Raw ASCII arrows (`->`, `x`), unstyled unicode characters, or mixed icon libraries |
| **Signal Waveforms & Rotary Telemetry** | Live `<Sparkline />` SVG + rotary SVG encoder dials (`HardwareKnobGrid.tsx`) + inline technical schematic SVGs | Static fake broken images or unlabelled placeholder divs |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a hardware page or console requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `chassis-*.webp` / `chassis-*.png` files so duplicate renders are never generated. Never reference external hotlinks or another kit's media path.
2. **Tier 2 — UI & Hardware Icons via `@phosphor-icons/react` (`12px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react`. Use `weight="thin"` or `weight="regular"` in schematic headers and specification tables for crisp laser-etched precision, and `weight="fill"` for active transport (`Play`, `Pause`) and status badge indicators. Always bind icon colors to semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--bay-foreground)]`) and set `aria-hidden="true"` on decorative icons adjacent to labels.
3. **Tier 3 — Procedural Hardware SVG Diagrams & Metering**:
   - Use `templates/HardwareKnobGrid.tsx` for live rotary SVG encoder arcs and channel needles.
   - Use `templates/Sparkline.tsx` for master bus waveform velocity and DSP load trends.
   - Author bespoke port schematics (TRS jack diagrams, DIN-MIDI pinouts, rack dimensions) as crisp inline `<svg>` elements using `stroke="var(--foreground)"` or `stroke="var(--accent)"` with `strokeWidth="1.25"` and `vectorEffect="non-scaling-stroke"`.
4. **Tier 4 — Light Aluminum & Dark Obsidian Surface Treatment**:
   - Dark monochrome SVG emblems placed inside `#000000` pitch-black OLED bays or `[data-theme="dark"]` headers: apply `brightness-0 invert` so markings stay `#f1f2f2`.
   - Overhead studio hardware photography on `#f5f5f5` or `#e5e5e5` light stages: frame inside sharp `rounded-[var(--radius)] border border-[var(--border)]` viewports so dark-mode obsidian decks cleanly separate photo stages without harsh unbordered glare.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a section requires raster photography or illustration (product hero, empty rack bay spot graphic, feature spotlight, hero backdrop, hardware emblem, or OpenGraph card) not present locally, invoke `image-generator` with one of the 6 brand-locked Chassis prompt templates below.
   - Save assets under `public/generated/chassis-<slug>.webp` (or `.png`), embed via `<img>` with explicit width and height, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below to enforce Chassis's bead-blasted matte aluminum, pitch-black OLED, and safety-orange industrial grammar while preventing neon purple slop, watermarks, or garbled labels:

> **Shared Style Anchor**: `Precision functionalist industrial hardware product photography and technical graphic design. Strictly constrained palette: bead-blasted CNC matte aluminum (#d3d4d7 and #e5e5e5), anodized matte charcoal (#1c1c1a), pitch-black recessed OLED glass (#000000), and one surgical safety-orange (#ff4d00) machined actuator accent. Orthogonal studio lighting, razor-sharp machined edges, zero purple, zero neon gradients, zero third-party trademarks, zero watermarks, zero illegible text labels.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/chassis-blog-<slug>.webp`)
```text
Top-down orthogonal studio photograph of {HARDWARE_SUBJECT} milled from bead-blasted matte aluminum (#d3d4d7 and #e5e5e5), featuring crisp knurled anodized black rotary encoders, one machined safety-orange (#ff4d00) focal dial cap, and a pitch-black (#000000) recessed OLED telemetry screen on a clean light architectural workbench. Sharp shadows, industrial engineering precision, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/chassis-empty-<name>.webp`)
```text
Minimalist orthographic technical line-art schematic of {EMPTY_HARDWARE_CONCEPT} showing an unassigned modular aluminum rack slot rendered in crisp black (#000000) single-weight drafting strokes over a matte light gray (#e5e5e5) background with a single safety-orange (#ff4d00) registration crosshair. Clean engineering blueprint style, generous margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/chassis-feature-<name>.webp`)
```text
Three-quarter isometric studio photograph of a compact portable {MODULE_TYPE} crafted from brushed matte aluminum (#e5e5e5) with chamfered mechanical keycaps, recessed matte black (#0f0e12) step indicators, fine safety-orange (#ff4d00) pin LEDs, and precision milled acoustic speaker perforations over a neutral #d3d4d7 studio bench. Crisp diffused directional lighting, zero text.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/chassis-hero-bg.webp`)
```text
Macro architectural surface study of finely bead-blasted dark anodized aluminum (#111111 and #1c1c1a) intersected by razor-straight precision-milled 1mm structural grid grooves and a subtle safety-orange (#ff4d00) edge-lit calibration slit along the lower third. Ultra-clean matte metallic texture, calm industrial backdrop, zero clutter, zero text.
```

### Template 5 — Avatar / Unit Emblem (`1:1` → `public/generated/chassis-avatar-<name>.webp`)
```text
Minimalist geometric industrial hardware emblem depicting {EMBLEM_MOTIF} composed of sharp pitch-black (#000000) machined silhouettes and a single safety-orange (#ff4d00) circular calibration dot centered on a matte silver aluminum (#e5e5e5) square faceplate. Crisp functionalist drafting proportions, balanced margin, zero letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/chassis-og-card.webp`)
```text
Precision industrial hardware social preview graphic featuring a matte aluminum (#d3d4d7) grid panel on the left and a pitch-black (#000000) technical OLED schematic strip across the bottom, anchored by an isometric milled rotary audio module with one safety-orange (#ff4d00) aluminum knob on the right. Clean architectural contrast, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hardware Hero Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or fixed `aspect-video` / `aspect-[4/3]` wrapper) so layout stays locked (`CLS === 0`).
- **Below-the-Fold Product & Module Renders**: Always apply `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` attributes.
- **Format & Size Budgets**: Prefer `.webp` (or `.avif` with `.webp` fallback) compressed below `180 KB` for overhead hero renders and `45 KB` for orthographic spot schematics.
- **Accessible Alt Text**: Write factual hardware descriptions for informative photography (`alt="Top-down orthogonal view of the TX-01 four-channel aluminum field mixer with safety-orange gain encoder"`) and `alt=""` with `aria-hidden="true"` on purely decorative metallic textures.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

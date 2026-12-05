# ASSETS.md — Orchestra Icons, Procedural Graphs & Media Protocol (v2.2.0)

## 1. Mandatory Asset Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls & Navigation (`12px`–`24px`)** | `@phosphor-icons/react` exclusively (`weight="regular"` default; `weight="fill"` on checkmarks/play/error glyphs; `weight="bold"` on compact marks) tinted via semantic CSS tokens | ASCII arrows (`->`, `x`), unstyled emojis, or mixed icon packs |
| **Agent Topologies & Waterfall Diagrams** | DOM-first HTML `<button>` / `<div>` node cards (`>= 12.5px` semibold titles, `>= 11px` mono IDs/metrics) on CSS dot-matrix backdrops paired with dedicated hairline `.oc-trace-edge` gutter connectors that adapt automatically to Light & Dark modes | `<svg><rect><text>` node boxes that shrink on narrow screens, edges crossing text, or blurry raster graph screenshots |
| **Hero Stages, Feature Covers & Avatars** | Verified local `<img>` assets under `public/media/` (such as `/previews/orchestra-hero.webp`) or `public/generated/orchestra-*.webp` generated from the 6 locked prompts below | External stock placeholder URLs, empty gray rectangles, or CSS boxes pretending to be photography |
| **SSO / Workspace / Connector Emblems** | Multi-path geometric `<svg>` marks or verified `@phosphor-icons/react` emblems on `var(--muted)` plates | Single plain text letters (`"N"`, `"A"`) or trademarked third-party logos |

---

## 2. `@phosphor-icons/react` Standard Sizing & Usage

- **Verified Icon Set**: `ArrowRight`, `ArrowsClockwise`, `CaretDown`, `CaretRight`, `Check`, `CheckCircle`, `Clock`, `Code`, `Command`, `Copy`, `Cpu`, `Database`, `Export`, `Faders`, `FlowArrow`, `Funnel`, `GearSix`, `GitBranch`, `Globe`, `Graph`, `Key`, `Lightning`, `List`, `MagnifyingGlass`, `Play`, `Plugs`, `PlugsConnected`, `Plus`, `Pulse`, `ShieldCheck`, `SlidersHorizontal`, `Sparkle`, `Stack`, `TerminalWindow`, `TreeStructure`, `Warning`, `WarningCircle`, `Wrench`, `X`, `XCircle`.
- **Sizing Rules**:
  - `12px` (`h-3 w-3`): Inline badge glyphs, tree carets, compact button icons.
  - `14px` (`h-3.5 w-3.5`): Sidebar nav items, trace row span icons, toolbar controls.
  - `16px` (`h-4 w-4`): Command palette search icon, connector plate icons (`36×36` plate), mobile menu toggles.
  - `32px` (`h-8 w-8`): Empty-state focal glyphs (`opacity-60`).
- **Decorative Icons**: Always apply `aria-hidden="true"` when paired with visible text labels; icon-only buttons MUST carry `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

1. **DOM-First Agent Graph Topologies**: Render every execution node as a real HTML/DOM `<button>` or `<div>` card (top stage accent bar, `>= 12.5px` semibold title, `>= 11px` mono span ID & `tabular-nums` telemetry, semantic LED, proportional latency micro-bar, upstream/downstream relation highlighting). Confine directional `.oc-trace-edge` SVG hairlines strictly to dedicated column/row connector gutters using `var(--input)`, `var(--accent)`, and `var(--highlight)`—NEVER draw node cards or node labels as `<svg><rect><text>` boxes.
2. **Hero Dot-Matrix Canvas Fields**: Keep procedural `<canvas>` dot-matrix backdrops strictly restrained (`opacity <= 0.28`), respect `window.devicePixelRatio`, pause `requestAnimationFrame` via `IntersectionObserver` when scrolled offscreen, and draw a static single frame when `prefers-reduced-motion: reduce` is active.
3. **Sparklines & Telemetry**: Always consume `templates/Sparkline.tsx` with `var(--chart-1)`–`var(--chart-5)` and provide an accessible `aria-label` plus screen-reader data table.

---

## 4. Six Palette-Locked Image Prompt Templates

Whenever a page requires bespoke raster artwork, invoke `image-generator` with one of these 6 Orchestra palette-locked templates and save to `public/generated/orchestra-<slug>.webp`:

> **Shared Style Anchor**: `Ultra-clean architectural engineering render on void slate-black (#090d12) and deep navy-slate planes (#111822, #172130). Razor-thin 1px ice-blue (#38bdf8) optical filaments and calibrated emerald (#10b981) active-node glints with pale ice-white (#edf2f7) specular rims. High negative space, calm studio lighting, zero text overlays, zero watermarks, zero purple/pink neon clutter.`

### Template 1 — Hero Graph Backdrop (`16:9` → `public/generated/orchestra-hero-stage.webp`)
```text
Wide dark slate-black (#090d12) architectural visualization of {GRAPH_CONCEPT} composed of translucent smoked slate-navy glass nodes (#111822) linked by razor-thin ice-blue (#38bdf8) fiber-optic filaments and two glowing emerald (#10b981) active execution vertices. Quiet top-center ice sheen, generous dark margin, precision hardware photography style, zero text.
```

### Template 2 — Release / Blog Cover (`16:9` → `public/generated/orchestra-cover-<slug>.webp`)
```text
Minimalist dark control-room editorial cover depicting {TOPIC_VISUAL} formed from stepped obsidian-slate geometric wafers (#111822, #172130) with hairline ice-white beveled edges (#edf2f7) and a single diagonal ice-blue (#38bdf8) telemetry signal beam across a #090d12 backdrop. Crisp studio rim light, zero text.
```

### Template 3 — Tool Sandbox Feature Spotlight (`4:3` → `public/generated/orchestra-feature-<name>.webp`)
```text
Isometric precision engineering render of {FEATURE_CONCEPT} showing modular slate-navy isolation chambers (#111822) docked into a central routing bus lit by calibrated ice-blue (#38bdf8) and verified emerald (#10b981) status filaments over a flat #090d12 floor. Ultra-sharp architectural detail, zero labels or text.
```

### Template 4 — Empty State Spot Artwork (`1:1` → `public/generated/orchestra-empty-<name>.webp`)
```text
Single calm minimalist wireframe octahedron symbolizing {EMPTY_CONCEPT} rendered in fine ice-white (#edf2f7) hairlines with one illuminated ice-blue (#38bdf8) focal vertex resting above a subtle orthogonal dot grid on a #111822 slate surface. Centered studio composition, zero text.
```

### Template 5 — Workspace / Agent Avatar Mark (`1:1` → `public/generated/orchestra-avatar-<name>.webp`)
```text
Minimalist geometric agent emblem representing {EMBLEM_MOTIF} forged in brushed ice-white (#edf2f7), ice-blue (#38bdf8), and a subtle emerald (#10b981) core node centered on a matte #172130 dark slate backdrop with a 1px hairline rim. Symmetrical vector-like precision, zero letters.
```

### Template 6 — OpenGraph Social Preview (`1200x630` → `public/generated/orchestra-og-card.webp`)
```text
Wide technical social card background anchored on void slate-black (#090d12) with an abstract layered waterfall cascade of precision #111822 slate bars on the right accented in ice-blue (#38bdf8) and emerald (#10b981) optical glints. Calm negative space on the left, zero baked-in small text.
```

---

## 5. Image Loading & Performance Discipline

- **Above the Fold**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or `aspect-[16/9]`) for zero Cumulative Layout Shift (`CLS === 0`).
- **Below the Fold**: Always use `loading="lazy"` and `decoding="async"`, preferring `.webp` or `.avif` under `250 KB`, and verify `img.complete && img.naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **DOM-First Topologies & Precision Sparkline Discipline**: Render topology node cards in HTML/DOM (`>= 12.5px` semibold titles, `>= 11px` mono IDs/metrics) with dedicated connector gutters so no edge line ever overlaps text or cards. Use inline `<svg>` strictly for geometric brand monograms, hairline `.oc-trace-edge` gutter tracks, and telemetry sparklines (`templates/Sparkline.tsx`)—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(237,242,247,0.14)` on dark active cards or crisp multi-layered elevation on light surfaces) paired with subtle CSS dot-matrix grid framing.
   - **Zero Text Collisions**: Never render node cards or telemetry inside `<svg><rect><text>` boxes; keep hop-latency pills in crisp DOM badges strictly separated from flow tracks and enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

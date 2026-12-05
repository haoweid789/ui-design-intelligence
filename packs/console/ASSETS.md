# ASSETS.md — Console Iconography, Procedural Diagrams & Media Protocol (v2.2.0)

## 1. Mandatory Asset Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls & Navigation (`12px`–`24px`)** | `@phosphor-icons/react` exclusively (`weight="regular"` default; `weight="fill"` on play/pass/fail status glyphs; `weight="bold"` on compact chrome marks) tinted via semantic CSS tokens | ASCII arrows (`->`, `x`), unstyled emojis, or mixed third-party icon packs |
| **Pipeline Stages & Query Schematics** | DOM-first 3-column hairline node-card canvases (`<button>`/`<div>` nodes with `>= 12.5px` semibold titles, `>= 11px` mono telemetry, semantic LEDs) paired with gutter-only orthogonal `<svg>` connector lanes and hairline DOM tables styled with `var(--surface)`, `var(--border)`, `var(--accent)`, `var(--success)`, and `var(--cn-chrome)` so Light & Dark switches remain razor-sharp | Raw `<svg><rect><text>` node-graph boxes, connector lines crossing text, or blurry raster screenshots that invert poorly in Dark mode |
| **Hero Showcases, Guides & Avatars** | Verified local `<img>` assets under `public/media/` (such as `/previews/console-hero.webp`) or `public/generated/console-*.webp` created with the 6 palette-locked prompts below | External stock placeholder URLs, blank gray rectangles, or unstyled empty wireframe boxes |
| **SSO / Datasource / Connector Marks** | Clean geometric `<svg>` emblems or verified `@phosphor-icons/react` icons plated on `var(--cn-gutter)` / `var(--cn-chrome)` tiles | Single plain letters (`"N"`, `"P"`) or trademarked third-party vendor logos |

---

## 2. `@phosphor-icons/react` Verified Standard Set & Sizing

- **Verified Icon Set**: `ArrowClockwise`, `ArrowsClockwise`, `ArrowRight`, `CaretDown`, `CaretRight`, `Check`, `CheckCircle`, `CircleDashed`, `Clock`, `Code`, `Command`, `Copy`, `Cpu`, `Database`, `Export`, `Faders`, `FileCode`, `Funnel`, `GearSix`, `GitBranch`, `Globe`, `Key`, `Lightning`, `List`, `MagnifyingGlass`, `Play`, `Plugs`, `Plus`, `Pulse`, `RocketLaunch`, `Rows`, `ShieldCheck`, `SlidersHorizontal`, `Stack`, `Table`, `TerminalWindow`, `Warning`, `WarningCircle`, `Wrench`, `X`, `XCircle`.
- **Sizing Rules**:
  - `12px` (`h-3 w-3`): Inline badge glyphs, stage matrix icons, compact toolbar arrows.
  - `14px` (`h-3.5 w-3.5`): Sidebar navigation icons, query tab icons, pill button icons.
  - `16px` (`h-4 w-4`): Command palette search icon, topbar chrome mark, mobile drawer toggle.
  - `32px` (`h-8 w-8`): Empty-state focal icons (`opacity-60`).
- **Accessibility**: Pair decorative icons alongside text with `aria-hidden="true"`; icon-only buttons MUST declare `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

1. **DOM-First Node-Card Topologies + Gutter-Only Orthogonal SVGs**: Build datasource pipelines, stage dependencies, and query-binding topologies from real interactive HTML/DOM `<button>`/`<div>` node cards (never `<svg><rect><text>` boxes) laid out in CSS Grid columns, restricting inline `<svg>` strictly to orthogonal `vectorEffect="non-scaling-stroke"` hairline connector paths inside dedicated column gutters so lines NEVER cross text.
2. **Restrained Background Grid Rules**: Where a hero or docs header uses an architectural blueprint hairline grid, paint `1px` orthogonal rules in `var(--border)` at low opacity (`<= 0.45`)—never bright glowing grids or heavy blurred blobs.
3. **Operational Sparklines**: Always consume `templates/Sparkline.tsx` mapped to `--chart-1`..`--chart-5` with `role="img"`, descriptive `aria-label`, and sibling `<table className="sr-only">`.

---

## 4. Six Palette-Locked Image Prompt Templates

Whenever an application or marketing page needs bespoke editorial artwork, generate `.webp` assets using these 6 Console palette-locked prompt templates and store them under `public/generated/console-<slug>.webp`:

> **Shared Style Anchor**: `Architectural industrial-design studio photography and technical illustration anchored on warm bone (#f5f4f0), crisp pure white (#ffffff), and matte warm charcoal (#1c1b19) surfaces with subtle stone hairline seams (#d8d5ce) and a single decisive cobalt-blue (#2563eb) indicator light or anodized accent pin. Soft natural daylight studio lighting, calm high-craft utilitarian precision, zero text overlays, zero watermarks, zero purple/pink neon glow.`

### Template 1 — Hero Workbench Backdrop (`16:9` → `public/generated/console-hero-stage.webp`)
```text
Wide minimalist industrial-design photograph of {WORKBENCH_CONCEPT} composed of matte warm bone (#f5f4f0) ceramic tiles, precision white (#ffffff) machined aluminum blocks, and a sleek matte warm charcoal (#1c1b19) instrument bar accented by a single decisive blue (#2563eb) machined switch pin. Crisp 1px architectural joints (#d8d5ce), soft diffused daylight, high negative space, zero text.
```

### Template 2 — Release Notes / Engineering Guide Cover (`16:9` → `public/generated/console-cover-<slug>.webp`)
```text
Overhead architectural still life depicting {GUIDE_TOPIC} built from interlocking matte charcoal (#1c1b19) and warm bone (#f5f4f0) drafting rulers, crisp white (#ffffff) grid cards, and a fine cobalt-blue (#2563eb) anodized calibration rod laid cleanly along a subtle stone hairline (#d8d5ce). Calm studio daylight, razor-sharp focus, zero text.
```

### Template 3 — Query & Pipeline Feature Spotlight (`4:3` → `public/generated/console-feature-<name>.webp`)
```text
Isometric precision engineering render of {FEATURE_CONCEPT} showing modular pure white (#ffffff) compute blocks seated on a warm bone (#f5f4f0) hairline matrix floor with a matte charcoal (#1c1b19) routing rail and calibrated cobalt-blue (#2563eb) and emerald (#047857) optical indicator pins. Clean soft daylight shadows, zero labels or text.
```

### Template 4 — Empty State Spot Illustration (`1:1` → `public/generated/console-empty-<name>.webp`)
```text
Minimalist centered architectural line-and-volume object representing {EMPTY_CONCEPT} sculpted in matte warm bone (#f5f4f0) and warm charcoal (#1c1b19) wireframes with a single cobalt-blue (#2563eb) alignment dot resting on a crisp white (#ffffff) drafting sheet with subtle #d8d5ce grid hairlines. Quiet daylight, zero text.
```

### Template 5 — Workspace / Runner Pool Emblem (`1:1` → `public/generated/console-avatar-<name>.webp`)
```text
Precision geometric emblem symbolizing {EMBLEM_MOTIF} crafted in brushed warm bone (#f5f4f0) and decisive cobalt-blue (#2563eb) inlays centered inside a matte warm charcoal (#1c1b19) plate framed by a subtle #d8d5ce hairline rim. Symmetrical industrial craft, zero letters or numbers.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/console-og-card.webp`)
```text
Wide technical editorial social backdrop on warm bone (#f5f4f0) featuring a clean right-hand cascade of layered pure white (#ffffff) and matte warm charcoal (#1c1b19) precision instrument cards divided by #d8d5ce hairlines with a single decisive cobalt-blue (#2563eb) accent strip. Open negative space on the left, zero baked-in small text.
```

---

## 5. Image Loading & CLS Discipline

- **Above the Fold**: Declare explicit `width` / `height` (or `aspect-[16/9]`), `fetchPriority="high"`, and `decoding="sync"` so `CLS === 0`.
- **Below the Fold**: Apply `loading="lazy"` and `decoding="async"`, optimize `.webp` / `.avif` payloads under `250 KB`, and confirm `img.complete && img.naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

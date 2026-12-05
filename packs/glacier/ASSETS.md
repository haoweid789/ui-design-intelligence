# ASSETS.md — Glacier Iconography, Procedural Diagrams & Media Protocol (v2.2.0)

## 1. Mandatory Asset Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls & Navigation (`12px`–`24px`)** | `@phosphor-icons/react` exclusively (`weight="regular"` default; `weight="fill"` on running/check/error badges and play controls; `weight="bold"` on compact brand marks) tinted via semantic CSS tokens | ASCII arrows (`->`, `x`), unstyled emojis, or mixed third-party icon packs |
| **Warehouse Topologies & Query Plans** | Crisp inline `<svg>` node diagrams and DOM compute meters styled with `var(--card)`, `var(--border)`, `var(--primary)`, `var(--highlight)`, `var(--success)`, and `var(--gl-code-bg)` so Light & Dark switches stay razor-sharp | Blurry raster screenshots of SQL tables or light-only bitmaps that clash in Dark mode |
| **Hero Visuals, Case Studies & Guides** | Verified local `<img>` assets under `public/media/` (such as `/previews/glacier-hero.webp`) or `public/generated/glacier-*.webp` authored with the 6 palette-locked prompts below | External stock placeholder URLs, blank gray rectangles, or unstyled empty wireframe boxes |
| **SSO / Region / Connector Marks** | Clean geometric `<svg>` emblems or verified `@phosphor-icons/react` glyphs plated on `var(--surface)` / `var(--gl-navy)` tiles | Single plain letters (`"N"`, `"G"`) or trademarked third-party logos |

---

## 2. `@phosphor-icons/react` Verified Standard Set & Sizing

- **Verified Icon Set**: `ArrowsClockwise`, `ArrowRight`, `CaretDown`, `CaretRight`, `ChartBar`, `Check`, `CheckCircle`, `CircleDashed`, `Clock`, `Cloud`, `Code`, `Copy`, `Cpu`, `CurrencyDollar`, `Database`, `DownloadSimple`, `Faders`, `FileSql`, `Funnel`, `Gauge`, `GearSix`, `HardDrives`, `Key`, `Lightning`, `List`, `MagnifyingGlass`, `Pause`, `Play`, `Plus`, `Pulse`, `ShieldCheck`, `SlidersHorizontal`, `Stack`, `Table`, `TerminalWindow`, `TreeStructure`, `Warning`, `WarningCircle`, `X`, `XCircle`.
- **Sizing Rules**:
  - `12px` (`h-3 w-3`): Inline badge glyphs, warehouse size chips, compact table sort icons.
  - `14px` (`h-3.5 w-3.5`): Sidebar navigation icons, SQL tab icons, pill CTA icons.
  - `16px` (`h-4 w-4`): Command palette search icon, topbar brand emblem, mobile drawer trigger.
  - `32px` (`h-8 w-8`): Empty-state focal icons (`opacity-60`).
- **Accessibility**: Pair decorative icons alongside visible text with `aria-hidden="true"`; icon-only buttons MUST declare `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

1. **Architecture & Data-Lineage Schematics**: Render storage-compute separation layers, replication pipelines, and query execution DAGs as clean inline `<svg>` (`rx="8"`, `strokeWidth="1.5"`) driven strictly by CSS tokens (`var(--border)`, `var(--primary)`, `var(--highlight)`, `var(--foreground)`).
2. **Subtle Blueprint Hero Grids**: Where a marketing hero or platform header includes a technical background grid, draw crisp `1px` ice-blue orthogonal lines (`var(--border)`) at subtle opacity (`<= 0.45`) with zero purple/pink glows or heavy blur filters.
3. **Compute & Storage Sparklines**: Always consume `templates/Sparkline.tsx` mapped to `--chart-1`..`--chart-5` with `role="img"`, descriptive `aria-label`, and sibling `<table className="sr-only">`.

---

## 4. Six Palette-Locked Image Prompt Templates

Whenever a landing page, pricing guide, or analytics workspace requires bespoke visual media, generate `.webp` assets using these 6 Glacier palette-locked prompts and save them under `public/generated/glacier-<slug>.webp`:

> **Shared Style Anchor**: `Crisp architectural enterprise technology studio photography and geometric 3D render anchored on pure arctic white (#ffffff), cool ice-grey (#f2f6fa), deep slate navy (#0f1d2e / #071828), and decisive sky-blue (#0284c7 / #0ea5e9) frosted glass and anodized metal facets. Diffused cool daylight studio illumination, precision chamfered geometry, generous negative space, zero text overlays, zero watermarks, zero purple/pink neon haze.`

### Template 1 — Hero Data Cloud Architecture Backdrop (`16:9` → `public/generated/glacier-hero-stage.webp`)
```text
Wide minimalist architectural studio render of {CLOUD_ARCHITECTURE_CONCEPT} composed of frosted pure white (#ffffff) glass slabs, cool ice-grey (#f2f6fa) precision aluminum trays, and luminous sky-blue (#0284c7 and #0ea5e9) crystalline optical channels resting on a crisp blueprint grid (#d7e3ee). Soft cool studio lighting, clean symmetry, high negative space, zero text.
```

### Template 2 — Whitepaper / Engineering Guide Cover (`16:9` → `public/generated/glacier-cover-<slug>.webp`)
```text
Editorial overhead still life depicting {GUIDE_TOPIC} arranged from translucent sky-blue (#0284c7) optical prisms, matte deep arctic navy (#071828) monolith blocks, and layered pure white (#ffffff) drafting sheets over cool ice-grey (#f2f6fa) stone. Crisp studio shadows, refined enterprise craft, zero text.
```

### Template 3 — Elastic Compute & Storage Spotlight (`4:3` → `public/generated/glacier-feature-<name>.webp`)
```text
Isometric precision technical render of {FEATURE_CONCEPT} showing modular pure white (#ffffff) compute nodes suspended above a cool ice-grey (#f2f6fa) storage plane linked by crisp sky-blue (#0284c7) and glacier cyan (#0ea5e9) refractive glass conduits with deep slate (#0f1d2e) anchor bases. Bright diffused lighting, zero labels or text.
```

### Template 4 — Empty State Spot Illustration (`1:1` → `public/generated/glacier-empty-<name>.webp`)
```text
Minimalist centered geometric object representing {EMPTY_CONCEPT} sculpted in cool ice-grey (#f2f6fa) and frosted white (#ffffff) beveled planes with a single crisp sky-blue (#0284c7) calibration pin on a clean white drafting field with faint #d7e3ee hairlines. Calm diffused daylight, zero text.
```

### Template 5 — Workspace / Data Domain Emblem (`1:1` → `public/generated/glacier-avatar-<name>.webp`)
```text
Precision geometric crystalline emblem symbolizing {EMBLEM_MOTIF} crafted in sky-blue (#0284c7) and glacier cyan (#0ea5e9) glass facets mounted inside a matte deep arctic navy (#071828) plate bordered by a fine #d7e3ee rim. Symmetrical minimal craft, zero letters or numbers.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/glacier-og-card.webp`)
```text
Wide enterprise technical social backdrop on cool ice-grey (#f2f6fa) featuring a crisp right-side cascade of layered pure white (#ffffff) and deep arctic navy (#071828) beveled data panels accented by clean sky-blue (#0284c7) and cyan (#0ea5e9) glass edge strips. Generous clean left negative space, zero baked-in small text.
```

---

## 5. Image Loading & CLS Discipline

- **Above the Fold**: Declare explicit `width` / `height` (or `aspect-[16/9]`), `fetchPriority="high"`, and `decoding="sync"` so `CLS === 0`.
- **Below the Fold**: Apply `loading="lazy"` and `decoding="async"`, keep `.webp` / `.avif` assets under `250 KB`, and confirm `img.complete && img.naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

# ASSETS.md — Leafdb Iconography, Procedural Diagrams & Media Protocol (v2.2.0)

## 1. Mandatory Asset Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls & Studio Nav (`12px`–`24px`)** | `@phosphor-icons/react` exclusively (`weight="regular"` default; `weight="fill"` on play/healthy/degraded glyphs; `weight="bold"` on compact chrome marks) colored via semantic CSS variables | ASCII arrows (`->`, `x`), unstyled emojis, or mixed external icon libraries |
| **Pipeline Flow & Shard Topologies** | Crisp inline `<svg>` schematics and structured DOM panels bound to `var(--surface)`, `var(--border)`, `var(--accent)`, `var(--highlight)`, and `var(--lf-code-bg)` so Dark & Light switches stay sharp | Static light-only bitmap screenshots of JSON trees or cluster charts |
| **Hero Stages, Guide Covers & Emblems** | Verified local `<img>` assets under `public/media/` (such as `/previews/leafdb-hero.webp`) or `public/generated/leafdb-*.webp` authored using the 6 palette-locked prompts below | External stock placeholder URLs, blank gray rectangles, or unstyled empty wireframe boxes |
| **SSO / Driver / Collection Marks** | Clean geometric `<svg>` marks or verified `@phosphor-icons/react` glyphs set on `var(--lf-gutter)` / `var(--lf-forest-soft)` tiles | Single plain letters (`"L"`, `"N"`) or trademarked third-party database logos |

---

## 2. `@phosphor-icons/react` Verified Standard Set & Sizing

- **Verified Icon Set**: `ArrowClockwise`, `ArrowsClockwise`, `ArrowRight`, `BookOpen`, `BracketsCurly`, `CaretDown`, `CaretRight`, `ChartLineUp`, `Check`, `CheckCircle`, `CircleDashed`, `CirclesThree`, `Clock`, `Cloud`, `Code`, `Command`, `Copy`, `Cpu`, `Cube`, `Database`, `Export`, `Faders`, `FileCode`, `FlowArrow`, `Funnel`, `GearSix`, `GitBranch`, `Globe`, `Graph`, `HardDrive`, `HardDrives`, `Key`, `Leaf`, `Lightning`, `List`, `MagnifyingGlass`, `Play`, `Plugs`, `Plus`, `Pulse`, `RocketLaunch`, `Rows`, `ShareNetwork`, `ShieldCheck`, `SlidersHorizontal`, `Sparkle`, `Stack`, `Table`, `TerminalWindow`, `Trash`, `TreeStructure`, `TreeView`, `Warning`, `WarningCircle`, `Wrench`, `X`, `XCircle`.
- **Sizing Rules**:
  - `12px` (`h-3 w-3`): Inline badge glyphs, JSON tree disclosure carets, compact toolbar indicators.
  - `14px` (`h-3.5 w-3.5`): Left rail navigation icons, stage operator tabs, pill button icons.
  - `16px` (`h-4 w-4`): Command palette search icon, topbar `Leaf` emblem, mobile drawer toggle.
  - `32px` (`h-8 w-8`): Empty-state focal icons (`opacity-60`).
- **Accessibility**: Mark decorative icons paired with visible text using `aria-hidden="true"`; icon-only buttons MUST declare `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

1. **Replica Set & Vector Index Schematics**: Render primary-to-secondary replication paths and HNSW vector graphs in inline `<svg>` (`rx="8"`, `strokeWidth="1.5"`) driven strictly by CSS variables (`var(--border)`, `var(--accent)`, `var(--highlight)`, `var(--lf-violet)`, `var(--foreground)`).
2. **Restrained Evergreen Atmospheric Canopy**: Use `.lf-canopy-stage` (`radial-gradient` spring-leaf mist at `<= 0.08` opacity in Dark mode, `<= 0.06` forest mist in Light mode) rather than heavy blurred neon blobs.
3. **Database Telemetry Sparklines**: Always consume `templates/Sparkline.tsx` mapped to `--chart-1`..`--chart-5` with `role="img"`, descriptive `aria-label`, and sibling `<table className="sr-only">`.

---

## 4. Six Palette-Locked Image Prompt Templates

Whenever a landing band, documentation guide, or console requires bespoke visual art, generate `.webp` files using these 6 Leafdb palette-locked prompts saved under `public/generated/leafdb-<slug>.webp`:

> **Shared Style Anchor**: `Architectural botanical-tech studio photography and crisp technical illustration grounded on deep evergreen-slate (#001e2b) and matte canopy slate (#062a3a) with refined dark forest (#00684a) frosted glass layers, crisp 1px evergreen joints (#133b4d), frost-mint (#f2f8f5) highlights, and a single calibrated spring-leaf (#00ed64) optical pulse line. Calm studio illumination, zero text overlays, zero watermarks, zero purple/pink neon haze.`

### Template 1 — Hero Canopy Stage Backdrop (`16:9` → `public/generated/leafdb-hero-stage.webp`)
```text
Wide architectural studio photograph of {PLATFORM_CONCEPT} composed of layered matte deep evergreen-slate (#001e2b) monolith plates and elevated slate (#062a3a) crystalline document blocks interlocked along a subtle #133b4d hairline grid, illuminated by a single razor-sharp spring-leaf (#00ed64) fiber optic thread and deep forest (#00684a) translucent glass facets. High negative space, calm studio depth, zero text.
```

### Template 2 — Engineering Guide & Vector Search Cover (`16:9` → `public/generated/leafdb-cover-<slug>.webp`)
```text
Overhead minimalist technical still life depicting {GUIDE_TOPIC} formed by precision matte evergreen-slate (#001e2b) geometric tiles, deep forest (#00684a) fluted glass prisms, and frost-mint (#f2f8f5) ceramic nodes connected by fine spring-leaf (#00ed64) alignment filaments. Soft directional studio light, razor-sharp focus, zero text.
```

### Template 3 — Aggregation & Sharding Feature Visual (`4:3` → `public/generated/leafdb-feature-<name>.webp`)
```text
Isometric architectural render of {FEATURE_CONCEPT} showing modular canopy-slate (#062a3a) data shards arranged in three balanced clusters on a deep evergreen-slate (#001e2b) floor with subtle #133b4d hairline tracks, calibrated spring-leaf (#00ed64) primary beacons, and subtle sky-cyan (#38bdf8) sync links. Clean matte surfaces, zero text or numbers.
```

### Template 4 — Empty Collection Spot Illustration (`1:1` → `public/generated/leafdb-empty-<name>.webp`)
```text
Minimalist centered geometric object representing {EMPTY_CONCEPT} crafted from nested matte deep forest (#00684a) and frost-mint (#f2f8f5) wireframe rings surrounding a single vibrant spring-leaf (#00ed64) botanical prism resting on a deep evergreen-slate (#001e2b) surface with faint #133b4d hairlines. Quiet studio light, zero text.
```

### Template 5 — Cluster / Collection Geometric Emblem (`1:1` → `public/generated/leafdb-avatar-<name>.webp`)
```text
Precision symmetrical emblem symbolizing {EMBLEM_MOTIF} sculpted in brushed spring-leaf (#00ed64) and frost-mint (#f2f8f5) facets inlaid inside a matte deep evergreen-slate (#001e2b) plate framed by a fine deep forest (#00684a) beveled rim. Clean architectural finish, zero letters or numerals.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/leafdb-og-card.webp`)
```text
Wide technical editorial social backdrop on deep evergreen-slate (#001e2b) showcasing a right-hand architectural cascade of canopy-slate (#062a3a) and deep forest (#00684a) translucent document cards framed by #133b4d hairlines and anchored by a crisp spring-leaf (#00ed64) edge light. Generous open dark negative space on the left, zero baked-in small text.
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

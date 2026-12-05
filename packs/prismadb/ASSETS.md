# ASSETS.md — Prismadb Iconography, Procedural Diagrams & Media Protocol (v2.2.0)

## 1. Mandatory Asset Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls & Navigation (`12px`–`24px`)** | `@phosphor-icons/react` exclusively (`weight="regular"` default; `weight="fill"` for primary status badges, active tabs, and play icons; `weight="bold"` for key/link indicators) styled via semantic CSS variables | ASCII arrows (`->`), emojis, or mixed icon libraries |
| **Schema Graphs & Relation Curves** | Inline `<svg>` foreign-key curves and crisp HTML model cards driven by `var(--surface)`, `var(--border)`, `var(--primary)`, `var(--highlight)`, and `.pm-drafting-grain` so Light & Dark switches stay razor-sharp | Blurry raster screenshots of database diagrams or light-only PNGs that fail in Dark mode |
| **Hero Backdrops, Guides & Avatars** | Verified local `<img>` assets under `public/media/` (such as `/previews/prismadb-hero.webp`) or `public/generated/prismadb-*.webp` produced with the 6 palette-locked prompts below | External stock placeholder URLs, unstyled gray boxes, or broken images (`naturalWidth === 0`) |
| **Connector & Auth Emblems** | Clean geometric multi-path `<svg>` emblems or verified `@phosphor-icons/react` icons seated on `var(--pm-surface-mist)` / `var(--pm-surface-indigo)` tiles | Single-letter text circles (`"P"`, `"N"`) or third-party vendor trademarks |

---

## 2. Verified `@phosphor-icons/react` Standard Set & Sizing

- **Verified Icon Set**: `ArrowRight`, `ArrowsLeftRight`, `CaretDown`, `CaretRight`, `Check`, `CheckCircle`, `CirclesThreePlus`, `Clock`, `ClockCounterClockwise`, `CloudCheck`, `Code`, `CodeBlock`, `Columns`, `Command`, `Copy`, `Database`, `Faders`, `FileCode`, `FlowArrow`, `FolderOpen`, `Funnel`, `GearSix`, `GitBranch`, `GitCommit`, `GitDiff`, `GitMerge`, `Graph`, `HardDrives`, `Key`, `Lightning`, `LinkSimple`, `List`, `MagnifyingGlass`, `Play`, `Plugs`, `PlugsConnected`, `Pulse`, `Rows`, `ShieldCheck`, `SlidersHorizontal`, `Sparkle`, `Stack`, `Table`, `TerminalWindow`, `TreeStructure`, `Warning`, `WarningCircle`, `X`, `XCircle`.
- **Sizing Rules**:
  - `12px` (`h-3 w-3`): Status pill glyphs, `@id` key badges, FK link markers, compact action buttons.
  - `14px` (`h-3.5 w-3.5`): Header search/branch icons, copy buttons, inline toolbar triggers.
  - `16px` (`h-4 w-4`): Sidebar navigation icons, model card headers, mobile menu toggle, command palette search.
  - `32px` (`h-8 w-8`): Empty-state centered focal marks (`opacity-60`).
- **Accessibility**: Attach `aria-hidden="true"` to all decorative icons beside text labels; every icon-only `<button>` MUST carry an explicit `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

1. **Foreign-Key Relation Curves**: Draw model-to-model connectors using cubic Bezier `<path d="M ... C ...">` elements with `strokeWidth="2.25"` on selected relations and `strokeWidth="1.5"` (`strokeOpacity="0.32"`) on passive edges, styled exclusively with `var(--primary)` (teal) and `var(--highlight)` (indigo) and animated via `.pm-edge-trace`.
2. **Drafting Grain Texture**: Use the pure-CSS `.pm-drafting-grain` radial dot grid (`20px` cadence, `var(--pm-grain-dot)`) rather than heavy bitmap noise tiles so retina scaling stays crisp at zero extra network weight.
3. **Telemetry Sparklines**: Always render inline latency, pool hit, and migration trend lines through `templates/Sparkline.tsx` mapped to `--chart-1..5` with `role="img"`, descriptive `aria-label`, and a visually hidden `<table className="sr-only">` data summary for complex multi-series charts.

---

## 4. Six Palette-Locked Image Prompt Templates

Whenever an ORM marketing page, changelog entry, or engineering guide requires bespoke editorial imagery, generate `.webp` assets using these 6 palette-locked prompt templates and store them under `public/generated/prismadb-<slug>.webp`:

> **Shared Style Anchor**: `Minimalist architectural studio photography and technical glass-and-paper composition anchored on soft cool paper (#f9fafb) and crisp pure white (#ffffff) matte drafting cards with subtle #e5e7eb hairline edges, near-black (#111827) anodized precision blocks, and restrained accents of deep studio teal (#0f766e) and clean indigo (#4f46e5) optical glass pins. Soft diffused daylight, high negative space, zero text overlays, zero watermarks, zero purple/pink neon glow.`

### Template 1 — Hero Drafting Stage Backdrop (`16:9` → `public/generated/prismadb-hero-stage.webp`)
```text
Wide minimalist architectural studio composition depicting {HERO_CONCEPT} built from layered matte white (#ffffff) drafting cards resting over a fine cool paper-grain plane (#f9fafb), anchored by a smooth near-black (#111827) chamfered aluminum bar and translucent deep teal (#0f766e) and indigo (#4f46e5) refractive glass connectors. Soft north-facing daylight, crisp subtle shadows, generous negative space, zero text.
```

### Template 2 — Release & Migration Engineering Guide Cover (`16:9` → `public/generated/prismadb-guide-<slug>.webp`)
```text
Overhead architectural flat-lay illustrating {GUIDE_TOPIC} arranged with precision white (#ffffff) index cards on a light cool drafting mat (#f9fafb), separated by delicate #e5e7eb seams and linked by slender deep teal (#0f766e) and indigo (#4f46e5) glass bridge rods beside a matte near-black (#111827) calibration block. Crisp diffused studio light, zero text or numbers.
```

### Template 3 — Connection Accelerator Feature Spotlight (`4:3` → `public/generated/prismadb-feature-<name>.webp`)
```text
Isometric technical product sculpture representing {FEATURE_CONCEPT} composed of stacked white (#ffffff) ceramic modules with rounded 12px edges over a cool pale drafting grid (#f9fafb), connected by twin optical conduits in deep teal (#0f766e) and indigo (#4f46e5) converging into a matte near-black (#111827) core hub. Clean natural shadows, zero embedded text.
```

### Template 4 — Empty State Spot Illustration (`1:1` → `public/generated/prismadb-empty-<name>.webp`)
```text
Centered minimalist architectural still life representing {EMPTY_CONCEPT} crafted from crisp matte white (#ffffff) folded paper geometry and a single delicate translucent teal (#0f766e) glass cylinder resting on a clean #f9fafb paper sheet with faint hairline grid dots. Calm diffused daylight, serene whitespace, zero text.
```

### Template 5 — Workspace / Cluster Avatar Emblem (`1:1` → `public/generated/prismadb-avatar-<name>.webp`)
```text
Balanced geometric glass-and-ceramic emblem symbolizing {EMBLEM_MOTIF} constructed from interlocking deep teal (#0f766e) and indigo (#4f46e5) beveled facets inlaid inside a smooth near-black (#111827) rounded tile bordered by crisp white (#ffffff). Clean studio reflection, zero letters or trademarks.
```

### Template 6 — OpenGraph Social Share Card (`1200x630` → `public/generated/prismadb-og-card.webp`)
```text
Wide editorial technical backdrop on subtle cool drafting paper (#f9fafb) featuring a graceful right-hand arrangement of stacked matte white (#ffffff) rounded schema plates bordered by #e5e7eb hairlines, linked by refined deep teal (#0f766e) and indigo (#4f46e5) glass bridges next to a matte near-black (#111827) accent bar. Generous clean left space, zero baked-in small text.
```

---

## 5. Image Loading & CLS Discipline

- **Above the Fold**: Declare explicit `width` and `height` (or `aspect-[16/9]`), `fetchPriority="high"`, and `decoding="sync"` so Cumulative Layout Shift stays `0`.
- **Below the Fold**: Apply `loading="lazy"` and `decoding="async"`, compress `.webp` / `.avif` assets below `250 KB`, and verify `img.complete && img.naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

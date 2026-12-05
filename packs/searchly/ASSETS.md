# ASSETS.md — Searchly Visual Media, Iconography & Prompt Protocol (v2.2.0)

## 1. Mandatory Asset & Icon Enforcement Table

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Navigation, Facets, Gauges & Alerts (`12px`–`24px`)** | Exclusively `@phosphor-icons/react` bound to semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--highlight)`) | Raw ASCII substitutes (`->`, `[x]`, `*`), unstyled emoji, or mixed icon packs |
| **Interactive Search Playgrounds, Ranking Tuners & Latency Charts** | Live DOM/SVG components (`<InstantSearchPlayground />`, `<RelevanceRankingPanel />`, `<LatencyGaugeCard />`, `<Sparkline />`) | Static raster screenshots masquerading as interactive consoles |
| **Hero Stages, Global Edge Maps, Spotlights & OG Cards** | Verified local images in `public/media/` or `public/generated/`, procedural crisp inline `<svg>` / `<canvas>` telemetry art, or generated via the 6 palette-locked prompts below | External stock placeholder URLs, empty gray placeholder blocks, blurry rainbow blobs |
| **OAuth / SSO / Brand Marks** | Clean `Space Grotesk` typographic wordmarks or crisp `currentColor` multi-path `<svg>` emblems | Single-letter text circles (`"G"`, `"S"`) or third-party vendor logos |

---

## 2. `@phosphor-icons/react` Rules & Recommended Exports

Import icons strictly from `@phosphor-icons/react` with consistent visual weights (`weight="regular"` for structural nav and secondary labels, `weight="bold"` for search triggers and compact controls, `weight="fill"` for active status pips and primary indicators):

- **Search & Discovery**: `MagnifyingGlass`, `Sparkle`, `Funnel`, `SlidersHorizontal`, `Tag`, `Code`
- **Telemetry & Performance**: `Lightning`, `Gauge`, `ChartLineUp`, `ChartBar`, `ArrowsClockwise`, `Clock`
- **Cluster & Governance**: `Database`, `Stack`, `Globe`, `Key`, `ShieldCheck`, `GearSix`, `TerminalWindow`
- **State & Actions**: `CheckCircle`, `WarningCircle`, `Warning`, `XCircle`, `Check`, `Copy`, `ArrowUp`, `ArrowDown`, `List`, `X`

Always set `aria-hidden="true"` on decorative icons inside labeled buttons and links.

---

## 3. Procedural SVG & Canvas Telemetry Guidelines

When rendering dotted global edge-node maps, vector embedding scatter plots, or sub-10ms latency distributions without external rasters:
- **Color Locking**: Read live theme colors via `getComputedStyle(el).getPropertyValue("--sr-bg")` / `"--highlight"` / `"--accent"` on canvas mounts (and re-read on theme change), or bind inline `<svg>` fills directly to `var(--accent)`, `var(--highlight)`, and `var(--border)`.
- **Performance**: Cap canvas pixel ratio at `Math.min(window.devicePixelRatio, 2)`, pause `requestAnimationFrame` loops when `[data-offscreen="true"]` or `document.hidden === true`, and render a single crisp static frame when `prefers-reduced-motion: reduce` is active.
- **Accessibility**: Add `role="img"` + descriptive `aria-label` on informative SVGs/canvases, or `aria-hidden="true"` on purely decorative stage textures.

---

## 4. Six Palette-Locked Image Prompt Templates

Every generated visual MUST preserve Searchly's midnight-navy and electric-blue palette and strictly exclude third-party trademarks, garbled text, purple/pink neon slop, or stock watermarks:

> **Shared Palette Anchor**: `Deep midnight-navy (#0a1026) architectural developer platform aesthetic with stepped navy (#131c3d) precision geometric planes, luminous electric blue (#2563eb / #3b82f6) optical accent edges, crisp cyan (#38bdf8) telemetry pinpoints, subtle fine grain, generous dark negative space, zero watermarks, zero illegible text, no purple or fuchsia gradients.`

### Template 1 — Hero Global Edge Network Backdrop (`16:9` -> `public/generated/searchly-hero-stage.webp`)
```text
Minimalist deep midnight-navy (#0a1026) wide architectural backdrop featuring a finely dotted global latitude-longitude telemetry sphere on the right illuminated by crisp cyan (#38bdf8) edge routing nodes and soft electric-blue (#2563eb) atmospheric glow. Wide uncluttered midnight-navy negative space on the left for bold typography, razor-sharp technical precision, zero text overlays.
```

### Template 2 — Hybrid Vector Feature Spotlight (`4:3` -> `public/generated/searchly-feature-hybrid.webp`)
```text
Precision isometric product composition showing {FEATURE_CONCEPT} as layered stepped midnight-navy (#131c3d) glass-matte index cards connected by crisp electric-blue (#3b82f6) and cyan (#38bdf8) laser signal filaments over a deep #0a1026 studio ground. Subtle hairline borders, clean lighting, zero clutter, zero text.
```

### Template 3 — Engineering Release / Changelog Cover (`16:9` -> `public/generated/searchly-release-<slug>.webp`)
```text
Minimalist dark midnight-navy (#0a1026) editorial technology cover depicting {TOPIC_VISUAL} as sculpted matte navy geometric slabs sliced by one sharp electric-blue (#2563eb) and cyan (#38bdf8) light beam. Balanced architectural composition, crisp depth, zero embedded text.
```

### Template 4 — Empty Index Spot Illustration (`1:1` -> `public/generated/searchly-empty-<name>.webp`)
```text
Quiet studio object study of {EMPTY_CONCEPT} constructed from matte midnight-navy (#131c3d) anodized prisms with a hairline electric-blue (#3b82f6) bevel and one soft cyan (#38bdf8) locator dot centered over a #0a1026 backdrop. Calm generous margin, zero text.
```

### Template 5 — Index / Workspace Emblem (`1:1` -> `public/generated/searchly-emblem-<name>.webp`)
```text
Rounded tile matte midnight-navy (#131c3d) developer emblem featuring a geometric luminous electric-blue (#2563eb) and cyan (#38bdf8) {MOTIF} lit cleanly from above on a #0a1026 studio background. High-contrast technical silhouette, zero text.
```

### Template 6 — OpenGraph Social Card (`1200x630` -> `public/generated/searchly-og-card.webp`)
```text
Widescreen midnight-navy (#0a1026) developer platform social preview graphic showing a clean geometric silhouette of glowing cyan (#38bdf8) latency waveform bars and electric-blue (#2563eb) index shards framed on the right, with deep clean midnight negative space on the left. Crisp contrast, zero baked-in small text.
```

---

## 5. Core Web Vitals & Media Delivery Rules

- Supply explicit `width` and `height` (or CSS `aspect-*`) on every `<img>` to hold Cumulative Layout Shift at `0`.
- Apply `fetchPriority="high"` exclusively to the primary above-the-fold hero visual; set `loading="lazy"` and `decoding="async"` on all below-the-fold images.
- Verify every rendered `<img>` loads with `complete === true && naturalWidth > 0` and includes a meaningful `alt` description (or `alt=""` if purely decorative).
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

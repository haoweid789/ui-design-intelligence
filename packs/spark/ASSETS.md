# ASSETS.md — Spark Media, Procedural Schematics & Icon Protocol (v2.2.0)

## 1. Non-Negotiable Media & Icon Matrix

| Slot Type | Required Implementation | Explicitly Forbidden |
| :--- | :--- | :--- |
| **UI Icons & Controls (`12px`–`24px`)** | Exclusively `@phosphor-icons/react` (`weight="regular"` default, `weight="fill"` for dense check indicators, `weight="bold"` for `14px` brand lightning emblem), tinted with semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--sp-violet-text)`) | Mixing multiple icon packs, raw unicode arrows (`->`, `x`), or plain text letters masquerading as logos |
| **Module Dependency Graphs, HMR Bars & Sparklines** | Crisp procedural `<svg>` or semantic HTML/CSS (`HmrBenchmarkPanel.tsx`, `Sparkline.tsx`) consuming `var(--chart-1..5)` and `var(--border)` so Dark ↔ Editorial Paper Light mode switches instantaneously at retina sharpness | Rasterized screenshots of charts or fixed dark-only PNG diagrams |
| **Hero Visuals, Feature Media Panels & OpenGraph Cards** | Verified local `.webp` / `.avif` imagery under `public/media/` or `public/generated/spark-*.webp` (generated via the 6 palette-locked prompts below) with `complete && naturalWidth > 0` | External stock placeholder URLs, hotlinked third-party brand images, or bare empty placeholder rectangles |
| **Ecosystem / Partner Monograms** | Monochrome currentColor inline `<svg>` marks adapting cleanly via `text-[var(--muted-foreground)]` in both Dark and Light modes | Hardcoded white-only PNGs that disappear in Editorial Paper Light mode |

---

## 2. Procedural SVG & Canvas Schematic Guidelines

When illustrating compiler pipelines, AST transforms, or module graphs inside `.sp-ruled-cell` feature panels:
1. **Zero Hardcoded Hexes**: Reference `var(--border)`, `var(--sp-mint)`, `var(--sp-violet)`, `var(--foreground)`, and `var(--muted-foreground)` inside SVG attributes (`stroke`, `fill`) so diagrams invert automatically in Editorial Paper Light mode.
2. **Hairline Precision**: Use `strokeWidth="1"` for orthogonal grid rails, `strokeWidth="1.5"`–`1.75"` for active module dependency paths, and `4px`–`6px` nodes aligned to an `8px` coordinate grid.
3. **Accessibility**: Decorative schematics carry `aria-hidden="true"`. Meaningful graphs and sparklines set `role="img"` with a concise `aria-label` summarizing the displayed trend or topology.
4. **Canvas Offscreen Pause**: If an interactive module graph uses `<canvas>`, pause `requestAnimationFrame` whenever `IntersectionObserver` reports offscreen or `prefers-reduced-motion: reduce` is active.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

Every bespoke raster visual generated for `spark` MUST lock to this shared aesthetic anchor:

> **Shared Style Anchor**: `Architectural dark developer-tool hardware studio render. Strictly constrained palette: deep charcoal-obsidian ground (#101116), matte slate structural planes (#181a22), crisp 1px translucent hairline grid lines (#f3f4f8 at 10% opacity), luminous mint-emerald laser signal highlights (#34d399), and diagonal electric-violet optical glass refraction (#8b5cf6). Minimalist geometric precision, subtle photographic film grain, zero embedded text, zero watermarks, zero generic rainbow gradients.`

### Template 1 — Hero Architectural Prism Stage (`16:9` → `public/generated/spark-hero-stage.webp`)
```text
Isometric dark glass optical prism suspended above a hairline-ruled obsidian plane (#101116) divided into matte #181a22 cells with fine intersection ticks. A crisp mint-emerald (#34d399) light beam enters from the left and splits through an electric-violet (#8b5cf6) crystalline core into clean parallel rays. Subtle studio grain, generous dark perimeter for headline framing, zero text.
```

### Template 2 — Feature Cell Visual Backdrop (`16:9` → `public/generated/spark-feature-hmr.webp`)
```text
Close-up architectural composition of layered matte charcoal wafers (#181a22) stacked on an orthogonal #101116 grid, illuminated along razor-thin 1px edges by electric-violet (#8b5cf6) and mint-emerald (#34d399) optical pulses conveying sub-millisecond hot module replacement. Crisp macro studio lighting, tactile film grain, zero text or UI screenshots.
```

### Template 3 — Editorial Docs Release Cover (`16:9` → `public/generated/spark-docs-release.webp`)
```text
Clean minimalist editorial illustration of interlocking geometric module blocks arranged in an orderly dependency lattice over warm off-white archival paper (#fafaf8) with fine graphite drafting lines (#16181d), deep emerald (#059669) primary node accents, and deep violet (#6d28d9) signal links. Print-manual precision, calm negative space, zero text.
```

### Template 4 — Module Registry Empty State Spot (`1:1` → `public/generated/spark-empty-modules.webp`)
```text
Minimalist single translucent dark-glass cube wireframe (#181a22) resting centered on a flat #101116 hairline coordinate grid with a faint mint-emerald (#34d399) vertex dot and soft electric-violet (#8b5cf6) rim reflection. Ultra-quiet centered studio composition, zero text.
```

### Template 5 — Maintainer / Team Abstract Avatar (`1:1` → `public/generated/spark-avatar-emblem.webp`)
```text
Symmetric geometric compiler emblem crafted from brushed anodized graphite (#181a22), a subtle mint-emerald (#34d399) chamfered facet, and an electric-violet (#8b5cf6) core line, centered on a #101116 1:1 frame with a 1px crisp border. Vector-sharp industrial mark, zero letters or text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` → `public/generated/spark-og-card.webp`)
```text
Wide dark ruled-grid composition on #101116 charcoal with 1px hairline columns and subtle crosshair ticks, featuring a diagonal electric-violet (#8b5cf6) light-streaked glass prism on the right emitting a crisp mint-emerald (#34d399) horizon line. High contrast, refined photographic grain, zero baked-in text.
```

---

## 4. Core Web Vitals & Delivery Checklist

- **Above-the-Fold Hero Assets**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or `aspect-[16/9]`) for zero Cumulative Layout Shift (`CLS === 0`).
- **Below-the-Fold Media**: Set `loading="lazy"` and `decoding="async"` inside aspect-locked containers.
- **File Budget**: Keep compressed `.webp` / `.avif` renders under `220 KB` and verify `0` HTTP 404 responses before shipping.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

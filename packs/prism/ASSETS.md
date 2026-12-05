# ASSETS.md — Prism — Product Analytics Iconography, Procedural Visuals & Media Prompts (v2.2.0)

## 1. Iconography Policy (`@phosphor-icons/react` Exclusive)

All UI icons across Prism templates, navigation rails, toolbars, chart legends, and badges MUST come exclusively from `@phosphor-icons/react`.

- **Default Weight**: `weight="regular"` at `16px` (`h-4 w-4`) for navigation/buttons and `14px` (`h-3.5 w-3.5`) for compact table controls and filter chips.
- **Active / Semantic Fill Weight**: Use `weight="fill"` strictly for solid status icons inside `<StatusBadge />` (`CheckCircle`, `Warning`) and active favorites.
- **Accessibility**: Decorative icons paired with visible labels MUST include `aria-hidden="true"`. Icon-only buttons MUST set an explicit `aria-label`.
- **Verified Core Icon Set**:
  - Navigation & Studio: `ChartBar`, `Funnel`, `Pulse`, `Gauge`, `TerminalWindow`, `Code`, `BookOpen`, `SlidersHorizontal`, `Command`, `MagnifyingGlass`, `FolderSimple`, `GitBranch`, `FileCode`, `Users`, `Globe`, `LockSimple`, `Calendar`
  - Actions & Controls: `ArrowRight`, `CaretDown`, `Plus`, `Minus`, `X`, `Check`, `Copy`, `ArrowsClockwise`, `Play`, `Pause`, `Moon`, `Sun`, `Lightning`, `Sparkle`
  - Telemetry & Status: `TrendUp`, `TrendDown`, `CheckCircle`, `Warning`, `ShieldCheck`, `Star`

---

## 2. Procedural SVG & Canvas Visual Rules

Prefer live DOM data components and crisp inline SVG charts (`ConversionFunnelChart.tsx`, `RetentionCohortMatrix.tsx`, `Sparkline.tsx`) over raster screenshots for all analytics visualizations:

1. **Token-Bound SVG Styling**: Bind `stroke`, `fill`, and grid lines to CSS variables (`var(--chart-1)`..`var(--chart-5)`, `var(--chart-grid)`, `var(--chart-axis)`) so Light/Dark switches repaint instantly with zero JS re-rendering.
2. **Sharp Geometric Grid Patterns**: When rendering hero background spec grids or subtle telemetry motifs, draw fine `1px` SVG pattern lines at `var(--pr-hairline)` rather than noisy raster textures.
3. **Zero Placeholder Media**: Never reference third-party stock placeholder domains or render empty gray rectangles labeled with generic placeholder copy. Every visual slot MUST render either a live analytical component, a procedural SVG diagram, or a verified local asset with explicit `width`/`height` and descriptive `alt` text.

---

## 3. Palette-Locked Image Generation Prompts (6 Production Templates)

When marketing pages, changelog headers, or editorial case studies require bespoke raster artwork, generate images locked to the Prism color palette (`#fbfbfd` ivory sheet, `#181826` deep indigo, `#7856ff` electric violet, `#ff6b57` warm coral, `#10b981` emerald) and store outputs as optimized local `.webp` assets:

### Prompt 1 — Hero Prismatic Spec-Sheet Sculpture (`16:9`)
> Minimalist architectural 3D glass prism resting on a pale ivory-cool matte studio sheet (`#fbfbfd`) engraved with subtle hairline grid lines (`#e5e5ef`), refracting crisp volumetric beams of electric violet (`#7856ff`) and warm coral (`#ff6b57`) light onto the plane, ultra-clean editorial lighting, zero text, zero logos, photorealistic industrial design render.

### Prompt 2 — Dark Indigo Telemetry Chapter Backdrop (`16:9`)
> Abstract isometric layers of translucent frosted indigo glass planes (`#16132c`) arranged like stepped conversion strata, illuminated along razor-thin edges by electric violet (`#9175ff`) and subtle emerald (`#34d399`) light threads, deep matte background (`#0e0e16`), precision technical aesthetic, zero text or letters.

### Prompt 3 — Cohort Retention Ceramic Tiles (`4:3`)
> Overhead studio still life of precision matte ceramic squares arranged in a tidy stepped diagonal grid on pale cool-ivory paper (`#fbfbfd`), transitioning smoothly from pale lavender (`#e7e2ff`) to deep electric violet (`#5d3ce6`), crisp soft directional daylight shadows, clean geometric minimalism, zero text.

### Prompt 4 — Experimentation Split Balance Object (`4:3`)
> Studio macro render of two precision anodized aluminum blocks—one luminous violet (`#7856ff`) and one warm coral (`#ff6b57`)—aligned on a hairline-ruled porcelain surface (`#fbfbfd`) with subtle brushed metallic reflections, sharp focus, modern product design photography, zero text or watermarks.

### Prompt 5 — Analyst Editorial Portrait Duotone (`1:1`)
> Editorial portrait photography of a product data scientist working beside a bright modern architectural window, subtle refined cool-indigo and soft violet tonal grading (`#181826` shadows, `#ede8ff` highlights), clean neutral background, authentic candid expression, sharp optical depth of field.

### Prompt 6 — Real-Time Event Pipeline Optical Ribbons (`21:9`)
> Wide panoramic abstract studio illustration of parallel translucent fiber-optic ribbons curving horizontally over a dark obsidian-indigo field (`#0e0e16`), carrying disciplined pulses of violet (`#9175ff`), coral (`#ff8573`), and emerald (`#34d399`) light, minimalist data architecture aesthetic, zero text.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

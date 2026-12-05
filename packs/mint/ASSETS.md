# Mint — Developer Docs — Media, Icon & Visual Asset Specification (`v2.2.0`)

Mint uses crisp vector iconography, architectural drafting patterns, and palette-locked technical illustrations. Never ship external placeholder domains, bare text boxes, or noisy photographic stock art inside developer documentation.

---

## 1. Icon Library Policy (`@phosphor-icons/react`)

Every icon across navigation, code headers, callouts, command palettes, and telemetry cards MUST come from **`@phosphor-icons/react`**.

| Context | Size (`px` / Tailwind) | Weight | Approved Verified Exports |
| :--- | :--- | :--- | :--- |
| **Topbar & Sidebar Chrome** | `16px` (`h-4 w-4`) | `regular` (active mark `bold`) | `BookOpen`, `SlidersHorizontal`, `MagnifyingGlass`, `Moon`, `Sun`, `X`, `CaretDown`, `Command` |
| **Code & Playground Actions** | `12px–14px` (`h-3 w-3`, `h-3.5 w-3.5`) | `regular` (confirm `bold`, play `fill`) | `Copy`, `Check`, `Play`, `ArrowsClockwise`, `TerminalWindow`, `Code`, `FileCode`, `LockSimple` |
| **Callouts & Status Pills** | `12px–16px` (`h-3 w-3`, `h-4 w-4`) | `fill` or `bold` | `CheckCircle`, `Sparkle`, `Lightning`, `Warning`, `Pulse`, `ShieldCheck` |
| **Navigation & Diagrams** | `14px–16px` (`h-4 w-4`) | `regular` | `ArrowRight`, `GitBranch`, `FolderSimple`, `Globe`, `Compass`, `RocketLaunch`, `Gauge`, `Funnel` |

- Always apply `aria-hidden="true"` to decorative icons paired with visible text labels.
- Icon-only buttons (`Toggle theme`, `Collapse sidebar`, `Close dialog`) MUST provide an explicit `aria-label`.

---

## 2. Procedural SVG & CSS Drafting Surface Rules

Prefer lightweight procedural patterns and vector telemetry over raster bitmaps for architectural UI surfaces:

1. **Drafting Dot Matrix (`.mt-drafting-stage`)**: Render technical preview wells using CSS `background-image: var(--mt-dot-grid)` (`1px` dots on a `16px × 16px` grid over `var(--surface)`) so the texture scales cleanly at `1x`, `2x`, and `3x` DPR and automatically flips between Light and Dark themes.
2. **Inline Vector Sparklines (`templates/Sparkline.tsx`)**: Draw API latency and throughput series with `viewBox="0 0 160 36"`, `stroke="var(--chart-1)"`, `strokeWidth="1.75"`, and `fillOpacity="0.14"` area polygons—zero external charting bundles required for compact metric cards.
3. **DOM-First Request Traces & Architecture Flows**: Never draw API pipelines, gateway hops, or node cards as flat `<svg><rect><text>` boxes. Build request traces and topology cards as real HTML/DOM `<button>` stages (`>= 11px` mono metrics, `>= 12.5px` semibold titles) with dedicated CSS gutter connectors, proportional emerald/slate waterfall timing bars over ruler ticks, upstream/downstream relation highlighting, and flush hairline header/check strips referencing `var(--border)`, `var(--mt-emerald)`, and `var(--mt-sky)` so every label stays selectable, accessible, and Light/Dark theme-reactive.
4. **Zero Fake Single-Letter Marks**: Never use crude single-letter circles as product logos—pair a `28px × 28px` tinted square frame (`var(--accent-wash)` + `var(--success-border)`) with a verified Phosphor emblem (`BookOpen` or `TerminalWindow`).

---

## 3. Palette-Locked Image Generation Prompts (6 Production Templates)

When generating raster hero plates, guide covers, or OpenAPI showcase banners (`16:9` or `4:3`, saved as local `.webp` assets in `public/media/`), enforce Mint's exact palette (`#ffffff`, `#f8faf9`, `#e4ebe8`, `#11181c`, `#0d9373`, `#0284c7` for light; `#0b1110`, `#121c1a`, `#eef5f2`, `#2dd4a8`, `#38bdf8` for dark) and avoid any third-party logos or garbled AI text.

### Prompt 1 — Portal Hero Drafting Architecture Plate (Light, `16:9`)
> Minimalist isometric architectural drafting illustration of a modular REST API pipeline on a pure white `#ffffff` sheet ruled with ultra-faint `#e4ebe8` blueprint grid lines. Crisp `#11181c` technical linework showing translucent `#f8faf9` glass cards connected by a single `#0d9373` leaf-emerald data conduit and subtle `#0284c7` sky waypoint nodes. Flat studio lighting, vector-clean orthographic geometry, zero text, zero brand logos, high precision editorial aesthetic.

### Prompt 2 — Webhook Event Fan-Out Topology (Dark, `16:9`)
> Clean technical diagram illustration on a deep pine-slate `#0b1110` drafting canvas with faint dot-grid texture. Three stacked `#121c1a` matte slate server modules emitting thin glowing `#2dd4a8` emerald and `#38bdf8` sky fiber-optic traces toward edge receiver nodes. Subtle rim highlights, zero text, zero clutter, razor-sharp architectural clarity.

### Prompt 3 — SDK Multi-Language Compiler Prism (Light, `4:3`)
> Editorial still-life 3D render of four matte ceramic geometric blocks in `#f8faf9` and `#eef5f2` arranged in strict orthogonal alignment on a `#ffffff` studio cyclorama, bisected by a crisp translucent `#0d9373` emerald acrylic ruler and a small `#0284c7` glass prism casting soft neutral shadows. Clean industrial design photography, zero text, zero logos.

### Prompt 4 — Cryptographic Signing & Auth Vault Plate (Light, `4:3`)
> Minimalist architectural line-and-surface illustration of concentric interlocking shields and key-ring geometry rendered in `#11181c` hairline ink over a `#f8faf9` drafting pad with `#e4ebe8` construction ticks, highlighted by a single `#0d9373` emerald verification seal. Calm technical handbook aesthetic, zero words, zero letters.

### Prompt 5 — Global Edge Latency Mesh Banner (Dark, `16:9`)
> Abstract orthographic telemetry map rendered on `#0b1110` pine-charcoal background with fine `#1c2b28` latitude/longitude drafting rules and luminous `#2dd4a8` emerald and `#38bdf8` sky latency arcs connecting understated geometric node beacons. High-contrast minimalist data aesthetic, zero labels, zero clutter.

### Prompt 6 — OpenAPI Schema Tree Visualization (Light, `4:3`)
> Precision flat-lay blueprint illustration of nested rectangular schema modules on a `#ffffff` drafting board with `#e4ebe8` hairline dividers, `#f8faf9` shaded nested trays, `#0284c7` sky connector pins, and `#0d9373` emerald active rail indicators along the left edge. Swiss technical drafting precision, zero text, zero watermarks.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

# ASSETS.md — Harbor — Container Platform (v2.2.0)

Harbor relies on verified vector iconography (`@phosphor-icons/react`), procedural geometric SVG diagrams, and palette-locked technical renders. External stock placeholder URLs and bare placeholder boxes are strictly forbidden.

---

## 1. Exclusive `@phosphor-icons/react` Rules

Use `@phosphor-icons/react` exclusively across all UI chrome, container status indicators, CLI panels, and marketing sections. Standard stroke weight is `weight="regular"` (`16px` in dense tables/chips, `18px–20px` in nav/buttons, `24px` in empty states); reserve `weight="fill"` strictly for compact `12px` status badges (`CheckCircle`, `XCircle`).

### Verified Harbor Icon Map
| Domain Concept | Verified Phosphor Export | Default Size | Weight |
| :--- | :--- | :--- | :--- |
| Container / Pod | `Cube` | `16px` / `20px` | `regular` |
| OCI Image Layers / Stack | `Stack` | `16px` / `18px` | `regular` |
| OCI Artifact / Package | `Package` | `16px` / `20px` | `regular` |
| Terminal / CLI Panel | `TerminalWindow` / `Terminal` | `16px` / `18px` | `regular` |
| Build Cache / Storage Volume | `HardDrives` | `16px` / `18px` | `regular` |
| Cache Gauge / Performance | `Gauge` | `16px` / `18px` | `regular` |
| Compute / CPU / Engine | `Cpu` | `16px` | `regular` |
| Bridge Network / Ports | `Network` / `PlugsConnected` | `16px` | `regular` |
| Start / Stop / Restart | `Play` / `Stop` / `ArrowsClockwise` | `14px` / `16px` | `regular` |
| Copy CLI / Copy Confirmed | `Copy` / `Check` | `14px` / `16px` | `regular` |
| Status: Healthy / Exited / Warn | `CheckCircle` / `XCircle` / `Warning` | `12px` / `14px` | `fill` / `regular` |
| Status: Paused / Pending | `Pause` / `Clock` / `CircleDashed` | `12px` / `14px` | `regular` |
| Command Search / Shortcuts | `MagnifyingGlass` / `Command` | `16px` | `regular` |
| Signed Attestation / Security | `ShieldCheck` / `Lock` | `16px` | `regular` |
| Registry / Cloud Push & Pull | `CloudArrowUp` / `CloudArrowDown` | `16px` | `regular` |
| Settings / Sliders / Docs | `GearSix` / `SlidersHorizontal` / `BookOpen` | `16px` | `regular` |

Always mark decorative icons with `aria-hidden="true"` when accompanied by visible text, and provide `aria-label` on icon-only triggers.

---

## 2. Procedural SVG & DOM Technical Diagrams

Prefer live semantic DOM + inline SVG over static screenshots for container architecture illustrations:
- **OCI Layer Stack Diagrams**: Render proportional horizontal bars bound to `var(--chart-1..4)` with `1px solid var(--border)` rules and `.hb-layer-bar` compositor fills.
- **Hairline Technical Grids**: Use subtle `1px` CSS background grids (`rgba(20, 25, 35, 0.05)` on `#faf9f7` light heroes, `rgba(241, 245, 249, 0.06)` on `#141923` charcoal heroes) rather than noisy raster textures.
- **Multi-Series Telemetry Sparklines**: Use `<Sparkline />` with `<title>`, `role="img"`, and distinct dash arrays alongside `--chart-1..5`.

---

## 3. Six Palette-Locked Visual Asset Prompts

When generating raster editorial artwork (blog headers at `2:1` with `8px` radius, hero backdrops, or product documentation covers), enforce Harbor's exact palette (`#faf9f7` warm off-white, `#141923` charcoal, `#1d63ed` engineering blue, `#0f172a` deep slate) and clean physical studio lighting:

1. **Hero Isolation Backdrop (`/previews/harbor-hero.webp`)**:
   > Minimalist architectural 3D render of translucent matte-charcoal (`#141923`) and anodized aluminum modular shipping blocks arranged in an exact isometric grid over a dark slate studio plane (`#0f172a`), illuminated by a single precision engineering-blue (`#1d63ed`) optical seam line, crisp orthographic framing, zero text, zero logos, subtle micro-grain.
2. **OCI Layer Stack Editorial Cover (`2:1`)**:
   > Clean editorial studio photograph of precision-machined frosted glass slabs and warm alabaster ceramic plates (`#faf9f7`) stacked vertically with thin cobalt-blue (`#1d63ed`) anodized aluminum spacers between layers, soft directional architectural daylight, warm oat studio backdrop (`#f3f1ec`), razor-sharp edges, no text or watermarks.
3. **Remote Build Cache Architecture Visual (`2:1`)**:
   > Precision technical 3D illustration of interlocking dark graphite (`#141923`) heat-sink fins channeling luminous cobalt-blue (`#1d63ed`) and emerald (`#047857`) fiber-optic filaments into a compact modular cube, warm off-white background (`#faf9f7`), ultra-clean industrial design aesthetic, zero typography.
4. **Multi-Arch Engine Cutaway (`1:1`)**:
   > Isometric cutaway render of a matte-charcoal (`#141923`) developer workstation compute node showing twin symmetrical silicon blocks labeled only by geometric brass and engineering-blue (`#1d63ed`) accent grooves, resting on a warm stone (`#f3f1ec`) drafting mat, studio lighting, photoreal industrial craft.
5. **Signed Supply Chain Attestation Card (`2:1`)**:
   > Minimalist still life of a machined deep-slate (`#0f172a`) steel seal resting on stacked warm off-white (`#faf9f7`) architectural specification sheets with a subtle cobalt-blue (`#1d63ed`) woven ribbon marker, crisp studio shadows, editorial tech publication photography, no words.
6. **Compose Mesh Network Diagram Visual (`16:9`)**:
   > Abstract architectural visualization of five clean white (`#ffffff`) and charcoal (`#141923`) geometric prisms suspended over a fine hairline drafting grid (`#faf9f7`), connected by hairline cobalt-blue (`#1d63ed`) bridges at right angles, subtle depth of field, zero neon glow, zero text.

---

## 4. Media Integrity Requirements

- Every rendered `<img>` MUST specify explicit `width`, `height` (or `aspect-[2/1]`), meaningful `alt` text (or `alt=""` if purely decorative), and load from a verified local/project asset path (`complete === true && naturalWidth > 0`).
- Never reference external stock placeholder URLs or unstyled gray box placeholders anywhere in code or docs.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

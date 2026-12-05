# ASSETS.md — Modelhub — Open ML Registry Iconography & Media Policy (v2.2.0)

## 1. Icon Library Mandate (`@phosphor-icons/react`)

All Modelhub navigation bars, filter chips, repository rows, inference controls, hardware tables, and status pills import icons exclusively from **`@phosphor-icons/react`**.

- **Default Weight**: `weight="regular"` at `14px`–`16px` inside compact repository rows, sidebar filter groups, and CLI snippet bars; `18px`–`20px` in top navigation and page headers.
- **Emphasis Weight**: `weight="fill"` or `weight="bold"` strictly for verified checksum icons, liked heart states, active streaming pulses, and warning indicators (`CheckCircle`, `Heart`, `Sparkle`, `Warning`, `Lightning`) at `12px`–`14px`.
- **Accessibility**: Decorative icons paired with text labels MUST carry `aria-hidden="true"`. Icon-only controls (`Copy CLI`, `Clear Search`, `Toggle Theme`, `Close Drawer`) MUST include a descriptive `aria-label`.
- **Canonical ML Registry Icon Set**:
  - Models & Storage: `Cube`, `Database`, `Package`, `HardDrives`, `Cpu`, `DownloadSimple`, `Fingerprint`
  - CLI & Inference: `TerminalWindow`, `Play`, `Stop`, `PaperPlaneTilt`, `Lightning`, `ArrowsClockwise`, `Code`, `Command`
  - Taxonomy & Review: `Tag`, `Check`, `CheckCircle`, `Copy`, `Heart`, `ShieldCheck`, `Warning`, `Sparkle`, `Key`
  - Navigation & Telemetry: `MagnifyingGlass`, `Funnel`, `SlidersHorizontal`, `ChartBar`, `Pulse`, `TrendUp`, `TrendDown`, `ArrowRight`, `CaretDown`, `Moon`, `Sun`, `List`, `X`, `BookOpen`

---

## 2. Procedural SVG & Zero-Placeholder Policy

- **Zero External Stock Placeholder URLs**: Never embed external stock placeholder image services, generic demo photo URLs, or bare empty media labels (`lint.json` `forbidPlaceholders: true`).
- **Prefer Live Registry Data & Procedural SVGs**: Modelhub is a code-and-weights instrument. Hero surfaces should prioritize live `<ModelCardTable />` previews, interactive `<InferenceSandboxPanel />` panes, and crisp token-driven SVG telemetry (`<Sparkline />`, shard topology diagrams built with `var(--border)`, `var(--primary)`, and `var(--accent)`).
- **Local Palette-Locked Raster Assets**: When visual thumbnails or editorial release banners are required (interactive sandbox tiles, changelog monographs, hardware architecture art), store optimized `.webp` files in `public/media/` with explicit dimensions and meaningful `alt` descriptions.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

Use these brand-safe, palette-locked prompts when generating optional raster visuals for a Modelhub deployment:

1. **Hero Deep-Night Weight Tensor Architecture (`modelhub-hero-anchor.webp`, 16:9)**
   > Minimalist isometric technical sculpture of matte dark obsidian precision memory blocks (`#0b0f19` and `#141820`) arrayed on an ultra-clean hairline grid, accented by a single warm amber optical bus trace (`#d97706`) and crisp white edge specular highlights, Swiss industrial design studio lighting, zero text, zero logos.
2. **Crisp Paper-White Safetensors Monograph (`modelhub-weights-light.webp`, 16:9)**
   > Overhead architectural studio still life of precision-milled matte white ceramic tiles (`#ffffff` and `#f7f8fa`) separated by fine cool-gray hairline seams (`#e5e7eb`) with one anodized jet-black reference block (`#111827`) and a thin brushed amber brass alignment pin (`#d97706`), clean daylight shadows, zero typography.
3. **Dataset Shard Lattice (`modelhub-dataset-shards.webp`, 4:3)**
   > Clean geometric visualization of translucent frosted glass data blocks stacked neatly on a bright `#f7f8fa` architectural surface, restrained cobalt blue (`#1d4ed8`) and warm amber (`#d97706`) refraction edges, ultra-minimal scientific diagram aesthetic, zero floating orbs, zero text.
4. **Local Runner Terminal Hardware Still (`modelhub-local-runner.webp`, 16:9)**
   > Minimalist industrial design photograph of a compact matte jet-black anodized aluminum desktop compute enclosure (`#111827`) on a pure white studio desk (`#ffffff`), single hairline warm amber status LED strip (`#d97706`), crisp softbox diffusion, zero brand emblems.
5. **Accelerator Cluster Compute Grid (`modelhub-compute-cluster.webp`, 16:9)**
   > Precision top-down macro photograph of brushed dark graphite server blades (`#0c0e12` and `#141820`) aligned with crisp `1px` metallic seams, subtle warm amber (`#f59e0b`) and emerald (`#34d399`) optical fiber telemetry indicators, clean engineering editorial lighting, zero logos.
6. **Quantization Precision Diagram Banner (`modelhub-quant-scale.webp`, 3:2)**
   > Minimalist Swiss typographic-free material study comparing four stepped precision cubes transitioning from dense dark basalt (`#111827`) to crisp frosted quartz (`#f7f8fa`) resting on pure white (`#ffffff`) with subtle warm amber calibration ticks (`#d97706`), razor-sharp studio macro focus, zero text.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

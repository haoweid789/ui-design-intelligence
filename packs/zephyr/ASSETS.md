# ASSETS.md — Zephyr — Inference Cloud Iconography, Schematics & Visual Assets (v2.2.0)

Zephyr treats visual media as precision engineering artifacts—never decorative marketing stock. Every icon, rack diagram, topology schematic, and editorial visual adheres strictly to the monochrome `#0a0a0c` / `#141418` ground with restrained Signal Orange (`#f97316`) and Violet (`#a78bfa`) calibration accents.

---

## 1. Exclusive Icon Library Rules (`@phosphor-icons/react`)

- **Required Package**: `@phosphor-icons/react` (enforced by `lint.json` `requireIconLibrary`). Never mix Lucide, Heroicons, Tabler, or FontAwesome icons.
- **Stroke Weight & Sizing**: Use default `regular` weight for navigation and controls (`16px` / `h-4 w-4`), `14px` (`h-3.5 w-3.5`) for compact table headers and inline badges, and `20px` (`h-5 w-5`) for empty-state anchors.
- **Verified Zephyr Core Icon Set**:
  - Compute & Telemetry: `Cpu`, `HardDrives`, `Lightning`, `Pulse`, `Gauge`, `ChartBar`, `Broadcast`, `Stack`, `Queue`
  - Developer & CLI: `TerminalWindow`, `Code`, `Command`, `Key`, `ShieldCheck`, `Copy`, `Check`
  - Controls & Navigation: `MagnifyingGlass`, `SlidersHorizontal`, `SidebarSimple`, `Funnel`, `CaretUp`, `CaretDown`, `CaretUpDown`, `ArrowsClockwise`, `ArrowCounterClockwise`, `ArrowRight`, `Sun`, `Moon`, `X`
  - Status & Alerts: `CheckCircle`, `Warning`, `XCircle`, `Play`, `Pause`
- **Accessibility**: Always apply `aria-hidden="true"` to decorative icons paired with visible text. Icon-only buttons MUST declare an explicit `aria-label`.

---

## 2. Procedural SVG & Blueprint Schematic Guidelines

When illustrating GPU rack interconnects, KV-cache tiering, speculative decoding pipelines, or token latency distributions:
1. **Bind all SVG paints to CSS variables** (`var(--border)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--chart-1..5)`) so Dark and Daylight Blueprint modes switch automatically without maintaining duplicate SVGs.
2. **Enforce orthogonal blueprint drafting geometry**: crisp `1px` to `1.75px` strokes, `strokeLinecap="butt"`, `strokeLinejoin="miter"`, `rx="0"` or `rx="1"` sharp nodes, and `IBM Plex Mono` numeric coordinate annotations.
3. **Zero broken or placeholder media**: Never reference external stock placeholder image services, unverified hotlinked URLs, or empty grey media boxes. For every raster `<img>`, serve a verified local file from `public/previews/` or `public/media/` with explicit `width`, `height`, and descriptive `alt` text (`alt=""` if purely decorative).

---

## 3. Six Palette-Locked Image Generation Prompt Templates

When a landing hero, documentation diagram, or case-study card calls for high-resolution raster artwork, generate local `.webp` assets using these 6 palette-locked briefs (zero text artifacts, zero third-party logos):

### Prompt 1 — Hero Bare-Metal Tensor Rack (`zephyr-hero.webp`, 16:10)
> Architectural isometric macro photograph of a matte obsidian-black liquid-cooled bare-metal GPU compute rack in a dark precision laboratory (`#0a0a0c` ground, `#141418` anodized aluminum chassis). Subtle hairline orthographic blueprint grid reflections on dark floor, crisp thin signal-orange (`#f97316`) fiber-optic indicator bus bars and faint violet (`#a78bfa`) optical transceiver light lines, razor-sharp 90-degree edges, zero text, zero brand logos, ultra-clean technical lighting.

### Prompt 2 — Optical Interconnect Mesh (`zephyr-interconnect.webp`, 16:9)
> Precision technical studio photograph of high-density dark anodized fiber-optic interconnect cables arrayed in parallel geometric channels on a stark charcoal-black optical table (`#0a0a0c`). Thin warm signal-orange (`#f97316`) laser light paths and soft violet (`#a78bfa`) optical reflections inside matte dark titanium housings (`#141418`), razor-sharp focus, minimalist monochrome industrial aesthetic, no labels or logos.

### Prompt 3 — Silicon Die Blueprint Macro (`zephyr-silicon.webp`, 4:3)
> Top-down orthographic macro photography of an unbranded dark monochrome silicon tensor wafer mounted on a matte carbon calibration stage (`#0a0a0c`). Fine silver-white metallic trace arrays (`#f4f4f6`), localized warm amber-orange (`#f97316`) thermal calibration sheen along one precision die edge, subtle violet (`#a78bfa`) specular interference lines, clinical engineering lighting, zero text.

### Prompt 4 — Daylight Blueprint Drafting Console (`zephyr-light-sheet.webp`, 16:10)
> Overhead architectural photograph of a matte off-white technical drafting table (`#f7f7f9`) holding precision brushed dark-carbon compute module prototypes (`#0e0e11`), crisp fine graphite grid rules, a burnt-orange (`#c2410c`) calibration ruler edge, and a deep violet (`#6d28d9`) optical prism casting a clean geometric shadow, high-key daylight studio lighting, zero text or logos.

### Prompt 5 — Liquid-Cooled Cold Plate Schematic (`zephyr-thermal.webp`, 16:9)
> Macro industrial design study of a CNC-milled black-anodized copper-core cold plate (`#141418` exterior) with fine parallel micro-fins on a stark `#0a0a0c` backdrop. Subtle glowing signal-orange (`#f97316`) thermal edge rim light on the intake manifold transitioning to cool violet (`#a78bfa`) specular light on the outlet manifold, stark contrast, engineering catalog photography, zero watermarks.

### Prompt 6 — Edge Inference Node Enclosure (`zephyr-edge-node.webp`, 1:1)
> Minimalist industrial product photograph of a sharp-cornered matte dark aluminum 1U inference server blade (`#141418`) floating over a subtle dark blueprint grid (`#0a0a0c`). Fine perforated ventilation matrix, a single razor-thin signal-orange (`#f97316`) power bar and a tiny violet (`#a78bfa`) optical link LED, brutalist precision craftsmanship, zero typography or brand marks.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

# ASSETS.md — Monograph — Plain-Text DB (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Monograph pairs plain-text typographic delimiters (`|`, `*`, `->`, `::`, `┌─┐`) with crisp `@phosphor-icons/react` icons wherever interactive affordances require universal scan cues.

- **Library**: `@phosphor-icons/react` exclusively (default weight `regular`, `bold` for compact `12px–14px` UI controls).
- **Verified Core Set**:
  - Navigation & Search: `MagnifyingGlass`, `Command`, `List`, `X`, `ArrowRight`, `ArrowUpRight`, `CaretDown`, `CaretRight`
  - Database & Branching: `Database`, `GitBranch`, `GitMerge`, `GitDiff`, `HardDrives`, `TerminalWindow`, `Code`, `Copy`, `Check`
  - Status & Operations: `CheckCircle`, `Warning`, `WarningCircle`, `XCircle`, `ArrowsClockwise`, `Lightning`, `ShieldCheck`, `SlidersHorizontal`, `GearSix`, `BookOpen`, `Sun`, `Moon`
- **Rule**: Never mix secondary icon packages or inline copy-pasted third-party SVGs.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **Zero Clipart SVGs for Real-World Subjects**: NEVER draw server racks, data centers, buildings, hardware enclosures, garments, vehicles, food, people, or cinema frames using primitive `<svg>` polygons, circles, or flat outline clipart.
- **No External Stock Placeholder URLs**: NEVER embed external stock placeholder URLs or empty image placeholder blocks.
- **Authentic Technical Expression**: Monograph communicates architecture natively through interactive Unicode ASCII box-drawing diagrams (`AsciiTopologyCard.tsx`), tabular SQL diff buffers, and precision 5-series sparklines (`Sparkline.tsx`).

---

## 3. Precision Technical SVG & ASCII Craft Rules

When rendering data charts or inline SVG telemetry alongside Monograph's ASCII diagrams:

1. **Zero Text Collisions**: Every SVG axis label, peak annotation, or legend badge MUST occupy a dedicated opaque `0px` backdrop rectangle (`rx="0"`, `--surface` fill, `1px` `--mg-rule` stroke) with generous coordinate padding so labels NEVER collide with polylines, grid ticks, or adjacent labels.
2. **Specular Hairline Framing**: Technical workbench cards sit inside `1px solid var(--mg-rule)` frames with `inset 0 1px 0` top hairline definition and labeled units (`QPS`, `ms`, `GB`, `%`).
3. **Tabular Numerals**: Every numeric coordinate, metric, and axis tick uses `IBM Plex Mono` with `font-variant-numeric: tabular-nums`.
4. **Screen-Reader Data Parity**: Every SVG telemetry graphic pairs a concise `aria-label` with an `<table className="sr-only">` exposing minimum, average, maximum, and latest values.

---

## 4. Six Palette-Locked Editorial & Technical Media Prompts

If a downstream Monograph marketing or documentation page requires photography or editorial diagrams beyond plain-text ASCII visuals, generate local `.webp` assets locked strictly to Monograph's monochrome + burnt-orange palette (`#ffffff`, `#f5f5f4`, `#111111`, `#c2410c`):

1. **Macro Printed Technical Manual**: Overhead studio photograph of an open archival engineering manual printed in crisp black monospace typography on uncoated warm-white rag paper (`#f5f5f4`), single burnt-orange (`#c2410c`) cloth bookmark ribbon, stark daylight raking shadow, zero logos, zero legible trademark text, 16:9.
2. **Architectural Server Hall Detail**: High-key monochrome architectural photograph of brushed anodized aluminum server aisle framing with stark vertical louvers and one narrow burnt-orange (`#c2410c`) status indicator line, clean orthogonal perspective, zero text overlays, 16:9.
3. **Minimalist Patch Bay Geometry**: Flat-lay studio still life of precision matte-black fiber patch connectors aligned in an exact orthogonal grid on an off-white `#f5f5f4` matte bench with one braided burnt-orange (`#c2410c`) patch lead, diffused overhead light, zero branding, 4:3.
4. **Dark Terminal Desk Study**: Overhead night-mode editorial photograph of matte-black mechanical switches and anodized dark-graphite (`#191919`) reference notebook illuminated by a soft warm-amber desk lamp, minimal stark geometry, zero screens with logos, 16:9.
5. **Monochrome Blueprint Grid Sheet**: High-resolution studio macro of heavy off-white drafting vellum with faint graphite 8mm coordinate grids and a sharp matte-black metal architectural ruler resting parallel to the edge, subtle natural paper grain, zero text, 16:9.
6. **Industrial Cooling Fin Abstraction**: Minimalist black-and-white macro study of machined aluminum heatsink fins forming crisp parallel vertical stripes with high contrast (`#111111` shadows, `#ffffff` specular highlights), geometric rhythm, zero text or logos, 3:2.

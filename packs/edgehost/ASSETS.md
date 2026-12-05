# ASSETS.md — Edgehost Iconography, Procedural Visuals & Media Prompts (v2.2.0)

Edgehost visual surfaces stay clean, geometric, and unmistakably cloud-native: crisp `@phosphor-icons/react` line and filled glyphs, precision radial dot-grid edge maps, and studio-lit cyan/teal-slate architectural renders. Never ship external stock placeholder URLs or empty gray placeholder rectangles.

---

## 1. Mandatory Iconography Rules (`@phosphor-icons/react`)

- **Exclusive Library**: Import all UI icons solely from `@phosphor-icons/react` (enforced by `lint.json`).
- **Stroke & Weight Discipline**:
  - `weight="regular"` (`16px`–`20px`) for navigation links, toolbar controls, search inputs, copy triggers, and settings switches.
  - `weight="fill"` (`12px`–`14px`) for semantic status pills (`CheckCircle`, `Clock`, `XCircle`, `Warning`, `Lightning`), active PoP indicators, and featured emblems.
- **Accessibility**: Add `aria-hidden="true"` to decorative icons paired with text labels. Standalone icon buttons MUST define an explicit `aria-label` (e.g., `aria-label="Copy atomic preview URL"`).
- **Verified Standard Icon Set**:
  - Deployments & Git: `RocketLaunch`, `CloudArrowUp`, `GitBranch`, `ArrowClockwise`, `ArrowUpRight`, `LinkSimple`, `Copy`, `Check`
  - Edge Runtime & Regions: `GlobeHemisphereWest`, `Lightning`, `Cpu`, `HardDrives`, `TerminalWindow`, `Code`, `Play`, `Pulse`
  - Chrome & Controls: `List`, `X`, `MagnifyingGlass`, `Funnel`, `SlidersHorizontal`, `Gear`, `ShieldCheck`
  - Status: `CheckCircle`, `Clock`, `Warning`, `XCircle`

---

## 2. Procedural SVG & Dot-Grid Visual Guidelines

For technical diagrams (edge PoP topologies, cache-layer diagrams, atomic swap timelines, and sparklines), prefer lightweight semantic SVGs bound to CSS variables so they adapt seamlessly between Light and Dark mode:

- **Dot-Grid Background (`.eh-dot-panel`)**: Use `radial-gradient(circle, rgba(15, 34, 40, 0.14) 1px, transparent 1px)` at `16px 16px` spacing over `--eh-surface-muted` (`#e6eff2` Light / `#162d35` Dark).
- **Anycast PoP Topologies (DOM-First Mandate)**: Render regional PoP nodes (`sfo1`, `iad1`, `fra1`, `sin1`, `hnd1`) as interactive HTML/DOM `<button>` cards with crisp `>= 11px` mono badges, `>= 12.5px` semibold city titles, proportional `scaleX(...)` warm-latency micro-bars, semantic status LEDs, dedicated flex/grid gutter hop connectors (`62ms`, `74ms`, `148ms`, `68ms`), and flush dark-slate telemetry footers. NEVER draw PoP routing maps as floating concentric SVG radar circles (`<svg><circle><text>`) over empty dotted panels.
- **Sparklines & Telemetry**: Always declare `role="img"` and descriptive `aria-label` on data SVGs (see `templates/Sparkline.tsx`).
- **Raster Image Verification**: Every `<img>` MUST resolve to a verified local asset (`/media/edgehost-*.webp` or `/generated/edgehost-*.webp`) with explicit `width` and `height`, descriptive `alt`, `fetchPriority="high"` on LCP hero artwork, and `loading="lazy" decoding="async"` below the fold.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

When generating bespoke marketing or case-study raster visuals for `uikit-edgehost`, lock every prompt to Edgehost's cool mist (`#f3f7f8`), pure white (`#ffffff`), deep teal-slate (`#0f2228`), cyan-teal (`#0e7490`), and electric teal (`#14b8a6` / `#22d3ee`) palette — zero purple/magenta glow, zero watermark text:

1. **Hero Stage Architectural Render (`edgehost-hero.webp`, 16:9)**:
   > Minimalist architectural 3D studio render of translucent frosted glass server blades arranged as floating rounded white stages on a cool mist `#f3f7f8` plane, subtle deep teal-slate `#0f2228` structural plinths, fine luminous cyan-teal `#0e7490` and electric teal `#14b8a6` fiber-optic light filaments connecting nodes, soft diffused daylight, clean editorial technology photography aesthetic, no text, no logos, no purple tint.

2. **Global Edge PoP Mesh Visual (`edgehost-pops.webp`, 16:9)**:
   > Isometric low-relief porcelain white world surface resting on cool mist `#f3f7f8`, crisp matte deep teal-slate `#0f2228` continental elevation contour lines, subtle glowing electric cyan `#22d3ee` and `#14b8a6` pinpoints across North America, Europe, and Asia-Pacific linked by razor-thin light curves, calm studio lighting, high precision industrial design render, no labels, no text.

3. **Atomic Preview Snapshot Frame (`edgehost-atomic.webp`, 4:3)**:
   > Clean editorial studio flat-lay of three layered translucent acrylic architectural cards hovering in precise vertical alignment over cool off-white `#f3f7f8`, crisp 16px rounded corners, subtle deep slate `#0f2228` edge rim on the bottom slab and a thin electric teal `#14b8a6` status accent bar on the active top slab, soft studio shadows, minimalist product visualization, no text.

4. **Dark Contrast Edge Runtime Showcase (`edgehost-runtime-dark.webp`, 16:9)**:
   > Precision industrial hardware macro render of a matte deep teal-slate `#0f2228` anodized aluminum compute module resting on abyssal slate `#071317`, recessed micro-machined cooling fins catching a crisp electric cyan `#22d3ee` and teal `#14b8a6` rim light, shallow depth of field, high-craft studio photography, zero neon purple or pink reflections, no text.

5. **Enterprise Team & Security Stage (`edgehost-security.webp`, 4:3)**:
   > Minimalist geometric sculpture of interlocking pure white ceramic shields and a dark brushed teal-slate `#0f2228` vault core on a `#f3f7f8` studio sweep, hairline cyan-teal `#0e7490` laser alignment seam across the center, calm diffused gallery lighting, sharp crisp focus, no text or watermarks.

6. **Developer Portrait / Attribution Avatar Style (`edgehost-avatar.webp`, 1:1)**:
   > Editorial studio headshot of a software engineer wearing matte charcoal knitwear against a clean cool mist `#eaf2f4` seamless backdrop, natural soft window key light with subtle cool rim fill, crisp realistic photography, neutral friendly expression, balanced headroom for circular cropping.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

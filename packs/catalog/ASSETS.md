# ASSETS.md — Catalog Component Workshop Media & Icon Protocol (v2.2.0)

## Mandatory Visual Asset Enforcement Rule

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls, Tree Icons & Toolbars (`12px`–`24px`)** | Exclusively `@phosphor-icons/react` verified exports bound to semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--ct-coral)`, `var(--ct-cyan)`) | Raw ASCII characters (`->`, `x`, `+`), unstyled emoji, or mixed icon packs |
| **Hero Backdrops, Showcase Tiles & Blog Covers** | Verified local assets in `public/media/` or `public/generated/` (e.g., `/previews/catalog-hero.webp`), generated with the 6 palette-locked prompt templates below, OR crisp procedural SVG/Canvas stage schematics | External stock placeholder URLs, bare placeholder text blocks, or uncalibrated rainbow CSS blobs |
| **Component Sandboxes, Device Simulators & Sparklines** | Real interactive `<ViewportDeviceFrame />`, `<ComponentPropStage />`, `<StatusBadge />`, and `<Sparkline />` components | Static non-interactive screenshots standing in for live interactive workbenches |
| **SSO / Provider Marks & Brand Emblems** | Multi-path inline `<svg>` marks using `currentColor` so Dark (`#f4f6fc`) and Light (`#111827`) invert cleanly | Single-letter text circles (`"G"`, `"S"`) or low-resolution raster cutouts |

---

## 1. `@phosphor-icons/react` Standards

Import only verified standard exports from `@phosphor-icons/react`:
- **Navigation & Tree Explorer**: `Cube`, `Folder`, `FolderOpen`, `CaretDown`, `CaretRight`, `SidebarSimple`, `List`, `BookmarkSimple`, `GitBranch`, `MagnifyingGlass`, `Command`
- **Viewport & Stage Toolbars**: `DeviceMobile`, `DeviceTablet`, `Desktop`, `FrameCorners`, `GridFour`, `ArrowsClockwise`, `Eye`, `Ruler`, `Columns`, `Palette`
- **Inspector, Code & Status**: `SlidersHorizontal`, `Faders`, `Code`, `FileCode`, `TerminalWindow`, `Copy`, `Check`, `CheckCircle`, `Sparkle`, `Lightning`, `Warning`, `XCircle`, `X`, `Sun`, `Moon`
- **Weight Pairing**: Use default `weight="regular"` for toolbar and tree navigation icons; use `weight="fill"` selectively for status badge glyphs, coral highlight pins (`BookmarkSimple`, `Sparkle`), and brand emblems.

---

## 2. Procedural SVG & Canvas Stage Guidelines

When rendering architectural schematics, token swatch grids, or responsive blueprint art directly inside components:
- **Dot-Grid Canvas (`.ct-stage-canvas`)**: Use the `16px × 16px` CSS radial dot pattern bound to `--ct-stage-dot` rather than shipping raster grid PNGs.
- **Procedural Vector Schematics**: Bind SVG strokes and fills exclusively to CSS variables (`stroke="var(--border)"`, `fill="var(--ct-coral)"`, `stroke="var(--ct-cyan)"`) so switching `[data-theme="light"]` / `[data-theme="dark"]` requires zero asset duplication.
- **Accessible Labels**: Add `aria-hidden="true"` to decorative stage patterns and `role="img"` + `aria-label` to informational diagrams.

---

## 3. Six Palette-Locked Image Prompt Templates

Every generated visual MUST inherit this shared visual anchor and strictly exclude third-party logos, watermarks, neon purple slop, or garbled UI text:

> **Shared Style Anchor**: `Precision midnight-navy (#0f1422) developer workshop visual identity with deep slate-navy (#171e30) modular toolbars, crisp hairline borders, vibrant coral-pink (#f43f8e) highlight pins, electric cyan (#38bdf8) active wireframe guides, and subtle emerald (#34d399) verification accents. Clean studio lighting, razor-sharp geometric craft, generous negative space, zero watermarks, zero illegible text, zero third-party logos.`

### Template 1 — Hero Workshop Showcase Backdrop (`16:9` -> `public/previews/catalog-hero.webp`)
```text
Precision dark midnight-navy (#0f1422) architectural software studio composition showing translucent floating geometric UI component blueprints and crisp 1px cyan (#38bdf8) alignment rulers anchored by luminous coral-pink (#f43f8e) highlight pins over a fine technical dot-grid plane. Soft coral and cyan rim illumination at the top corners fading smoothly into deep navy negative space in the upper center for typography, zero text, zero watermarks.
```

### Template 2 — Release Notes / Blog Article Cover (`16:9` -> `public/generated/catalog-blog-<slug>.webp`)
```text
Editorial dark midnight-navy (#0f1422) cover artwork illustrating {TOPIC_CONCEPT} as precision isometric layered glass-and-slate (#171e30) component cards connected by razor-thin cyan (#38bdf8) measurement hairlines and glowing coral-pink (#f43f8e) registration pins. Clean architectural studio rendering, calm generous margin, zero text overlays.
```

### Template 3 — Feature Spotlight Isometric Study (`4:3` -> `public/generated/catalog-feature-<name>.webp`)
```text
Isometric hardware-grade UI studio composition depicting {FEATURE_CONCEPT} with crisp slate-navy (#171e30) modular control surfaces, tactile pill switches illuminated in coral-pink (#f43f8e), electric cyan (#38bdf8) viewport frame outlines, and emerald (#34d399) pass indicators resting on a midnight-navy (#0f1422) dot-grid workbench. Ultra-sharp edges, balanced lighting, zero text.
```

### Template 4 — Empty State Minimal Spot Visual (`1:1` -> `public/generated/catalog-empty-<name>.webp`)
```text
Minimalist studio object render of {EMPTY_CONCEPT} built from matte midnight-navy (#171e30) chamfered blocks with a crisp 1px cool white top catchlight, a subtle cyan (#38bdf8) alignment crosshair, and a single quiet coral-pink (#f43f8e) highlight pin over a clean #0f1422 canvas. Generous negative space, zero text.
```

### Template 5 — Addon / Package Registry Emblem (`1:1` -> `public/generated/catalog-addon-<name>.webp`)
```text
Minimal geometric developer package emblem centered inside a matte midnight-navy (#171e30) rounded tile featuring an interlocking coral-pink (#f43f8e) and electric cyan (#38bdf8) {EMBLEM_MOTIF} with a razor-thin specular top catchlight on a #0f1422 studio backdrop. Crisp precision vector-sculpture aesthetic, zero text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` -> `public/generated/catalog-og-card.webp`)
```text
Widescreen midnight-navy (#0f1422) developer workshop social preview graphic featuring an angled translucent slate-navy (#171e30) responsive device preview frame and precision prop knob geometry on the right illuminated by coral-pink (#f43f8e) and electric cyan (#38bdf8) optical edge accents, with wide clean midnight negative space on the left. High contrast, zero baked-in text.
```

---

## 4. Core Web Vitals & Zero-404 Delivery

- **Hero Media**: Load hero artwork with `fetchPriority="high"`, explicit `width` and `height` (or CSS `aspect-[16/9]`), and `alt=""` if purely atmospheric.
- **Below-the-Fold Media**: Add `loading="lazy"`, `decoding="async"`, meaningful descriptive `alt` text, and fixed aspect ratios so Cumulative Layout Shift remains `0`.
- **Zero-404 Guarantee**: Confirm every referenced local image path exists in `public/` with `complete === true && naturalWidth > 0` prior to release.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

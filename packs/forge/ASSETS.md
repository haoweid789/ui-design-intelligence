# ASSETS.md — Forge — AI Code IDE Iconography & Media Policy (v2.2.0)

## 1. Icon Library Mandate (`@phosphor-icons/react`)

All Forge UI controls, workbench navigation rails, diff toolbars, terminal block headers, and status pills use **`@phosphor-icons/react`** exclusively.

- **Default Weight**: `weight="regular"` for structural actions (`14px`–`16px` inside workbench toolbars and file trees; `18px`–`20px` in marketing headers).
- **Emphasis Weight**: `weight="bold"` or `weight="fill"` strictly for compact status dots/badges (`CheckCircle`, `Warning`, `Sparkle`, `Lightning`) at `12px`–`14px`.
- **Accessibility**: Decorative icons adjacent to visible labels MUST include `aria-hidden="true"`. Icon-only buttons (`Copy`, `Rerun`, `Close`, `Toggle Theme`) MUST provide a clear `aria-label`.
- **Canonical Workbench Icon Set**:
  - Files & Git: `FolderSimple`, `FileCode`, `GitBranch`, `Code`, `BookOpen`
  - Terminal & Execution: `TerminalWindow`, `Play`, `ArrowsClockwise`, `Lightning`, `Command`
  - Diff & Review: `Check`, `CheckCircle`, `X`, `Plus`, `Minus`, `Copy`, `Warning`, `ShieldCheck`
  - Navigation & Telemetry: `MagnifyingGlass`, `SlidersHorizontal`, `Funnel`, `Gauge`, `ChartBar`, `Pulse`, `Sparkle`, `ArrowRight`, `CaretDown`, `Moon`, `Sun`

---

## 2. Procedural SVG & Zero-Placeholder Policy

- **Never use placeholder URLs or bare mock boxes**: External placeholder services, stock watermarks, and empty gray placeholder rectangles are strictly forbidden (`lint.json` `forbidPlaceholders: true`).
- **Prefer Live Interactive Code & Procedural SVGs**: For hero IDE showcases, render real interactive `<PatchDiffViewer />` and `<BlockTerminalPanel />` components or crisp token-driven `<svg>` telemetry (`<Sparkline />`, geometric architecture diagrams using `var(--border)`, `var(--primary)`, and `var(--highlight)`).
- **Raster Media Discipline**: When editorial or product photography is needed (hero ambient studio still, changelog banners, hardware desk visuals), generate palette-locked local `.webp` assets stored in `public/media/` and render them with explicit dimensions and meaningful `alt` text.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

Use these brand-safe, palette-locked prompts when generating raster hero or editorial visuals for a Forge deployment:

1. **Hero Dark Workbench Hardware Backdrop (`forge-hero-stage.webp`, 16:9)**
   > Minimalist overhead macro studio photograph of matte anodized obsidian aluminum hardware (`#111113` and `#18181c`) resting on dark slate, illuminated by a single razor-thin warm amber rim light (`#f59e0b`) and faint cool sky reflection (`#38bdf8`) along chamfered `8px` precision bevels, ultra-clean architectural industrial design, zero text, zero logos, subtle depth of field.
2. **Patch Diff Architectural Prism (`forge-diff-prism.webp`, 16:9)**
   > Abstract architectural dark-glass layers suspended on a `#111113` warm obsidian backdrop, ultra-fine translucent emerald (`#22c55e`) and rose (`#f43f5e`) optical refraction lines intersecting clean parallel hairlines, matte charcoal depth, restrained editorial lighting, no text, no watermarks.
3. **Block Terminal Mechanical Keycap Macro (`forge-terminal-keys.webp`, 4:3)**
   > Studio macro photography of custom matte obsidian mechanical keyboard keycaps (`#18181c`) with one machined warm amber escape key (`#f59e0b`) and crisp side-lit hairline edges, soft directional darkroom lighting, clean technical minimalism, zero brand emblems.
4. **Daylight Warm Code Paper Desk (`forge-light-studio.webp`, 16:9)**
   > Calm daylight architectural desk surface in warm off-white limestone paper tone (`#f7f7f5`) with brushed dark charcoal aluminum notebook edge (`#141416`), subtle amber brass pen accent (`#b45309`), crisp natural window shadow, serene editorial engineering studio aesthetic, zero text.
5. **Distributed Syntax Index Lattice (`forge-index-lattice.webp`, 16:9)**
   > Isometric geometric precision grid of dark graphite blocks (`#141417` and `#18181c`) connected by hair-thin sky blue (`#38bdf8`) and warm amber (`#f59e0b`) optical filaments on a deep obsidian void (`#111113`), clean Swiss technical render, zero floating orbs, zero text.
6. **Changelog Hardware Monograph (`forge-release-monograph.webp`, 3:2)**
   > Sculptural matte carbon monolith and frosted smoked glass plate resting on warm obsidian stone (`#111113`), subtle warm amber light slit casting soft directional bounce, high-craft product photography for an engineering release note, zero logos or typography.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

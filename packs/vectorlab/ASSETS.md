# ASSETS.md — Iconography, Precision Vector Craft & Studio Media (v2.2.0)

## 1. Icon Library Mandate (`@phosphor-icons/react`)

Vectorlab uses `@phosphor-icons/react` exclusively across all templates and standalone previews.

- **Default Stroke Weight**: `regular` (`1.5px` optical stroke) for UI chrome, menus, and inspector labels; `bold` (`2px`) for tiny `12px`–`14px` carets, checkmarks, and keycaps; `duotone` or `fill` sparingly for the diamond brand mark or active swatch badges.
- **Verified Core Icon Set**:
  - Brand & Geometry: `Diamond`, `PenNib`, `BezierCurve`, `BoundingBox`, `Polygon`, `Square`, `Circle`, `Shapes`, `FrameCorners`, `Ruler`, `CompassTool`
  - Inspector & Controls: `SlidersHorizontal`, `Swatches`, `Palette`, `Drop`, `Eye`, `EyeSlash`, `GridFour`, `Selection`, `Stack`, `Layers` (use `Stack` / `StackSimple`), `ArrowsClockwise`, `Plus`, `Minus`
  - Navigation & Feedback: `Command`, `MagnifyingGlass`, `CaretDown`, `CaretRight`, `ArrowRight`, `ArrowUpRight`, `Check`, `CheckCircle`, `X`, `Copy`, `DownloadSimple`, `Export`, `Sun`, `Moon`, `Package`, `Code`, `BookOpen`, `GearSix`, `Sparkle`, `ShieldCheck`, `Info`, `Warning`

Never mix icon libraries or emit raw unicode emoji inside buttons or status pills.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **FORBIDDEN**: Never draw physical real-world subjects—buildings, studio desks, people, garments, hardware laptops, vehicles, food, or cinema frames—using flat clipart `<svg>` polygons, crude rectangles, or cartoon outlines.
- **REQUIRED FOR PHYSICAL SUBJECTS**: Whenever a page requires photography or physical studio hardware renders, use verified bespoke local `.webp` photography or 3D renders under `public/media/` with `fetchPriority="high"` on the hero LCP image, locked `aspect-ratio` (`CLS === 0`), and contrast-calibrated scrims.
- **BANNED MEDIA**: Never reference external stock placeholder URLs, hotlinked unverified domains, or render empty media boxes.

---

## 3. Precision Technical SVG & Canvas Craft Rules

Vectorlab's domain is native vector geometry itself, so technical vector artboards and Bezier path diagrams are authentic domain visuals when authored to precision standards:

1. **Specular Window Framing**: Wrap hero artboards in a subtle floating frame with `1px solid var(--vl-border)` and a top specular highlight (`inset 0 1px 0 rgba(255,255,255,0.9)` in light mode, `rgba(255,255,255,0.14)` in dark mode).
2. **Coordinate Ruler & Scale Grid**: Include an accurate mathematical pixel grid (`24px` major steps) with clean `JetBrains Mono` coordinate ticks (`0`, `120`, `240`, `360`, `480`) in `tabular-nums`.
3. **Zero Text Collisions (Opaque Label Pills)**: Every anchor or telemetry label placed inside an `<svg>` MUST sit inside an opaque rounded backdrop pill (`<rect rx="6" fill="var(--vl-surface)" stroke="var(--vl-border)" />`) positioned with >= `18px` clearance from curves, tangent stems, and sibling labels so text NEVER collides with geometry or other labels.
4. **Live Reactivity**: SVG hero and inspector graphics MUST react smoothly to user inputs (geometry presets, corner radius, shadow blur, stroke width, fill swatch, grid/coordinate toggles).
5. **Offscreen Pause & Reduced Motion**: Pause all ambient SVG animations when scrolled offscreen (`[data-offscreen="true"]`) and render crisp static coordinates under `prefers-reduced-motion: reduce`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

When generating optional editorial photography or 3D studio renders for companion marketing pages, lock lighting and surfaces to Vectorlab's silver-grey (`#f5f5f7`), pure white (`#ffffff`), jet black (`#121216`), warm diamond amber (`#f59e0b`), and pastel halo palette:

1. **Hero Workstation Study**: *"Minimalist architectural studio photograph of an anodized silver aluminum desk plinth on a cool #f5f5f7 silver-grey backdrop, soft diffused skylight, subtle warm amber glass prism casting a delicate pastel pink-violet caustic glow on white matte paper, ultra-clean editorial photography, 35mm lens, zero text, zero logos."*
2. **Translucent Glass Facet**: *"Macro 3D studio render of a precision-cut crystal diamond prism resting on matte #ffffff alabaster stone, soft internal amber #f59e0b refraction and pale lilac rim light, quiet shadows, high-craft industrial design aesthetic, zero text."*
3. **Bento Dark Lighting Study**: *"Moody dark studio render on matte #121216 obsidian slate featuring layered frosted glass geometric sheets floating at calibrated isometric depth, faint specular top hairlines and warm golden rim light, crisp minimalist composition, zero text."*
4. **Sunlit Pricing Backdrop**: *"Soft abstract studio light study, delicate sunlit warm gold #fde6aa and pale orchid radial bloom over silky cool #fafafc matte paper texture, whisper-quiet tonal gradient, museum-grade subtlety, zero text."*
5. **Plugin Architecture Abstract**: *"Isometric studio render of interlocking matte white ceramic and satin black aluminum precision blocks arranged on a subtle silver-grey drafting grid, one small polished amber brass keystone accent, clean overhead studio lighting, zero text."*
6. **Designer Portrait Treatment**: *"Natural daylight studio portrait of a product designer at a minimal light-oak drafting table, neutral charcoal knitwear, cool silver-grey studio wall background, calm editorial framing, soft grain, zero logos."*

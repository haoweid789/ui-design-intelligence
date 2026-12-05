# ASSETS.md — Whiteboard — Infinite Canvas (v2.2.0)

Iconography conventions, strict anti-clipart SVG rules, precision diagram connector craft, and six studio artwork prompts calibrated for Whiteboard's sunlit yellow, midnight indigo, and pastel sticky palette.

---

## 1. Iconography (`@phosphor-icons/react`)

- Import icons exclusively from `@phosphor-icons/react`.
- **Weights**: `weight="regular"` for floating dock tools (`Selection`, `NoteBlank`, `FlowArrow`, `FrameCorners`, `Hand`), `weight="fill"` for sunlit badge icons, thumbs-up vote dots, and status pills, `weight="bold"` for small carets and checkmarks.
- Always apply `aria-hidden="true"` to decorative icons paired with visible labels; always supply `aria-label` on icon-only dock controls.

---

## 2. Strict Anti-Cartoon-SVG Mandate

- **NEVER** draw physical-world objects (conference rooms, human figures, laptops, studio desks, architecture, or real-world scenes) using primitive clipart `<svg>` polygons or stick figures.
- Whenever a marketing page or customer story embeds photography or 3D studio renders, use verified local `.webp` images with locked `aspect-ratio` (`CLS === 0`), `fetchPriority="high"` on hero LCP images, and contrast-safe scrims.
- **NEVER** include external stock placeholder URLs or bare gray boxes with placeholder labels.

---

## 3. Precision Whiteboard SVG & Connector Craft Rules

When drawing curved flow connectors, cluster diagrams, or participation sparklines in `<svg>`:
1. Use crisp `#3b5bfd` studio cobalt (`2px–2.25px`, `strokeLinecap="round"`) for primary Bezier connectors and subtle `--chart-grid` coordinate rules where numeric axes appear.
2. Wrap every SVG connector label or node badge inside an opaque rounded pill (`rx="6"`, white `--surface` fill, `1px` `--border` stroke, `#050038` ink) positioned cleanly away from sticky borders and path intersections so zero characters ever overlap lines or each other.
3. Enforce `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")` on all vote totals, participant numbers, and zoom percentages.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these prompts with an image generator whenever bespoke editorial imagery is needed alongside Whiteboard boards (zero baked-in text or logos):

1. **Sunlit Studio Desk Overhead (`16:9`)**: *Bright architectural overhead photography of tactile matte pastel yellow (#ffd02f), pale mint (#bff5e4), and coral (#ffd1cc) paper index cards arranged neatly on a warm off-white (#fbfbfa) grid mat, crisp natural daylight shadows, minimalist Scandinavian design studio, no text.*
2. **Design Workshop Table (`16:9`)**: *Editorial studio photograph of a sunlit light-oak workshop table with frosted white acrylic blocks, cobalt blue ceramic marker tray (#3b5bfd), and soft morning sunlight casting clean geometric shadows, ultra-crisp minimal aesthetic, no text, no logos.*
3. **3D Floating Sticky Sculpture (`4:3`)**: *Clean 3D tactile studio render of soft-beveled matte canary yellow (#ffd02f), pale mint (#bff5e4), and sky blue (#cde6ff) geometric cards floating gently above a warm porcelain surface (#fbfbfa), subtle cobalt rim accents, soft studio illumination, no text.*
4. **Facilitator Portrait Frame (`1:1`)**: *Natural daylight editorial portrait of a product workshop facilitator wearing crisp navy linen against a warm off-white plaster studio wall (#fbfbfa), soft approachable lighting, authentic expression, no text.*
5. **Architecture Flow Concept (`16:9`)**: *Minimalist isometric physical model of translucent glass tiles connected by fine cobalt blue nylon filaments (#3b5bfd) over a clean matte ivory plinth, gallery macro lighting, no text.*
6. **Midnight Dark Studio Backdrop (`16:9`)**: *Sleek dark architectural desk surface (#11121d) lit by a single warm amber-yellow studio lamp (#ffd02f) highlighting clean matte stationery and deep slate textures, editorial photography, no text.*

# ASSETS.md — Slidecraft — AI Decks (v2.2.0)

Visual asset guidelines, iconography standards, anti-clipart SVG rules, and studio artwork prompts calibrated for Slidecraft's twilight-navy and luminous-sky palette.

---

## 1. Iconography (`@phosphor-icons/react`)

- Import icons exclusively from `@phosphor-icons/react`.
- **Weights**: `weight="regular"` for toolbar actions, outline controls, and form adornments; `weight="fill"` for active theme swatches, status badges, and presentation play buttons; `weight="bold"` for small `12px–14px` carets and checkmarks.
- **Sizing**: `14px` inside compact badges/selects, `16px` in buttons and nav pills, `18px–20px` in slide layout cards.
- Always pass `aria-hidden="true"` on decorative icons accompanied by text labels.

---

## 2. Strict Anti-Cartoon-SVG Mandate

- **NEVER** draw physical-world subjects (architectural exteriors, office portraits, laptops, physical conference rooms, landscapes, or studio photography) using flat clipart `<svg>` polygons, stacked rectangles, or stick-figure paths.
- Whenever a deck slide features real-world photography or editorial scenes, embed verified local `.webp` assets (`aspect-ratio` locked for `CLS === 0`, `fetchPriority="high"` for LCP hero media, calibrated dark gradient scrims for text legibility).
- **NEVER** reference external stock placeholder URLs or leave bare empty gray boxes with placeholder text.

---

## 3. Precision Technical SVG & Telemetry Craft Rules

When rendering presentation charts, slide completion sparklines, or audience retention graphs in `<svg>`:
1. Frame the SVG inside a specular hairline container (`inset 0 1px 0 rgba(255,255,255,0.14)` in dark mode).
2. Draw clean labeled coordinate grids (`--chart-grid`) and explicit axis units (`%`, `s`, slide indices `S1–S5`).
3. Wrap every SVG node/callout text label inside an opaque rounded pill backdrop (`rx="6"`, fill matching `--surface`, stroke matching `--border`) with generous coordinate separation so labels NEVER collide with curves, axes, or adjacent text.
4. Enforce `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")` on every numeric readout.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these prompts with an image generator whenever a deck requires bespoke photographic or 3D editorial covers matching Slidecraft's `#0c1024` / `#38bdf8` / `#a78bfa` color harmony (zero text or logos baked into images):

1. **Twilight Horizon Hero Cover (`16:9`)**: *Minimalist architectural glass pavilion at dusk under a deep twilight navy sky (#0c1024) fading to soft ice-sky blue (#38bdf8) on the horizon, crisp atmospheric perspective, soft volumetric light, editorial photography, no text, no logos.*
2. **Translucent Prism Deck Accent (`4:3`)**: *Studio macro render of frosted sapphire and pale lavender (#a78bfa) optical glass cards floating cleanly over dark midnight slate (#0c1024), crisp specular rim light, ultra-clean composition, no text.*
3. **Executive Strategy Cover (`16:9`)**: *Modern minimalist conference table bathed in cool Nordic blue morning light, subtle glass reflections, deep navy shadows, calm editorial photography, shallow depth of field, no logos.*
4. **Product Launch Stage Backdrop (`16:9`)**: *Abstract smooth silk light wave transitioning from deep midnight blue (#0c1024) to luminous cyan-sky (#38bdf8) with fine matte grain, ultra-subtle studio lighting, clean negative space on left for typography, no text.*
5. **Customer Portrait Frame (`1:1`)**: *Editorial studio portrait of a creative director in minimalist dark knitwear against a soft cool slate-blue studio backdrop (#1e264d), natural softbox key light, authentic expression, no text.*
6. **Light Paper Mode Cover (`16:9`)**: *Clean overhead architectural paper craft sculpture in crisp porcelain white (#ffffff) and pale sky-blue (#e1edff) tones, soft diffused daylight shadows, editorial minimalism, no text.*

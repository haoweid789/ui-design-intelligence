# ASSETS.md — Publisher — Independent Press

## 1. Iconography Discipline (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across navigation, issue composers, member filters, and telemetry cards.

- **Default Weights**: `regular` for standard UI links and table metadata (`14px`–`16px`), `bold` for compact buttons, dropdown carets, and keyboard affordances (`13px`–`16px`), `fill` for active navigation items and semantic `StatusBadge` markers (`12px`).
- **Alignment**: Always pair icons with `aria-hidden="true"` when adjacent to visible text labels; icon-only controls (such as theme toggles) MUST include explicit `aria-label`.
- **Forbidden**: Do not mix multiple icon packs, raw emoji stand-ins for UI chrome, or single-letter fake icon squares.

---

## 2. Strict Anti-Cartoon-SVG Mandate

- **NEVER** draw real-world physical subjects (books, editorial offices, printing presses, portraits, newspapers, desks, coffee cups, or architecture) using primitive `<svg>` polygons, circles, or flat clipart outlines.
- Whenever a page requires editorial photography (author portraits, print edition spreads, desk photography, or publication cover cards), render verified local `.webp` assets (`fetchPriority="high"` for LCP hero media, explicit `aspect-ratio` for `CLS === 0`, and calibrated dark/light gradient scrims maintaining >= 4.5:1 text contrast).
- **NEVER** reference external stock placeholder URLs or leave empty gray placeholder image boxes.

---

## 3. Precision Technical SVG & Telemetry Craft Rules

Data visualizations (such as the Hero Revenue & Audience Trajectory SVG and `Sparkline.tsx`) MUST obey strict drafting standards:

1. **Specular Frame Grounding**: Wrap dark telemetry SVGs in a container with `1px solid rgba(255,255,255,0.12)` and `box-shadow: inset 0 1px 0 rgba(255,255,255,0.14)`.
2. **Coordinate Grid & Explicit Units**: Render crisp horizontal/vertical guide rules (`stroke-opacity: 0.14`), explicit Y-axis currency ticks (`$0`, `$200k`, `$400k`), and X-axis cadence labels (`Q1`–`Q4`) in `JetBrains Mono` (`tabular-nums`).
3. **Zero Text Collisions (Opaque Pill Backdrops)**: Every callout annotation placed over a chart curve MUST sit inside an opaque rounded `<rect rx="4">` backdrop pill with sufficient horizontal/vertical offset from lines and neighboring pills so zero characters ever overlap strokes or adjacent labels.
4. **Offscreen Pause & Reduced Motion**: Pause animated SVG pulse indicators when `[data-offscreen="true"]` and render static final coordinates under `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Photography Prompt Templates

When generating bespoke local `.webp` photography for independent press landing pages or publication showcases, lock prompts to Publisher's neutral `#ffffff` / `#f3f5f8` / `#15171a` palette:

1. **Editorial Print Spread (`16:9` Hero Companion)**:
   `Overhead studio photograph of a minimalist open print journal and matte black fountain pen on cool pale slate limestone (#f3f5f8), crisp north-window daylight, sharp editorial shadows, zero visible text or trademarks, clean monochrome composition.`
2. **Independent Author Desk (`4:3` Publication Card)**:
   `Architectural editorial photo of a calm writer desk with warm oak surface, dark anodized laptop edge, bound linen notebook, soft diffused morning shadows against pure white plaster wall (#ffffff), high-contrast magazine photography, no logos.`
3. **Reader Morning Dispatch (`4:3` Showcase Card)**:
   `Minimalist lifestyle studio photo of a matte obsidian tablet resting on cool slate fabric beside a ceramic espresso cup, soft natural light, clean neutral greys and deep charcoal tones (#15171a), zero readable text on screen.`
4. **Editorial Archive Shelf (`16:9` Dark Band Accent)**:
   `Moody low-key photograph of cloth-bound quarterly journals aligned vertically on a deep obsidian shelf (#15171a), subtle rim lighting highlighting paper edges, muted slate and crisp white spine highlights, zero typography.`
5. **Creator Portrait Backdrop (`1:1` Author Avatar)**:
   `Editorial studio portrait against a seamless cool slate backdrop (#f3f5f8), soft sculpted directional key light, timeless monochrome wardrobe in charcoal and ivory, crisp magazine quality, natural expression.`
6. **Printing Press Detail (`16:9` Closing Band Texture)**:
   `Macro studio close-up of stacked uncoated cotton archival paper sheets in crisp white (#ffffff) and cool slate (#f3f5f8) with subtle geometric shadow line, high-craft independent print aesthetic, zero text.`

# ASSETS.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Import every icon strictly from `@phosphor-icons/react` (verified standard named exports). Use `regular` (`16px`–`18px`) in toolbars and cells, and `fill` or `bold` inside semantic status pills.

| Domain Concept | Verified Phosphor Export | Recommended Size |
| :--- | :--- | :--- |
| Table / Grid View | `Table`, `SquaresFour` | `16px` |
| Kanban / Status View | `Kanban`, `Columns` | `16px` |
| Timeline / Calendar View | `CalendarBlank`, `ChartBarHorizontal` | `16px` |
| Status: Done / Working / Stuck / Review | `CheckCircle`, `Clock`, `WarningCircle`, `Eye` | `14px`–`16px` |
| Add Item / Edit / Filter | `Plus`, `SlidersHorizontal`, `Funnel`, `MagnifyingGlass` | `16px` |
| Team Updates & Owners | `ChatCircleText`, `UsersThree`, `UserCircle` | `16px` |
| Navigation & Palette | `Command`, `CaretDown`, `GearSix`, `BookOpen`, `Tag` | `16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

1. **NEVER draw physical-world subjects with clipart `<svg>` polygons**: Do not render office teams, cartoon faces, whiteboards, laptops, or buildings with flat SVG polygons or outlines. Represent team owners with crisp typographic initials badges (`AM`, `KP`, `DL`) or verified local `.webp` studio portraits.
2. **External Stock Placeholders Forbidden**: Never embed external stock placeholder URLs or bare gray boxes labeled with placeholder text.
3. **Photographic Media Rule**: Any marketing photography MUST use verified local `.webp` files in `public/media/` (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, contrast-safe scrims, descriptive `alt`).

---

## 3. Precision Technical SVG & Canvas Craft Rules

Workgrid's technical graphics include **stacked status progress bars, timeline bars, and velocity sparklines**:

1. **Opaque Label Pills & Zero Collisions**: Any label inside a timeline or chart SVG MUST sit inside an opaque rounded `<rect rx="4">` backdrop filled with `var(--card)` and stroked with `var(--border)` so numbers never intersect gridlines or adjacent series text.
2. **Specular Workbench Framing**: Hero board containers use `1px solid var(--border-strong)` with subtle top specular inset (`inset 0 1px 0 rgba(255,255,255,0.95)` light / `inset 0 1px 0 rgba(255,255,255,0.1)` dark).
3. **Tabular Telemetry Alignment**: All percentage labels, sprint points, and budget summaries declare `font-family: var(--font-mono)` and `font-variant-numeric: tabular-nums`.
4. **Offscreen Pause & Reduced Motion**: Pause repeating indicators offscreen (`[data-offscreen="true"]`) and disable transitions under `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Image Prompt Templates (6 Prompts)

1. **Editorial Workspace Banner**: *"Overhead architectural photograph of crisp white laminate studio table with precision color-coded anodized acrylic index tabs in indigo, emerald, amber, and crimson aligned along a clean grid, bright north-window daylight, zero text or logos, 16:9 aspect ratio."*
2. **Product Operations Room**: *"Bright contemporary studio office with pure white walls, pale cool-gray acoustic panels, oak desk, and subtle cobalt architectural accents, soft natural daylight, editorial photography, no screen text, 3:2 aspect ratio."*
3. **Modular Status Tiles Abstract Render**: *"Minimalist 3D studio render of matte white ceramic tiles interleaved with four saturated glazed blocks in electric indigo, forest emerald, warm amber, and rose crimson on a crisp light mist plinth, clean studio lighting, no text, 16:9 aspect ratio."*
4. **Cross-Functional Team Strategy**: *"High-craft editorial lifestyle photograph of two product managers reviewing printed architectural floor-plan grids on a white conference table, soft diffused daylight, calm neutral wardrobe, shallow depth of field, no logos, 16:9 aspect ratio."*
5. **Enterprise Security Showcase**: *"Macro industrial design photograph of matte deep-navy anodized aluminum cylinder with precision chamfered electric-indigo ring on pure white marble plinth, soft key light, zero logos, 4:3 aspect ratio."*
6. **Documentation Cover Art**: *"Isometric minimalist 3D render of cleanly stacked pure white spreadsheet cards with crisp left color rails in indigo and emerald hovering over a cool mist surface, soft studio shadow, no typography, 16:9 aspect ratio."*

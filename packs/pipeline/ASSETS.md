# ASSETS.md — Pipeline — Automation Studio (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Every icon across Pipeline MUST be imported from `@phosphor-icons/react` (standard named exports only). Default stroke weight is `regular` (`16px`–`20px`) for navigation and inputs, and `bold` or `duotone` sparingly for active trigger emblems.

| Domain Concept | Verified Phosphor Export | Recommended Size |
| :--- | :--- | :--- |
| Webhook / Trigger Step | `Lightning`, `WebhooksLogo` | `18px` |
| Data Enrich / Transform | `Sparkle`, `SlidersHorizontal`, `ArrowsLeftRight` | `18px` |
| Branch / Route Filter | `GitBranch`, `Funnel` | `18px` |
| Notification / Dispatch | `BellRinging`, `PaperPlaneTilt` | `18px` |
| Run / Replay / Retry | `Play`, `ArrowsClockwise`, `ArrowCounterClockwise` | `16px` |
| Run Statuses | `CheckCircle`, `WarningCircle`, `XCircle`, `PauseCircle` | `16px` |
| Payload / JSON / Code | `Code`, `BracketsCurly`, `TerminalWindow`, `Copy` | `16px` |
| Navigation & Palette | `MagnifyingGlass`, `Command`, `CaretDown`, `GearSix`, `BookOpen` | `16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

1. **NEVER draw physical-world subjects with clipart `<svg>` polygons**: Do not render office desks, laptops, characters, buildings, envelopes, or hardware appliances using primitive flat SVG polygons or cartoon outlines.
2. **External Stock Placeholders Forbidden**: Never embed third-party stock placeholder domains, dummy image generators, or bare gray boxes labeled with placeholder text.
3. **Photographic Media Rule**: Whenever an automation marketing page needs human editorial photography or physical workspaces, embed verified local `.webp` studio assets in `public/media/` with `fetchPriority="high"` on the Hero LCP image, locked `aspect-ratio` (`CLS === 0`), descriptive `alt` text, and calibrated contrast scrims.

---

## 3. Precision Technical SVG & Canvas Craft Rules

Pipeline's core visual assets are **live workflow connector diagrams and throughput sparklines**. Every technical `<svg>` MUST obey these four rules:

1. **Opaque Node Label Pills (ZERO Text Collisions)**: Every label placed on or beside an SVG connector line (e.g., `18 ms`, `TRUE`, `429 RETRY`) MUST sit inside an opaque rounded `<rect rx="4">` backdrop filled with `var(--card)` and stroked with `var(--border)` so text never overlaps connector paths or neighboring text.
2. **Specular Workbench Framing**: Wrap SVG topology canvases in `.pp-canvas-dots` frames with `1px solid var(--border-strong)` and subtle top specular inset (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.9)` in Light / `inset 0 1px 0 rgba(255,255,255,0.12)` in Dark).
3. **Tabular Telemetry Alignment**: All numerical tick labels, latency measurements, and chart callouts inside SVGs MUST declare `font-family: var(--font-mono)` and `font-variant-numeric: tabular-nums`.
4. **Offscreen Pause & Reduced Motion**: Pause repeating SVG `stroke-dashoffset` or pulse animations when offscreen (`[data-offscreen="true"]`) and render crisp static connectors under `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Image Prompt Templates (6 Prompts)

Use these prompts when generating bespoke local `.webp` assets for marketing collateral (always save locally under `public/media/` and never expose raw prompts in UI):

1. **Editorial Studio Desk (Hero Banner)**: *"Architectural overhead studio photograph of warm ivory travertine desk surface, matte dark charcoal notebook, crisp burnt-orange index tab markers, diffused north-window sunlight, ultra-clean minimalist editorial composition, no text or logos, 16:9 aspect ratio."*
2. **Team Operations Room**: *"Warm minimalist design operations studio with parchment-toned plaster walls, dark oak conference table, matte espresso stoneware coffee cup, soft natural shadows, calm editorial photography, no screens with legible text, 3:2 aspect ratio."*
3. **Modular Relay Abstract Render**: *"Tactile 3D studio render of matte warm-ivory ceramic blocks connected by fine anodized vermilion aluminum rods on a soft parchment plinth, crisp directional key light, subtle contact shadows, industrial design photography, no text, 16:9 aspect ratio."*
4. **Connector Library Header**: *"Minimalist top-down studio arrangement of geometric warm-stone tiles and a single matte vermilion porcelain tile aligned on an 8px grid, soft diffused daylight, clean architectural stillness, no text or letters, 16:9 aspect ratio."*
5. **Security & Compliance Band**: *"Macro studio photograph of brushed dark charcoal steel lock cylinder resting on warm cream cotton paper, subtle specular top-edge highlight, shallow depth of field, calm institutional aesthetic, no logos, 4:3 aspect ratio."*
6. **Developer Documentation Cover**: *"Isometric architectural render of layered warm parchment paper sheets hovering neatly above a matte dark slate base with one slender vermilion accent strip, soft gallery lighting, crisp edges, zero text, 16:9 aspect ratio."*

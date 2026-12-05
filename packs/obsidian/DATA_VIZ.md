# DATA_VIZ.md — Obsidian Precision Telemetry & Sparklines (v2.2.0)

Obsidian visualizations favor crisp vector hairlines, restrained fill washes, and colorblind-safe series contrast over noisy rainbow gradients or heavy 3D effects.

## 1. Dual-Mode Colorblind-Safe Series Palette

Always consume semantic chart CSS custom properties so visualizations adapt cleanly between Dark and Light themes:

| Token | Dark Value | Light Value | Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#5e6ad2` | `#5e6ad2` | Primary metric series (cycle velocity, throughput, burnup) |
| `--chart-2` | `#26b5ce` | `#0891b2` | Secondary comparison series (p95 latency, queue inflow) |
| `--chart-3` | `#4cb782` | `#16a34a` | Completed volume, SLA compliance, resolved issues |
| `--chart-4` | `#f2994a` | `#d97706` | Scope creep, in-progress backlog, amber warnings |
| `--chart-5` | `#eb5757` | `#d9383a` | Escalations, urgent defects, SLA breaches |
| `--chart-grid` | `rgba(255, 255, 255, 0.08)` | `rgba(17, 18, 20, 0.08)` | Horizontal `1px` hairline gridlines |
| `--chart-axis` | `#8a8f98` | `#5c606b` | `11px` `JetBrains Mono` axis tick labels |

## 2. Sparklines & Multi-Series Charts
- **Inline KPI Curves (`templates/Sparkline.tsx`)**: Renders an accessible SVG area+line curve driven directly by `var(--chart-1)` with `fillOpacity="0.16"` and `strokeWidth="1.75"`. Pair inside KPI cards alongside `font-mono tabular-nums` figures.
- **Full Cycle & Triage Charts**: Pair `--chart-1`..`--chart-5` with `registry/backbone/components/charts/*` for burnup areas, triage bar histograms, and cumulative flow diagrams. Keep horizontal gridlines subtle (`1px solid var(--chart-grid)`), omit vertical clutter, and align all axis numbers and tooltip values with `font-mono tabular-nums`.
- **Forbidden**: Multi-hue rainbow gradients, drop-shadowed SVG paths, unaligned proportional numbers, or hardcoded dark hex strokes.

## 3. States & Screen-Reader Accessibility
- **Loading**: Render matching chart-height `.ob-skeleton` blocks inside an `ob-panel`.
- **Empty**: Display a calm hairline frame explaining `No cycle telemetry recorded yet` with a filter-reset action.
- **Error**: Show a `var(--destructive)` bordered callout with `Retry telemetry fetch`.
- **A11y Fallback**: Every `<Sparkline />` sets `role="img"` + descriptive `aria-label` (e.g., `"Cycle 24 velocity: 12 to 48 issues completed"`). Full multi-series charts MUST include a sibling `<table className="sr-only">` summarizing series points for screen readers.

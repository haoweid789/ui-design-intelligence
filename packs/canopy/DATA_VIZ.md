# DATA_VIZ.md — Canopy Forest Technical Charts & NodeGraph (v2.2.0)

Canopy visualizations emphasize engineering legibility, deterministic coordinate grids, and colorblind-safe series differentiation across both Light and Dark themes.

---

## 1. Colorblind-Safe 5-Series Token Palette

All charts, sparklines, bar distributions, and graph clusters MUST pull directly from `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Light Mode | Dark Mode | Primary Meaning / Cluster Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#118d4f` | `#4dea9c` | Primary metric / `ast` cluster / proved paths |
| `--chart-2` | `#0284c7` | `#38bdf8` | Secondary series / `core` runtime cluster |
| `--chart-3` | `#d97706` | `#fbbf24` | Tertiary series / `ui` surface cluster / p95 latency |
| `--chart-4` | `#475569` | `#94a3b8` | Baseline comparison / `worker` background jobs |
| `--chart-5` | `#b3402a` | `#f87171` | Witness regressions / blast-radius error spikes |
| `--chart-grid` | `rgba(6, 35, 20, 0.12)` | `rgba(240, 253, 244, 0.14)` | Dashed `1px` coordinate gridlines (`stroke-dasharray="3 3"`) |
| `--chart-axis` | `rgba(6, 35, 20, 0.60)` | `rgba(240, 253, 244, 0.68)` | `Geist Mono` `10px–11px` axis ticks & labels |

---

## 2. Drop-In Templates & Composition Patterns

### A. KPI Telemetry Sparklines (`templates/Sparkline.tsx`)
- Embed inside `MetricCard` (`templates/StatusBadge.tsx`) or compact table rows to show 7-day/24-hour trends without visual noise.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Uses `stroke="var(--chart-1)"` (`1.75px`) and a `0.14` opacity area polygon (`fill="var(--chart-1)"`). Returns `null` safely if `data.length < 2`.

### B. Interactive Code & Dependency Graphs (`templates/NodeGraph.tsx`)
- Framed inside `.corner-brackets-green border border-[var(--border)] bg-[var(--card)]` with an inner `.dashed-box bg-[var(--surface)]` viewport stage.
- Props: `title?: string`, `nodes: CodeGraphNode[]`, `edges: CodeGraphEdge[]`.
- Ships with zoom controls (`ZoomOut`, `RotateCcw`, `ZoomIn` clamped `0.7x`–`1.6x`), live selected-node readout, cluster legend (`ast`, `core`, `ui`, `worker`), active edge highlighting (`var(--accent)` solid vs `var(--border)` dashed), and built-in empty state when `nodes.length === 0`.

---

## 3. Formatting, States & Accessibility Requirements

- **Typography**: Every axis label, tooltip value, legend count, and percentage delta MUST render in `font-mono tabular-nums` so numbers never jitter when hovering or streaming live telemetry.
- **State Parity**: Every data-viz panel MUST implement:
  1. **Loading**: Sharp `.skeleton-shimmer` rectangle matching the exact chart height inside `.dashed-box`.
  2. **Empty**: Dashed frame explaining how to populate telemetry (e.g., *"No graph nodes indexed. Run a repository scan to map module dependencies."*).
  3. **Error**: Witness-red dashed banner (`var(--destructive)`) with a `Retry` action.
- **Accessibility**:
  - Wrap SVG figures with `role="img"` and an informative `aria-label` summarizing dataset scope.
  - Ensure interactive graph nodes support `tabIndex={0}`, `role="button"`, `aria-pressed`, `Enter`/`Space` activation, and arrow-key traversal.
  - Pair complex SVG charts and `NodeGraph` instances with a visually hidden `<table className="sr-only">` containing exact node/series values for screen readers.
- **Anti-Patterns**: Never use 3D pie charts, rainbow fills, rounded capsule bar ends (`rx > 2`), or unlabelled color-only legends without text keys.

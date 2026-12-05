# DATA_VIZ.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Five-Series Colorblind-Safe Chart Palette

All board charts, velocity sparklines, and status rollups bind to `--chart-1` through `--chart-5` and `--wg-status-*`:

| Series Token | Light Mode | Dark Mode | Semantic Role | Non-Color Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#4f46e5` | `#818cf8` | Planned / sprint velocity points | Solid line (`2px`), circle marker |
| `--chart-2` | `#007a55` | `#34d399` | Done deliverables | Checkmark icon + solid segment |
| `--chart-3` | `#b45309` | `#fbbf24` | Working in-progress load | Clock icon + diagonal hatch option |
| `--chart-4` | `#cc294b` | `#fb7185` | Stuck / blocked items | Warning icon + dashed stroke |
| `--chart-5` | `#0267a8` | `#38bdf8` | In-Review deliverables | Eye icon + dotted stroke |

---

## 2. Stacked Status Rollup Bars

Every relational board group terminates with a **Stacked Multi-Status Progress Bar**:
- Each status (`Done`, `Working`, `Review`, `Stuck`) renders proportionally (`width: (count / total) * 100%`) using `var(--wg-status-*)` with `.wg-progress-fill` transitions.
- Adjacent segments are separated by `1px` `var(--card)` hairlines so colorblind users distinguish segment boundaries effortlessly.
- A tabular legend directly adjacent displays exact numeric ratios (`Done 4 · Working 2 · Review 1 · Stuck 1`) — never overlapping the bar itself.

---

## 3. Velocity Sparklines & Rollup Tables

1. **Sprint Velocity Sparkline (`templates/Sparkline.tsx`)**: Renders `2px` smooth polyline with translucent area fill (`0.12` opacity), highlighted terminal point, and an `sr-only` `<table>` listing sprint totals.
2. **Budget & Points Rollups**: Table footer cells align strictly under their parent columns (`tabular-nums`, right-aligned currency formatted with `.toLocaleString("en-US")`) with clean horizontal padding so adjacent totals never collide.
3. **Reduced Motion & Offscreen Safety**: Pause ambient shimmer/pulse elements offscreen (`[data-offscreen="true"]`) and transition bars instantaneously under `prefers-reduced-motion: reduce`.

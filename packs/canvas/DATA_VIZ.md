# DATA_VIZ.md — Canvas — Multiplayer Studio Library Analytics (v2.2.0)

Canvas telemetry visualizations track design-system library adoption, token coverage, component variant usage, detached instance rates, and weekly multiplayer saves with crisp precision across Light and Dark studio modes.

---

## 1. 5-Series Studio Token Palette

Bind every chart stroke, area fill, bar series, gridline, and axis tick exclusively to semantic CSS variables from `tokens.css` (zero hardcoded hex arrays):

| Token | Light Mode | Dark Mode | Studio Analytics Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d99ff` | `#0d99ff` | Primary metric — library component adoption & active inserts |
| `--chart-2` | `#a259ff` | `#c084fc` | Secondary series — variant permutations & multiplayer sessions |
| `--chart-3` | `#14ae5c` | `#34d399` | Tertiary series — semantic variable coverage & clean publishes |
| `--chart-4` | `#f24e1e` | `#fb7185` | Alert series — detached instances & sync conflicts |
| `--chart-5` | `#f59e0b` | `#fbbf24` | Latency series — review turnaround & export queue time |
| `--chart-grid` | `rgba(17, 17, 17, 0.08)` | `rgba(255, 255, 255, 0.10)` | Subtle `1px` horizontal reference gridlines |
| `--chart-axis` | `#555555` | `#a1a1aa` | `JetBrains Mono` `10px`–`11px` axis ticks & range labels |

---

## 2. Drop-In Templates & Composition Patterns

- **Library Trend Sparklines (`templates/Sparkline.tsx`)**:
  - Props: `data: number[]`, `label?: string`, `height?: number` (default `36`).
  - Renders an SVG polyline (`stroke="var(--chart-1)"`, `strokeWidth="1.75"`, round caps/joins) over a subtle `0.16` opacity area polygon (`fill="var(--chart-1)"`). Safely returns `null` when `data.length < 2`.
  - Pair inside KPI strip cards above or beside `font-mono tabular-nums` adoption counts (`14,820 inserts · +18.4%`) and `<StatusBadge />`.
- **Token Coverage Bars**: Use `rounded-[var(--radius)]` segmented horizontal progress bars colored by `--chart-1`..`--chart-4` with right-aligned `tabular-nums` percentage readouts (`96.4% bound`).

---

## 3. Formatting, States & Accessibility Requirements

- **Tabular Precision**: Every KPI figure, axis tick, tooltip value, and percentage delta MUST render with `font-mono tabular-nums` so numbers stay vertically aligned during live updates.
- **4-State Parity**: Every analytics card implements **Ready** (`<Sparkline />`), **Loading** (`.cv-skeleton-shimmer` matching final SVG height), **Empty** (`"No library telemetry published yet"` + `"Publish v1.0"` CTA), and **Error** (`var(--destructive-wash)` alert + `Retry`).
- **Accessibility**: Always expose `role="img"` + descriptive `aria-label` on `<Sparkline />` and SVG charts, never rely on color alone without text legend labels, and pair multi-series charts with a `<table className="sr-only">` data summary for screen readers.

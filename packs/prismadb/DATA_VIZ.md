# DATA_VIZ.md — Prismadb ORM & Connection Telemetry Visualization (v2.2.0)

## 1. Five-Series Dual-Mode Telemetry Palette (`--chart-1` .. `--chart-5`)

All Prismadb charts, sparklines, pool meters, and query latency histograms consume semantic CSS variables so Light and Dark modes preserve color separation and contrast automatically:

| Series Token | Light Mode | Dark Mode | Primary ORM Telemetry Mapping | Recommended Stroke / Pattern |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0f766e` (Teal) | `#2dd4bf` (Mint Teal) | Pooled query `p50` latency & edge cache hit ratio | Solid `1.75px` + `14%` soft area fill |
| `--chart-2` | `#4f46e5` (Indigo) | `#818cf8` (Soft Indigo) | Relation join throughput & accelerator req/sec | Solid `1.75px` + circular terminal dot |
| `--chart-3` | `#b45309` (Amber) | `#fbbf24` (Warm Amber) | Tail `p95` latency & advisory lock wait duration | Dashed `4 3` (`1.75px`) for high-visibility distinction |
| `--chart-4` | `#be123c` (Crimson) | `#fb7185` (Rose) | Failed transactions, deadlocks & drift alerts | Short dot-dash `2 3` + explicit icon marker |
| `--chart-5` | `#0369a1` (Cerulean) | `#38bdf8` (Sky) | Active read-replica pool connections | Solid `1.5px` secondary reference line |

Supporting grid tokens:
- `--chart-grid`: `rgba(17, 24, 39, 0.08)` (Light) / `rgba(243, 246, 250, 0.09)` (Dark) — whisper-quiet horizontal baselines only; omit vertical grid clutter.
- `--chart-axis`: `#4b5563` (Light) / `#94a3b8` (Dark) — rendered in `11px` `.pm-mono` (`tabular-nums`).

---

## 2. Colorblind-Safe & Multi-Cue Encoding Rules

Never distinguish overlapping ORM telemetry series by hue alone:
1. **Redundant Line Styles**: Pair primary series (`--chart-1`) with solid strokes, secondary throughput (`--chart-2`) with solid + end-node ring, slow tail (`--chart-3`) with `stroke-dasharray="4 3"`, and failures (`--chart-4`) with `stroke-dasharray="2 3"` plus `Warning` / `XCircle` legend icons.
2. **Direct End-Labels**: Place concise tabular readouts (`3.4 ms`, `98.4%`, `42/100`) right above or beside the terminal data point instead of forcing cross-referencing to distant legends.
3. **Zero Decorative 3D or Rainbow Fills**: Keep fills flat (`fillOpacity="0.14"` max) and omit heavy glows or rainbow multi-stop bands.

---

## 3. Using `templates/Sparkline.tsx`

`<Sparkline />` provides lightweight, zero-dependency SVG telemetry inside KPI cards and pool inspector strips:

```tsx
<Sparkline
  data={[4.8, 4.3, 4.0, 3.9, 3.6, 3.5, 3.4]}
  series={1}
  height={36}
  label="Pooled query p50 latency over the last 7 hours, dropping from 4.8 ms to 3.4 ms"
/>
```

- Always set a descriptive `label` prop (bound to `role="img" aria-label={label}`) summarizing trend direction and endpoints.
- Place headline metric values beside `<Sparkline />` in `pm-mono text-[24px] font-semibold tabular-nums`.

---

## 4. Tabular SQL & Migration Telemetry Tables

For multi-column latency breakdowns, Explain Plans, and migration audit tables:
- Left-align text identifiers (`Model`, `Index Name`, `Migration ID`); right-align numeric columns (`p50 ms`, `p95 ms`, `Rows`, `Pool %`) in `.pm-mono` (`tabular-nums`).
- Tint group divider rows with `var(--pm-surface-row)` (`#f8fafc` light / `#111620` dark) and hover rows with `var(--pm-surface-hover)`.
- For every multi-series visualization or latency distribution chart, provide a sibling `<table className="sr-only">` containing exact timestamped values for screen-reader parity.

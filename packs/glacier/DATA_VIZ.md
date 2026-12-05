# DATA_VIZ.md — Glacier Compute Telemetry, Credit Meters & Tables (v2.2.0)

Glacier visualizations prioritize instant legibility for compute credit burn, TB storage trends, query latency distributions, and cache hit ratios on pure white cards (`#ffffff`) and midnight-slate dark panels (`#111d2c`). Every chart binds strictly to semantic CSS variables, crisp `1px` baselines, `tabular-nums`, and non-color shape or icon indicators.

---

## 1. Dual-Mode Colorblind-Safe 5-Series Palette

Always consume `--chart-1` through `--chart-5` (never hardcoded `#hex` fills) so telemetry preserves contrast across Light and Dark polarity:

| Token | Light Mode | Dark Mode | Data Cloud Series Role | Non-Color Pattern / Cue |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0284c7` | `#38bdf8` | Compute credit burn (`cr/hr`, primary sky blue) | Solid `1.75px` stroke + circular end node |
| `--chart-2` | `#047857` | `#34d399` | Result cache hit ratio & healthy query throughput (emerald) | Solid stroke + `CheckCircle` legend glyph |
| `--chart-3` | `#0ea5e9` | `#7dd3fc` | Columnar storage volume (`TB`, glacier cyan) | Dashed `6 3` secondary line in multi-series views |
| `--chart-4` | `#b45309` | `#fbbf24` | Queued query wait & concurrency spillover (amber) | Dotted `2 3` stroke + `Clock` legend glyph |
| `--chart-5` | `#be123c` | `#fb7185` | Failed queries & credit-cap breaches (crimson) | High-contrast marker bar + `XCircle` legend glyph |
| `--chart-grid` | `rgba(15, 29, 46, 0.09)` | `rgba(237, 244, 251, 0.10)` | Horizontal `1px` baseline rules | Omit redundant vertical chart gridlines |
| `--chart-axis` | `#4c637a` | `#8ea7bf` | `10px`–`11px` `JetBrains Mono` axis labels | Strict `tabular-nums` |

---

## 2. Core Visualization Archetypes

### A. Compute & Storage Sparklines (`templates/Sparkline.tsx`)
- Renders an SVG area-and-polyline telemetry curve driven by `series={1 | 2 | 3 | 4 | 5}` (`fillOpacity="0.14"`, `strokeWidth="1.75"`, `2.5px` terminal dot, optional `1px` `--chart-grid` baseline).
- Automatically pairs with a sibling `<table className="sr-only">` exposing every numeric sample to assistive technologies.

### B. Warehouse Credit Utilization Meters (`templates/WarehouseCostTable.tsx`)
- Renders horizontal `role="progressbar"` tracks (`bg-[var(--gl-gutter)]`) filled by `.gl-meter-fill` (`credit-meter-fill` keyframe) scaled smoothly to actual budget share:
  - `< 80%`: `var(--primary)` sky blue
  - `80% – 94%`: `var(--warning)` amber + visible warning icon
  - `>= 95%`: `var(--destructive)` crimson + `Budget Alert` badge
- Always prints exact right-aligned `tabular-nums` credit figures (`1,482.5 / 2,000 cr`) next to the visual bar.

### C. Tabular SQL Result Grids (`templates/SqlQueryWorkbench.tsx`)
- Renders cool-bordered (`border-[var(--gl-border-subtle)]`) analytical tables with uppercase monospace headers on `var(--gl-gutter)`, right-aligned `tabular-nums` numeric columns, and crisp `.gl-row-fade` selection highlights.

---

## 3. Chart States & Forbidden Practices

- **Loading**: Match exact card and chart dimensions with `.gl-skeleton` bars inside `.gl-card`.
- **Empty**: Centered card state reading `No telemetry samples in selected window` paired with a `Reset range` `.gl-btn-outline` pill.
- **Error**: `var(--gl-crimson-wash)` callout (`role="alert"`) paired with `Retry telemetry` pill.
- **Forbidden**: Multi-stop neon gradients, 3D pie charts, blurry SVG drop shadows, jumping proportional numerals, or color-only legends lacking explicit labels or icons.

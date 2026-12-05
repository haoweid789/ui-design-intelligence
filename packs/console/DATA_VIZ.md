# DATA_VIZ.md — Console Operational Telemetry, Sparklines & Tables (v2.2.0)

Console data visualizations optimize for rapid anomaly detection across query latency, CI pass rates, runner utilization, and deployment cadence on pure white inspector panes (`#ffffff`) and warm dark panes (`#1e1d1b`). Every plot relies on semantic chart tokens, restrained `1px` baselines, `tabular-nums`, and non-color shape cues.

---

## 1. Dual-Mode Colorblind-Safe 5-Series Palette

Always consume `--chart-1` through `--chart-5` (never hardcoded `#hex` values) so charts remain crisp and accessible across Light and Dark polarity:

| Token | Light Mode | Dark Mode | Operational Series Role | Non-Color Pattern / Cue |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#2563eb` | `#60a5fa` | Query throughput & CI build volume (decisive blue) | Solid `1.75px` stroke + circular terminal dot |
| `--chart-2` | `#047857` | `#34d399` | Build pass rate & cache hit ratio (emerald) | Solid stroke + `CheckCircle` legend icon |
| `--chart-3` | `#6d28d9` | `#a78bfa` | Scheduled workflows & webhook triggers (violet) | Dashed `6 3` secondary line in multi-series plots |
| `--chart-4` | `#b45309` | `#fbbf24` | Runner queue wait duration (amber) | Dotted `2 3` stroke + `Clock` legend icon |
| `--chart-5` | `#be123c` | `#fb7185` | Build failures & SQL query errors (crimson) | High-contrast column bar + `XCircle` legend icon |
| `--chart-grid` | `rgba(28, 27, 25, 0.09)` | `rgba(243, 242, 238, 0.09)` | Horizontal `1px` baseline rules | Omit redundant vertical chart gridlines |
| `--chart-axis` | `#635f57` | `#a3a097` | `10px`–`11px` `JetBrains Mono` axis labels | Strict `tabular-nums` |

---

## 2. Core Visualization Archetypes

### A. Operational KPI Sparklines (`templates/Sparkline.tsx`)
- Renders an SVG area-and-polyline telemetry curve driven by `series={1 | 2 | 3 | 4 | 5}` (`fillOpacity="0.14"`, `strokeWidth="1.75"`, `2.5px` terminal marker, optional `1px` `--chart-grid` baseline).
- Automatically emits a sibling `<table className="sr-only">` listing every numbered sample so screen-reader operators inspect exact telemetry data.

### B. Tabular SQL Result Grids (`templates/QueryBuilderPanel.tsx`)
- Renders hairline-divided (`border-[var(--cn-border-subtle)]`) dense data grids (`40px` row height) with uppercase monospace column heads on `var(--cn-gutter)`, right-aligned `tabular-nums` numeric columns, and crisp `2px` `.cn-row-snap` blue selection bars on the active row.

### C. CI Pipeline Stage Matrices (`templates/BuildPipelineMatrix.tsx`)
- Pairs horizontal stage pills (`Lint` → `Unit` → `Build` → `Deploy`) with distinct status icons (`CheckCircle`, pulsing dot, `Clock`, `XCircle`), right-aligned `tabular-nums` durations (`01m 42s`), and click-to-inspect log drawers.

---

## 3. Chart States & Forbidden Practices

- **Loading**: Reserve exact card/chart height with `.cn-skeleton` placeholders inside `.cn-pane`.
- **Empty**: Centered hairline box reading `No telemetry samples in selected window` paired with a `Reset range` `.cn-btn-outline` pill.
- **Error**: `var(--cn-crimson-wash)` banner (`role="alert"`) paired with `Retry query` pill.
- **Forbidden**: Multi-stop neon gradients, 3D pie charts, drop-shadowed SVG strokes, non-tabular shifting axis numerals, or color-only legends lacking distinct stroke dash patterns or icons.

# DATA_VIZ.md — Workstation Hardware Telemetry & Chart Tokens (v2.2.0)

## 1. Five-Series Color Palette

Every hardware benchmark chart, thermal curve, and fleet spend breakdown consumes `--chart-1` through `--chart-5`:

| Token | Light Value | Dark Value | Semantic Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0064e0` | `#3b82f6` | Sustained compute throughput & primary series |
| `--chart-2` | `#0f172a` | `#60a5fa` | Baseline chassis reference & comparison series |
| `--chart-3` | `#0d7a5f` | `#34d399` | Power efficiency & thermal headroom |
| `--chart-4` | `#b45309` | `#fbbf24` | Acoustic ceiling (`dBA`) & queue lead time |
| `--chart-5` | `#c81e3a` | `#f87171` | Peak power draw ceiling (`W`) & alerts |

## 2. Colorblind-Safe & Tabular Rules

- Never rely on color alone to distinguish thermal or fleet series: pair colored bars/lines with direct numeric labels, crisp unit suffixes (`W`, `dBA`, `°C`, `GB/s`), and distinct stroke styles or legends.
- Right-align every numeric column in fleet order tables and configurator deltas with `font-variant-numeric: tabular-nums`.
- Render compact inline trends with `templates/Sparkline.tsx`, supplying an accessible `aria-label` describing the start value, end value, and direction.

## 3. Coordinate & Label Collision Prevention

- Grid hairlines use `--chart-grid` (`rgba(16, 20, 26, 0.08)` light / `rgba(242, 245, 250, 0.10)` dark) and axis labels use `--chart-axis` (`#4a5568` light / `#9aa7bc` dark).
- Place any overlaid SVG metric callout inside a solid backdrop pill (`fill="var(--popover)"`, `stroke="var(--border)"`, `rx="4"`) so numerals never cross chart strokes.

# Aurora — Electric Mobility — Data Visualization & Telemetry (v2.2.0)

## 1. 5-Series Colorblind-Safe Mobility Telemetry Palette

Used across 800V DC charging curves, WLTP highway range efficiency comparisons, regenerative energy recovery plots, and regional hub utilization graphs:

| Series Token | Dark Hex | Light Hex | Mobility Metric Mapping |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#f59e0b` | `#b45309` | Series 1 — Peak DC charging power kW (Aurora Amber) |
| `--chart-2` | `#38bdf8` | `#0369a1` | Series 2 — WLTP highway range efficiency (Aurora Cyan) |
| `--chart-3` | `#34d399` | `#047857` | Series 3 — Regenerative braking recovery (Emerald) |
| `--chart-4` | `#e5e7f0` | `#0e1015` | Series 4 — Thermal pack baseline (Alabaster / Carbon) |
| `--chart-5` | `#a78bfa` | `#6d28d9` | Series 5 — Quarterly build reservations (Violet) |

---

## 2. Charging Curves, Range Bars & Accessible Tables

- **800V DC Charging Curve (`Sparkline.tsx`)**: Renders `2px` crisp polyline over `0.15` fill wash, dotted midpoint baseline (`--chart-grid`), terminal node marker, `aria-label`, and a companion `sr-only` `<table>` reporting Min, Average, Max, and Peak values.
- **Calibrated WLTP Range Bars**: `0px` sharp progress tracks animating cleanly via `.au-range-calibrate` (`330ms`) whenever trim or wheel aero changes.
- **Non-Color Differentiation**: Always pair stall status colors with explicit text (`16 / 18 Open`, `Peak Queue`, `Maintenance`) and Phosphor icons.

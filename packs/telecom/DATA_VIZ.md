# Telecom — Global Carrier · Data Visualization & Telemetry Spec (v2.2.0)

---

## 1. Five-Series Colorblind-Safe Carrier Palette

Bind every chart stroke, signal bar, and legend indicator to `--chart-1..5` defined in `tokens.css` so telemetry maintains WCAG AA contrast in both Light and Dark modes:

| Token | Light Hex | Dark Hex | Carrier Series Assignment | Pattern / Dual Encoding |
| :--- | :---: | :---: | :--- | :--- |
| `--chart-1` | `#d9001b` | `#f43f5e` | Downlink 5G mmWave Throughput (`Gbps`) | Solid `2px` line + solid `6x6` `0px` endpoint marker |
| `--chart-2` | `#0f7b4c` | `#34d399` | Regional SLA Uptime Reliability (`%`) | Solid `2px` line + filled status badge icon |
| `--chart-3` | `#0b5ed7` | `#60a5fa` | Fiber Backhaul Capacity (`Gbps`) | `6 3` dashed stroke + hollow `0px` marker |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Peak-Hour p95 Sector Latency (`ms`) | `3 3` dotted stroke + warning triangle icon |
| `--chart-5` | `#52525c` | `#a8a8b5` | 30-Day Historical Carrier Baseline | `1.5px` dashed reference rule |

---

## 2. Coordinate Grid & Collision-Free Labeling

1. **Grid & Axes**: Render horizontal coordinate rules with `stroke="var(--chart-grid)"` (`1px`) and axis ticks in `JetBrains Mono` (`10px–11px`, `tabular-nums`, `fill="var(--chart-axis)"`).
2. **Opaque Callout Backdrops**: Whenever peak values (`PEAK 4.12 Gbps`, `p95 8.4 ms`) appear inside a chart SVG, enclose each text element inside an opaque `0px` `<rect>` with `1px` border positioned with at least `10px` vertical clearance from the polyline and axis labels.
3. **Zero Overlapping Text**: Never stack unspaced numbers horizontally or draw text directly on top of grid lines without an opaque backdrop.
4. **Sharp Line Caps**: Use `strokeLinejoin="miter"` and `strokeLinecap="butt"` so every chart reinforces the `0px` architectural voice.

---

## 3. Sparklines & Accessible Tabular Companion

- `<Sparkline />` renders compact inline 30-day throughput or uptime history (`height: 36px–48px`) with a `0px` `6x6` endpoint block and dashed midpoint baseline.
- Every `<Sparkline />` MUST include `role="img"` with a concise `aria-label` (min, max, latest, unit) AND a hidden `<table className="sr-only">` exposing `Minimum`, `Average`, `Maximum`, `Latest`, and `Samples` to assistive technology.

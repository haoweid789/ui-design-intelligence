# DATA_VIZ.md — Catalog Workshop Telemetry, Sparklines & Chart System (v2.2.0)

Catalog charts serve design-system telemetry: story coverage velocity, visual regression diff rates, accessibility audit pass percentages, render frame timings, and component bundle footprints. Every chart uses crisp `1px` hairlines, tabular monospaced figures, and a calibrated 5-series dual-mode palette that maintains colorblind distinguishability across Midnight Dark and White Catalog Light themes.

---

## 1. Calibrated 5-Series Dual-Mode Palette

Bind every series stroke, area fill, point marker, and legend swatch exclusively to `--chart-1`..`--chart-5` in `tokens.css`—never hardcode ad-hoc hex colors in chart components:

| Series Token | Midnight Dark (Default) | White Catalog Light | Colorblind Pattern / Stroke | Semantic Role |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#f43f8e` (Coral Pin) | `#be185d` (Deep Coral) | Solid `2px` line + circle marker | Primary: story coverage %, active component adoption |
| `--chart-2` | `#38bdf8` (Electric Cyan) | `#0369a1` (Deep Cyan) | Dashed `6 3` + diamond marker | Secondary: cross-platform viewport runs, docs visits |
| `--chart-3` | `#34d399` (Pass Emerald) | `#047857` (Deep Emerald) | Solid `1.75px` + check badge | Health: WCAG 2.2 AA pass rate, clean visual snapshots |
| `--chart-4` | `#fbbf24` (Diff Amber) | `#b45309` (Deep Amber) | Dotted `2 3` + triangle marker | Caution: pending visual diffs, prop schema warnings |
| `--chart-5` | `#a78bfa` (Token Violet) | `#6d28d9` (Deep Violet) | Long-dash `10 4` + ring marker | Footprint: bundle gzip kB, token count growth |
| `--chart-grid` | `rgba(244, 246, 252, 0.08)` | `rgba(17, 24, 39, 0.08)` | `1px` horizontal dashed rules | Quiet reference gridlines |
| `--chart-axis` | `#9aa7c7` | `#4b5563` | `JetBrains Mono 10px` | Axis tick labels (`tabular-nums`) |

---

## 2. Colorblind-Safe & Redundant Encoding Rules

Never rely on hue alone to differentiate telemetry series or visual diff status:
1. Pair line series with distinct stroke-dash arrays (`solid`, `6 3`, `2 3`, `10 4`) or endpoint marker geometries on multi-series charts.
2. Pair bar segments or stacked area regions with subtle SVG diagonal/crosshatch patterns when printing or rendering > 3 adjacent categories.
3. Pair every KPI delta and status badge with an explicit text sign (`+2.1%`, `-3ms`) and semantic `@phosphor-icons/react` icon (`CheckCircle`, `Warning`, `XCircle`).

---

## 3. Drop-In Sparklines, Tooltips & Telemetry Tables

- **Inline Velocity (`templates/Sparkline.tsx`)**: Embed inside `<WorkshopMetricTile />` (`templates/StatusBadge.tsx`) or registry rows using `tone="coral" | "cyan" | "emerald" | "amber" | "violet"` (`fillOpacity="0.15"`, `1.75px` rounded stroke).
- **Interactive Tooltips**: Style chart hover popovers with `.ct-chrome rounded-[8px] px-2.5 py-1.5 font-mono text-[11px] tabular-nums`, displaying series swatch dot, metric name, and formatted value.
- **Screen-Reader Parity**: Every `<Sparkline />` and chart wrapper MUST expose `role="img"`, a descriptive `aria-label`, and an accompanying `<table className="sr-only">` reporting minimum, maximum, latest, and sample count.
- **Async State Parity**: Render fixed-height `.ct-skeleton` boxes during data load, a calm empty card (`No snapshots recorded in the selected 14-day window`) when empty, and a `var(--destructive)` retry banner on failure.

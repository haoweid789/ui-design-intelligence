# DATA_VIZ.md — Leafdb Cluster Telemetry, Sparklines & Tables (v2.2.0)

Leafdb data visualizations surface throughput shifts, vector recall regressions, replica lag spikes, and shard storage skew rapidly across `#062a3a` dark canopy cards and `#f5f9f7` light evergreen surfaces. Every chart relies strictly on semantic chart variables, subtle `1px` baselines, `tabular-nums`, and non-color shape/pattern cues.

---

## 1. Dual-Mode Colorblind-Safe 5-Series Palette

Always consume `--chart-1` through `--chart-5` (never hardcoded `#hex` literals) so telemetry plots preserve contrast across Dark and Light modes:

| Token | Dark Mode (Default) | Light Mode | Database Telemetry Series | Non-Color Pattern / Cue |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#00ed64` | `#00684a` | Document reads & writes (`ops/s`, spring-leaf / forest) | Solid `1.75px` stroke + circular terminal dot |
| `--chart-2` | `#38bdf8` | `#0369a1` | Vector search QPS & index hit ratio (cyan) | Solid stroke + `Sparkle` legend glyph |
| `--chart-3` | `#c084fc` | `#6d28d9` | Aggregation pipeline throughput (violet) | Dashed `6 3` secondary line in multi-series plots |
| `--chart-4` | `#fbbf24` | `#b45309` | Replica sync lag & rebalance latency ms (amber) | Dotted `2 3` stroke + `Clock` legend glyph |
| `--chart-5` | `#fb7185` | `#be123c` | Lock wait queue & unindexed scan spikes (coral) | High-contrast bar / alert cue + `WarningCircle` glyph |
| `--chart-grid` | `rgba(242, 248, 245, 0.09)` | `rgba(0, 30, 43, 0.09)` | Horizontal `1px` baseline rules | Omit noisy vertical gridlines |
| `--chart-axis` | `#8faab0` | `#4e6672` | `10px`–`11px` `JetBrains Mono` axis labels | Strict `tabular-nums` |

---

## 2. Core Visualization Archetypes

### A. Cluster KPI Sparklines (`templates/Sparkline.tsx`)
- Renders an SVG area-and-polyline telemetry curve mapped to `series={1 | 2 | 3 | 4 | 5}` (`fillOpacity="0.16"`, `strokeWidth="1.75"`, `2.5px` terminal node, optional `1px` `--chart-grid` baseline).
- Automatically attaches a sibling `<table className="sr-only">` listing every numbered telemetry sample for screen-reader parity.

### B. Calibrated Shard Storage & Memory Meters (`templates/ClusterTopologyGrid.tsx`)
- Displays horizontal capacity gauges animated smoothly via `.lf-shard-bar` (`@keyframes lfShardBarCalibrate`) with right-aligned `tabular-nums` figures (`64.2 / 128 GB`) and threshold semantic coloring (`--chart-1` healthy, `--warning` > 75%, `--destructive` > 90%).

### C. Explain Stats & Document Trees (`templates/AggregationPipelineCard.tsx`)
- Renders compact stage-by-stage execution telemetry (`docsExamined`, `keysExamined`, `executionTimeMillis`, `indexUsed`) alongside interactive expandable JSON trees (`.lf-doc-expand`) with type-encoded token accents.

---

## 3. Chart States & Forbidden Practices

- **Loading**: Reserve exact card/plot dimensions with `.lf-skeleton` placeholders inside `.lf-card`.
- **Empty**: Centered evergreen hairline frame displaying `No telemetry samples in selected window` with a `Reset window` `.lf-btn-outline` pill.
- **Error**: `var(--lf-coral-wash)` alert (`role="alert"`) paired with a single `Retry telemetry` pill.
- **Forbidden**: Multi-stop neon rainbow fills, 3D pie charts, heavy SVG drop shadows, proportional jumping numerals, or color-only legends missing distinct icons or stroke dash styles.

# DATA_VIZ.md — Searchly Telemetry & Charting Specification (v2.2.0)

Searchly dashboards visualize high-frequency search telemetry—sub-10ms edge latency percentiles, query-per-second throughput, conversion lift, zero-result rates, and neural vector rerank share—using a 5-series semantic palette calibrated for both Midnight-Navy Dark mode and Cloud-White Light mode.

---

## 1. Five-Series Colorblind-Safe Palette (`--chart-1..5`)

| Series | Token | Dark Mode (`#131c3d` panel) | Light Mode (`#ffffff` panel) | Canonical Metric Domain | Secondary Non-Color Encoding |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | `--chart-1` | `#3b82f6` (Electric Blue) | `#1d4ed8` (Deep Electric) | Query throughput (QPS / req/s) | Solid `2px` line, circle endpoint |
| **2** | `--chart-2` | `#38bdf8` (Telemetry Cyan) | `#0369a1` (Deep Sky) | Edge p95 / p99 latency (`ms`) | Solid line + dashed SLA budget cap |
| **3** | `--chart-3` | `#34d399` (Healthy Emerald) | `#047857` (Deep Emerald) | Click-through & conversion lift (`%`) | Dashed `4 2` line / upward trend tag |
| **4** | `--chart-4` | `#fbbf24` (Signal Amber) | `#b45309` (Deep Amber) | Zero-result rate & fallback share | Dotted `2 2` stroke / alert diamond |
| **5** | `--chart-5` | `#a78bfa` (Neural Violet) | `#6d28d9` (Deep Violet) | Hybrid semantic vector rerank share | Area band + numeric legend label |

Supporting grid tokens:
- `--chart-grid`: `rgba(241, 245, 255, 0.09)` (dark) / `rgba(15, 23, 42, 0.08)` (light)
- `--chart-axis`: `#94a3c8` (dark) / `#475569` (light)

---

## 2. Sparklines & Latency Gauge Archetypes

### A. `<Sparkline />` (`templates/Sparkline.tsx`)
- Renders an inline SVG area-polyline bound exclusively to `var(--chart-1..5)` (`series={1 | 2 | 3 | 4 | 5}`) with a subtle `16%` area fill, optional dashed median baseline (`var(--chart-grid)`), and crisp `3px` terminal point indicator.
- Always pairs `role="img"` and a quantitative `aria-label` (`"Edge search latency sparkline: min 2.9 ms, max 6.4 ms, latest 4.1 ms"`) with a hidden `<table className="sr-only">` exposing Minimum, Average, Maximum, Latest, and Sample count.

### B. `<LatencyGaugeCard />` (`templates/StatusBadge.tsx`)
- Combines a `.sr-mono` KPI figure (`4.1 ms`), signed delta pill (`-0.8 ms`), status badge (`Edge Live`), and a full-pill `role="progressbar"` budget meter (`.sr-latency-snap`) showing share of the `10 ms` edge SLA.
- Colors shift deterministically by threshold: `<= 65%` of budget uses `--highlight` (cyan), `<= 100%` uses `--accent` (electric blue), and over-budget uses `--warning` (amber) alongside an explicit status label.

---

## 3. Data Tables & Telemetry Comparison Grids

- **Alignment**: Left-align query strings, index names, and endpoint paths; right-align every numeric column (`Hits`, `p50 ms`, `p95 ms`, `CTR %`, `Zero-Hit %`) in `.sr-mono` (`tabular-nums`).
- **Density**: Keep table headers in uppercase `10px–11px` `.sr-mono` (`tracking-[0.08em]`) on `var(--sr-panel-inset)` with `1px solid var(--border)` row dividers.
- **No Color-Only Encoding**: Never communicate latency regressions or SLA breaches solely via red/amber color—pair every status highlight with a signed numeric delta (`+3.4 ms`), distinct Phosphor icon, and plain-text status badge.
- **Overflow Safety**: Wrap wide comparison tables in `overflow-x-auto` so mobile viewports (`390×844`) scroll cleanly within the table container with `0px` page-level horizontal overflow.

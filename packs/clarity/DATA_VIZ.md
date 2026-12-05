# DATA_VIZ.md — Clarity Grounding Telemetry & Accessible Data Visualization (v2.2.0)

Clarity uses restrained, publication-grade charts to measure **citation recall, retrieval latency, corpus freshness, and source diversity** without disrupting the calm paper reading environment.

---

## 1. Five-Series Colorblind-Audited Token Palette (`--chart-1..5`)

Every chart, sparkline, and distribution bar MUST reference `--chart-1` through `--chart-5` directly from `tokens.css` so Light and Dark modes invert automatically:

| Token | Light Hex | Dark Hex | Primary Semantic Role | Secondary Pattern / Marker |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#20808d` | `#38b2c2` | Grounded citation recall & primary retrieval track | Solid line / filled circle marker |
| `--chart-2` | `#0f172a` | `#94a3b8` | Reference corpus baseline & comparison benchmark | Dashed `4 3` stroke / diamond marker |
| `--chart-3` | `#126e45` | `#38c78a` | Verified primary-source share & healthy SLA | Solid stroke / check-circle badge |
| `--chart-4` | `#9a5608` | `#f2b94b` | Median retrieval latency (`p50`/`p95`) & depth budget | Dotted `2 3` stroke / warning marker |
| `--chart-5` | `#b62d3c` | `#f06a78` | Unsupported claim rate & source timeout errors | High-contrast stroke / cross indicator |

- **Gridlines & Axes**: Render horizontal grid hairlines with `var(--chart-grid)` (`rgba(19, 52, 59, 0.08)` light / `rgba(238, 243, 244, 0.10)` dark) and axis labels in `11px` `JetBrains Mono` `.cl-tabular` using `var(--chart-axis)`.

---

## 2. Colorblind-Safe & Redundant Encoding Rules

Never communicate chart meaning through hue alone:
1. **Stroke & Shape Differentiation**: Pair every multi-series line chart with distinct dash patterns (`solid`, `4 3`, `2 3`) and endpoint markers.
2. **Direct Inline Value Labels**: Print exact numeric values (`96.8%`, `1.12s`, `+4.2 pts`) in `JetBrains Mono` `.cl-tabular` beside KPI headlines and bar endpoints so readers never have to guess values from color keys.
3. **Tabular Screen-Reader Parity**: Every visual chart—including `templates/Sparkline.tsx`—MUST include a descriptive `role="img"` + `aria-label` alongside a `<table className="sr-only">` containing exact point values and captions.

---

## 3. Sparklines, Telemetry KPIs & Citation Audit Tables

### Compact Telemetry Sparklines (`templates/Sparkline.tsx`)
- Render inside `12px`-rounded `.cl-surface-card` KPI tiles (`height: 36px`–`48px`), pairing a `var(--chart-1..5)` `1.75px` rounded stroke with a subtle `14%` area tint below the curve.
- Display the metric title in `12px` `Inter` (`--muted-foreground`), headline figure in `26px` `JetBrains Mono` `.cl-tabular` (`--foreground`), and delta badge via `<StatusBadge />`.

### Source Verification & Benchmark Tables
- Frame tables inside a `--card` with `1px solid var(--border)` outer border and `1px solid var(--cl-hairline-soft)` row rules; avoid zebra striping unless row count exceeds 20 dense telemetry entries.
- Left-align text columns (source title, publisher domain, corpus category); right-align all numeric columns (citation count, grounding recall %, retrieval latency `ms`, freshness age) in `JetBrains Mono` `.cl-tabular`.
- Wrap wide multi-column tables inside an internal `overflow-x-auto` container with a sticky first label column so mobile viewports (`390px`) keep `0px` document overflow.

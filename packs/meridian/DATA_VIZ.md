# DATA_VIZ.md — Meridian — Enterprise Ops Telemetry & Chart Specification (v2.2.0)

Meridian visualizations translate millions of operational events into immediate signal. Every chart uses colorblind-safe contrast separation, `IBM Plex Mono` `tabular-nums` axes, crisp `1px` grid hairlines, and dual Dark/Light CSS variable parity.

---

## 1. Five-Series Operational Telemetry Palette (`--chart-1`..`--chart-5`)

| Series Token | Dark Mode (`#13171d` surface) | Light Mode (`#ffffff` surface) | Primary Telemetry Role | Pattern / Redundant Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#f5b700` (Signal Amber, `9.98:1`) | `#b45309` (Amber-Ochre, `5.02:1`) | Primary throughput, active load, priority metric | Solid `2px` stroke + square endpoint |
| `--chart-2` | `#4da6ff` (Ice Blue, `7.03:1`) | `#0369a1` (Steel Blue, `5.93:1`) | Mesh traffic, secondary cluster, active graph edges | Solid `1.75px` stroke + diamond marker |
| `--chart-3` | `#22c55e` (Nominal Emerald, `7.89:1`) | `#15803d` (Forest Green, `5.02:1`) | SLA compliance, healthy ingest rate, nominal baseline | Long-dash `6 3` stroke + circle marker |
| `--chart-4` | `#a78bfa` (Telemetry Violet, `6.61:1`) | `#6d28d9` (Deep Violet, `7.10:1`) | Cold-tier OLAP batch, archive replay, background jobs | Short-dash `3 3` stroke + triangle marker |
| `--chart-5` | `#ef4444` (Crimson Alert, `4.78:1`) | `#b91c1c` (Crimson Red, `6.47:1`) | Error budget burn, SEV-1 latency spikes, dropped packets | Dotted `2 2` stroke + alert beacon |

### Axis & Gridline Tokens
- **Gridlines (`--chart-grid`)**: `rgba(238, 242, 246, 0.10)` in dark mode, `rgba(15, 20, 25, 0.10)` in light mode. Keep horizontal rules `1px` crisp (`shape-rendering="crispEdges"`).
- **Axis Labels (`--chart-axis`)**: `#8b95a5` in dark mode (`5.94:1` AA on `#13171d`), `#4b5563` in light mode (`7.56:1` AAA on `#ffffff`), set in `IBM Plex Mono` `10px`–`11px` `tabular-nums`.

---

## 2. Colorblind-Safe & Redundant Encoding Rules

Never rely solely on red-vs-green color differences to distinguish healthy vs. critical series:
1. Pair every series hue with a distinct stroke dash pattern (solid vs. dashed vs. dotted) or marker shape (`rect`, `diamond`, `circle`).
2. Annotate severity thresholds directly on the chart canvas with a horizontal dashed hairline and monospaced inline tag (`SLA 200 ms`).
3. Include explicit uppercase text tags (`SEV-1`, `NOMINAL`) in legends, tooltips, and accessible `<table className="sr-only">` summaries.

---

## 3. Component Chart Archetypes

### A. Telemetry Sparkline (`templates/Sparkline.tsx`)
- **Geometry**: Clean rectangular SVG viewport (`180 × 40` default), crisp `1.75px` polyline bound to `var(--chart-1)` (or semantic `tone` mapping to `--chart-1..5`), subtle `12%` opacity fill area, horizontal `1px` dashed median reference line (`var(--chart-grid)`), and a `2.5px` square end-point beacon highlighting the latest sample.
- **Accessibility**: Always exposes `role="img"` and an `aria-label` summarizing min, max, and latest numeric reading.

### B. Supply-Chain & Service Ontology Graph (`templates/OntologyGraphPanel.tsx`)
- **Stage**: Framed inside `.mr-corner-ticks .mr-scan-stage .mr-telemetry-grid` with explicit zoom controls (`-`, `Reset`, `+`) and offscreen animation pause (`data-offscreen`).
- **Nodes**: `2px`-beveled rectangles (`rx="2"`) grouped by domain cluster (`ingest`, `compute`, `logistics`, `alert`) mapped to `--chart-2`, `--chart-1`, `--chart-3`, `--chart-5`. Selected nodes gain a dashed `var(--focus-ring)` outer reticle and solid `2px` connected edges.
- **Keyboard & Screen Readers**: Every node is focusable (`tabIndex={0}`, `role="button"`, `aria-pressed`) with full `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` cycling and a paired `<table className="sr-only">` listing every node, cluster, and throughput metric.

### C. Funnel, Bar & Distribution Tables
- **Inline Horizontal Bars**: Use `2px` sharp fill bars (`h-2 rounded-[var(--radius)]`) inside dense OLAP latency tables backed by `var(--muted)`.
- **Numeric Column Alignment**: Right-align all numeric columns (`text-right font-mono tabular-nums`), left-align identifiers and service names, and keep decimal precision uniform down every column.
- **Hover Readouts**: Floating tooltips use `bg-[var(--popover)] border border-[var(--mr-border-strong)] rounded-[var(--radius)] shadow-[var(--mr-shadow-panel)]` with crisp `IBM Plex Mono` key-value rows—never blurred glass bubbles.

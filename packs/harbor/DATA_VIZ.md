# DATA_VIZ.md — Harbor — Container Platform (v2.2.0)

Container telemetry must remain scannable under rapid engineering triage. Harbor favors structured layer-size bars, horizontal build cache gauges, tabular comparison matrices, and compact multi-series sparklines over ornamental 3D charts.

---

## 1. Five-Series Colorblind-Safe Palette

Bind every visualization series strictly to `--chart-1` through `--chart-5` (never hardcoded hex colors in SVG/TSX). The five hues span distinct luminance and chromatic channels so deuteranopia, protanopia, and tritanopia readers can separate overlapping telemetry cleanly, reinforced with distinct stroke patterns and direct value labels.

| Token | Light Mode | Dark Mode | Default Stroke Pattern | Semantic Container Mapping |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#1d63ed` | `#3b82f6` | Solid `1.75px` | Application layer bytes, build throughput, primary pull rate |
| `--chart-2` | `#047857` | `#34d399` | Solid `1.75px` + circle marker | Build cache hit rate (`%`), healthy running containers |
| `--chart-3` | `#6d28d9` | `#a78bfa` | Dashed `4 2` | Runtime OS/dependency layers, shared volume I/O |
| `--chart-4` | `#b45309` | `#fbbf24` | Dotted `2 2` | Uncached rebuilt layers, memory pressure, warm restarts |
| `--chart-5` | `#be123c` | `#fb7185` | Dash-dot `6 2 2 2` | Failed builds, OOM kills, critical CVE count |

- **Gridlines**: `var(--chart-grid)` (`rgba(20, 25, 35, 0.09)` light; `rgba(241, 245, 249, 0.09)` dark).
- **Axis Labels**: `var(--chart-axis)` (`#525b6c` light; `#94a3b8` dark) in `11px` `JetBrains Mono` (`tabular-nums`).

---

## 2. Core Container Visualization Archetypes

### A. Proportional Layer-Size Bar Table (`ImageLayerInspector.tsx`)
- Each OCI layer renders a `JetBrains Mono` instruction (`FROM`, `RUN`, `COPY`), cache badge (`Cached` in `--chart-2` vs `Rebuilt` in `--chart-4`), proportional horizontal bar (`.hb-layer-bar` scaled relative to the largest layer in the image), and right-aligned byte size (`42.8 MB`).
- Color encodes layer category (`--chart-3` base OS, `--chart-1` application payload, `--chart-4` uncached rebuild) AND is always paired with an explicit text pill (`CACHED` / `REBUILT` / `BASE`) so meaning never relies on hue alone.

### B. Build Cache Hit-Rate Gauge
- A segmented `8px`-tall horizontal meter (`rounded-[var(--radius-xs)]`) inside a hairline card header:
  - Cached segment in `var(--chart-2)` (`#047857` / `#34d399`),
  - Rebuilt segment in `var(--chart-4)` (`#b45309` / `#fbbf24`),
  - Base/unmodified segment in `var(--chart-1)` (`#1d63ed` / `#3b82f6`).
- Always displays an explicit tabular legend (`94.2% cached · 11/12 layers · 14.8 GB / 40 GB budget`).

### C. Compact Telemetry Sparklines (`Sparkline.tsx`)
- Embedded in KPI header strips and registry cards (`height: 36px` default) to show 12-interval build duration, pull volume, or cache ratio trajectories.
- Supports `series={1 | 2 | 3 | 4 | 5}` mapping cleanly to `var(--chart-1..5)` with optional `dashed` prop for secondary overlay differentiation, soft `0.14` area fill, final-point indicator dot, and accessible `<title>` + `aria-label`.

### D. Dark Compute Sizing Table
- Inside charcoal contrast bands, render machine tiers (`Micro` through `XL`) as separated `var(--hb-charcoal-row)` `12px`-radius horizontal rows with right-aligned `tabular-nums` vCPU, RAM, Cache NVMe, and per-minute pricing columns.

---

## 3. Data Visualization Accessibility Rules

- Every SVG chart/sparkline MUST include `role="img"`, `aria-label`, and a `<title>` element summarizing both the metric name and current trend (`"Build cache hit rate: 94.2%, up from 86.0%"`).
- Always provide an adjacent tabular readout or accessible summary row for screen-reader users.
- Avoid animated chart sweeps longer than `420ms` and freeze bar entrance motion immediately under `prefers-reduced-motion: reduce`.

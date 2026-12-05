# DATA_VIZ.md — Edgehost Edge Telemetry & Charting Standard (v2.2.0)

Edgehost charts surface real-time cloud health—request throughput, CDN cache hit ratios, edge function invocations, cold-start latencies, and 5xx anomalies—with strict luminance separation across both Light and Dark themes and redundant encodings for color-vision accessibility.

---

## 1. Five-Series Dual-Mode Telemetry Palette (`--chart-1..5`)

| Token | Light Mode | Dark Mode | Telemetry Role | Pattern / Marker Backup |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0e7490` (Cyan-teal) | `#22d3ee` (Electric cyan) | Global edge requests / throughput | Solid `2px` stroke + circular point marker |
| `--chart-2` | `#14b8a6` (Electric teal) | `#2dd4bf` (Luminous teal) | CDN edge cache hit ratio (%) | Dashed `5 3` stroke + diamond marker |
| `--chart-3` | `#0369a1` (Ocean blue) | `#38bdf8` (Sky blue) | Edge function isolate invocations | Dotted `2 3` stroke + triangle marker |
| `--chart-4` | `#d97706` (Telemetry amber) | `#fbbf24` (Warm gold) | Cold-start P95 latency (ms) | Solid `1.75px` stroke + hollow ring marker |
| `--chart-5` | `#be123c` (Alert crimson) | `#fb7185` (Rose alert) | Failed builds & 5xx edge errors | Heavy `2.25px` stroke + cross (`×`) marker |

- **Gridlines (`--chart-grid`)**: `rgba(15, 34, 40, 0.08)` in Light, `rgba(237, 247, 249, 0.10)` in Dark — horizontal guides only, never heavy vertical cages.
- **Axis Labels (`--chart-axis`)**: `#4a656e` in Light (`6.22:1 AA+`), `#8ab0bb` in Dark (`7.11:1 AAA`), rendered in `11px` `JetBrains Mono` `tabular-nums`.

---

## 2. Sparklines, Latency Bars & Accessible Tables

### 2.1 `<Sparkline />` (`templates/Sparkline.tsx`)
- Renders a crisp semantic `<svg role="img" aria-label={label}>` with subtle translucent fill (`fillOpacity="0.16"`) and `1.75px` rounded stroke mapped to `--chart-1`, `--chart-2`, or `--chart-4`.
- Pair every sparkline beside a concrete `JetBrains Mono` `tabular-nums` summary figure (e.g., `1,420 req/s · +8.4%`) so meaning never relies on visual slope alone.

### 2.2 Regional Latency & Cache-Hit Progress Bars
- Use `6px` rounded pill tracks (`bg-[var(--secondary)]` on light stages or `bg-[var(--eh-contrast-card-raised)]` inside contrast cards) filled with `var(--chart-2)` (`#14b8a6` / `#2dd4bf`) for healthy cache ratios and `var(--chart-4)` when cold-start P95 exceeds `50ms`.
- Never animate bar `width` directly during continuous ticks—prefer CSS `transform: scaleX(...)` with `transform-origin: left center` or crisp discrete transitions guarded by `prefers-reduced-motion`.

### 2.3 Colorblind & Screen-Reader Data Accessibility
- Never encode deployment or region health by hue alone: pair every colored dot or chart series with an explicit text label, unit, and distinct stroke/icon shape.
- For multi-series area/bar charts beyond a simple `<Sparkline />`, include a visually hidden `<table className="sr-only">` containing exact timestamp, region, and value rows so screen-reader users receive identical quantitative fidelity.

# DATA_VIZ.md — Spark Telemetry, HMR Benchmarks & Sparklines (v2.2.0)

Spark data visualizations communicate compiler speed, module graph complexity, and bundle budgets with surgical clarity. Charts avoid glossy 3D shading and rainbow gradients in favor of `1px` hairline reference grids, crisp vector strokes, and direct `JetBrains Mono` `tabular-nums` labeling.

---

## 1. Dual-Mode 5-Series Colorblind-Safe Palette (`--chart-1..5`)

All charts and telemetry bars MUST read semantic `--chart-*` tokens so Dark Mode and Editorial Paper Light Mode invert cleanly with accessible contrast:

| Token | Dark Mode Value | Light Mode Value | Telemetry Series Role | Secondary Pattern / Marker |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#34d399` (Mint) | `#047857` (Deep Emerald) | Primary series — Spark HMR / rebuild time | Solid stroke / filled bar + circle endpoint |
| `--chart-2` | `#8b5cf6` (Electric Violet) | `#6d28d9` (Deep Violet) | Secondary series — Plugin transform & SSR compile | Solid or `6 3` dashed stroke + diamond marker |
| `--chart-3` | `#38bdf8` (Sky) | `#0369a1` (Deep Sky) | Edge hydration / gzipped bundle size | Dotted `2 3` stroke + triangle marker |
| `--chart-4` | `#fbbf24` (Amber) | `#b45309` (Deep Amber) | Dependency pre-bundling / warning threshold | `4 4` dashed line + box marker |
| `--chart-5` | `#f87171` (Coral) | `#b91c1c` (Crimson) | Legacy baseline / regression spikes / failed builds | Cross-hatch or muted contrast bar + `×` marker |
| `--chart-grid` | `rgba(243, 244, 248, 0.08)` | `rgba(22, 24, 29, 0.08)` | Horizontal `1px` reference gridlines | Never use cluttered vertical grids |
| `--chart-axis` | `#9499ad` | `#585e6e` | `11px` `JetBrains Mono` axis labels | Always `tabular-nums` |

---

## 2. Colorblind-Safe Redundancy Rules

Never rely on hue alone to differentiate series or benchmark rows:
1. **Direct Inline Labels**: Every HMR bar in `<HmrBenchmarkPanel />` prints the bundler name (`Spark v4.2`, `Legacy Bundler A`), exact `ms` figure (`14 ms`, `258 ms`), and speedup tag (`18.4x faster`) directly alongside the bar.
2. **Luminance & Fill Separation**: Spark's active bar renders with `--sp-bar-spark` (high-luminance mint-to-violet sweep) while comparison baselines use low-chroma `--sp-bar-legacy`, remaining distinguishable even under deuteranopia, protanopia, or grayscale viewing.
3. **Line & Marker Differentiation**: Multi-series line charts pair distinct dash patterns (`solid`, `6 3`, `2 3`) with explicit legend glyphs.

---

## 3. Sparklines & Benchmark Tables

- **Inline Telemetry Sparklines (`templates/Sparkline.tsx`)**:
  - Driven by `var(--chart-1)` (default mint) or `var(--chart-2)` (violet) with a subtle `0.15` fill wash, `1.75px` rounded polyline stroke, dashed horizontal median reference line (`var(--chart-grid)`), and highlighted latest-sample dot.
  - Always expose `role="img"` and a descriptive `aria-label` (e.g., `"HMR update latency across last 12 saves: 19 ms down to 14 ms"`).
- **HMR Benchmark Bars (`templates/HmrBenchmarkPanel.tsx`)**:
  - Render proportional bar widths inside `.sp-meter-track` animated via `.sp-hmr-bar` (`@keyframes spHmrBarRace`, `scaleX(0 -> 1)`).
  - Align all timing cells right with `sp-mono tabular-nums`.
- **Multi-Series Screen-Reader Tables**:
  - Whenever rendering full multi-series bundle or latency charts, pair the visual `<svg>` with a visually hidden `<table className="sr-only">` exposing exact headers and rows to assistive technology.

---

## 4. Async Visualization States

- **Loading**: Render `.sp-skeleton` bars matching exact row heights inside the panel frame.
- **Empty**: Display `No benchmark samples collected yet` with a single `Run initial benchmark` button.
- **Error**: Render a `var(--destructive-border)` frame explaining `Telemetry stream unavailable` with a `Retry measurement` control.

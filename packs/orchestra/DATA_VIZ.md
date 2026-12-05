# DATA_VIZ.md — Orchestra Observability Charts, Waterfalls & Sparklines (v2.2.0)

Orchestra visualizations prioritize immediate latency, token, and evaluation legibility on dark void decks (`#111822`) and daylight ice-paper surfaces (`#ffffff`). Every plot uses semantic chart tokens, hairline rules, and non-color shape/label cues.

---

## 1. Dual-Mode Colorblind-Safe 5-Series Palette

Always read `--chart-1` through `--chart-5` (never hardcoded hex colors) so graphs adapt immediately across Dark and Light polarity:

| Token | Dark Mode | Light Mode | Observability Series Role | Non-Color Pattern / Cue |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#38bdf8` | `#0284c7` | Primary LLM latency & graph throughput (ice blue) | Solid `1.75px` stroke + circular endpoint |
| `--chart-2` | `#10b981` | `#047857` | Eval pass rate & active tool success (emerald) | Solid stroke + `CheckCircle` legend glyph |
| `--chart-3` | `#a78bfa` | `#6d28d9` | Planner reasoning depth & prompt tokens (violet) | Dashed `6 3` secondary line in multi-series overlays |
| `--chart-4` | `#f59e0b` | `#b45309` | Retry backoff & rate-limit waits (amber) | Dotted `2 3` stroke + `Warning` legend glyph |
| `--chart-5` | `#f43f5e` | `#be123c` | Tool exceptions & guardrail rejections (rose) | High-contrast bar + `XCircle` legend glyph |
| `--chart-grid` | `rgba(237, 242, 247, 0.08)` | `rgba(15, 23, 42, 0.08)` | Horizontal `1px` baseline & percentile rules | Omit vertical grid clutter |
| `--chart-axis` | `#8899ad` | `#475569` | `10px`–`11px` `JetBrains Mono` axis labels | Always `tabular-nums` |

---

## 2. Core Visualization Archetypes

### A. Telemetry Sparklines (`templates/Sparkline.tsx`)
- Renders an SVG area-and-line curve driven by `series={1 | 2 | 3 | 4 | 5}` (`fillOpacity="0.16"`, `strokeWidth="1.75"`, terminal `2.5px` dot, optional `1px` `--chart-grid` baseline).
- Automatically outputs a sibling `<table className="sr-only">` so screen-reader operators receive every exact numeric sample.

### B. Hierarchical Span Waterfalls (`templates/TraceWaterfallPanel.tsx`)
- Renders time-aligned `.oc-span-bar` segments plotted by `(startMs / totalDurationMs) * 100%` offset and `(durationMs / totalDurationMs) * 100%` width (minimum `4%` so sub-5ms spans remain visible and clickable).
- Pairs bar color (`--oc-violet` planner, `--accent` LLM, `--highlight` tool/running, `--warning` guardrail, `--destructive` failure) with explicit monospace span-kind labels (`PLAN`, `LLM`, `TOOL`, `EVAL`) and right-aligned `tabular-nums` durations.

### C. Multi-Series Telemetry Tables & Histograms
- Pair `--chart-1`..`--chart-5` with `registry/backbone/components/charts/*` for latency percentile curves (`p50`, `p95`, `p99`), daily token burn bars, and guardrail pass-rate tables.
- Right-align all numeric columns (`text-right oc-mono tabular-nums`) and lock header borders to `1px solid var(--border)`.

---

## 3. Chart States & Forbidden Practices

- **Loading**: Match final chart height with `.oc-skeleton` blocks inside `.oc-deck`.
- **Empty**: Centered hairline frame reading `No telemetry samples in selected window` with a `Reset window` button.
- **Error**: `var(--oc-rose-wash)` callout with `Retry telemetry query`.
- **Forbidden**: Rainbow multi-stop gradients, 3D pie charts, drop-shadowed SVG strokes, proportional (non-tabular) numbers on axes, or color-only series legends without text/pattern differentiation.

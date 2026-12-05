# DATA_VIZ.md — Alabaster Charts, Benchmarks & Sparklines (v2.2.0)

Alabaster treats data visualizations as quiet editorial figures—clear, muted, and directly legible alongside prose without neon glows or competing decorative gradients.

## 1. Colorblind-Safe Editorial Series Palette
All charts bind strictly to semantic chart tokens from `tokens.css` so Light and Warm Obsidian Dark modes invert automatically:

| Token | Light Hex | Dark Hex | Editorial Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d97757` | `#e08868` | Primary metric / terracotta trend line |
| `--chart-2` | `#6a9bcc` | `#7db0e0` | Comparison baseline / editorial slate blue |
| `--chart-3` | `#788c5d` | `#92a874` | Verified / passing threshold / sage olive |
| `--chart-4` | `#b45309` | `#fbbf24` | Latency / caution quantile / warm ochre |
| `--chart-5` | `#b3402a` | `#f87171` | Error rate / failure slice / warm crimson |
| `--chart-grid` | `rgba(20, 20, 19, 0.08)` | `rgba(245, 243, 236, 0.10)` | Hairline horizontal grid rules |
| `--chart-axis` | `#5e5d59` | `#a8a49b` | Monospace axis ticks and labels |

Never introduce rainbow palettes, neon magenta/cyan gradients, or 3D pie charts.

## 2. Templates & Typographic Rules
- **Inline KPI Trends**: Use `templates/Sparkline.tsx` inside evaluation cards, latency headers, and benchmark digests. Stroke width stays `1.75px` (`strokeLinecap="round"`, `strokeLinejoin="round"`) with a subtle `0.16` area fill tied to `var(--chart-1)`.
- **Full Multi-Series Charts**: Pair Alabaster's `--chart-1..5` variables with `registry/backbone/components/charts/*` for area, bar, or comparison figures.
- **Tabular Numerals**: Every axis label, tooltip value, delta percentage, and benchmark row MUST use `font-mono tabular-nums`.

## 3. States & Screen-Reader Parity
- **Loading / Empty / Error**: Render `.al-skeleton` blocks matching chart height during fetch, a calm parchment card (`No benchmark samples yet`) when empty, and an `<EditorialCallout variant="terracotta">` with a Retry trigger on failure.
- **Accessibility**: Every SVG figure requires `role="img"`, a concise `aria-label` describing the metric and trend, and a `<table className="sr-only">` exposing exact underlying data points (built directly into `templates/Sparkline.tsx`).

# DATA_VIZ.md — Vectorlab Telemetry & Chart Specification (v2.2.0)

## 1. Semantic 5-Series Chart Palette

Vectorlab binds all sparklines, release adoption charts, and performance gauges to five WCAG-calibrated series variables that adapt cleanly between Light (`#f5f5f7`) and Dark (`#111115`) studios:

| Variable | Light Hex | Dark Hex | Primary Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#121216` | `#f5f5f7` | Primary studio metric (Frame rate, active artboards, downloads) |
| `--chart-2` | `#d97706` | `#fbbf24` | Diamond amber highlight (Peak render savings, beta adoption) |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Blueprint cobalt (Plugin API calls, coordinate sync) |
| `--chart-4` | `#047857` | `#34d399` | Stable emerald (Verified builds, pass rate) |
| `--chart-5` | `#9333ea` | `#c084fc` | Halo orchid (Experimental vector shader usage) |
| `--chart-grid` | `rgba(18,18,22,0.08)` | `rgba(245,245,247,0.1)` | Subtle horizontal & vertical reference rules |
| `--chart-axis` | `#555562` | `#a1a1b0` | Axis tick labels in `JetBrains Mono` `11px` `tabular-nums` |

---

## 2. Colorblind-Safe Redundancy

Never rely on hue alone to distinguish data series or build statuses:

- Pair line series with distinct stroke styles (`solid`, `strokeDasharray="4 3"`, `strokeDasharray="2 2"`) and explicit end-point markers (`circle`, `diamond`, `square`).
- Label every chart metric with numeric values formatted via `.toLocaleString("en-US")` and explicit delta directions (`+14.2%`, `-3.8 ms`).

---

## 3. Sparkline & Screen-Reader Accessibility Contract

- Use `templates/Sparkline.tsx` for inline release velocity and frame-time trendlines (`height={34}`–`44`).
- Render a clean `1.75px` rounded stroke (`var(--chart-1)` or custom token) over a subtle `0.12` opacity area fill.
- Include the built-in `<table className="sr-only">` summary caption and point/value rows so screen-reader users receive the exact underlying numbers.
- Place any SVG callout labels inside opaque rounded `<rect rx="6">` pill containers with zero overlap against polylines or axis borders.

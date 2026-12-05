# Advisory — Consulting Hub — Data Visualization Specification (v2.2.0)

## 1. Five-Series Executive Benchmark Palette (`--chart-1..5`)

Every series is distinguishable by both hue and luminance and remains colorblind-safe when paired with explicit labels or dash patterns:

| Series Token | Light Hex | Dark Hex | Semantic Assignment | Pattern / Stroke Aid |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d7a73` | `#2dd4bf` | Base Case EBITDA / Primary Index | Solid 2px line / filled bar |
| `--chart-2` | `#1f2937` | `#e5e7eb` | Peer Median Benchmark | Solid 1.5px line / framed bar |
| `--chart-3` | `#9a3412` | `#fbbf24` | Tight-Credit Downside Scenario | Dashed `5 3` stroke |
| `--chart-4` | `#1d4ed8` | `#60a5fa` | Accelerated Capex Upside | Dotted-dash `8 3 2 3` stroke |
| `--chart-5` | `#6b7280` | `#9ca3af` | 5-Year Historical Trailing Baseline | Fine dashed `2 3` reference line |

---

## 2. Chart Geometry & Legibility Rules

1. **Zero Corner Rounding on Bars**: Use `0px` square ends on all horizontal and vertical benchmark bars to align with Advisory's architectural grid.
2. **No Text-on-Line or Label Collisions**: Place region labels in a dedicated left column (`min-width: 112px`) and right-aligned tabular figures (`min-width: 72px`) outside bar tracks. Inside SVG graphics, every overlaid callout must sit on an opaque `var(--card)` rectangle with at least `8px` vertical clearance from lines.
3. **Baseline Reference Lines**: Render chart gridlines subtly via `var(--chart-grid)` (`rgba(17, 19, 21, 0.10)` light; `rgba(243, 244, 246, 0.10)` dark) and axis labels in `var(--chart-axis)` at `11px` `JetBrains Mono`.
4. **Sparkline Standard (`templates/Sparkline.tsx`)**: Every sparkline renders a hairline midpoint rule, subtle `12%` opacity fill under the trend line, final terminal square marker (`width="5" height="5"`), descriptive `aria-label`, and an accompanying `<table className="sr-only">` reporting minimum, average, maximum, latest value, and sample count.

---

## 3. Tabular Benchmark Matrices

- Right-align all numeric columns (`text-align: right`) with `.av-mono` (`tabular-nums`).
- Separate rows strictly with `1px solid var(--border)` hairlines — avoid loud alternating backgrounds that distract from delta figures.
- Prefix positive shifts with `+` (`+148 bps`, teal `--success`) and contractions with `−` (`−42 bps`, crimson `--destructive`), always accompanied by a directional icon or explicit sign so color is never the sole indicator.

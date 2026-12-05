# DATA_VIZ.md — Estate — Real Estate & Property Analytics & Affordability (v2.2.0)

Estate data visualizations prioritize fast financial comprehension—comparing neighborhood price trajectories, monthly mortgage principal vs. tax splits, and active inventory health—using semantic dual-mode tokens and strict `tabular-nums` alignment.

---

## 1. Five-Series Property & Affordability Palette

All valuation sparklines, affordability breakdown bars, inventory histograms, and neighborhood comparison charts MUST bind directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Light Mode | Dark Mode | Real-Estate Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#00deb6` | `#00deb6` | Principal & Interest (P&I) share / primary neighborhood median price index |
| `--chart-2` | `#ff385c` | `#ff385c` | Property tax & HOA monthly estimate / shortlisted buyer demand |
| `--chart-3` | `#1e2340` | `#93c5fd` | Regional metro benchmark median / total available listings |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Average days on market (DOM) / pending inspection volume |
| `--chart-5` | `#da1249` | `#fb7185` | Price-reduced listings / delinquent or expired alerts |
| `--chart-grid` | `rgba(34, 34, 34, 0.08)` | `rgba(248, 250, 252, 0.10)` | Crisp `1px` horizontal reference gridlines |
| `--chart-axis` | `#6c6c6c` | `#94a3b8` | `JetBrains Mono` `10px–11px` axis ticks & currency scales |

---

## 2. Drop-In Templates & Composition Patterns

### A. Neighborhood Appreciation Sparklines (`templates/Sparkline.tsx`)
- Pair inside market KPI cards, neighborhood drawer headers, or comparable-sales tables to plot 6-month or 12-month median price movement.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Renders an SVG polyline (`stroke="var(--chart-1)"`, `strokeWidth="1.75"`) over a translucent polygon wash (`fill="var(--chart-1)"`, `fillOpacity="0.18"`). Safely returns `null` when `data.length < 2`.

### B. Stacked Monthly Affordability Breakdown (`templates/MortgageCalculatorCard.tsx`)
- Pairs a twilight `#1e2340` (`var(--es-navy-hero)`) estimated monthly total banner (`text-[var(--primary)]`) with a two-segment rounded pill bar:
  - **Principal & Interest**: `bg-[var(--chart-1)]` (`#00deb6`)
  - **Property Tax & HOA**: `bg-[var(--chart-2)]` (`#ff385c`)
- Both percentage labels (`P&I (79%)`, `Tax + HOA (21%)`) and exact dollar sums (`$3,372`, `$773`) lock to `font-mono tabular-nums` and transition smoothly via `.es-bar-settle`.

---

## 3. Formatting, State Parity & Accessibility Rules

- **Numeric Hygiene**: Format currencies (`$685,000`, `$4,200/mo`), percentages (`6.25% APR`, `+4.2% YoY`), and durations (`18 days`) exclusively in `font-mono tabular-nums` so slider drags and hover tooltips never shift column widths.
- **State Parity**: Every analytics card MUST ship with:
  1. **Loading**: `.es-shimmer-track` skeleton matching final chart height (`aria-busy="true"`).
  2. **Empty**: Subtle bordered surface explaining why no trend is available (*"Fewer than 2 recorded sales in this district for the selected window."*).
  3. **Error**: `var(--destructive)` bordered alert banner with a `Retry` button.
- **Accessibility**:
  - Wrap every SVG chart with `role="img"` and a descriptive `aria-label` (e.g., `aria-label="North Hill District 12-month median price trend from $640,000 to $685,000"`).
  - Pair multi-series neighborhood charts with a visually hidden `<table className="sr-only">` exposing exact period values for assistive technologies.
  - Never encode meaning solely by color—always accompany bar segments and legend swatches with explicit text labels and numeric percentages.

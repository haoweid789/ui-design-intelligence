# Bankline — Data Visualization & Financial Telemetry (v2.2.0)

Bankline visualizations prioritize **instant numerical legibility, colorblind differentiation, and crisp tabular alignment** across household cashflow sparklines, APY projections, and monthly category spend meters.

---

## 1. 5-Series Colorblind-Safe Palette (`--chart-1..5`)

| Series | Light Token Value | Dark Token Value | Financial Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0b5ed7` (Trust Blue) | `#60a5fa` (Sky Blue) | Checking liquidity & payroll inflows |
| `--chart-2` | `#0f7b4c` (Forest Green) | `#34d399` (Emerald) | High-yield savings & compounded APY interest |
| `--chart-3` | `#0e7490` (Deep Teal) | `#38bdf8` (Cyan) | Housing, mortgage, and recurring utilities |
| `--chart-4` | `#a15100` (Warm Ochre) | `#fbbf24` (Amber) | Card spend, groceries, and dining outflows |
| `--chart-5` | `#64748b` (Cool Slate) | `#94a3b8` (Silver Slate) | External ACH transfers & tax reserves |

Always pair color encoding with **explicit text labels, numeric percentages, or dash/stroke differentiation** so red-green color vision deficiency never obscures inflows versus outflows.

---

## 2. Sparklines & Coordinate Telemetry Rules

- **Component (`templates/Sparkline.tsx`)**: Renders a responsive SVG polyline (`strokeWidth="2"`, subtle `0.14` area wash, crisp terminal data dot) driven strictly by `var(--chart-1..5)` and `var(--chart-grid)`.
- **Opaque SVG Callout Pills**: Any coordinate label rendered inside a Hero Balance or APY Projection SVG MUST sit inside a solid `<rect rx="4" fill="var(--card)" stroke="var(--border)" />` pill so numbers never intersect gridlines or curve paths.
- **Screen-Reader Data Table**: Every `<Sparkline />` embeds a `className="sr-only"` `<table>` exposing `Minimum`, `Average`, `Maximum`, `Latest`, and `Samples` with exact currency or percentage units.

---

## 3. Category Spend Bars & Statement Ledgers

- Align all monetary columns right (`text-align: right; font-variant-numeric: tabular-nums;`).
- Keep horizontal category spend bars slim (`6px–8px` height, `var(--radius-pill)` track fill) with explicit category label on the left and formatted currency + percentage share on the right (`$1,650.00 · 38%`).

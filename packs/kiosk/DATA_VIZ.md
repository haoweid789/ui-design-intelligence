# DATA_VIZ.md — Kiosk — Commerce Platform Telemetry & Analytics (v2.2.0)

Kiosk commerce analytics combine high-contrast obsidian-teal telemetry surfaces with colorblind-safe multi-currency series palettes and strict `tabular-nums` alignment across both Dark Editorial and Light Checkout modes.

---

## 1. Dual-Mode 5-Series Commerce Palette

All GMV sparklines, checkout conversion funnels, fulfillment latency charts, and multi-currency breakdowns MUST bind directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow fills):

| Token | Dark Stage (Default) | Light Checkout (`[data-theme="light"]`) | Commerce Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#5fd5b6` | `#008060` | Primary GMV velocity & express checkout conversion |
| `--chart-2` | `#95bf47` | `#10b981` | Express wallet uplift & promo-attributed revenue |
| `--chart-3` | `#38bdf8` | `#0284c7` | Multi-currency international & cross-border orders |
| `--chart-4` | `#f59e0b` | `#d97706` | Pending unfulfilled queue & carrier SLA latency |
| `--chart-5` | `#ef4444` | `#dc2626` | Payment declines, fraud holds, & refund rate |
| `--chart-grid` | `rgba(255, 255, 255, 0.10)` | `rgba(2, 9, 10, 0.08)` | Subtle horizontal reference hairlines (`1px`) |
| `--chart-axis` | `#99b3ad` | `#52525b` | `JetBrains Mono` `10.5px` axis ticks & currency labels |

---

## 2. Drop-In Analytics Primitives

### A. GMV & Conversion Sparkline (`templates/Sparkline.tsx`)
- Renders an accessible SVG trend line (`stroke="var(--chart-1)"`, `strokeWidth="1.75"`, round joins) over a translucent `0.18` opacity area fill (`fill="var(--chart-1)"`) with zero hardcoded hex fallbacks.
- Props: `data: number[]`, `label?: string` (defaults to `"Gross merchandise volume trend"`), `height?: number` (defaults to `36`). Safely returns `null` when `data.length < 2`.
- Embed directly inside KPI tiles, checkout conversion panels, or SKU detail drawers to reveal 24-hour / 7-day momentum.

### B. Conversion Telemetry Pair (`templates/StorefrontConversionCard.tsx`)
- Pairs interactive checkout totals with the `.kk-teal-card` metric summary (`98.7%` one-tap completion, `+15.4%` uplift chip, `310 ms` median pay latency).

---

## 3. Formatting, 4-State Parity & Accessibility Rules

- **Strict Numeric Alignment**: Render every currency value (`$128,490`), percentage (`98.7%`, `+15.4%`), order count, and latency (`310 ms`) in `font-mono tabular-nums` so columns and live tooltips never shift horizontally.
- **Required Panel States**:
  1. **Loading**: `.kk-skeleton` block matching the exact chart height inside `rounded-[var(--radius-card)] border border-[var(--border)]`.
  2. **Empty**: Centered `Package` or `ChartLineUp` icon with concrete copy (*"No completed orders in this 7-day window. Switch range or publish your storefront."*).
  3. **Error**: `var(--destructive)` bordered alert banner with `Retry` trigger.
- **Accessibility**: Every SVG visualization MUST expose `role="img"` + descriptive `aria-label` summarizing time range and metric direction, pair multi-series charts with a `<table className="sr-only">` data table, and differentiate multi-series lines with explicit text labels—never color alone.
- **Anti-Patterns**: Never render 3D pie charts, unlabelled legends, or hardcoded dark-only hexes inside shared analytics widgets.

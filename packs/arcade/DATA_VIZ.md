# DATA_VIZ.md — Arcade — Creator Commerce Revenue Charts & Ledgers (v2.2.0)

Arcade data visualizations pair punchy color-blocked pop fills with crisp `2px` ink strokes and tabular monospace precision so creators can audit daily drops, 10% platform fee splits, and weekly settlement velocity at a glance.

---

## 1. 5-Series Pop Token Palette (`--chart-1` .. `--chart-5`)

Bind every SVG path, bar fill, area polygon, and legend chip strictly to semantic chart custom properties—never hardcoded hex arrays or decorative rainbow gradients:

| Token | Light Mode | Dark Mode | Creator-Commerce Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#ff90e8` | `#ff90e8` | Primary gross storefront revenue & `<Sparkline />` area wash |
| `--chart-2` | `#ffc900` | `#ffc900` | Net creator payouts (90% post-fee settlement series) |
| `--chart-3` | `#23a094` | `#34d399` | Direct storefront conversions & recurring memberships |
| `--chart-4` | `#f1f333` | `#f1f333` | Affiliate links, coupon campaigns, & creator cross-promos |
| `--chart-5` | `#dc341e` | `#f87171` | Refunds, disputed charges, & held payouts |
| `--chart-grid` | `rgba(0, 0, 0, 0.12)` | `rgba(244, 244, 240, 0.14)` | Subtle horizontal reference rules behind bar & line plots |
| `--chart-axis` | `#000000` | `#f4f4f0` | `Space Mono` `10px–11px` axis ticks & stroke baselines |

---

## 2. Drop-In Templates & Composition Patterns

### A. Sales Velocity Sparklines (`templates/Sparkline.tsx`)
- Props: `data: number[]`, `label?: string`, `height?: number` (default `36`).
- Renders a bold `stroke="var(--foreground)"` (`strokeWidth="2"`) polyline over a `fill="var(--chart-1)"` (`fillOpacity="0.28"`) area polygon. Safely returns `null` when `data.length < 2`.
- Embed inside KPI metric cards or beside individual product rows to visualize 7-day or 30-day revenue momentum.

### B. Itemized Earnings & Fee Ledger (`templates/CreatorPayoutLedger.tsx`)
- Combines a high-contrast `bg-[var(--highlight)] text-[var(--highlight-foreground)]` summary banner, `7d`/`30d`/`All` filter pills, a bordered breakdown table (`Product`, `Sales`, `Gross`, `Net (90%)`), and a footer showing exact `GROSS` minus `PLATFORM 10%` alongside the tactile `Request Payout` CTA.

---

## 3. Formatting, States & Accessibility Rules

- **Numeric Alignment**: Every currency figure (`$2,166`), unit count (`114`), percentage (`90%`), and axis tick MUST use `font-mono tabular-nums` and right-align in table columns.
- **Bar & Chart Framing**: Frame chart cards with `ar-card p-5`; keep bar corner radii crisp (`rx="2"` maximum) with `stroke="var(--border)"` (`strokeWidth="1.5"`) for authentic neo-brutalist print contrast.
- **4-State Parity**: Implement `.ar-skeleton` bordered chart placeholders (Loading), dashed empty chart state with `"Publish your first drop to unlock revenue analytics"` (Empty), and `var(--destructive)` error banner with `Retry` (Error).
- **Accessibility**: Wrap every SVG chart with `role="img"` and a descriptive `aria-label`; pair complex multi-series charts with a `<table className="sr-only">` data summary and never rely on color alone without explicit text legends.

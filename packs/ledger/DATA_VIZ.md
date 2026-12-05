# DATA_VIZ.md — Ledger Fintech Charts, Sparklines & Telemetry (v2.2.0)

Financial telemetry in **Ledger — Fintech Studio** prioritizes immediate legibility, colorblind-safe series separation, strict numeric alignment, and zero visual clutter across Light and Dark modes.

## 1. Colorblind-Safe Financial Series Palette

Bind every chart series directly to semantic CSS variables (`var(--chart-1)` through `var(--chart-5)`):

| Token | Light Hex | Dark Hex | Primary Financial Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#533afd` | `#7a73ff` | Net payment volume & MRR primary series |
| `--chart-2` | `#00d4ff` | `#00d4ff` | Gross authorizations & checkout conversion |
| `--chart-3` | `#00b894` | `#34d399` | Settled payouts & collected revenue |
| `--chart-4` | `#ff7a59` | `#fb923c` | Pending settlement & upcoming transfers |
| `--chart-5` | `#ea2261` | `#ff5c8d` | Refunds, chargebacks & declined volume |
| `--chart-grid` | `rgba(6, 27, 49, 0.08)` | `rgba(255, 255, 255, 0.12)` | Subtle horizontal gridlines only |
| `--chart-axis` | `#50617a` | `#b4c2d4` | Monospace axis ticks & date labels |

Never apply rainbow multi-stop gradients, 3D pie projections, or decorative drop shadows behind chart lines.

## 2. Drop-In Templates & Composition
- **KPI Sparklines (`templates/Sparkline.tsx`)**: Embed inside net volume, MRR, and payout KPI cards (`height={34}`–`40`). Uses `var(--chart-1)` stroke (`1.75px`) and `14%` area fill so theme swaps update automatically.
- **Live Payment Flow Diagrams (`templates/BentoFlowCard.tsx`)**: Visualize fee splits (`Platform → $20.00 fee → Merchant`) with animated `ldDashFlow` SVG rails and offscreen pause.
- **Full Area / Bar Charts**: Pair Ledger's `--chart-*` tokens with `registry/backbone/` chart primitives for 30/90-day revenue comparisons. Always keep bar charts zero-based (`yMin = 0`) so volume ratios stay truthful.

## 3. Numeric Formatting, States & Accessibility
- **Tabular Precision**: Apply `.ld-tabular` (`font-mono tabular-nums`) to every axis tick, tooltip figure, currency total (`$142,890.00`), and rate delta (`+18.4%`).
- **Complete Data States**: Every chart container MUST handle **Loading** (skeleton grid matching chart height), **Empty** (`No settled volume in this range`), and **Error** (ruby `var(--destructive)` retry banner).
- **Screen-Reader Parity**: Provide `role="img"`, `<title>`, and a concise `aria-label` on SVG visualizations, paired with a `<table className="sr-only">` exposing period labels and exact formatted totals.

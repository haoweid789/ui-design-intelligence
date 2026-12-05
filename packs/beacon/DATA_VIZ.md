# DATA_VIZ.md — Beacon Telemetry, Sparklines & Chart System (v2.2.0)

Beacon visualizations mirror **high-density desktop telemetry monitors**: dark obsidian surfaces, quiet `1px` gridlines, tabular monospaced figures, and a calibrated 5-series colorblind-safe palette that adapts automatically across Dark and Light modes.

---

## 1. Calibrated Dual-Mode Series Palette

Never apply uncalibrated rainbow gradients or arbitrary neon hues to charts. Bind every stroke, fill, dot, and legend swatch exclusively to the semantic `--chart-1`..`--chart-5` tokens defined in `tokens.css`:

| Series Token | Dark Mode (Default) | Light Mode | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#ff6363` (Beacon Crimson) | `#e11d48` (Rose Crimson) | Primary metric: daily command invocations, active sessions |
| `--chart-2` | `#58a6ff` (Utility Sky) | `#0284c7` (Sky Blue) | Secondary comparison: extension installs, hotkey triggers |
| `--chart-3` | `#59d499` (Verified Mint) | `#059669` (Emerald Mint) | Health & success: cache hit rate, encrypted sync uptime |
| `--chart-4` | `#f59e0b` (Telemetry Amber) | `#d97706` (Deep Amber) | Latency p95/p99, pending queue depth, warning bands |
| `--chart-5` | `#a78bfa` (Plugin Violet) | `#7c3aed` (Deep Violet) | Tertiary category split: custom scripts & AI workflows |
| `--chart-grid` | `rgba(255, 255, 255, 0.08)` | `rgba(17, 18, 21, 0.08)` | Subtle horizontal dashed/solid chart gridlines |
| `--chart-axis` | `#a1a1aa` | `#52525b` | Monospace axis tick labels (`10px`, `tabular-nums`) |

---

## 2. Drop-In Templates & Chart Composition

- **Inline KPI Velocity (`templates/Sparkline.tsx`)**: Embed inside `TelemetryCard` (`templates/StatusBadge.tsx`) or extension analytics tiles. Select semantic series via `tone="crimson" | "sky" | "mint" | "amber" | "violet"` (`fillOpacity="0.16"` translucent area wash + `1.75px` rounded polyline).
- **Full Area, Bar & Breakdown Charts**: Pair Beacon's `--chart-*` tokens with `registry/backbone/components/charts/*` inside `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--bc-specular)]` containers.
- **Frosted Tooltips**: Style interactive hover tooltips with `.bc-glass rounded-[8px] px-2.5 py-1.5 font-mono text-[11px] tabular-nums` displaying exact series swatch dot, metric label, and formatted value.

---

## 3. States, Formatting & Accessibility

- **Tabular Figures**: Every axis tick, legend total, delta percentage (`+18.4%`), and tooltip metric MUST use `font-mono tabular-nums` to eliminate digit jitter during hover scrubbing.
- **Loading / Empty / Error Parity**: Provide fixed-height `.bc-skeleton` placeholders during fetch, a crisp frosted empty card (`No telemetry recorded in the selected 14-day window`) when empty, and a crimson retry banner on API failure.
- **Screen-Reader Parity**: Every `<Sparkline />` and chart container MUST include `role="img"`, a clear `aria-label`, and an accompanying `<table className="sr-only">` summarizing key series statistics.

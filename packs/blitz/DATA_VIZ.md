# DATA_VIZ.md — Blitz Arcade Telemetry & Live Match Charts (v2.2.0)

Blitz telemetry visualizations bring crisp, low-latency HUD clarity to concurrent player curves, tournament lobby throughput, server ping histograms, and player XP progression across both OLED Dark and Light portal modes.

---

## 1. 5-Series Telemetry Token Palette

Every sparkline, bar chart, latency gauge, and arena breakdown MUST bind to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Dark Default | Light Mode | Semantic Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#00e5ff` | `#6842ff` | Primary series — concurrent active players / live lobby load |
| `--chart-2` | `#c7ff5b` | `#0369a1` | Secondary series — daily XP velocity / win-streak trend |
| `--chart-3` | `#6842ff` | `#4d7c0f` | Tertiary series — tournament bracket throughput / match completions |
| `--chart-4` | `#fbbf24` | `#b45309` | Queue duration, frame-time warning budget (`> 16.6ms`) |
| `--chart-5` | `#f43f5e` | `#dc2626` | Packet loss, high-ping spikes (`> 120ms`), relay disconnects |
| `--chart-grid` | `rgba(248, 250, 252, 0.12)` | `rgba(15, 23, 42, 0.10)` | Subtle `1px` coordinate gridlines |
| `--chart-axis` | `#94a3b8` | `#475569` | `JetBrains Mono` `10px`–`11px` tabular axis ticks |

---

## 2. Drop-In Template & Metric Composition

### KPI Telemetry Sparklines (`templates/Sparkline.tsx`)
- Embed inside KPI strips, region latency rows, or featured tournament panels to visualize 24-hour player surges and XP velocity without hurting frame rate.
- Props: `data?: number[]`, `points?: number[]`, `label?: string`, `height?: number` (default `36`).
- Renders a crisp `2px` polyline (`stroke="var(--chart-1)"`) over a `0.18` opacity area fill (`fill="var(--chart-1)"`), with zero hardcoded hex fallbacks so switching `[data-theme="light"]` updates stroke/fill instantaneously. Returns `null` safely if fewer than 2 points are provided.

---

## 3. Formatting, 4-State Parity & Accessibility Rules

- **Mandatory Tabular Numerics**: All player counts (`2,840`), ping values (`18ms`), win ratios (`64.2%`), ELO ranks (`#14`), and timestamps MUST render in `font-mono tabular-nums` so streaming telemetry never shifts neighboring columns.
- **State Parity**: Every telemetry panel MUST ship with:
  1. **Loading**: `.bz-shimmer-track` matching exact chart dimensions inside a `rounded-[var(--radius-lg)]` card (`aria-busy="true"`).
  2. **Empty**: Concise explanation + primary CTA (*"No ranked matches recorded yet. Launch a quick arena match to start tracking ELO."*).
  3. **Error**: `var(--destructive)` disconnect banner (`role="alert"`) with `Reconnect Telemetry` button.
- **Accessibility**:
  - Every SVG chart sets `role="img"` and a descriptive `aria-label` summarizing series scope and time window.
  - Pair multi-series server/tournament charts with a visually hidden `<table className="sr-only">` exposing exact figures for screen readers.
- **Anti-Patterns**: Never use 3D pie charts, cluttered dual-Y axes, or color-only server-health indicators lacking text ping values (`18ms`, `34ms`, `148ms`).

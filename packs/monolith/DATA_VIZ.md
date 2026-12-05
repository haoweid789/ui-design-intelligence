# DATA_VIZ.md — Monolith Stark Cloud Telemetry & Charts (v2.2.0)

Monolith visualizations prioritize **high-density scanability, colorblind-safe series separation, and zero visual clutter** across both Light (`#fafafa`) and Dark (`#000000`) cloud consoles.

---

## 1. Colorblind-Safe Chart Series Tokens

Always pull chart strokes and fills from CSS custom properties—never invent ad-hoc rainbow palettes or neon gradients:

| Series Token | Light Mode | Dark Mode | Telemetry Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#171717` | `#ededed` | Primary baseline (total requests, p50 duration, active deployments) |
| `--chart-2` | `#0070f3` | `#3291ff` | Edge latency trend (`Sparkline` default), regional throughput |
| `--chart-3` | `#50e3c2` | `#50e3c2` | Cache hit rate, healthy 2xx responses, successful builds |
| `--chart-4` | `#f5a623` | `#f5a623` | Cold start latency, queued builds, warning threshold |
| `--chart-5` | `#ee0000` | `#ff4545` | 5xx error spikes, failed builds, SLA budget burn |
| `--chart-grid` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.12)` | Horizontal hairline gridlines (`1px` crisp strokes) |
| `--chart-axis` | `#666666` | `#a1a1a1` | Axis ticks and timestamps in `font-mono text-[10px] tabular-nums` |

---

## 2. Templates & Composition Rules

- **Inline KPI Sparklines (`templates/Sparkline.tsx`)**: Embed inside metric strips for p95 edge latency, build duration, and invocation trends. Uses `var(--chart-2)` (`1.75px` stroke + `0.14` area fill) with automatic min/max scaling.
- **Full-Width Area & Bar Charts**: Pair `tokens.css` chart tokens with `registry/backbone/components/charts/*` when rendering multi-series dashboards. Keep gridlines strictly horizontal (`1px` `var(--chart-grid)`), omit vertical clutter, and align legends left in `font-mono text-[11px]`.
- **Numeric Precision**: Format all tooltip values, axis ticks, percentiles (`p50`, `p95`, `p99`), and deltas with `font-mono tabular-nums` and explicit units (`ms`, `s`, `%`, `req/s`).

---

## 3. Required States & Accessibility

- **Loading**: Render `.mo-skeleton` bars matching the exact chart bounding height so zero layout shift occurs when telemetry arrives.
- **Empty**: Show a centered hairline box (`border border-[var(--border)]`) stating the exact time window (`No edge invocations recorded in the last 24h`) with a `Refresh` action.
- **Error**: Render an inline `var(--status-error-bg)` banner with `Retry telemetry query`.
- **Screen-Reader Parity**: Every chart MUST expose `role="img"`, a descriptive `aria-label` summarizing min/max/latest values, and a visually hidden `<table className="sr-only">` summary (shipped out of the box in `templates/Sparkline.tsx`).

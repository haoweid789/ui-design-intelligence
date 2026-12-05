# DATA_VIZ.md — Cipher Delivery Telemetry & Charts Specification (v2.2.0)

Cipher telemetry visualizations prioritize instant HTTP status comprehension, high-contrast series separation on pure obsidian and light paper canvases, and zero numeric layout jitter.

---

## 1. 5-Series Telemetry Token Palette

Bind every sparkline, throughput area chart, latency histogram, and deliverability breakdown strictly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative neon gradients):

| Token | Dark Default | Light Mode | Telemetry Series Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#38bdf8` | `#0284c7` | Primary delivery velocity / API requests per minute |
| `--chart-2` | `#ffffff` | `#09090b` | Total baseline volume / rolling 7-day average |
| `--chart-3` | `#34d399` | `#059669` | HTTP `2xx` delivered / inbox placement ratio |
| `--chart-4` | `#a78bfa` | `#7c3aed` | Deferred queue / signed webhook retry attempts |
| `--chart-5` | `#ff6465` | `#dc2626` | Hard bounces / HTTP `4xx` & `5xx` delivery failures |
| `--chart-grid` | `rgba(240, 240, 240, 0.10)` | `rgba(9, 9, 11, 0.08)` | Subtle `1px` horizontal reference gridlines |
| `--chart-axis` | `#a1a4a5` | `#52525b` | `JetBrains Mono` `10px–11px` axis ticks and units |

---

## 2. Drop-In Templates & Composition Patterns

### A. Throughput Sparkline (`templates/Sparkline.tsx`)
- Embed inside `.cp-card-sheen` KPI cards alongside deliverability percentages (`99.98%`) or median latency figures (`34ms`).
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Renders a `1.75px` rounded-cap polyline and `0.16` opacity area fill bound strictly to `var(--chart-1)`, safely returning `null` when `data.length < 2`.

### B. Event-Level Delivery Inspection (`templates/WebhookDeliveryTable.tsx`)
- Pair high-level `<Sparkline />` KPI tiles with `<WebhookDeliveryTable />` directly underneath so engineers can drill from aggregate error spikes straight into individual `HTTP 422` / `HTTP 500` signed JSON payloads and trigger one-click `"Replay"`.

---

## 3. Formatting, States & Accessibility Contract

- **Numeric Discipline**: Render every axis tick, hover tooltip readout, latency percentile (`p50`, `p95`, `p99`), and HTTP count in `font-mono tabular-nums` so streaming updates never shift column widths.
- **Required Panel States**: Every telemetry card MUST ship with:
  1. **Loading**: `.cp-skeleton` placeholder matching the exact chart height inside `.cp-card-sheen` (`aria-busy="true"`).
  2. **Empty**: Concise message (`"No delivery metrics recorded in the selected window"`) plus `"Send Test Email"` CTA.
  3. **Error**: `var(--destructive-wash)` alert banner with HTTP code and `Retry` button.
- **Accessibility**: Always provide `role="img"` + informative `aria-label` on `<Sparkline />`, include `<table className="sr-only">` tabular summaries for multi-series charts, and pair every color legend swatch with an explicit text label.
- **Anti-Patterns**: Never render 3D charts, rainbow gradients, unlabelled axes, or rounded capsule bar ends exceeding `4px`.

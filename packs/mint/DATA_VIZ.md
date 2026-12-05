# Mint — Developer Docs — Data Visualization & Telemetry Specification (`v2.2.0`)

Developer portals frequently pair documentation with live API health, p95 latency sparklines, rate-limit utilization bars, and webhook delivery tables. Mint's data-viz layer integrates directly onto the white drafting sheet (and dark pine-slate canvas) using semantic `--chart-1`..`--chart-5` tokens.

---

## 1. 5-Series Telemetry Palette

| Token | Light Mode Hex | Dark Mode Hex | Primary API / Docs Telemetry Encoding |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d9373` | `#2dd4a8` | Series 1 — `2xx` successful requests, delivery uptime, p50 latency |
| `--chart-2` | `#0284c7` | `#38bdf8` | Series 2 — `GET` read throughput, edge cache hits, SDK downloads |
| `--chart-3` | `#b45309` | `#fbbf24` | Series 3 — `429` throttle events, p95 latency spikes, retry queue |
| `--chart-4` | `#7c3aed` | `#a78bfa` | Series 4 — Webhook fan-out deliveries, `PATCH` mutations, schema builds |
| `--chart-5` | `#dc2626` | `#f87171` | Series 5 — `5xx` server errors, signature failures, error-budget burn |

- **Gridlines (`--chart-grid`)**: `rgba(17, 24, 28, 0.08)` in Light mode / `rgba(238, 245, 242, 0.09)` in Dark mode—recedes quietly like drafting paper rules.
- **Axis Labels (`--chart-axis`)**: `#5a686e` in Light mode (`5.77:1 AA`) / `#9db2aa` in Dark mode (`8.51:1 AAA`), set in `10.5px` `JetBrains Mono` with `tabular-nums`.

---

## 2. Sparkline, Funnel & Telemetry Table Rules

1. **Inline Sparklines (`templates/Sparkline.tsx`)**:
   - Render inside `<EndpointMetricCard />` at `32px–40px` height with a `1.75px` rounded stroke (`strokeLinecap="round"`, `strokeLinejoin="round"`), a `1px` `--chart-grid` baseline, and a `14%` opacity area wash beneath the series.
   - Select the series token matching the metric's semantics (`emerald` for uptime/p50, `sky` for throughput, `amber` for throttles, `destructive` for error rate).
2. **Latency & Delivery Tables**:
   - Left-align endpoint paths and status badges; strictly **right-align** all numeric columns (`Requests/m`, `p50`, `p95`, `Error %`) with `.mt-mono` so decimal points and units stack vertically.
   - Separate rows with `1px solid var(--border)` hairlines; highlight hovered rows with `var(--mt-surface-hover)`.
3. **Rate-Limit & Quota Bars**:
   - Display numeric utilization (`412,800 / 500,000 req`) right above a `6px` rounded bar on `var(--mt-surface-raised)` filling with `var(--chart-1)` (`< 75%`), `var(--chart-3)` (`75%–90%`), or `var(--chart-5)` (`> 90%`).

---

## 3. Colorblind-Safe Redundant Encoding

Never rely on hue alone to differentiate HTTP outcomes or chart series:

- **HTTP Status & Method Badges**: Pair distinct text labels (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `200 OK`, `429`, `502`) with semantic tints and distinct Phosphor icons on status pills (`CheckCircle`, `Pulse`, `Lightning`, `Warning`).
- **Multi-Series Line Charts**: Combine series color with distinct stroke patterns (solid for `p50`, `4 3` dashed for `p95`, `2 2` dotted for `p99`) and direct inline end-labels.
- **Accessible SVG Markup**: Every `<svg>` chart MUST declare `role="img"`, an informative `aria-label`, and a matching `<title>` element describing the metric trend for screen readers.

# DATA_VIZ.md — Agentops (`uikit-agentops` v2.2.0)

## 1. Terminal Telemetry 5-Series Palette (`--chart-1..5`)

Calibrated for sharp differentiation on `#0f1513` terminal panes and `#ffffff` Light panes:

| Token | Dark Hex | Light Hex | Execution Telemetry Series |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#10b981` | `#047857` | Tool-call p50 latency (ms) |
| `--chart-2` | `#34d399` | `#065f46` | Token stream velocity (tok/s) |
| `--chart-3` | `#38bdf8` | `#0369a1` | External RPC tool invocation time (ms) |
| `--chart-4` | `#fbbf24` | `#b45309` | Context window & token budget utilization (%) |
| `--chart-5` | `#fb7185` | `#be123c` | Guardrail rejections & killed runs |

- **Coordinate Grid**: `--chart-grid` (`rgba(236, 245, 240, 0.08)` dark, `rgba(12, 23, 19, 0.08)` light).
- **Axis Ticks**: `--chart-axis` (`#87a396` dark, `#4a6359` light) in `JetBrains Mono` (`10px–11px`, `tabular-nums`).

---

## 2. Collision-Free SVG Latency Sparkline Spec

Every sparkline embedded in the Hero Cockpit or Traces Inspector MUST enforce zero text collisions:

1. **Dedicated Coordinate Padding**: Reserve `top >= 26px` for opaque annotation pills, `left >= 34px` for Y-axis ms labels, and `bottom >= 20px` for step labels (`T1..T8`).
2. **Opaque Pill Annotations (`rx="4"`)**: Place summary callouts (`p50 42 ms`, `p95 118 ms`) inside `<g>` containers with an opaque `<rect rx="4" fill="var(--surface)" stroke="var(--border-strong)" />` positioned in the top band well above the plotted polyline peaks.
3. **Screen Reader Parity**: Every `<Sparkline />` ships a hidden `<table className="sr-only">` listing Minimum, Average, Maximum, Latest, and Sample Count.

---

## 3. Token Budget Progress Bar

- Displays `usedTokens.toLocaleString("en-US") / capTokens.toLocaleString("en-US") tok` alongside percentage fill.
- Shifts fill cleanly across thresholds: `< 70%` uses `--chart-1` emerald, `70%–89%` uses `--chart-4` amber, `>= 90%` uses `--chart-5` crimson, paired with explicit text status labels (never color alone).

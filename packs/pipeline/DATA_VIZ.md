# DATA_VIZ.md — Pipeline — Automation Studio (v2.2.0)

## 1. Five-Series Colorblind-Safe Chart Palette

All charts, sparklines, and throughput breakdowns bind to `--chart-1` through `--chart-5` (never hardcoded hex strings in TSX):

| Series Token | Light Mode | Dark Mode | Semantic Role | Non-Color Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#d94300` | `#fb923c` | Triggered workflow runs | Solid line (`2px`), circle marker |
| `--chart-2` | `#0d7a49` | `#34d399` | Succeeded executions | Solid line + checkmark glyph |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Webhook throughput (RPS) | Long-dash (`6 3`), square marker |
| `--chart-4` | `#b45309` | `#fbbf24` | Auto-retried `HTTP 429` steps | Short-dash (`3 3`), triangle marker |
| `--chart-5` | `#6d28d9` | `#c084fc` | AI transform p95 latency (ms) | Dotted (`2 3`), diamond marker |

---

## 2. Sparklines & Step Latency Bars

1. **Sparklines (`templates/Sparkline.tsx`)**:
   - Crisp `2px` rounded-cap polyline with subtle translucent area wash (`fillOpacity={0.12}`), highlighted terminal datum dot, and an accessible `sr-only` `<table>` listing each timestamped value.
   - Gridlines use `1px` `var(--border)` at low contrast so data ink remains primary.
2. **Step Latency Breakdown Bars**:
   - Horizontal proportional bars inside the Execution Trace Drawer compare relative step duration (`Webhook 18 ms`, `Enrich 64 ms`, `Route 11 ms`, `Notify 29 ms`).
   - Every bar renders its exact numeric millisecond label outside or inside a contrast-safe opaque pill (`tabular-nums`) so short bars (`< 15%`) never clip labels.
3. **Tabular Run Ledgers (`templates/TriggerRunLogTable.tsx`)**:
   - Right-align numeric columns (`Steps`, `Latency`, `Retries`), left-align text (`Workflow`, `Event`), and never combine two metrics without a clear separator (` · ` or column gutter) so numbers never visually collide.

---

## 3. Accessibility & Motion in Data Visualization

- Never encode status by color alone: pair every badge or chart series with an icon or explicit label (`Succeeded`, `Retried 429`, `Halted`, `Failed`).
- Pause animated pulsing indicator dots on offscreen charts via `[data-offscreen="true"]`.
- Honor `prefers-reduced-motion: reduce` by rendering static completed bars and polylines immediately.

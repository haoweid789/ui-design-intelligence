# DATA_VIZ.md — Strata — Database Studio Telemetry & Charts (v2.2.0)

Strata data visualizations communicate Postgres cluster health, query throughput, connection saturation, and replication lag with instant tabular precision across both Light and Obsidian Dark modes.

---

## 1. Colorblind-Safe 5-Series Token Palette

All sparklines, latency charts, IOPS bar charts, and storage breakdowns MUST bind strictly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative neon gradients):

| Token | Light Mode | Dark Mode | Primary Database Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#168053` | `#3ecf8e` | Primary throughput (QPS) & committed transactions |
| `--chart-2` | `#3ecf8e` | `#6ee7b7` | Shared buffer cache hit rate & read-replica QPS |
| `--chart-3` | `#0284c7` | `#38bdf8` | Active PgBouncer connections & edge invocations |
| `--chart-4` | `#f59e0b` | `#fbbf24` | p95 SQL latency & WAL replication lag |
| `--chart-5` | `#dc2626` | `#f87171` | Deadlocks, rollbacks, and SQL syntax/auth errors |
| `--chart-grid` | `rgba(23, 23, 23, 0.08)` | `rgba(255, 255, 255, 0.10)` | `1px` subtle coordinate gridlines |
| `--chart-axis` | `#525252` | `#a1a1aa` | `JetBrains Mono` `10.5px` axis ticks & units |

---

## 2. Drop-In Templates & Composition

### A. Query & Pool Sparklines (`templates/Sparkline.tsx`)
- Embed inside `<StudioMetricCard />` (`templates/StatusBadge.tsx`) or compact instance rows to visualize 24-hour QPS, disk IOPS, or p95 latency trends.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Renders a semantic `var(--highlight)` translucent area polygon (`fillOpacity="0.16"`) beneath a crisp `1.75px` `var(--chart-1)` stroke. Returns `null` cleanly if `data.length < 2`.

### B. Tabular Query & Schema Telemetry (`templates/SqlSchemaExplorer.tsx`)
- Displays row payloads, column type definitions, constraint annotations (`PRIMARY KEY`, `UNIQUE NOT NULL`, `FK`), and execution latency (`11.4 ms`) aligned strictly in `JetBrains Mono` with `tabular-nums`.

---

## 3. Formatting, Four-State Parity & Accessibility

- **Numeric Discipline**: Render every KPI metric, axis tick, byte size (`4.2 GB`), latency (`11.4 ms`), and row count (`14,280 rows`) in `font-mono tabular-nums` so numbers never shift horizontally during live polling.
- **Complete 4-State Coverage**: Every telemetry widget MUST support:
  1. **Ready**: Active `<Sparkline />` / chart series + exact summary stat.
  2. **Loading**: `.st-skeleton-shimmer` rectangle matching exact chart dimensions inside `.st-bento-card` (`aria-busy="true"`).
  3. **Empty**: Crisp message (`"No query telemetry recorded in the last 15 minutes."`) + `Run sample query` CTA.
  4. **Error**: `var(--destructive)` alert banner (`role="alert"`) with error code and `Retry` button.
- **Accessibility**: Set `role="img"` + descriptive `aria-label` on every `<svg>` chart (`aria-label="p95 query latency over last 24 hours, averaging 11.4 ms"`), pair complex multi-series charts with a `<table className="sr-only">` readout, and never rely on color alone without explicit text labels or badges.

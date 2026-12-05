# DATA_VIZ.md — Monograph — Plain-Text DB (v2.2.0)

## 1. Five-Series Colorblind-Safe Telemetry Palette

Monograph charts pair high-contrast hues with distinct stroke patterns and direct numeric labels so trends remain readable under deuteranopia, protanopia, and monochrome printing:

| Series Token | Light Hex | Dark Hex | Primary Metric Mapping | Pattern / Marker Backup |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#c2410c` | `#fb923c` | Primary write QPS / active transactions | Solid 2px stroke + filled terminal dot |
| `--chart-2` | `#0b5cad` | `#60a5fa` | Read replica fan-out queries/sec | Solid 2px stroke + sharp endpoint square |
| `--chart-3` | `#15692b` | `#4ade80` | Buffer pool hit ratio / online DDL completion | Dashed `4 2` stroke |
| `--chart-4` | `#9a5800` | `#facc15` | Replication lag milliseconds (p99) | Dotted `2 2` stroke |
| `--chart-5` | `#3f3f46` | `#a1a1aa` | Connection pool utilization baseline | Thin 1.5px hairline |

---

## 2. Chart Geometry & Grid Discipline

- **Strict Sharp Corners**: Bar charts, histogram buckets, and callout tags use `rx="0"` (`0px` corners) aligned to crisp `1px` `--chart-grid` baselines.
- **No Unlabeled Axes**: Always print explicit minimum, latest, and unit labels (`QPS`, `ms`, `%`) in `IBM Plex Mono` with `tabular-nums`.
- **Zero Overlapping Labels**: Every SVG data callout or node annotation sits inside an opaque `0px` backdrop rectangle (`var(--surface)` fill, `1px` `var(--mg-rule)` stroke) positioned away from plotted polylines.
- **Sparkline Accessibility (`Sparkline.tsx`)**: Every `<Sparkline />` renders `role="img"` with a complete `aria-label` summarizing min, max, and latest values PLUS a hidden `<table className="sr-only">` containing exact summary statistics.
- **ASCII + Sparkline Pairing**: Pair `<AsciiTopologyCard />` structural routing diagrams alongside `<Sparkline />` series strips to unite cluster topology with real-time throughput history.

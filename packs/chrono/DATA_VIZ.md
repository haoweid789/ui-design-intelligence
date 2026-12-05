# DATA_VIZ.md — Chrono Scheduling Analytics & Velocity Charts (v2.2.0)

Chrono visualizations communicate scheduling velocity, booking conversion, attendance reliability, and calendar utilization with crisp monochrome clarity and instant semantic color differentiation across Light and Dark themes.

---

## 1. 5-Series Semantic Scheduling Palette (`--chart-1` .. `--chart-5`)

Bind all sparklines, bar charts, utilization heatmaps, and cancellation breakdowns directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative purple gradients):

| Token | Light Mode | Dark Mode | Scheduling Analytics Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#18181b` | `#f5f5f5` | Primary volume — total scheduled meetings & sparkline stroke |
| `--chart-2` | `#22c55e` | `#22c55e` | Positive velocity — confirmed bookings, show rate & sparkline fill |
| `--chart-3` | `#3b82f6` | `#60a5fa` | Routing & changes — round-robin routed or rescheduled slots |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Pending queue — awaiting host confirmation & notice buffers |
| `--chart-5` | `#ef4444` | `#f87171` | Negative signal — canceled meetings, conflicts & no-shows |
| `--chart-grid` | `rgba(36, 36, 36, 0.08)` | `rgba(245, 245, 245, 0.10)` | Subtle `1px` horizontal chart reference rules |
| `--chart-axis` | `#676b75` | `#a1a1aa` | `JetBrains Mono` `10px–11px` date and count ticks |

---

## 2. Drop-In Templates & Composition

### A. Weekly Velocity Sparklines (`templates/Sparkline.tsx`)
- Embed inside `MetricCard` (`templates/StatusBadge.tsx`) or compact event-type rows to show 7-day booking volume or confirmation trend without visual clutter.
- Props: `data: number[]`, `label?: string` (defaults to `"Weekly bookings sparkline"`), `height?: number` (defaults to `36`).
- Renders a `1.75px` rounded stroke in `var(--chart-1)` over a `0.16` opacity `var(--chart-2)` area fill and safely returns `null` when `data.length < 2`.

### B. KPI Telemetry Strip (`templates/StatusBadge.tsx` → `MetricCard`)
- Pair `MetricCard` (`BOOKED THIS WEEK`, `SHOW RATE`, `MEDIAN LEAD TIME`, `CONFLICTS PREVENTED`) with `<Sparkline />` beneath the headline figure.
- Use `font-mono tabular-nums` on every primary count, percentage delta (`+14.2%`), and time-window label (`Last 7 days`).

---

## 3. State Parity, Accessibility & Anti-Patterns

- **4-State Coverage**: Every analytics card MUST ship **Ready**, **Loading** (`.cr-skeleton` matching exact chart height), **Empty** (`"No booking activity yet"` + `"Share your booking link"` CTA), and **Error** (`--destructive-wash` banner + `Retry`).
- **Accessibility**:
  - Every SVG chart carries `role="img"` and a descriptive `aria-label` summarizing scope and trend.
  - Pair multi-series bar or calendar utilization visualizations with a visually hidden `<table className="sr-only">` exposing exact period counts for screen readers.
  - Never communicate booking status by color alone; pair `--chart-2`/`--chart-4`/`--chart-5` fills with explicit text labels (`Confirmed`, `Pending`, `Canceled`).
- **Anti-Patterns**: Avoid 3D pie charts, rainbow palettes, decorative glow shadows on strokes, or non-tabular numbers that shift columns on hover.

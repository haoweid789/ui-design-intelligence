# DATA_VIZ.md — Inboxzero Comms Telemetry & Sparklines (v2.2.0)

Inboxzero telemetry prioritizes immediate operational signal—median response time, daily triage velocity, inbox-zero streak, and async clip engagement—using thin crisp vector strokes, subtle area washes, and dual-mode colorblind-safe series tokens.

---

## 1. Five-Series Colorblind-Safe Palette (`--chart-1`..`--chart-5`)

Always bind chart strokes, fills, gridlines, and axes to semantic CSS custom properties so visualizations remain legible in both Dark and Light themes:

| Token | Dark Mode | Light Mode | Distinct Dash / Shape | Comms Telemetry Role |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#8b5cf6` | `#6d28d9` | Solid `1.75px` · Circle | Primary series: triage velocity & inbox-zero completion |
| `--chart-2` | `#3b82f6` | `#2563eb` | Dashed `4 3` · Diamond | Secondary series: async video-thread clip replies |
| `--chart-3` | `#34d399` | `#047857` | Solid `1.75px` · Check | SLA response targets met & resolved volume |
| `--chart-4` | `#fbbf24` | `#b45309` | Dotted `2 3` · Triangle | Snoozed backlog & waiting-on-reply reminders |
| `--chart-5` | `#f87171` | `#b91c1c` | Long-dash `6 2` · Cross | Urgent escalations & SLA threshold breaches |
| `--chart-grid` | `rgba(244, 243, 248, 0.09)` | `rgba(22, 21, 29, 0.09)` | `1px` horizontal | Quiet horizontal reference hairlines |
| `--chart-axis` | `#9a95ad` | `#5a566b` | `11px` mono | `JetBrains Mono tabular-nums` axis labels |

> **Colorblind Safety Rule**: Never rely solely on hue to separate overlapping series. Combine distinct luminance steps across `--chart-1`..`--chart-5` with stroke-dasharray patterns and direct endpoint value labels.

---

## 2. Sparklines, Histograms & Telemetry Tables

- **KPI Sparkline (`templates/Sparkline.tsx`)**:
  - Supports `series?: 1 | 2 | 3 | 4 | 5` (default `1` -> `var(--chart-1)`), `1.75px` round-capped `<polyline>`, and `0.16` opacity `<polygon>` wash.
  - Pair inside `.iz-panel` KPI cards directly beneath a `26px` `font-mono tabular-nums` headline metric (`14m`, `86 / day`, `99.4%`).
- **Response-Time Histograms & Multi-Series Trend Charts**:
  - Draw horizontal hairlines only (`stroke="var(--chart-grid)"`); omit vertical grid clutter and 3D shading.
  - Render tooltips inside `.iz-panel-elevated rounded-[8px]` containers with right-aligned `font-mono tabular-nums` metrics.
- **Tabular Comms Breakdown Tables**:
  - Header cells use `11px` uppercase monospace (`text-[var(--muted-foreground)]`); numeric columns (`Median Reply`, `Clips Sent`, `SLA Met`) apply `text-right font-mono tabular-nums`.
  - Keep row density at `40px`–`44px` with `border-b border-[var(--border)]`.

---

## 3. States & Screen-Reader Accessibility

- **Loading**: Render matching chart-height `.iz-skeleton` bars inside `.iz-panel rounded-[var(--radius)]`.
- **Empty**: Display a hairline card reading `No response telemetry recorded for this window` alongside a `Reset date range` button.
- **Error**: Show a `var(--destructive)` bordered callout (`Telemetry stream temporarily unavailable`) with a single `Retry fetch` button.
- **Screen-Reader Data Summary**: `<Sparkline />` sets `role="img"` and an explicit `aria-label` (e.g., `"Daily triaged messages: 42 to 86 over 7 days"`). Multi-series charts MUST include a sibling `<table className="sr-only">` listing every time bucket and value.

# DATA_VIZ.md — Haven — Hospitality Rate, Occupancy & Funnel Analytics (v2.2.0)

Haven analytics help travelers compare seasonal pricing windows and help hosts track occupancy, average nightly rate (ADR), booking conversion funnels, and payout splits—using a restrained 5-series dual-mode palette, colorblind-safe multi-channel encoding, and crisp `tabular-nums` alignment.

---

## 1. Five-Series Hospitality Chart Palette (`--chart-1` .. `--chart-5`)

Bind all sparklines, seasonal rate bars, booking funnels, and host payout breakdowns exclusively to `--chart-1` through `--chart-5` (never hardcoded hex arrays):

| Token | Light Mode | Dark Mode | Hospitality Analytics Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#e63956` | `#ff5470` | Primary series — Average nightly rate (ADR) & peak seasonal demand |
| `--chart-2` | `#1f2937` | `#93c5fd` | Comparison series — Destination median nightly benchmark |
| `--chart-3` | `#0f766e` | `#2dd4bf` | Positive health — Occupancy rate (%) & repeat guest share |
| `--chart-4` | `#d97706` | `#fbbf24` | Cost component — Cleaning fee & local hospitality tax breakdown |
| `--chart-5` | `#7c3aed` | `#c4b5fd` | Long-stay cohort — Extended stays (7+ nights) & retreat bookings |
| `--chart-grid` | `rgba(34, 34, 34, 0.08)` | `rgba(245, 245, 247, 0.10)` | Subtle `1px` horizontal gridlines (zero vertical clutter) |
| `--chart-axis` | `#6a6a6a` | `#9ca3af` | `JetBrains Mono` `10px–11px` axis ticks (`5.41:1` light / `6.79:1` dark AA) |

---

## 2. Sparkline, Funnel & Breakdown Table Rules

### A. Seasonal Rate & Occupancy Sparklines (`templates/Sparkline.tsx`)
- Embed inside Host KPI cards (`Average Nightly Rate`, `30-Day Occupancy`, `Repeat Bookings`) or Stay Detail `"Typical seasonal rate"` callouts.
- Props: `data: number[]`, `label?: string`, `height?: number` (default `36`), `tone?: "primary" | "dusk" | "success"` (mapping cleanly to `--chart-1`, `--chart-2`, `--chart-3`).
- Renders a smooth `1.75px` SVG polyline with `0.16` translucent area fill and returns `null` cleanly if `data.length < 2`.

### B. Booking Conversion Funnels & Fee Split Bars
- For traveler-to-reservation funnels (`Views → Wishlist Saves → Checkout → Confirmed`) or nightly price splits (`Base Stay` + `Cleaning` + `Hospitality Taxes`), use horizontal pill bars (`h-2.5 rounded-full`) anchored on `var(--surface)` tracks with direct right-aligned `font-mono tabular-nums` percentages and currency figures.
- Avoid 3D pie charts, radial gauges with thin unreadable arcs, or unanchored dual Y-axes.

### C. Host Earnings & Payout Tables
- Right-align all monetary and percentage columns (`text-right font-mono tabular-nums`).
- Keep column headers in `font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]` over `bg-[var(--surface)]` with `1px solid var(--border)` row hairlines.

---

## 3. Colorblind-Safe Encoding & Accessibility

- **Redundant Encoding**: Never rely on hue alone to distinguish coral (`--chart-1`) from teal (`--chart-3`) or amber (`--chart-4`). Pair series lines with distinct stroke patterns (solid for current stay, dashed `4 3` for destination median), explicit inline legend labels, and hover tooltip badges displaying exact values.
- **Axis & Gridline Contrast**: Keep axis ticks on `var(--chart-axis)` (`>= 5.4:1` light / `>= 6.7:1` dark AA) and gridlines quiet on `var(--chart-grid)` so numeric curves remain immediately scannable.
- **Screen-Reader Access**: Every `<Sparkline />` carries `role="img"` and a descriptive `aria-label` (e.g., `"Northstar Coast 12-week average nightly rate from $215 to $285"`). Multi-series revenue dashboards MUST pair each visual chart with a visually hidden `<table className="sr-only">` exposing tabular values.
- **4-State Chart Parity**: Ship loading skeletons (`.hv-shimmer-track`), empty notices (*"Fewer than 2 completed stays recorded for this date window."*), and destructive retry banners whenever analytics data is fetched asynchronously.

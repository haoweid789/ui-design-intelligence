# DATA_VIZ.md — Publisher — Independent Press

## 1. 5-Series Editorial Telemetry Palette

All publishing charts, revenue trajectories, and cohort tables draw exclusively from `--chart-1` through `--chart-5`:

| Series | Token | Light Mode | Dark Mode | Editorial Meaning | Visual Pattern |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Series 1** | `--chart-1` | `#15803d` | `#30cf43` | Net creator revenue (0% fee) | Solid `2.5px` stroke + soft area fill |
| **Series 2** | `--chart-2` | `#15171a` | `#f4f6f8` | Total active subscribers | Solid `2px` stroke |
| **Series 3** | `--chart-3` | `#3b49df` | `#818cf8` | Annual membership conversions | Solid `2px` stroke + circular markers |
| **Series 4** | `--chart-4` | `#b45309` | `#fbbf24` | Email open-rate percentage | Dotted `2px` (`2 3`) stroke |
| **Series 5** | `--chart-5` | `#be123c` | `#fb7185` | Legacy 10%-fee platform baseline | Dashed `1.75px` (`5 4`) reference curve |

---

## 2. Colorblind-Safe Redundancy Rules

Never rely solely on hue to separate series:
- Pair Series 1 (`0% Fee Net`) as a solid thick stroke with Series 5 (`10% Fee Baseline`) as a dashed line (`strokeDasharray="5 4"`).
- Always label curves in a top-bar legend with matching solid/dashed swatches and numeric end values.
- Support tabular numeric inspection via interactive milestone selection (`Q1`–`Q4`) and right-aligned `tabular-nums` data tables.

---

## 3. Collision-Free SVG Charting Contract

1. **Fixed Coordinate Space**: Define an explicit `viewBox` (e.g. `0 0 560 220`) with dedicated left padding (`56px`) for Y-axis ticks (`$0`, `$200k`, `$400k`) and bottom padding (`28px`) for X-axis quarter ticks (`Q1`–`Q4`).
2. **Opaque Annotation Pills**: Render milestone labels inside opaque `<rect rx="4">` pill containers (`#1e2228` with `rgba(255,255,255,0.16)` stroke on dark hero frames) positioned cleanly above the curve vertex, preventing any glyph-on-line or glyph-on-glyph overlap.
3. **Sparklines (`Sparkline.tsx`)**: Keep sparklines compact (`32px`–`40px` tall), provide `<title>` + `aria-label`, mark the final data point with a crisp terminal dot, and allow users to toggle sparkline visibility from Studio Settings.

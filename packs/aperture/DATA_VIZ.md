# DATA_VIZ.md — Aperture Render Telemetry & Chart Specification (v2.2.0)

Aperture data visualizations monitor **render throughput, GPU cluster utilization, frame latency, and credit burn** without visual clutter. Every chart binds exclusively to `--chart-1..5`, `--chart-grid`, and `--chart-axis` so Dark and Light modes switch cleanly while staying colorblind-legible.

---

## 1. Five-Series Palette (`--chart-1..5`)

| Token | Role | Theater Dark | Editorial Paper Light | Non-Color Pattern Encoding |
| :--- | :--- | :---: | :---: | :--- |
| `--chart-1` | Primary Render Frames / Min | `#818cf8` | `#4f46e5` | Solid `1.75px` stroke + circular endpoint |
| `--chart-2` | Video Diffusion / Motion Pass | `#f472b6` | `#be185d` | Dashed `6 3` stroke + diamond marker |
| `--chart-3` | Completed / Audio-Locked Jobs | `#34d399` | `#047857` | Solid `1.75px` stroke + filled check badge |
| `--chart-4` | Queue Wait Latency / Holds | `#fbbf24` | `#b45309` | Short dash `2 3` stroke + warning icon |
| `--chart-5` | 4K Upscale GPU Utilization | `#38bdf8` | `#0369a1` | Dash-dot `8 3 2 3` stroke + hollow ring |
| `--chart-grid` | Horizontal Hairline Grid | `rgba(245, 247, 255, 0.08)` | `rgba(17, 19, 26, 0.08)` | `1px` crisp horizontal rules only |
| `--chart-axis` | Axis Labels & Timecodes | `#9aa4c2` | `#4e566e` | `JetBrains Mono` `10.5px` `tabular-nums` |

---

## 2. Colorblind-Safe & Accessibility Rules

1. **Redundant Visual Encoding**: Never differentiate two metrics by hue alone. Combine `--chart-*` colors with distinct SVG `strokeDasharray` patterns, Phosphor status icons (`CheckCircle`, `Sparkle`, `Clock`, `WarningCircle`, `VideoCamera`), and explicit text labels.
2. **Screen-Reader Data Summary**: Every `<Sparkline />` and analytical chart MUST set `role="img"` with a clear `aria-label` (for example, `"Render throughput over last 12 intervals"`) AND pair with a sibling `<table className="sr-only">` reporting minimum, maximum, latest value, and sample count.
3. **Zero Static Fake Charts**: Always render SVG/Canvas data dynamically from real series props—never embed rasterized mock chart screenshots.

---

## 3. `<Sparkline />` & `<RenderMetricTile />` Composition

Pair `<RenderMetricTile />` (`templates/StatusBadge.tsx`) with `<Sparkline />` (`templates/Sparkline.tsx`) for render cluster overview strips:
- Keep sparkline heights compact (`32px`–`44px`), polyline `strokeWidth="1.75"`, soft `0.15` fill opacity underneath, and crisp endpoint circle marking the latest sample.
- Align numeric deltas right using `font-mono tabular-nums`, and reserve `--ap-pill-glow` exclusively for 1 featured KPI card per row so focal hierarchy stays sharp.

---

## 4. Dense Render Telemetry Tables

When listing active jobs or benchmark comparisons (`/queue`, `/docs`):
- Use `1px` bottom `--border` row dividers, `--app-bg` or `--surface` sticky headers (`10.5px` uppercase `JetBrains Mono` tracking `+0.08em`), and `12px 16px` cell padding.
- Right-align all numeric columns (`Seed`, `CFG`, `Duration`, `Credits`, `Latency`) with `font-mono tabular-nums`.
- Left-align shot IDs, prompt excerpts (`truncate max-w-[280px]`), and `<StatusBadge />` states.
- Collapse multi-column tables cleanly into stacked shot cards below `640px` (`sm`) with zero horizontal viewport overflow.

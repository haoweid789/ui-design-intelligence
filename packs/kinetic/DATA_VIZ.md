# Kinetic — Motion Web Studio — Data Visualization & Telemetry (v2.2.0)

## 1. 5-Series Colorblind-Safe Studio Palette

Used across spring trajectory plots, edge publish TTFB sparklines, frame-pacing charts, and Core Web Vitals scorecards:

| Series Token | Dark Hex | Light Hex | Studio Telemetry Mapping |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0066ff` | `#0052cc` | Series 1 — Publish velocity & primary curve (Electric Blue) |
| `--chart-2` | `#38bdf8` | `#0369a1` | Series 2 — Spring frame pacing FPS & trajectory (Ice Cyan) |
| `--chart-3` | `#34d399` | `#047857` | Series 3 — Edge CDN cache hit ratio (Emerald) |
| `--chart-4` | `#fbbf24` | `#b45309` | Series 4 — Layout stability shift budget (Amber) |
| `--chart-5` | `#a78bfa` | `#6d28d9` | Series 5 — Hydration bundle delta (Violet) |

---

## 2. Spring Plots, Sparklines & Diff Ledgers

- **Spring Curve Plots**: Draw crisp `2.5px` cyan trajectories over subtle dashed coordinate axes (`0ms`, `200ms`, `400ms`), mark peak overshoot and settle points with filled nodes, and enclose every annotation in an opaque rounded badge pill (`rx="6"`) guaranteeing zero text-on-line collisions.
- **Publish Performance Sparklines (`Sparkline.tsx`)**: Render `2px` polylines over `0.15` fill washes with midpoint gridlines, terminal emphasis circles, `aria-label` descriptions, and companion `sr-only` summary tables.
- **Deployment Diff Rows**: Right-align numeric diffs (`+1.4 KB`, `34 ms`), apply `tabular-nums`, and pair color indicators with Phosphor status icons so meaning never relies on hue alone.

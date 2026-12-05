# DATA_VIZ.md — Newswire Editorial Charts & Dispatch Telemetry (v2.2.0)

Newswire data graphics follow broadsheet print clarity: flat hairline grids, explicit axis labels, direct value annotations, and a colorblind-safe 5-series palette.

---

## 1. 5-Series Editorial Palette (`--chart-1` .. `--chart-5`)

| Token | Light Hex | Dark Hex | Editorial Series Assignment | Non-Color Differentiation |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#c81e1e` | `#ef4444` | Breaking / Live Wire volume | Solid `2px` stroke + circular markers |
| `--chart-2` | `#d97706` | `#f59e0b` | Economy & Markets desk | Dashed `6 3` stroke + square markers |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | Technology & Policy desk | Dotted `2 3` stroke + diamond markers |
| `--chart-4` | `#157347` | `#34d399` | Climate & Science desk | Long-dash `10 4` stroke + triangle markers |
| `--chart-5` | `#525252` | `#a3a3a3` | 7-day baseline / archive avg | Subtle `1.5px` reference hairline |

---

## 2. Chart Framing & Zero-Collision Labeling

1. **Grid & Axes**: Use `var(--chart-grid)` (`rgba(17,17,17,0.1)` light / `rgba(255,255,255,0.12)` dark) for subtle horizontal reference rules and `var(--chart-axis)` for `11px` `JetBrains Mono` axis ticks (`tabular-nums`).
2. **Opaque Callout Pills**: Any peak or live value badge rendered inside an `<svg>` MUST sit inside an opaque rounded `<rect rx="4">` pill (`fill="var(--background)"`, `stroke="var(--border)"`) so text never collides with data curves or gridlines.
3. **Sparklines (`templates/Sparkline.tsx`)**: Inline bureau velocity sparklines render a single `1.75px` `--chart-1` polyline over a `12%` area fill with accessible `<title>` and `role="img" aria-label="..."`.
4. **Numeric Tables**: Right-align all tabular columns (dispatches/hr, reader counts, latency ms, edition totals) with `.nw-tabular` and explicit units (`42 /hr`, `18,450`, `99.98%`).

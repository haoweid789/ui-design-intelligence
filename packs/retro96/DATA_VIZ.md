# Retro96 — Data Visualization Specification (v2.2.0)

Charts and benchmark readouts in **Retro96 — 1996 Web Catalog** emulate print hardware-lab test sheets: crisp `0px` solid bars, explicit coordinate ticks, monospace tabular numerals, and colorblind-safe high-contrast series.

---

## 1. Five-Series Colorblind-Safe Catalog Palette

| Token | Light Value | Dark CRT Value | Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d61f2c` | `#f87171` | Featured Retro96 system benchmark bar / primary series |
| `--chart-2` | `#0000cc` | `#8fb3ff` | Workstation & compute integer throughput series |
| `--chart-3` | `#166534` | `#4ade80` | Disk I/O & SCSI throughput series |
| `--chart-4` | `#9a5b00` | `#fbbf24` | Memory bandwidth / cache efficiency series |
| `--chart-5` | `#6a26a4` | `#c084fc` | Baseline reference / prior-generation comparison series |
| `--chart-grid` | `#c9ccb8` | `#34382d` | `1px` crisp coordinate reference lines |
| `--chart-axis` | `#3d3d3d` | `#b8b8ae` | Axis tick values and unit captions |

---

## 2. Precision Benchmark Bar Chart Rules

1. **Zero Corner Rounding**: All `<rect>` bars and legend swatches render with `rx="0" ry="0"` and a crisp `1px` outline (`stroke="var(--border)"`).
2. **Collision-Free Numeric Labels**: Place numeric score readouts inside an opaque `0px` bordered `<rect>` box offset cleanly past the bar tip (or inside a dedicated right-aligned mono column) so values NEVER collide with bar fills, axis lines, or neighboring series labels.
3. **Explicit Units & Scale**: Always state the unit directly in the chart header (`Integer Index · Higher is faster`, `MB/s Sequential SCSI-2`, `MHz Bus Clock`) and begin quantitative bar scales at `0`.
4. **Interactive Preset Comparison**: Let users toggle workload suites (`CAD / 3D`, `Database I/O`, `Compile Suite`) to watch benchmark bars recalibrate smoothly while keeping axes stable.

---

## 3. Sparklines & Tabular Readouts (`templates/Sparkline.tsx`)

- Render compact performance or price-history sparklines at `32px–44px` height using `stroke="var(--chart-1)"` (`strokeWidth="1.75"`), optional stepped `0px` area fill (`fillOpacity="0.14"`), and crisp terminal square marker (`<rect width="4" height="4" />`).
- Pair every visual chart with either a visible compact table or an `<table className="sr-only">` summary so screen-reader users inspect identical values.

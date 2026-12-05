# DATA_VIZ.md — Broadsheet Editorial Readership & CMS Analytics (v2.2.0)

Broadsheet data visualizations bring newspaper-infographic precision to real-time newsrooms and headless CMS consoles—comparing story readership velocity, paid subscriber conversions, hardware benchmark scores, and API publishing throughput with crisp `1px` rules, zero decorative gradients, and strict `tabular-nums` alignment.

---

## 1. Five-Series Editorial & CMS Chart Palette (`--chart-1` .. `--chart-5`)

Bind every sparkline, bar chart, funnel breakdown, and benchmark table directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays):

| Token | Dark Mode (Default) | Light Paper Mode | Editorial & CMS Series Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#3cffd0` (Acid Mint) | `#0f766e` (Deep Mint-Teal) | Real-time readership velocity & concurrent StoryStream viewers |
| `--chart-2` | `#6c2eff` (Electric Violet) | `#5b21b6` (Royal Violet) | Paid subscriber conversions & deep-dive completion rate |
| `--chart-3` | `#ffd60a` (Signal Amber) | `#b45309` (Ochre Amber) | Hardware review scores & thermal/power lab benchmarks |
| `--chart-4` | `#ff4d79` (Hot Coral) | `#be123c` (Editorial Crimson) | Breaking-news traffic spikes & bookmark velocity |
| `--chart-5` | `#60a5fa` (Signal Blue) | `#1d4ed8` (Cobalt Link) | Headless CMS GraphQL/REST API throughput & webhook deliveries |
| `--chart-grid` | `rgba(244, 244, 246, 0.10)` | `rgba(17, 17, 20, 0.09)` | Crisp `1px` horizontal reference gridlines (never vertical clutter) |
| `--chart-axis` | `#9e9ea8` (`7.10:1 AAA`) | `#5c5c66` (`6.33:1 AA`) | `JetBrains Mono` `10px–11px` uppercase axis ticks & timestamps |

---

## 2. Chart Archetypes & Drop-In Rules

### A. Readership Velocity Sparklines (`templates/Sparkline.tsx`)
- Embed inside newsroom KPI tiles, StoryStream sidebar digests, or CMS webhook monitors.
- Props: `data: number[]`, `label?: string`, `height?: number` (default `38`), `series?: 1 | 2 | 3 | 4 | 5`.
- Renders a crisp `1.75px` SVG polyline (`stroke="var(--chart-N)"`), a restrained `0.16` polygon area tint, and a terminal `2.75px` live endpoint dot. Safely returns `null` when `data.length < 2`.

### B. Subscriber Conversion Funnels & Stacked Bars
- Style funnel bars with flat solid fills (`var(--chart-1)` → `var(--chart-2)` → `var(--chart-5)`), crisp `1px` outer tracks (`border border-[var(--border)] bg-[var(--background)] rounded-full`), and zero blur or drop shadows.
- Pair every bar with right-aligned `font-mono text-xs font-bold tabular-nums` percentages (`34.2%`, `12.8%`, `4.6%`) and explicit stage labels (`Wire Impressions`, `Article Reads`, `Pro Trial`, `Annual Paid`).

### C. Hardware Lab Benchmark Tables
- Present comparative CPU/GPU/battery tests inside `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] overflow-x-auto`.
- Highlight the tested review unit row with `bg-[var(--accent-wash)]` and a crisp `2px` left `border-[var(--primary)]` indicator.
- Right-align every numeric measurement (`118 tok/s`, `41.2 W`, `14h 20m`, `9.2 / 10`) in `font-mono tabular-nums`.

---

## 3. Colorblind-Safe Encoding & Axis Discipline

1. **Redundant Visual Encoding**: Never rely on hue alone to differentiate series in multi-line or stacked charts:
   - Pair `--chart-1` (solid line), `--chart-2` (dashed `6 3` stroke), `--chart-3` (dotted `2 3` stroke), and distinct legend markers (`circle`, `square`, `diamond`, `triangle`) alongside explicit text labels.
   - Maintain clear luminance separation across adjacent series in both Dark (`#111114`) and Light (`#fafaf9`) modes so deuteranopia and protanopia readers distinguish series immediately.
2. **Axis & Gridline Restraint**:
   - Keep horizontal gridlines to `3–4` clean ticks at `1px solid var(--chart-grid)`.
   - Label axes exclusively in `bs-mono-caps` (`10px–11px` `JetBrains Mono` `tabular-nums`, `var(--chart-axis)`) with explicit units (`READS/MIN`, `UTC`, `MS P95`, `SCORE`).
   - Avoid diagonal rotated tick labels—shorten time windows cleanly (`09:00`, `11:00`, `13:00`, `15:00`).
3. **Accessibility & 4-State Parity**:
   - Every chart SVG exposes `role="img"` and a descriptive `aria-label` summarizing direction and bounds (e.g., `"StoryStream hourly readership trend rising from 4,120 to 12,840 concurrent readers"`).
   - Pair multi-series analytics panels with a visually hidden `<table className="sr-only">` containing exact data points.
   - Include matched `.bs-skeleton` loading frames, clear Empty State copy (`"Awaiting at least two telemetry intervals to plot velocity."`), and a `var(--destructive-border)` Error Banner with `"Retry Telemetry"`.

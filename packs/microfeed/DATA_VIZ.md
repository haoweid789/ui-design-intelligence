# DATA_VIZ.md — Microfeed — Social Stream Telemetry & Charting (v2.2.0)

Microfeed visualizations stay restrained and monochrome-first so stream analytics feel native beside hairline post rows rather than bolting on a heavy BI dashboard.

---

## 1. Five-Series Token Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Stream Metric Assignment | Secondary Pattern / Marker |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0a0a0a` | `#f5f5f5` | Primary series — Hourly posts & total conversation volume | Solid `1.75px` stroke + terminal circle |
| `--chart-2` | `#2563eb` | `#60a5fa` | Verified author replies & `@mention` velocity | Dashed `4 3` stroke or cobalt pill dot |
| `--chart-3` | `#047857` | `#34d399` | Repost amplification & community sharing rate | Solid `1.5px` stroke + diamond marker |
| `--chart-4` | `#e11d48` | `#fb7185` | Like resonance & bookmark saves | Dotted `2 3` stroke |
| `--chart-5` | `#b45309` | `#fbbf24` | Moderation queue volume & rate-limit alerts | Diagonal hatch bar fill |

- **Grid & Axis Rules**: Draw horizontal reference guides at `1px` using `var(--chart-grid)` (`rgba(10,10,10,0.08)` light / `rgba(245,245,245,0.10)` dark) and set axis labels at `10px`–`11px` `JetBrains Mono` in `var(--chart-axis)` (`#666666` / `#a3a3a3`).

---

## 2. Colorblind-Safe & Collision-Free SVG Discipline

1. **Dual Encoding**: Never distinguish two series by color alone. Pair stroke color with dash style (`solid` vs `4 3` dashed), direct legend labels, and explicit numeric KPI summaries.
2. **Opaque Badge Pills on Plotted Points**: Every peak value or node callout rendered inside an SVG chart MUST sit inside an opaque `<rect rx="4">` backdrop filled with `var(--card)` and stroked with `var(--border)` with at least `8px` coordinate clearance from plotted curves and neighboring badges.
3. **Tabular Tables & Breakdowns**: Align every numeric column right (`text-right mf-tabular font-mono`), keep row dividers `1px solid var(--border)`, and group thousands via `.toLocaleString("en-US")`.

---

## 3. Component Primitives

- **`templates/Sparkline.tsx`**: Lightweight accessible SVG sparkline (`role="img"`, `aria-label`, `tone="primary" | "cobalt" | "repost"`) with `10%` subtle fill wash and crisp terminal indicator dot.
- **Hero Velocity Telemetry Card**: Interactive `24h` / `7d` switcher updating live SVG curve coordinates, peak callout pill, and three aligned KPI figures (`Posts / hr`, `Reply Depth`, `Verified Share`).

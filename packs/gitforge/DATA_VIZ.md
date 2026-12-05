# DATA_VIZ.md — Gitforge Engineering Velocity & CI/CD Telemetry (v2.2.0)

Engineering metrics in **Gitforge — Code Platform** stay crisp, colorblind-safe, and anchored to tabular monospace precision—measuring commit throughput, PR merge lead time, CI pass rate, queue wait duration, and security advisory burndown across Light and Dark modes.

---

## 1. 5-Series Colorblind-Safe Semantic Palette

Always bind visualization strokes, fills, and legends directly to `--chart-1` through `--chart-5`:

| Token | Light Hex | Dark Hex | Primary Engineering Assignment | Non-Color Distinction |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0969da` | `#58a6ff` | Pull requests opened & commit throughput (blue) | Solid `2px` stroke / circle marker |
| `--chart-2` | `#1a7f37` | `#3fb950` | CI pipeline pass rate & merged PRs (emerald) | Solid stroke + `CheckCircle` icon |
| `--chart-3` | `#8250df` | `#bc8cff` | Production releases & tagged deployments (violet) | Dashed `4 3` stroke / diamond marker |
| `--chart-4` | `#9a6700` | `#e3b341` | Runner queue wait time & review backlog (amber) | Dotted `2 2` stroke / triangle marker |
| `--chart-5` | `#cf222e` | `#ff7b72` | Failed checks & critical security advisories (crimson) | Heavy `2.25px` stroke + `XCircle` icon |
| `--chart-grid` | `rgba(31, 35, 40, 0.08)` | `rgba(230, 237, 243, 0.08)` | Subtle horizontal hairline gridlines | `1px` crisp grid |
| `--chart-axis` | `#59636e` | `#8b949e` | Monospace axis ticks & date labels | `11px` `JetBrains Mono` |

Never apply rainbow gradients, 3D pie projections, or blurred glow filters behind engineering charts.

---

## 2. Sparklines, Velocity Tiles & Tables

- **KPI Sparklines (`templates/Sparkline.tsx`)**: Embed inside `<VelocityMetricCard />` (`templates/StatusBadge.tsx`) for 14-day merge lead time, CI pass rate, deployment frequency, and security advisory counts. Supports `series?: 1 | 2 | 3 | 4 | 5` so each metric binds to `var(--chart-1..5)` automatically across theme polarity switches.
- **Merge Progress Bars**: Render pipeline check ratios with crisp `6px` height tracks (`bg-[var(--muted)] rounded-[var(--radius-xs)]`) and `.gf-merge-bar` (`scaleX(0 → 1)`) fill in `var(--highlight)` (all passed), `var(--primary)` (running), or `var(--destructive)` (failed).
- **Tabular Velocity Tables**: Right-align numeric columns (`Commits`, `Median Review`, `Pass Rate`, `P95 Duration`) using `.gf-mono` (`font-mono tabular-nums`), with sticky `#f6f8fa` / `#161b22` headers and horizontal `.overflow-x-auto` wrapping on mobile.

---

## 3. Accessibility & Async Data States

- **Screen-Reader Data Parity**: Every `<Sparkline />` and chart SVG MUST include `role="img"`, `<title>`, descriptive `aria-label`, and a companion `<table className="sr-only">` exposing period labels and exact numeric figures.
- **Complete States**: Render matching `.gf-skeleton` placeholders while loading, a dashed hairline empty state (`No pipeline runs recorded in the selected 14-day window`) when empty, and a `role="alert"` crimson banner with `Retry` action on telemetry fetch errors.

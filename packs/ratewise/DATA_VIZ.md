# Ratewise — Finance Compare Data Visualization Spec (`DATA_VIZ.md`)

## 1. Five-Series Colorblind-Safe Financial Telemetry Palette

All benchmark bar charts, compound yield curves, and sparklines pull exclusively from `--chart-1` through `--chart-5` so Light and Dark modes stay high-contrast without hardcoded hex values:

| Series Token | Light Mode | Dark Mode | Comparison Role | Secondary Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#0c6b48` | `#34d399` | Top-pick institution APY / yield curve | Solid `2.2px` line + `4px` endpoint circle |
| `--chart-2` | `#10b981` | `#a3e635` | Compounded net return growth | Translucent area wash + bar fill |
| `--chart-3` | `#0b5cad` | `#60a5fa` | National average benchmark | Dashed reference rule (`strokeDasharray="4 3"`) |
| `--chart-4` | `#a15407` | `#fbbf24` | Fee or promotional expiry drag | Dotted threshold line |
| `--chart-5` | `#6d28d9` | `#c084fc` | Cash-back bonus / intro value | Distinct marker badge |

---

## 2. Precision Yield & Benchmark SVG Standards

1. **Coordinate Grid & Benchmarks**: Always plot horizontal gridlines (`stroke="var(--chart-grid)"`) and a clear national average baseline (`0.46%` for savings, `6.85%` for 30-year fixed mortgages) so readers immediately understand spread advantage.
2. **Opaque Pill Callouts (Zero Collisions)**: Every rate callout inside an SVG MUST sit inside an opaque rounded `<rect rx="4" fill="var(--rw-surface-card)" stroke="var(--rw-border-strong)" />` badge positioned clear of strokes and bars.
3. **Assistive Table Parity**: Every `<Sparkline />` and hero telemetry SVG provides `role="img"` with a descriptive summary `aria-label` AND a semantic `.sr-only` `<table>` listing minimum, average, maximum, and latest benchmark values.
4. **Reduced Motion & Offscreen Pause**: Slider-driven bar rescales use `.rw-bar-glide` (`240ms`), disable cleanly under `@media (prefers-reduced-motion: reduce)`, and pause ambient live-feed dots offscreen via `[data-offscreen="true"]`.

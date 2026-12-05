# Neobank — Metal Banking Data Visualization Spec (`DATA_VIZ.md`)

## 1. Five-Series Colorblind-Safe Banking Palette

All sparklines, 7-day FX curves, and liquidity breakdown bars pull exclusively from `--chart-1` through `--chart-5` so Dark and Light modes stay legible without hardcoded hex values:

| Series Token | Dark Mode | Light Mode | Banking Role | Secondary Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#3b82f6` | `#1d4ed8` | Multi-currency liquidity balance | Solid `2px` line + `4px` endpoint dot |
| `--chart-2` | `#10b981` | `#047857` | Savings Vault APY & yield accrual | Solid `2px` line + translucent area wash |
| `--chart-3` | `#f59e0b` | `#b45309` | Mid-market FX rate index | Dashed baseline reference + pill label |
| `--chart-4` | `#a78bfa` | `#6d28d9` | Metal card monthly spend velocity | Stepped bar / marker dot |
| `--chart-5` | `#fb7185` | `#be123c` | Outbound wire / fee variance | Alert highlight with triangular marker |

Never rely on color alone: pair positive/negative rate deltas with directional glyphs (`TrendUp` / `TrendDown`) and explicit `+` / `−` signs.

---

## 2. Precision FX Rate Chart & Sparkline Standards

1. **Grid & Axes**: Plot subtle dashed horizontal reference rules (`stroke="var(--chart-grid)" strokeDasharray="3 3"`) and muted tabular axis ticks (`var(--chart-axis)`, `10px` `JetBrains Mono`).
2. **Zero Label Collisions**: Every plotted quote or peak callout inside an SVG MUST sit inside an opaque rounded backdrop pill (`<rect rx="4" fill="var(--nb-surface-raised)" stroke="var(--nb-border-strong)" />`) positioned clear of the stroke path.
3. **Screen-Reader Parity**: Every `<Sparkline />` and FX chart includes `role="img"` with a concise summary `aria-label` (min, max, latest, unit) AND an accompanying `.sr-only` semantic `<table>` for assistive technology users.
4. **Motion Discipline**: Data updates animate smoothly via `.nb-fx-tick` (`220ms`) and respect `prefers-reduced-motion: reduce`. Offscreen telemetry rings/dots pause automatically via `[data-offscreen="true"]`.

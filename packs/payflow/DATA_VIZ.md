# Payflow — Data Visualization & Orbital Telemetry (v2.2.0)

Payflow pairs monochrome visual authority with warm vermilion-amber trajectory highlights across payment volume sparklines, global settlement maps, and merchant fee calculators.

---

## 1. 5-Series Colorblind-Safe Palette (`--chart-1..5`)

| Series | Light Token Value | Dark Token Value | Payments Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#111111` (Jet Ink) | `#faf7f2` (Warm Ivory) | Peer-to-peer instant send volume |
| `--chart-2` | `#ea580c` (Vermilion-Amber) | `#f59e0b` (Luminous Amber) | Group bill splits & orbital card tap share |
| `--chart-3` | `#047857` (Emerald) | `#34d399` (Mint Emerald) | Incoming reimbursements & cashback credits |
| `--chart-4` | `#1d4ed8` (Cobalt) | `#60a5fa` (Sky Cobalt) | Cross-border USD ↔ EUR corridor volume |
| `--chart-5` | `#78716c` (Warm Stone) | `#a8a29e` (Muted Stone) | Merchant fee rebates & loyalty credits |

Always reinforce series colors with explicit text legends, numeric percentages, or solid-vs-dashed strokes so every trend reads cleanly regardless of color vision.

---

## 2. Orbital Trajectory SVGs & Sparklines

- **Precision Orbital Routing**: Connect global liquidity hubs (`NYC`, `LON`, `TYO`) with thin `1.5px` curved `<path>` arcs (`var(--pf-highlight)` and `var(--pf-border-strong)`). Place EVERY hub name and metric inside an opaque `<rect rx="4" fill="var(--card)" stroke="var(--border)" />` pill positioned cleanly off the curve line so zero text overlaps occur.
- **Sparkline Component (`templates/Sparkline.tsx`)**: Renders a responsive SVG polyline (`strokeWidth="2"`) driven strictly by `var(--chart-1..5)` and `var(--chart-grid)`, paired with `role="img"`, explicit `aria-label`, and an `sr-only` data `<table>`.

---

## 3. Merchant Fee & Split Breakdown Alignment

- Right-align every monetary value (`text-align: right; font-variant-numeric: tabular-nums;`).
- Present fee equations unambiguously (`2.4% + $0.30 per card checkout`) next to live calculated monthly volume outputs.

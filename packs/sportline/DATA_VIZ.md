# DATA_VIZ.md — Sportline — Athletic Retail (v2.2.0)

## 1. Five-Series Colorblind-Safe Telemetry Palette

All biomechanical spec charts and energy-return sparklines bind to `--chart-1..5`:

| Series Token | Light Mode | Dark Mode | Semantic Role | Non-Color Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#111111` | `#ffffff` | Energy return % curve | Solid line (`2px`), circle marker |
| `--chart-2` | `#dc2626` | `#f87171` | Carbon plate stiffness index | Solid bar + crimson spec pill |
| `--chart-3` | `#047857` | `#34d399` | Wet-surface traction score | Dashed stroke (`6 3`) |
| `--chart-4` | `#1d4ed8` | `#60a5fa` | Heel/forefoot stack height (mm) | Square marker |
| `--chart-5` | `#b45309` | `#fbbf24` | Gram weight delta vs class avg | Dotted line (`2 3`) |

---

## 2. Spec Bars & Biomechanical Sparklines

1. **Tech Spec Meter Bars**: Render horizontal stiffness, cushioning, and traction ratings (`0–100`) with exact numeric labels placed cleanly beside each bar in `.sp2-mono` (`tabular-nums`), never overlapping the fill track.
2. **Energy-Return Sparkline (`templates/Sparkline.tsx`)**: Pairs crisp `2px` monochrome curves with an `sr-only` `<table>` listing kilometer-split telemetry values.
3. **Reduced Motion**: Transitions resolve instantaneously under `prefers-reduced-motion: reduce`.

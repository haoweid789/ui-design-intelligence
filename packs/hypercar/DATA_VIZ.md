# DATA_VIZ.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Five-Series Wind-Tunnel & Telemetry Palette

All telemetry charts, aerodynamic downforce envelopes, and sparklines bind exclusively to `--chart-1` through `--chart-5` (never hardcoded hex colors in TSX):

| Token | Dark Mode | Light Mode | Semantic Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d4af37` | `#7c6112` | Primary total aerodynamic downforce curve (solid `2px` trace) |
| `--chart-2` | `#f6f5f0` | `#09090b` | Rear active wing contribution (solid `1.5px` trace) |
| `--chart-3` | `#7dd3fc` | `#0369a1` | Front underbody venturi pressure delta (dashed `5 3` trace) |
| `--chart-4` | `#a5a299` | `#55534d` | Drag envelope baseline (`Cd` reference, dotted `2 3` trace) |
| `--chart-5` | `#f87171` | `#b91c1c` | Thermal / structural ceiling threshold |

---

## 2. Colorblind-Safe Redundancy

Never differentiate telemetry curves by hue alone. Pair every series with:
1. Distinct stroke patterns (solid primary, dashed venturi, dotted reference).
2. Explicit geometric vertex markers at sampled velocity checkpoints (`100`, `200`, `300`, `400 km/h`).
3. Opaque `0px` callout pills displaying exact numeric values and units (`860 kgf`, `0.36 Cd`).

---

## 3. Collision-Free SVG Architecture

- Reserve generous SVG padding (`top: 28`, `right: 28`, `bottom: 36`, `left: 52`) so Y-axis units and X-axis velocity labels never clip or crowd curves.
- Every floating readout pill renders an opaque `<rect rx="0" fill="var(--hc-plinth)" stroke="var(--hc-gold-border)" />` behind its `<text>` element.
- Keep all plotted labels in `JetBrains Mono` at `10px–11px` with `tabular-nums`.
- Pair visual SVG charts with a structured KPI strip or `<table className="sr-only">` so screen-reader users receive identical engineering data.

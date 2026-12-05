# Touring — German Motorsport — Data Visualization & Telemetry (v2.2.0)

## 1. 5-Series Colorblind-Safe Motorsport Telemetry Palette

Used across tachometer arcs, torque curves, lap-delta sparklines, and sector telemetry sheets:

| Series Token | Dark Hex | Light Hex | Motorsport Metric Mapping |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#1c69d4` | `#1554ad` | Series 1 — Powertrain torque curve Nm (Motorsport Cobalt) |
| `--chart-2` | `#e11d48` | `#be123c` | Series 2 — Peak RPM & redline output (Racing Crimson) |
| `--chart-3` | `#38bdf8` | `#0284c7` | Series 3 — Aerodynamic downforce kg (Ice Blue) |
| `--chart-4` | `#34d399` | `#047857` | Series 4 — Sector lap delta improvement (Emerald) |
| `--chart-5` | `#fbbf24` | `#b45309` | Series 5 — Brake thermal headroom (Amber) |

---

## 2. Tachometers, Lap Sparklines & Sector Tables

- **Semicircular SVG Tachometer (`PowertrainTelemetryPanel.tsx`)**: Renders `0–9,000 RPM` radial progress with distinct crimson redline segment (`7,800–9,000 RPM`) and crisp center digital readout enclosed cleanly inside the inner arc radius with zero text collisions.
- **Lap-Delta Sparklines (`Sparkline.tsx`)**: Crisp `2px` polylines over subtle `0.15` fill washes, dotted midpoint baseline, terminal square node, `aria-label`, and companion `sr-only` HTML `<table>`.
- **Non-Color Differentiation**: Always pair circuit status badges with explicit flags (`Verified Lap`, `Chassis Allocated`, `Wet Track`) and Phosphor icons.

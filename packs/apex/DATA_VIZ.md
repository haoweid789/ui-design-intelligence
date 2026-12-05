# DATA_VIZ.md — Apex — Aerospace & Mobility (v2.2.0)

## 1. 5-Series Aerospace Telemetry Palette

All telemetry charts, orbital trajectory envelopes, powertrain torque curves, and sparklines bind strictly to `--chart-1` through `--chart-5`. Every hue passes **WCAG 2.2 AA non-text graphical contrast (`>= 3.0:1`)** against both Dark (`#101116`) and Light (`#ffffff`) chart modules.

| Series Token | Dark Mode Hex | Light Mode Hex | Semantic Channel | Secondary Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#e11d2e` (`3.96:1`) | `#c81626` (`5.84:1`) | Primary thrust / active flight envelope / redline peak | Solid `2px` stroke + square endpoint reticle |
| `--chart-2` | `#38bdf8` (`8.80:1`) | `#0369a1` (`5.93:1`) | Velocity / orbital apogee altitude / aero downforce | Solid `1.75px` stroke + diamond waypoint markers |
| `--chart-3` | `#22c55e` (`8.27:1`) | `#15803d` (`5.02:1`) | Propellant reserve / battery state-of-charge / nominal SLA | Dashed `6 3` stroke when overlaid with Series 1 |
| `--chart-4` | `#f59e0b` (`8.78:1`) | `#b45309` (`5.02:1`) | Thermal shield load / regenerative brake temperature | Dashed `3 3` stroke + threshold horizontal tick |
| `--chart-5` | `#a78bfa` (`6.93:1`) | `#6d28d9` (`7.10:1`) | Guidance downlink signal margin / auxiliary telemetry | Dotted `2 3` stroke |

### Structural Axis & Grid Tokens
- `--chart-grid`: `rgba(247, 248, 250, 0.10)` (Dark) / `rgba(9, 10, 13, 0.10)` (Light) — `1px` crisp reference lines, never heavy opaque bars.
- `--chart-axis`: `#939aa8` (`6.67:1` Dark) / `#505664` (`7.35:1` Light) — `10px–11px` `JetBrains Mono` uppercase labels with `tabular-nums`.

---

## 2. Colorblind-Safe Encoding Rules

Never rely on red-vs-green color separation alone to distinguish critical flight telemetry:
1. **Stroke Geometry**: Pair `--chart-1` (crimson solid) against `--chart-3` (nominal dashed) and `--chart-2` (cyan solid with waypoint crosshairs).
2. **Direct Callout Labels**: Annotate inflection points directly on the curve (`MAX-Q 68S`, `MECO 162S`, `PEAK 1,080 KW`) rather than forcing readers to match a distant legend.
3. **Explicit State Glyphs**: Prefix threshold alerts with `Warning` icons and uppercase codes (`MAX-Q PEAK`, `THERMAL LIMIT`, `NOMINAL`).

---

## 3. Chart Archetypes & Layout Rules

### A. Orbital Trajectory & Flight Envelope (`OrbitalTrajectoryCanvas.tsx`)
- **Geometry**: Wide aspect (`16:7` to `16:9`) inside a sharp `0px` `.ax-module` container on `var(--surface)` with `40px` reticle grid ticks.
- **Layers**:
  1. Altitude/downrange hairline axes (`--chart-grid`, `--chart-axis`).
  2. Reference nominal envelope arc (`stroke="var(--border)"`, dashed `4 4`).
  3. Live traced trajectory curve (`stroke="var(--chart-2)"` ascending to `var(--chart-1)` burn stage via `.ax-trajectory-path`).
  4. Interactive `0px` square stage waypoints (`LIFTOFF`, `MAX-Q`, `MECO`, `ORBIT`, `LANDING`) navigable via click or `ArrowLeft`/`ArrowRight`.
  5. Live telemetry readout strip below the plot displaying Altitude, Velocity, Dynamic Pressure, and Mission Clock in `tabular-nums`.

### B. Telemetry Sparklines (`Sparkline.tsx`)
- **Dimensions**: Compact `36px–48px` height, `100%` container width, `1.75px` crisp polyline with zero rounded line caps (`strokeLinecap="square"`, `strokeLinejoin="miter"`).
- **Reference Baseline**: Include a faint horizontal `1px` dashed mean/threshold baseline (`--chart-grid`) and a `4px × 4px` square terminal marker (`--chart-1` or selected series token).
- **Area Fill**: Subtle flat `fillOpacity="0.12"` beneath the curve; never neon vertical glow gradients.

### C. Spec Calibration Bars (`TelemetrySpecConfigurator.tsx`)
- **Track**: Full-width `3px`–`4px` height track in `var(--muted)` (`0px` corners).
- **Fill**: Animated `.ax-spec-bar-fill` using `var(--highlight)` for baseline metrics and `var(--accent)` (`--chart-1`) when the active trim unlocks peak track/orbital performance.
- **Label Row**: Metric label left (`11px` uppercase mono), value + delta right (`tabular-nums`).

### D. Hairline Telemetry Tables
- Align text columns left and **all numeric columns right** with `font-mono tabular-nums`.
- Separate rows exclusively with `1px solid var(--border)` horizontal hairlines—no alternating banded fills, no vertical cell clutter unless displaying multi-column engineering matrices.
- Keep column headers `11px` uppercase `JetBrains Mono` tracked `+0.10em` in `var(--muted-foreground)`.

---

## 4. Accessibility & Responsive Scaling

- Every SVG chart sets `role="img"` and a quantitative `aria-label` summarizing min, max, latest value, and trend direction.
- Complex multi-waypoint charts (`OrbitalTrajectoryCanvas.tsx`) render a visually hidden `<table className="sr-only">` listing every stage's timestamp, altitude, velocity, and status so screen readers receive complete numerical parity.
- At `390px` mobile width, hide intermediate axis ticks (retain origin, peak, and terminal ticks) so mono tick labels never collide or trigger horizontal overflow.

# DATA_VIZ.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Five-Series Circuit & Engine Telemetry Palette

All circuit speed curves, era torque comparisons, and paddock sparklines reference `--chart-1` through `--chart-5` exclusively:

| Token | Chiaroscuro Dark | Gallery White | Semantic Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d61f1f` | `#c41818` | Active chassis lap velocity & redline curve (racing crimson, solid `2.25px`) |
| `--chart-2` | `#ffffff` | `#0a0a0a` | Reference era benchmark trace (stark monochrome, dashed `5 3`) |
| `--chart-3` | `#a8a8a8` | `#525252` | Braking & deceleration envelope (neutral slate, dotted `2 3`) |
| `--chart-4` | `#7dd3fc` | `#0369a1` | Hybrid KERS deployment sector overlay |
| `--chart-5` | `#f5b942` | `#9a5b06` | Oil / brake thermal threshold indicator |

---

## 2. Non-Color Redundancy & Accessibility

Every telemetry curve conveys meaning without relying exclusively on crimson vs grey hue differences:
1. Distinct stroke patterns (solid primary, dashed reference benchmark).
2. Explicit geometric apex markers (`6px` sharp blocks) at `Sector 1`, `Sector 2`, `Sector 3`, and `Main Straight`.
3. Opaque `rx="0"` readout pills displaying velocity and delta values directly on the canvas.

---

## 3. Collision-Free SVG Framing

- Enforce wide axis padding (`left: 60`, `right: 32`, `top: 34`, `bottom: 34`) so `km/h` / `mph` Y-ticks and `S1–S4` sector labels never touch plotted paths.
- Back every inline SVG annotation with an opaque `<rect rx="0" fill="var(--sd-plinth)" stroke="var(--sd-crimson-border)" />` sized to contain its monospace text cleanly.
- Pair every SVG visualization with a live KPI strip and complete `aria-label` description for screen readers.

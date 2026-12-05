# Showcase — Masonry Gallery — Data Visualization & Analytics (v2.2.0)

## 1. 5-Series Colorblind-Safe Palette

Used for creator portfolio analytics, appreciation velocity sparklines, hiring inquiry funnels, and swatch usage breakdowns:

| Series Token | Light Hex | Dark Hex | Primary Metric Mapping |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d92b6b` | `#f472b6` | Shot saves & appreciations (Rose-Crimson) |
| `--chart-2` | `#0d0c22` | `#e4e4f0` | Portfolio impressions (Gallery Ink) |
| `--chart-3` | `#2563eb` | `#60a5fa` | Studio hiring brief inquiries (Cobalt) |
| `--chart-4` | `#047857` | `#34d399` | Project booking conversion (Emerald) |
| `--chart-5` | `#d97706` | `#fbbf24` | Featured editorial boosts (Amber) |

---

## 2. Sparklines, Swatch Bars & Tables

- **Portfolio Reach Sparklines (`Sparkline.tsx`)**: Render crisp `2px` strokes over subtle `0.14` area fills with a dotted midpoint reference (`--chart-grid`), terminal emphasis dot, descriptive `aria-label`, and a companion `sr-only` HTML `<table>` exposing Min, Avg, Max, and Latest values.
- **Color Swatch Extraction Bars**: Display 5 proportional or equal-width swatch blocks (`8px` radius, `1px solid var(--border)` so near-white swatches remain legible on `#ffffff`), paired with uppercase `.sh-mono` hex labels.
- **Tabular Rate & Performance Matrices**: Right-align numeric columns, enforce `tabular-nums`, and keep row height compact (`44px` minimum for interactive rows).
- **Non-Color Differentiation**: Pair status colors with Phosphor icons (`CheckCircle`, `Clock`, `Sparkle`) and clear text labels so colorblind readers never rely on hue alone.

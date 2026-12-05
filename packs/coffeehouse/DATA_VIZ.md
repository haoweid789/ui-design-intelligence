# DATA_VIZ.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Five-Series Hospitality Telemetry Palette

| Variable | Light Hex | Dark Hex | Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#00754a` | `#34d399` | Primary Brew Green — Mobile pickup orders & active roast velocity |
| `--chart-2` | `#cba258` | `#dfc49d` | Roasted Gold — Loyalty Star earnings & tier redemptions |
| `--chart-3` | `#1e3932` | `#6ee7b7` | House Green — Whole-bean subscription retention |
| `--chart-4` | `#0e7490` | `#38bdf8` | Slate Cyan — Cold brew & iced beverage mix |
| `--chart-5` | `#b45309` | `#fbbf24` | Toasted Amber — Warm bakery attachment rate |

---

## 2. Colorblind-Safe & Accessibility Rules

1. **Dual Encoding**: Never communicate status or series identity by hue alone. Pair every chart series with direct labels, tabular callout metrics, or distinct stroke weights/dash patterns.
2. **Screen-Reader Data Summary**: Every `<Sparkline />` and loyalty progress visualization MUST include `role="img"`, a descriptive `aria-label`, and a companion `.sr-only` table or summary listing min, max, and latest figures.
3. **Opaque Endpoint Pills**: When annotating peak values directly inside an SVG chart, render the label over an opaque surface pill (`rx="4"`) padded away from the polyline so characters never collide with strokes or edges.
4. **Reduced Motion**: Freeze draw-in or pulse effects cleanly when `prefers-reduced-motion: reduce` is active.

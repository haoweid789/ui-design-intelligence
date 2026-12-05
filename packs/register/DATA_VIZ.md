# Register — Point of Sale — Data Visualization Guide (v2.2.0)

Register data visualizations prioritize instant countertop scannability: hourly sales pacing, gross vs. net deposit clarity, payment method mix, and tip performance — all rendered cleanly with semantic `--chart-1..5` variables and zero visual clutter.

---

## 1. 5-Series Colorblind-Safe Commerce Palette

| Series Token | Light Mode Hex | Dark Mode Hex | Commerce Metric Role | Secondary Distinction |
| :--- | :---: | :---: | :--- | :--- |
| `--chart-1` | `#005ad9` | `#3b82f6` | Gross card & tap-to-pay sales | Solid `2px` stroke + terminal dot |
| `--chart-2` | `#121212` | `#f5f5f7` | Countertop cash & invoice volume | Dashed `6 3` stroke |
| `--chart-3` | `#007a33` | `#22c55e` | Net settled bank deposits | Solid stroke + `0.12` area wash |
| `--chart-4` | `#a65600` | `#f59e0b` | Collected customer gratuities | Dotted `2 3` marker series |
| `--chart-5` | `#7c3680` | `#c084fc` | Gift cards & store credit | Step-bar or pill badge comparison |

Supporting structural tokens:
- `--chart-grid`: `rgba(18, 18, 18, 0.09)` (Light) / `rgba(245, 245, 247, 0.09)` (Dark)
- `--chart-axis`: `#595959` (Light) / `#a0a0ad` (Dark)

---

## 2. Hourly Sales Chart & Sparkline Standards

1. **Opaque SVG Label Pills (`rx="4"`)**: Every peak-hour or latest-total callout rendered inside an SVG chart MUST sit inside an opaque rounded `<rect rx="4">` backdrop with padding (`6–8px` horizontal) and explicit coordinate separation from the polyline so numerals NEVER intersect grid lines or data strokes.
2. **Explicit Units & Axes**: Pair sparklines with clear currency ranges (`$0` to `$450/hr`), hour markers (`08:00`, `11:00`, `14:00`, `17:00`), and tabular totals formatted via `.toLocaleString("en-US")`.
3. **Accessible Data Parity**: Every `<Sparkline />` MUST include a meaningful `role="img"` + `aria-label` (stating min, max, and latest figures with currency unit) AND a hidden `<table className="sr-only">` exposing tabular values to screen readers.
4. **Flat Precision Aesthetics**: Keep area fills restrained (`fillOpacity="0.12"`), strokes clean (`strokeWidth="2"`, `strokeLinecap="round"`), and avoid 3D extrusions, neon glows, or decorative chart animation loops that distract counter operators.

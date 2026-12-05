# DATA_VIZ.md — Dealpulse — Community Deals (v2.2.0)

## 1. Five-Series Colorblind-Safe Chart Palette

All price-history sparklines and temperature analytics bind to `--chart-1..5`:

| Series Token | Light Mode | Dark Mode | Semantic Role | Non-Color Encoding |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#15803d` | `#22c55e` | Verified target / low price band | Solid line (`2px`), circle marker |
| `--chart-2` | `#e11d48` | `#fb7185` | Hot deal temperature velocity | Flame badge + solid peak marker |
| `--chart-3` | `#1d4ed8` | `#60a5fa` | 30-day retail price trajectory | Solid line (`2px`), square marker |
| `--chart-4` | `#c2410c` | `#fb923c` | Flash stock alert threshold | Dashed line (`5 3`) |
| `--chart-5` | `#6d28d9` | `#a78bfa` | Voucher stack redemption lift | Dotted line (`2 3`) |

---

## 2. Price-History Charts & Thermal Gauges

1. **30-Day Price Drop Curve**: Plots daily merchant price against horizontal dashed 30-day average and target alert lines. Every price label (`$319 MSRP`, `$189 NOW`) sits inside an opaque `<rect rx="4">` backdrop pill with `tabular-nums` so numbers never collide with plotted strokes.
2. **Temperature Vote Bar**: Pairs left/right `-10°` / `+10°` controls around a bold tabular degree readout (`+412°`), reinforcing color polarity with `Flame` (`Hot`) and `ThermometerCold` (`Cold`) icons so colorblind users never rely on hue alone.
3. **Accessible Data Tables**: Every `<Sparkline />` emits an `sr-only` `<table>` of exact numerical observations.

# DATA_VIZ.md — Silicon Telemetry & Benchmark Visualization Spec (v2.2.0)

## 1. Five-Series Colorblind-Safe Palette (`--chart-1` .. `--chart-5`)

All telemetry visualizations bind strictly to semantic chart tokens that adapt automatically between dark carbon and light technical paper modes:

| Token | Dark Hex | Light Hex | Primary Hardware Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#76b900` | `#4d7c0f` | Flagship generation (`Kestrel-X4`) / primary throughput series |
| `--chart-2` | `#38bdf8` | `#0284c7` | Mid-generation (`Vesper-B2000`) / `Helios Fabric` bandwidth |
| `--chart-3` | `#fbbf24` | `#b45309` | Package power (`TDP Watts`) / efficiency delta |
| `--chart-4` | `#94a3b8` | `#475569` | Prior generation baseline (`Arbor-H800`, `1.00x` anchor) |
| `--chart-5` | `#f87171` | `#b91c1c` | Thermal junction ceiling / ECC fault rate |

---

## 2. Redundant Encoding & Colorblind Safety

Never rely on color alone to distinguish silicon generations or status bands:
- Pair bar colors with explicit **architecture tags** (`Kestrel-X4`, `Vesper-B2000`, `Arbor-H800`), **numeric value readouts** (`20,480 TFLOPS`), and **speedup badges** (`3.92x`).
- In multi-line charts, combine color differentiation with distinct stroke widths (`2px` primary vs `1.5px` dashed baseline) and square end-cap markers (`5×5px` sharp `<rect>` matching Silicon's angular geometry).

---

## 3. Horizontal TFLOPS Benchmark Bars (`TflopsBenchmarkStage`)

- **Scale**: Normalized to the active precision's peak performer (`100%` track width), with a minimum `8%` floor so baseline bars remain clearly legible.
- **Motion**: Each bar animates `scaleX(0 → 1)` over `480ms var(--ease-out)` with `70ms` row stagger (`siBenchmarkSurge`). Changing workload or precision replays the surge cleanly.
- **Screen-Reader Table**: Include a sibling `<table className="sr-only">` listing Accelerator, Architecture, Precision Throughput, and TDP Watts.

---

## 4. Telemetry Sparklines (`Sparkline`)

- ViewBox `180×40`, crisp `1.75px` polyline bound to `var(--chart-n)`, subtle `0.16` fill area polygon, dashed horizontal median reference line (`var(--chart-grid)`), and a sharp `5×5px` terminal data square instead of a round dot.
- Always provide a descriptive `aria-label` (e.g., `"8-way Kestrel-X4 FP4 cluster throughput across 12 intervals"`).

---

## 5. Spec & Benchmark Tables (`ArchitectureSpecTable`)

- Left-align SKU identifiers and architecture labels; align numeric metrics (`FP4 TFLOPS`, `HBM3e`, `Memory BW`, `TDP`) with `font-mono tabular-nums`.
- Make column sort headers native `<button>` elements with visible `CaretUp` / `CaretDown` indicators and clear hover feedback.

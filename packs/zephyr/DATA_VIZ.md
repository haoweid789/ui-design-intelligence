# DATA_VIZ.md — Zephyr — Inference Cloud Telemetry & Visualization Spec (v2.2.0)

Zephyr visualizations prioritize instant numeric legibility and hardware signal fidelity. Charts reject curved playful blobs, 3D tilts, and heavy glowing drop shadows in favor of crisp `1px` gridlines, orthogonal data reticles, violet-to-orange calibration meters, and dual-mode `--chart-1..5` colorblind-resilient series tokens.

---

## 1. Dual-Mode 5-Series Palette (`--chart-1`..`--chart-5`)

| Series Token | Dark Mode (Default) | Light Mode (`.light`) | Semantic Assignment | Stroke Pattern Backup |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#f97316` (Signal Orange) | `#c2410c` (Burnt Orange) | Output token velocity (`tok/s`) | Solid `1.75px` |
| `--chart-2` | `#a78bfa` (Violet) | `#6d28d9` (Deep Violet) | KV-cache hit rate & prefill efficiency | Dashed `6 3` |
| `--chart-3` | `#38bdf8` (Sky) | `#0369a1` (Deep Sky) | Batch concurrency & HBI fabric bandwidth | Dotted `2 2` |
| `--chart-4` | `#34d399` (Emerald) | `#15803d` (Forest) | SLA pass rate & healthy worker ratio | Solid `1.5px` + diamond marker |
| `--chart-5` | `#f87171` (Coral) | `#b91c1c` (Crimson) | p99 tail latency spikes & queue evictions | Long dash `8 2 2 2` |
| `--chart-grid` | `rgba(244, 244, 246, 0.09)` | `rgba(14, 14, 17, 0.09)` | Hairline dashed grid & median baseline | `1px` dashed `3 3` |
| `--chart-axis` | `#8f8f9e` | `#575766` | Axis ticks, units, and timestamps | `IBM Plex Mono` `10px` |

### Colorblind-Safe & Multi-Cue Discipline
- Never rely on hue alone to distinguish overlapping telemetry series. Pair `--chart-1`..`--chart-5` with distinct dash arrays (`strokeDasharray`), explicit direct legend labels, and hover/focus numeric readouts.
- Avoid placing `--chart-4` (green) and `--chart-5` (red) directly adjacent in stacked bars without a `1px` `var(--surface)` separator and explicit numeric percentages.

---

## 2. Core Visualization Patterns

### A. Sparkline (`templates/Sparkline.tsx`)
- Renders crisp `1.75px` miter-joined polylines (`strokeLinejoin="miter"`, `strokeLinecap="butt"`), a `12%` subtle area fill beneath the trace, a `1px` dashed median reference line (`var(--chart-grid)`), and an orthogonal `4.5×4.5px` latest-sample reticle marker.
- Always carries `role="img"` and a complete `aria-label` reciting metric name, latest value, minimum, and maximum with units.

### B. Violet-Amber Throughput Calibration Meters (`.zp-meter-track` + `.zp-meter-fill`)
- Used inside `<ThroughputBenchmarkTable />` and `<GpuClusterMatrix />` to compare relative `tok/s`, VRAM occupancy, and KV-cache saturation.
- `0px` corners (`--radius-none`), `6px` height, `var(--zp-meter-track)` rail, and `var(--zp-meter-gradient)` (`--zp-violet` -> `--zp-orange`) animated via compositor-only `scaleX` (`.zp-bar-calibrate`).
- Always paired with right-aligned `IBM Plex Mono` `tabular-nums` values so exact numbers are immediately scannable.

### C. GPU Cluster Heat Matrix (`templates/GpuClusterMatrix.tsx`)
- `4×4` orthogonal node grid (`2×8` on mobile) representing bare-metal `Z800-80G` / `Z900-141G` accelerators.
- Each cell displays Node ID, utilization percentage, a bottom `3px` calibration bar, and explicit status cue (`OK`, `HOT`, `DRAIN`, `FAULT`).
- Includes a visually hidden `<table className="sr-only">` summarizing every node's ID, VRAM utilization, temperature, precision, and state for assistive technologies.

### D. Benchmark Data Tables (`templates/ThroughputBenchmarkTable.tsx`)
- Right-align all quantitative columns (`OUTPUT TOK/S`, `TTFT P50`, `ITL P99`, `PRICE / 1M`) using `text-right font-mono tabular-nums`; left-align text labels (`MODEL / ENDPOINT`, `PRECISION`, `STATUS`).
- Highlight the actively sorted column header in `var(--foreground)` with a crisp `CaretUp`/`CaretDown` indicator in `var(--primary)`.

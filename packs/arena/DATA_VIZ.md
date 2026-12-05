# Arena — Console Store Data Visualization (`DATA_VIZ.md` v2.2.0)

Arena uses data visualization strictly for **hardware performance telemetry**: frame-pacing stability curves, controller polling rates, NVMe storage utilization meters, and regional latency comparisons.

---

## 1. Five-Series Telemetry Palette

All charts read directly from semantic CSS variables in `tokens.css` so Dark and Light modes maintain accessible contrast automatically:

| Series | Token | Dark Hex | Light Hex | Assigned Telemetry Role |
| :---: | :--- | :---: | :---: | :--- |
| Series 1 | `--chart-1` | `#38bdf8` | `#0284c7` | Primary frame pacing (`FPS`) & active sparkline |
| Series 2 | `--chart-2` | `#0070d1` | `#005bb5` | Console cobalt baseline & bundle discount meter |
| Series 3 | `--chart-3` | `#34d399` | `#047857` | `120 Hz` VRR lock & healthy network uptime |
| Series 4 | `--chart-4` | `#fbbf24` | `#b45309` | Haptic actuator torque & thermal load markers |
| Series 5 | `--chart-5` | `#a78bfa` | `#6d28d9` | Cloud streaming bitrate & spatial audio load |
| Gridlines | `--chart-grid` | `rgba(156,176,212,0.12)` | `rgba(15,23,42,0.08)` | Horizontal guide rules (`1px`) |
| Axis Labels | `--chart-axis` | `#9cb0d4` | `#475569` | Tabular monospace units (`FPS`, `ms`, `GB`) |

---

## 2. Colorblind-Safe & Accessible Rules

1. **Redundant Encoding**: Never distinguish telemetry states solely by hue—pair series color with explicit text labels (`120 FPS`, `0.8 ms`), icon markers (`Lightning`, `CheckCircle`, `Clock`), or stroke patterns.
2. **Tabular Alignment**: Set `font-family: var(--font-mono); font-variant-numeric: tabular-nums;` on every KPI cell, storage meter (`384 / 2,000 GB`), and table price column so digits align vertically during live updates.
3. **Screen-Reader Table Parity**: `<Sparkline />` emits an adjacent `<table className="sr-only">` containing `Minimum`, `Maximum`, `Latest`, and `Samples` so assistive technology reads exact numeric telemetry.
4. **Zero Label Overlap**: Any multi-point SVG telemetry chart must reserve dedicated margin bands and opaque rounded label pills (`rx="4"`) so annotations never intersect lines or clip container edges.

---

## 3. Storage & Frame Meter Patterns

- **NVMe Capacity Bar**: Horizontal `8px` rounded track (`var(--muted)`) filled with `var(--primary)` up to `80%`, shifting to `var(--chart-4)` above `80%` with explicit monospace readout (`"412 GB / 2,000 GB allocated"`).
- **Frame Pacing Sparkline**: Rendered via `templates/Sparkline.tsx` (`height={36}`, `strokeWidth="1.75"`, `fillOpacity="0.18"`) inside `<ControllerSpecPanel />` to reflect real-time changes when switching between `Esports 120 Hz`, `Cinema Haptics`, and `Endurance Eco`.

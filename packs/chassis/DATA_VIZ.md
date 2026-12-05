# DATA_VIZ.md — Chassis Industrial Hardware DSP Metering & Telemetry (v2.2.0)

Chassis visualizations mirror precision laboratory oscilloscopes and studio hardware analyzers: crisp single-stroke waveforms, high-contrast OLED bays, exact `tabular-nums` calibration readouts, and deterministic signal-status coloring across Light Aluminum and Dark Obsidian Rig modes.

---

## 1. DSP Metering 5-Series Token Palette

All waveform monitors, latency histograms, VU meters, and parameter curves MUST bind directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow fills):

| Token | Light Mode (Aluminum) | Dark Mode (Obsidian) | Primary DSP / Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#ff4d00` | `#ff4d00` | Master output waveform / active bus signal velocity |
| `--chart-2` | `#000000` | `#f1f2f2` | Reference clock bus / secondary comparison trace |
| `--chart-3` | `#22c55e` | `#34d399` | Nominal headroom / synchronized sample clock |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Tape drive saturation / thermal caution zone |
| `--chart-5` | `#d92d20` | `#f87171` | Peak clip threshold / DSP buffer overrun fault |
| `--chart-grid` | `rgba(0, 0, 0, 0.08)` | `rgba(241, 242, 242, 0.10)` | Crisp `1px` oscilloscope graticule lines |
| `--chart-axis` | `#555552` | `#a1a19c` | `Space Mono` `10px`–`11px` dB, Hz, and ms axis labels |

---

## 2. Drop-In Templates & Composition Patterns

### A. Master Signal Sparklines (`templates/Sparkline.tsx`)
- Embed inside KPI telemetry tiles, OLED strips, or unit fleet table rows to monitor live output velocity, CPU load, or roundtrip audio latency.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Renders crisp `1.75px` polyline (`stroke="var(--chart-1)"`) over a `0.16` opacity polygon fill (`fill="var(--chart-1)"`). Safely returns `null` when `data.length < 2`.

### B. Live Rotary Parameter Arcs (`templates/HardwareKnobGrid.tsx`)
- Renders 4-column embossed encoder bays where each channel displays a `-135deg` to `+135deg` SVG parameter arc and physical needle synced to exact discrete steps (`-24..+12 dB`, `200..4800 Hz`, `0..100%`).
- Uses `stroke="var(--accent)"` on focal channels, `stroke="var(--foreground)"` on standard channels, and `stroke="var(--border)"` on recessed scale tracks.

---

## 3. Formatting, States & Accessibility Requirements

- **Tabular Numerals**: Every dB readout (`-6.0 dB`), frequency (`1,800 Hz`), buffer latency (`1.4 ms`), BPM counter (`124 BPM`), and tooltip value MUST render in `font-mono tabular-nums`.
- **Complete 4-State Meter Parity**:
  1. **Loading**: Sharp `.ch-skeleton` rectangular bars matching exact meter height inside `.ch-bezel-tile`.
  2. **Empty**: Crisp dashed/recessed rack readout (`"NO SIGNAL INPUT — CONNECT AUDIO BUS 01"`).
  3. **Error**: High-contrast `var(--destructive)` clip alert banner (`DSP_CLIP_FAULT`) with `Reset Meter` actuator.
- **Accessibility**:
  - Wrap every SVG chart with `role="img"` and a descriptive `aria-label` summarizing signal scope and range.
  - Pair multi-channel telemetry panels with a visually hidden `<table className="sr-only">` exposing exact channel min/current/peak readings for screen readers.
- **Anti-Patterns**: Never render 3D pie charts, rounded capsule bar ends (`rx > 2`), neon gradient area fills, or unlabelled color-only indicators without text labels.

# DATA_VIZ.md — Horizon Flight Telemetry & Optical Charting (v2.2.0)

## 1. Five-Series Semantic Palette (`--chart-1..5`)

All series pairs are distinct by both luminance and hue across Light and Dark modes:

| Series Token | Light Mode | Dark Mode | Primary Telemetry Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0066cc` | `#38bdf8` | Flight endurance (min), downlink RSSI, primary comparison bar |
| `--chart-2` | `#0d7a4f` | `#34d399` | Gimbal pitch/roll stability (%), GNSS satellite lock |
| `--chart-3` | `#a84304` | `#fb923c` | Cinema RAW sustained bitrate (Mbps), sensor dynamic range |
| `--chart-4` | `#4f46e5` | `#818cf8` | Omnidirectional LiDAR obstacle detection range (m / ft) |
| `--chart-5` | `#c41e3a` | `#f87171` | Crosswind gust load (m/s / mph), thermal envelope warning |

---

## 2. Colorblind-Safe Redundancy Rules

Never communicate flight telemetry or comparison winners by color alone:
- Pair every calibrated progress bar with an explicit right-aligned `JetBrains Mono` numerical value and unit (`46 min`, `420 Mbps`).
- Mark status badges with distinct `@phosphor-icons/react` glyphs (`CheckCircle` for Verified, `Warning` for Advisory, `SlidersHorizontal` for Calibration) alongside text labels.
- Differentiate multi-series trendlines using stroke dash patterns (`solid` for primary rig, `5 3` dashed for reference baseline) when plotting multiple curves on one axis.

---

## 3. Sparklines & Calibrated Spec Bars

- **Sparklines (`templates/Sparkline.tsx`)**: Render crisp `1.75px` `--chart-1` strokes with `0.14` fill opacity, `role="img"`, and a descriptive `aria-label` summarizing trend direction and peak/min values.
- **Calibrated Spec Bars (`templates/GimbalSpecComparator.tsx`)**: Sit on `6px` height `--muted` tracks with `var(--radius-sm)` (`4px`) ends and `scaleX()` animation (`hzSpecCalibrate`) bound to `--ease-gimbal`.
- **Precision Labeling**: Any inline SVG coordinate label sits inside an opaque `var(--card)` pill (`rx="4"`) with `1px solid var(--border)` so numbers never collide with grid hairlines (`--chart-grid`).

# DATA_VIZ.md — Solis — Biometric Wellness Data Visualization Spec (v2.2.0)

Solis visualizations turn continuous overnight physiology into serene, immediately legible stories — zero noisy chart junk, zero neon glow, and full colorblind & screen-reader parity.

---

## 1. Five-Series Earth & Cobalt Chart Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Primary Biometric Encoding |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#2a72de` | `#5c9dff` | **Deep Sleep / Primary Circadian Series** (Action Cobalt) |
| `--chart-2` | `#224228` | `#8fc99a` | **Readiness & Overnight HRV Stability** (Botanical Forest) |
| `--chart-3` | `#bc924c` | `#e0b56a` | **REM Sleep & Daily Movement Cadence** (Earth Ochre) |
| `--chart-4` | `#6b443d` | `#c9887b` | **Cardiovascular Strain & Temp Deviation** (Terracotta Clay) |
| `--chart-5` | `#7c8e6c` | `#9cb289` | **Light Restorative Sleep & Baseline Envelope** (Sage) |
| `--chart-grid` | `rgba(47, 36, 31, 0.09)` | `rgba(245, 239, 230, 0.10)` | Quiet horizontal reference guide rules (`1px` dashed/solid) |
| `--chart-axis` | `#5d554d` | `#aca398` | `JetBrains Mono` `11px` tabular axis ticks (`>= 6.5:1` contrast) |

---

## 2. Core Biometric Visualization Archetypes

### A. Live Biometric Score Ring (`templates/BiometricScoreRing.tsx`)
- **Geometry**: Circular SVG gauge (`strokeWidth={8.5}`, `strokeLinecap="round"`) swept over a subtle `var(--border)` track.
- **Mapping**:
  - `readiness` -> `var(--success)` (`#224228` light / `#8fc99a` dark)
  - `sleep` -> `var(--chart-1)` (`#2a72de` light / `#5c9dff` dark)
  - `activity` -> `var(--chart-3)` (`#bc924c` light / `#e0b56a` dark)
  - `strain` -> `var(--chart-4)` (`#6b443d` light / `#c9887b` dark)
- **Rules**: Always display the numeric integer (`0`–`100`) centered in `JetBrains Mono tabular-nums`, backed by `role="meter"` and a textual status label (`Optimal`, `Balanced`, `Pay Attention`).

### B. Nocturnal Sleep Hypnogram (`templates/SleepStagesPanel.tsx`)
- **Structure**: Chronological segmented bar representing `Deep` (`--chart-1`), `REM` (`--chart-3`), `Light` (`--chart-5`), and `Awake` (`--chart-4`) across the sleep window (`22:54 – 06:42`).
- **Interactivity**: Clicking any stage button dims non-matching segments (`opacity-30`), raises matching segments cleanly, and updates the interpretation band with exact duration, share of total sleep, and personal baseline delta.

### C. Biometric Trend Sparkline (`templates/Sparkline.tsx`)
- **Structure**: Clean `1.75px` rounded polyline over a soft `14%` opacity area wash, optional horizontal dashed `14d baseline` line (`strokeDasharray="3 3"`), and a crisp terminal point marker showing the latest reading.
- **Rules**: Keep aspect ratios horizontal (`height: 36px–56px`), avoid cluttered Y-axis numbers inside compact cards (surface `Latest`, `Min`, and `Max` cleanly in `tabular-nums` beside the title), and always emit the built-in `<table className="sr-only">`.

### D. Tabular Telemetry Lists
- Right-align all numeric columns (`text-right font-mono tabular-nums`), left-align dates and habit labels, separate rows with `1px solid var(--border)`, and highlight active rows with `bg-[var(--app-bg)]` rather than heavy borders.

---

## 3. Colorblind-Safe & Accessibility Encoding Rules

1. **Redundant Non-Color Encoding**: Never distinguish sleep stages, trends, or alerts by hue alone. Pair every chart series with explicit text labels, distinct legend badges, signed delta prefixes (`+9 ms`, `-0.2 °C`), and directional icons (`TrendUp`, `TrendDown`).
2. **Luminance Separation**: `--chart-1` through `--chart-5` are calibrated to retain distinct luminance steps under deuteranopia and protanopia in both Light and Espresso-Night Dark themes.
3. **Screen-Reader Fallback Mandate**: Every `<svg>` data chart includes `role="img"` + descriptive `aria-label` AND a paired `<table className="sr-only">` listing raw series points.

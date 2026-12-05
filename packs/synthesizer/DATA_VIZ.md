# DATA_VIZ.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. Acoustic 5-Series Palette (`--chart-1..5`)

Calibrated for simultaneous legibility on deep obsidian `#16161a` decks and pure white `#ffffff` Light decks while maintaining perceptual separation for deuteranopia and protanopia:

| Token | Dark Hex | Light Hex | Acoustic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#38bdf8` | `#0369a1` | Active waveform harmonics & acoustic energy |
| `--chart-2` | `#f5f5f7` | `#101014` | Target reference envelope / baseline loudness (LUFS) |
| `--chart-3` | `#34d399` | `#047857` | Streaming time-to-first-byte (TTFB ms) |
| `--chart-4` | `#fbbf24` | `#b45309` | Character credit throughput & queue headroom |
| `--chart-5` | `#c4b5fd` | `#6d28d9` | Multilingual dubbing concurrency |

- **Gridlines**: `--chart-grid` (`rgba(245, 245, 247, 0.09)` dark, `rgba(16, 16, 20, 0.08)` light).
- **Axis Labels**: `--chart-axis` (`#9c9ca8` dark, `#555562` light) rendered in `JetBrains Mono` (`11px`, `tabular-nums`).

---

## 2. Procedural Audio Waveform Specification

- **Bar Density**: `44–64` vertical rounded bars (`border-radius = barWidth / 2`) centered vertically around `0 dB` symmetry axis.
- **Played vs. Unplayed Encoding**: Bars left of the active playhead fill with `--chart-1` (`#38bdf8` dark / `#0369a1` light); upcoming bars fill with `--sy-border-strong` (`#3b3b47` dark / `#c8c8c0` light) so playback progress never relies on luminance guesswork.
- **Scale & Accessibility**: Include a `0 dB` / `-12 dB` subtle baseline reference, playhead position indicator, and an `aria-label` + numeric duration text alongside the canvas.

---

## 3. Sparklines & Screen Reader Tables

Every `<Sparkline />` rendered in pricing analytics, TTFB latency strips, or render drawers MUST:
1. Bind stroke and subtle area fill (`fillOpacity="0.16"`) exclusively to `var(--chart-1..5)`.
2. Render a crisp endpoint marker circle and optional dashed median reference line (`stroke="var(--chart-grid)"`).
3. Include a visually hidden `<table className="sr-only">` listing Minimum, Average, Maximum, Latest, and Sample Count so assistive technologies read exact acoustic metrics.

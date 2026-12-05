# DATA_VIZ.md — Aether Telemetry & Benchmark Charts (v2.2.0)

Aether data visualizations combine optical light/dark clarity with colorblind-safe research palettes, tabular numeric alignment, and zero-clutter SVG rendering for agent latency, token throughput, model benchmarks, and quota telemetry.

---

## 1. Colorblind-Safe 5-Series Token Palette

All sparklines, latency distributions, benchmark bar charts, and quota meters MUST reference `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Light Mode | Dark Mode | Primary Telemetry / Benchmark Meaning |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#3279f9` | `#8ab4f8` | Primary series / Frontier cobalt / median agent latency |
| `--chart-2` | `#0ebc5f` | `#81c995` | Secondary series / Emerald telemetry / verified pass rate |
| `--chart-3` | `#de249e` | `#ff88d3` | Tertiary series / Magenta signal / multimodal reasoning spikes |
| `--chart-4` | `#4d34cf` | `#a78bfa` | Quaternary series / Indigo cluster / parallel sandbox runners |
| `--chart-5` | `#45474d` | `#b2bbc5` | Neutral baseline / Obsidian slate / prior-release reference |
| `--chart-grid` | `rgba(33, 34, 38, 0.10)` | `rgba(230, 234, 240, 0.12)` | Subtle `1px` horizontal reference gridlines |
| `--chart-axis` | `#45474d` | `#b2bbc5` | `JetBrains Mono` `11px` tabular axis labels & tick values |

---

## 2. Drop-In Templates & Composition Patterns

### A. KPI & Quota Telemetry Sparklines (`templates/Sparkline.tsx`)
- Embed inside `24px` KPI bento cards or agent run tables to visualize 7-day verification latency, token burn rate, or quota utilization without chrome bloat.
- Props: `data: number[]`, `label: string`, `strokeColor?: string` (defaults to `"var(--chart-1)"`), `height?: number` (defaults to `36`).
- Renders a smooth `2px` rounded-cap `<polyline>` paired with a subtle `0.12` opacity area fill bound strictly to `strokeColor`, plus an automatic `<table className="sr-only">` summary for screen readers. Safely returns `null` when `data.length === 0`.

### B. Multi-Series Model Benchmarks & Quota Meters
- Pair `tokens.css` chart tokens with `registry/backbone/components/charts/*` when rendering grouped model comparison bars (`Apex-4 Neon` vs `Helios-4 Carbon`), percentile area plots, or 5-hour rolling quota meters.
- Round vertical bar caps smoothly (`rx="4"`) inside `rounded-[24px]` `.ae-card` frames, keep gridlines horizontal-only (`stroke="var(--chart-grid)"`), and float hover tooltips in `rounded-[16px] border border-[var(--border)] bg-[var(--popover)] shadow-[var(--ae-shadow-float)]`.

---

## 3. Formatting, States & Accessibility Requirements

- **Tabular Typography**: Every KPI metric, axis tick, tooltip figure, percentage delta, and quota countdown MUST use `ae-mono` (`font-family: var(--font-mono); font-variant-numeric: tabular-nums;`) so streaming values never jitter horizontally.
- **Full State Parity**: Every chart card MUST ship with:
  1. **Loading**: `.ae-skeleton` rounded rectangle matching exact chart dimensions inside `.ae-card` (`aria-busy="true"`).
  2. **Empty**: Centered `rounded-[24px]` surface explaining what triggers data (e.g., *"No agent runs recorded in the last 24 hours. Execute a CLI or SDK workflow to populate latency telemetry."*).
  3. **Error**: Semantic error banner (`var(--destructive)` + `var(--ae-destructive-wash)`) displaying the telemetry endpoint error code and a `Retry` pill CTA.
- **Accessibility**:
  - Give every SVG chart `role="img"` and a concise, data-specific `aria-label`.
  - Include a visually hidden `<table className="sr-only">` listing exact series labels and values.
  - Pair color series keys with explicit text labels or distinct dash patterns so insights never depend solely on hue.
- **Anti-Patterns**: Never render 3D charts, rainbow gradients, unlabelled axes, or animated chart sweeps that ignore `prefers-reduced-motion: reduce`.

# DATA_VIZ.md — Modelhub — Open ML Registry Telemetry & Data Visualization (v2.2.0)

## 1. Five-Series Registry & Evaluation Palette

Modelhub binds every chart, sparkline, benchmark bar, and hardware utilization strip to `--chart-1` through `--chart-5` in `tokens.css`. Both Light (`#ffffff` / `#f7f8fa`) and Dark (`#0c0e12` / `#141820`) sets exceed WCAG 2.2 non-text graphical contrast (`>= 3:1`) and preserve clear hue/luminance separation across color-vision deficiencies.

| Series Token | Light Hex | Dark Hex | Primary ML Registry Telemetry Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#d97706` | `#f59e0b` | **Warm Amber** — Weekly model pulls, CLI download velocity, primary benchmark series |
| `--chart-2` | `#1d4ed8` | `#60a5fa` | **Registry Blue** — Dataset bandwidth, shard transfer volume, prompt token count |
| `--chart-3` | `#047857` | `#34d399` | **Verified Emerald** — Evaluation accuracy (`MMLU` / `HumanEval`), endpoint uptime |
| `--chart-4` | `#6d28d9` | `#a78bfa` | **Compute Violet** — Accelerator VRAM footprint, KV-cache saturation, batch concurrency |
| `--chart-5` | `#be123c` | `#fb7185` | **Alert Rose** — Tail p99 TTFT spikes, OOM evictions, rate-limited requests |

---

## 2. Sparklines, Evaluation Bars & Hardware Spec Tables

- **Inline Sparklines (`templates/Sparkline.tsx`)**:
  - `1.75px` stroke (`strokeLinecap="round"`, `strokeLinejoin="round"`) driven by `var(--chart-1)` through `var(--chart-5)` via the `tone` prop (`amber`, `blue`, `emerald`, `violet`, `rose`).
  - Soft translucent fill (`fillOpacity="0.13"`) with a crisp `2.5px` terminal data marker highlighting the current period.
  - Always expose `role="img"` and a quantitative `aria-label` (e.g., `"30-day pull velocity for northstar/kestrel-7b-instruct rising from 180k to 412k weekly pulls"`).
- **Quantization vs. Accuracy Comparison**:
  - Pair compact horizontal bars (`6px` height, `rounded-[var(--radius-xs)]`) next to explicit `IBM Plex Mono` `tabular-nums` values (`BF16 74.8% · 14.4 GB`, `Q8_0 74.6% · 7.7 GB`, `Q4_K_M 73.9% · 4.6 GB`) so engineers compare memory savings against eval retention at a glance.
- **Dense Evaluation & Hardware Tables**:
  - Column headers render in `11px` uppercase `IBM Plex Mono` (`tracking-[0.06em]`, `text-[var(--muted-foreground)]`) over `var(--surface)` (`#f7f8fa` light / `#141820` dark).
  - Right-align every numeric column (`Params`, `VRAM`, `TTFT`, `tok/s`, `MMLU`, `$/hr`) with `tabular-nums`.

---

## 3. Colorblind-Safe Encoding & Redundant Signifiers

Never rely on stroke or fill color alone to distinguish models or status states:
- **Multi-Series Line Plots**: Differentiate competing checkpoints with both hue (`--chart-1` amber vs. `--chart-2` blue vs. `--chart-3` emerald) and stroke pattern (solid primary checkpoint, `strokeDasharray="5 3"` baseline reference, `strokeDasharray="2 2"` quantized variant).
- **Delta & Throughput Pills**: Always prefix numeric deltas with `+` / `-` and pair with `<TrendUp />` / `<TrendDown />` Phosphor icons alongside semantic washes.
- **Verification Markers**: Pair green/amber/rose cells with textual badges (`Verified`, `Q4_K_M`, `Gated`) and explicit icons.

---

## 4. Gridline, Axis & Tooltip Discipline

- **Gridlines**: Render subtle horizontal hairline rules only using `--chart-grid` (`rgba(17, 24, 39, 0.08)` light; `rgba(255, 255, 255, 0.08)` dark) — omit vertical grid clutter.
- **Axes**: Render tick values in `11px` `IBM Plex Mono` (`tabular-nums`) colored with `--chart-axis` (`#4b5563` light, `7.56:1 AAA`; `#9ca3af` dark, `7.00:1 AAA`).
- **Tooltips**: Surface inside `var(--popover)` with `1px solid var(--mh-border-strong)`, `rounded-[var(--radius)]`, `shadow-[var(--mh-shadow-elevated)]`, and aligned `IBM Plex Mono` key/value pairs.

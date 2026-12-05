# DATA_VIZ.md — Skylight — Conversational AI Telemetry & Usage Charts (v2.2.0)

Skylight data visualizations surface token throughput, time-to-first-token latency, reasoning depth, grounded citation coverage, and quota consumption with calm clarity, full Light/Dark parity, and strict `tabular-nums` alignment.

---

## 1. Five-Series Conversational Telemetry Palette

Bind every sparkline, bar chart, area plot, and usage table directly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative neon gradients):

| Token | Light Mode | Dark Mode | Conversational Metric Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#2563eb` | `#60a5fa` | Token generation throughput (`tok/s`) / primary assistant activity |
| `--chart-2` | `#0f172a` | `#f1f5f9` | Reasoning depth & verified citation share (`%`) |
| `--chart-3` | `#0891b2` | `#38bdf8` | Web retrieval & tool execution latency (`ms`) |
| `--chart-4` | `#d97706` | `#fbbf24` | Queue wait time & cache miss ratio |
| `--chart-5` | `#e11d48` | `#fb7185` | Safety guardrail blocks & timeout errors |
| `--chart-grid` | `rgba(24, 24, 27, 0.08)` | `rgba(241, 245, 249, 0.10)` | Crisp `1px` horizontal reference gridlines |
| `--chart-axis` | `#52525b` | `#94a3b8` | `JetBrains Mono` `10px`–`11px` axis ticks & labels |

---

## 2. Colorblind-Safe Encoding & Pattern Discipline

Never rely on hue alone to distinguish telemetry series:
- **Line & Area Series**: Pair `--chart-1` (solid `1.75px` stroke), `--chart-2` (dashed `strokeDasharray="4 3"`), and `--chart-3` (dotted `strokeDasharray="2 3"`) alongside direct inline legend labels and terminal value callouts.
- **Stacked Context & Quota Bars**: Accompany each segment (`Prompt`, `Reasoning`, `Output`) with explicit text labels and tabular percentages (`Prompt 32% · Reasoning 44% · Output 24%`).
- **Delta & Health Indicators**: Pair semantic `<StatusBadge />` icons (`CheckCircle`, `Globe`, `Clock`, `Warning`) with signed tabular deltas (`-42ms`, `+14% grounded`).

---

## 3. Drop-In Sparkline & Telemetry Table Patterns

### A. Throughput & Latency Sparkline (`templates/Sparkline.tsx`)
- Embed inside workspace telemetry cards, persona detail drawers, or settings quota summaries.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`), `colorVar?: string` (defaults to `"var(--chart-1)"`).
- Renders a crisp SVG polyline (`strokeWidth="1.75"`, rounded joins) over a translucent `0.16` fill wash. Safely returns `null` when `data.length < 2`.

### B. Compact Model Usage Table
- Container: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--sk-shadow-card)]`.
- Numeric columns (`Requests`, `Avg TTFT`, `Tokens/s`, `Cited %`) align right in `font-mono text-xs tabular-nums text-[var(--foreground)]`.
- Include a compact `w-28` `<Sparkline />` cell per model (`Skylight-4.2`, `Skylight-Reason`, `Skylight-Fast`) with descriptive `aria-label`.

---

## 4. State Parity & Assistive Data Access

- **Loading**: Render `.sk-skeleton-bar` blocks matching final chart dimensions (`aria-busy="true"`).
- **Empty**: Show a calm dashed frame (`"Fewer than 2 completed sessions in this billing window."`).
- **Error**: Render `border-[var(--destructive-border)] bg-[var(--destructive-wash)]` with a `"Retry Telemetry"` button.
- **Screen-Reader Table Fallback**: Every multi-series chart MUST include a visually hidden `<table className="sr-only">` exposing exact period labels and numeric values alongside `role="img"` and `aria-label` on the chart SVG.

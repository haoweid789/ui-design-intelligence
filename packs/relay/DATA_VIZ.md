# DATA_VIZ.md — Relay — AI Chatbot & Support Analytics (v2.2.0)

Relay telemetry visualizations turn live queue volume, AI deflection rates, knowledge confidence scores, and first-response SLAs into calm, scannable support dashboards across both Light and Dark modes.

---

## 1. Colorblind-Safe 5-Series Support Token Palette

Bind every sparkline, stacked volume bar, SLA histogram, and legend swatch strictly to `--chart-1` through `--chart-5` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Light Mode | Dark Mode | Support Analytics Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d66e9` | `#60a5fa` | Primary AI deflection velocity & inbound ticket volume |
| `--chart-2` | `#22c55e` | `#34d399` | First-contact resolutions & verified citation hits |
| `--chart-3` | `#68a9f7` | `#93c5fd` | AI copilot assisted human replies |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Pending human review & approaching SLA thresholds |
| `--chart-5` | `#ef4444` | `#f87171` | Tier-2 escalations & SLA breaches |
| `--chart-grid` | `rgba(36, 47, 71, 0.08)` | `rgba(241, 245, 249, 0.10)` | Crisp `1px` horizontal chart guidelines |
| `--chart-axis` | `#5b677d` | `#94a3b8` | `JetBrains Mono` `10.5px`–`11px` axis ticks & units |

---

## 2. Drop-In Templates & Telemetry Composition

### A. Deflection & SLA Sparklines (`templates/Sparkline.tsx`)
- Mount inside KPI strip cards or ticket queue headers to communicate 7-day or 24-hour trajectory at a glance.
- Props: `data: number[]`, `label?: string` (defaults to `"AI ticket deflection trend"`), `height?: number` (defaults to `36`).
- Renders a smooth `1.75px` rounded stroke (`stroke="var(--chart-1)"`) over a `0.16` opacity fill area (`fill="var(--chart-1)"`), safely returning `null` when `data.length < 2`.

### B. Knowledge Grounding Telemetry (`templates/KnowledgeBaseSources.tsx`)
- Surfaces per-source page volume (`tabular-nums`) and retrieval confidence ratios (`96%`, `93%`, `71%`) evaluated dynamically against the agent's live `Min Confidence` threshold (`50%`–`95%`).
- Uses paired icon + semantic pill tokens (`var(--rl-success)` + `CheckCircle` when indexed above threshold; `var(--warning)` + `WarningCircle` when below threshold).

---

## 3. Formatting, State Parity & Accessibility

- **Numeric Alignment**: Every KPI headline, chart axis tick, tooltip readout, confidence score, and SLA duration MUST use `font-mono tabular-nums` so streaming updates never shift column widths.
- **4-State Parity**:
  1. **Loading**: `.rl-skeleton` matching exact chart height inside `.rl-card` (`aria-busy="true"`).
  2. **Empty**: Crisp `.rl-card` notice explaining how to generate data (e.g., *"No support telemetry recorded yet. Connect a live channel or seed sample conversations."*).
  3. **Error**: `var(--rl-danger-bg)` alert bar with concrete telemetry code and `Retry` button.
- **Accessibility**:
  - Every SVG chart sets `role="img"` and a descriptive `aria-label` summarizing time range and metric direction.
  - Multi-series charts pair visual SVG output with a visually hidden `<table className="sr-only">` listing exact period values for screen readers.
  - Never rely on color alone in legends; pair swatch shapes/text labels with exact percentages.

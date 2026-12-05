# DATA_VIZ.md — Folio — Block Workspace Metrics, Sparklines & Rollups (v2.2.0)

Folio data visualizations emphasize calm editorial scanability, tabular precision, and harmonious Light/Dark legibility across workspace velocity curves and relational database rollups.

---

## 1. 5-Series Semantic Visualization Palette

All sparklines, bar breakdowns, completion gauges, and property charts MUST bind to `--chart-1` through `--chart-5` in `tokens.css` (never hardcoded hex arrays or decorative rainbow gradients):

| Token | Light Mode | Dark Mode | Primary Workspace Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#2383e2` | `#4493f8` | Primary editing velocity / active workspace pages |
| `--chart-2` | `#1f4d3a` | `#34d399` | Completed deliverables / published wiki specs |
| `--chart-3` | `#d9730d` | `#fbbf24` | In-review drafts / awaiting approval |
| `--chart-4` | `#9065b0` | `#c084fc` | Cross-workspace backlinks / agent summaries |
| `--chart-5` | `#eb5757` | `#f87171` | Blocked rows / overdue milestones / sync errors |
| `--chart-grid` | `rgba(25, 25, 24, 0.08)` | `rgba(244, 244, 242, 0.10)` | Whisper `1px` horizontal chart gridlines |
| `--chart-axis` | `#6f6e69` | `#a6a5a0` | `JetBrains Mono` `10px–11px` axis ticks & labels |

---

## 2. Drop-In Templates & Composition Patterns

### A. Workspace Velocity Sparklines (`templates/Sparkline.tsx`)
- Embed inside KPI cards, sidebar workspace summaries, or doc analytics panels to show 7-day or 30-day editing cadence without visual clutter.
- Props: `data: number[]`, `label?: string`, `height?: number` (defaults to `36`).
- Uses `stroke="var(--chart-1)"` (`1.75px` rounded joins) paired with a soft `0.14` opacity area polygon (`fill="var(--chart-1)"`) and returns `null` cleanly if `data.length < 2`.

### B. Relational Property Rollups (`templates/DatabaseRollupView.tsx`)
- Couples structured `Table` and `Board` views with live footer calculations (`COUNT: N pages`, `SUM POINTS: M`) rendered in `font-mono tabular-nums`.
- Uses semantic pastel status triads (`--fl-tint-green`, `--fl-tint-blue`, `--fl-tint-pink`) and warm amber category tags (`--fl-tint-amber`) so categorical distributions scan effortlessly in both Light and Dark modes.

---

## 3. Formatting, States & Accessibility Rules

- **Numeric Alignment**: Render every rollup total, axis tick, tooltip figure, percentage completion, and timestamp in `font-mono tabular-nums` so numbers stay aligned during live filtering or row additions.
- **4-State Parity**: Every visualization container MUST implement:
  1. **Loading**: Calm `.fl-skeleton` bars matching final chart/table dimensions (`aria-busy="true"`).
  2. **Empty**: Dashed `var(--border)` container on `var(--app-bg)` explaining how to add records (`"No pages tracked yet. Add your first database item to compute rollups."`).
  3. **Error**: High-contrast `--fl-tint-pink` error banner (`role="alert"`) with a `Retry Sync` control.
  4. **Ready**: Live chart/table paired with clear text totals.
- **Accessibility**:
  - Set `role="img"` and a concise descriptive `aria-label` on `<Sparkline />` and custom SVGs.
  - Pair complex visual charts with an adjacent summary or `<table className="sr-only">` for screen-reader parity.
  - Never rely on color alone to distinguish status—pair color fills with explicit text labels (`Done`, `In Progress`, `Blocked`) and Phosphor status icons (`StatusBadge.tsx`).

# DATA_VIZ.md — Prism — Product Analytics Data Visualization Standards (v2.2.0)

## 1. 5-Series Colorblind-Audited Analytical Palette

Prism ships 5 distinct categorical chart series in `tokens.css` (`--chart-1`..`--chart-5`) tuned for high figure-ground contrast on pure white light cards (`#ffffff`) and deep night-indigo dark cards (`#171723`), with clear luminance separation across deuteranopia and protanopia simulations:

| Token | Light Hex | Dark Hex | Primary Analytical Semantic Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#7856ff` | `#9175ff` | **Series 1 (Lead)**: Primary funnel cohort, active users, Experiment Control |
| `--chart-2` | `#ff6b57` | `#ff8573` | **Series 2 (Contrast)**: Comparison cohort, drop-off friction, Experiment Treatment B |
| `--chart-3` | `#10b981` | `#34d399` | **Series 3 (Positive)**: Activated retention, target benchmark attainment, net uplift |
| `--chart-4` | `#f59e0b` | `#fbbf24` | **Series 4 (Caution)**: Time-to-convert latency, guardrail threshold, pending rollout |
| `--chart-5` | `#0ea5e9` | `#38bdf8` | **Series 5 (Secondary)**: Enterprise/API segment, secondary acquisition channel |

- **Gridlines (`--chart-grid`)**: `rgba(24, 24, 38, 0.08)` in Light mode; `rgba(244, 244, 250, 0.10)` in Dark mode—visible enough to trace proportions without competing with data ink.
- **Axis Labels (`--chart-axis`)**: `#62627a` (`5.92:1` AA on white) in Light mode; `#9d9db8` (`6.72:1` AA on `#171723`) in Dark mode. Set at `10.5px–11px` `JetBrains Mono` `.pr-tabular`.

---

## 2. Conversion Funnel Visualization Rules (`ConversionFunnelChart.tsx`)

1. **Horizontal Proportional Bars**: Each funnel stage draws a horizontal bar normalized to Step 1 (`100%`) using `var(--chart-1)` (`#7856ff` / `#9175ff`). When cohort comparison is active, render a paired slim comparison bar directly beneath in `var(--chart-2)` (`#ff6b57` / `#ff8573`) so absolute and relative divergence are immediately legible.
2. **Dual Conversion Metrics**: Display **overall conversion from Step 1** right-aligned beside each bar AND **step-to-step drop-off** (`-24.6%`) annotated with a coral indicator (`var(--pr-coral-ink)` / `var(--highlight)`) and `TrendDown` icon.
3. **Interactive Step Focus**: Clicking or pressing `Enter` on any funnel step highlights that stage with a `var(--accent-border)` ring and surfaces median step duration and top exit event in the summary footer.
4. **Bar Entrance Physics**: Bars animate horizontally via `.pr-funnel-bar` (`scaleX(0.06) → scaleX(1)` over `420ms var(--ease-expo)` with `55ms` step stagger).

---

## 3. Cohort Retention Matrix Rules (`RetentionCohortMatrix.tsx`)

1. **6-Tier Discrete Intensity Scale**: Bucket every retention percentage into 6 deterministic tiers (`0–14%`, `15–29%`, `30–44%`, `45–64%`, `65–84%`, `85–100%`) mapped to `--pr-cohort-0`..`--pr-cohort-5` and `--pr-cohort-ink-0`..`--pr-cohort-ink-5`. Never compute arbitrary alpha overlays on raw hex values—discrete tiers guarantee WCAG AA contrast across every single cell in both themes.
2. **Staircase Unobserved Periods**: Future periods that have not elapsed yet render as quiet dashed hairline cells (`—`) with `aria-label="Period not yet elapsed"`, never as `0%`.
3. **Sticky Cohort Column & Summary Average Row**: Lock the leftmost cohort label + sample size (`n`) columns during horizontal scrolling on mobile viewports, and pin a bold hairline-separated **Weighted Average** row at the top of the table for instant benchmark comparison.

---

## 4. Sparklines & Inline KPI Trends (`Sparkline.tsx`)

- Keep KPI sparklines minimal: `1.75px` stroke width (`strokeLinecap="round"`, `strokeLinejoin="round"`), soft `16%` area wash underneath, and an optional end-point marker dot.
- Choose series token semantically: `var(--chart-1)` for neutral volume trends, `var(--chart-3)` for positive activation uplift, `var(--chart-2)` for churn or error rates.
- Never render axes or gridlines inside `< 48px` tall sparklines; pair every sparkline with explicit tabular current value and period delta right above it.

---

## 5. Analytical Data Tables & Colorblind Safety

- **Numeric Alignment**: Left-align text dimensions (`Cohort`, `Event Name`, `Experiment`); right-align counts, rates, latencies, and deltas (`tabular-nums`).
- **Dual-Channel Encoding**: Pair `--chart-1..5` lines or legend swatches with distinct markers, explicit text labels, or stroke dash patterns (`strokeDasharray="4 3"` on benchmark baselines) so every visualization reads cleanly in grayscale or color-vision-deficient views.
- **Zero 3D or Pie Clutter**: Never use 3D extruded charts, exploded pie wedges, or dual-axis charts with mismatched zero baselines. Prefer sorted horizontal bars, stepped funnels, retention matrices, and multi-line time series with shared baselines.

# DATA_VIZ.md — Forge — AI Code IDE Telemetry & Data Visualization (v2.2.0)

## 1. Five-Series IDE Telemetry Palette

Forge's 5-series chart palette binds directly to `--chart-1` through `--chart-5` in `tokens.css`, calibrated separately for Dark (`#111113` / `#18181c`) and Light (`#f7f7f5` / `#ffffff`) panes so every stroke, point, and bar meets WCAG 2.2 non-text contrast (`>= 3:1`) and remains distinguishable under common color-vision deficiencies.

| Series Token | Dark Hex | Light Hex | Primary Engineering Metric Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#f59e0b` | `#b45309` | **Warm Amber** — Agent patch velocity, accepted edits, token throughput |
| `--chart-2` | `#38bdf8` | `#0369a1` | **Sky** — Context index hit rate, symbol lookup latency, cache efficiency |
| `--chart-3` | `#22c55e` | `#15803d` | **Emerald** — Passing unit tests, clean builds, zero-exit terminal blocks |
| `--chart-4` | `#a78bfa` | `#6d28d9` | **Violet** — Multi-file reasoning passes, AST refactors, tool invocations |
| `--chart-5` | `#f43f5e` | `#be123c` | **Rose** — Type errors, lint failures, rejected hunks, non-zero exits |

---

## 2. Sparklines, Build Funnels & Metric Tables

- **Inline Sparklines (`templates/Sparkline.tsx`)**:
  - Default stroke `1.75px` (`strokeLinecap="round"`, `strokeLinejoin="round"`) driven by `var(--chart-1)` (configurable via `tone` prop mapping to `--chart-1`..`--chart-5`).
  - Subtle translucent area wash (`fillOpacity="0.14"`) and crisp terminal endpoint marker (`r="2.5"`) highlighting the latest sample.
  - Always provide an accessible `role="img"` and descriptive `aria-label` (e.g., `"Patch acceptance trend: 88% to 94.2% over 12 runs"`).
- **Agent Execution Funnels & Stage Breakdowns**:
  - Use horizontal stacked progress bars (`6px`–`8px` height, `rounded-[var(--radius-xs)]`) to decompose run duration (`Context Scan` `--chart-2`, `Reasoning` `--chart-4`, `Patch Apply` `--chart-1`, `Test Verify` `--chart-3`).
  - Label every segment with explicit legend values in `JetBrains Mono` (`tabular-nums`) rather than relying on hover tooltips alone.
- **Dense Benchmark & CI Tables**:
  - Header cells use `10.5px` uppercase `JetBrains Mono` (`tracking-[0.08em]`, `text-[var(--muted-foreground)]`) over `var(--fg-gutter)`.
  - Numeric columns (`Duration`, `Tokens`, `Hunks`, `Pass Rate`) are right-aligned with `tabular-nums`; status badges pair iconography with text.

---

## 3. Colorblind-Safe Encoding & Redundant Signifiers

Never communicate pass/fail or diff polarity through hue alone:
- **Diff lines**: Always pair emerald/rose washes with explicit `+` / `-` character prefixes and dedicated gutter indicators.
- **Multi-series charts**: Pair distinct hues (`--chart-1` amber vs `--chart-2` sky vs `--chart-4` violet) with dash patterns (`strokeDasharray="4 3"` for baselines/targets) and direct point labels.
- **KPI deltas**: Prefix every delta pill with `+` / `-` and a directional icon (`TrendUp` / `TrendDown`) alongside semantic washes.

---

## 4. Gridline, Axis & Tooltip Discipline

- **Gridlines**: Use `--chart-grid` (`rgba(255, 255, 255, 0.08)` dark; `rgba(20, 20, 22, 0.08)` light), `1px` dashed or crisp solid horizontal rules only—omit vertical chart clutter.
- **Axes**: Render tick labels in `11px` `JetBrains Mono` (`tabular-nums`) colored with `--chart-axis` (`#8e8e9a` dark, `5.47:1 AA` on `#18181c`; `#575764` light, `7.11:1 AAA` on `#ffffff`).
- **Tooltips**: Surface inside `--popover` with `1px solid var(--fg-border-strong)`, `rounded-[var(--radius-btn)]`, `--fg-shadow-palette`, and aligned mono key/value rows.

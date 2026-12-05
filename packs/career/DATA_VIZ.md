# DATA_VIZ.md — Career — Tasks & Hiring Analytics & Progress Visualization (v2.2.0)

Career visualizations track personal execution momentum and hiring pipeline health with calm editorial restraint: clean weekly task completion velocity, circular AI match-score rings, stage conversion funnels, and tabular compensation comparisons bound strictly to semantic dual-mode tokens.

---

## 1. Five-Series Productivity & Pipeline Palette (`--chart-1` .. `--chart-5`)

All sparklines, stacked progress bars, stage funnels, and comparison tables MUST consume `--chart-1` through `--chart-5` (never hardcoded hex arrays):

| Token | Light Mode | Dark Mode | Career & Productivity Series Role | Colorblind-Safe Secondary Cue |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#059669` | `#34d399` | Completed tasks / AI match-score fit index | Solid fill + `CheckCircle` icon / `"Matched"` label |
| `--chart-2` | `#d93829` | `#f87171` | P1 urgent deliverables / active onsite interviews | Dashed accent or `Flag` icon / `"P1"` code |
| `--chart-3` | `#1c1917` | `#e7e5e4` | Total open tasks / cumulative applications sent | Solid charcoal bar + bold count |
| `--chart-4` | `#d97706` | `#fbbf24` | Pending recruiter follow-ups / upcoming deadlines | Dotted rule + `Clock` icon / `"Follow-up"` label |
| `--chart-5` | `#1d5fa7` | `#60a5fa` | Direct referrals / portfolio outreach replies | Hollow node / `"Referral"` label |
| `--chart-grid` | `rgba(28, 25, 23, 0.08)` | `rgba(245, 243, 239, 0.10)` | `1px` horizontal baseline and quartile guides | Subtle hairline reference |
| `--chart-axis` | `#66605a` | `#a8a29e` | `JetBrains Mono` `10px–11px` date and count labels | Strict `tabular-nums` alignment |

---

## 2. Colorblind-Safe Encoding Rules

Because `#059669` (emerald) and `#d93829` (terracotta) can converge under red-green color-vision deficiency (deuteranopia / protanopia), NEVER rely on hue alone to distinguish completed vs. urgent states:
1. **Always Pair Hue + Icon/Pattern + Text**:
   - Completed / High Match (`--chart-1`): Solid emerald + `CheckCircle` glyph + explicit percentage (`94%`) or `"Completed"` label.
   - Urgent / P1 (`--chart-2`): Terracotta coral + `Flag` glyph + explicit `"P1"` code.
   - Pending / Warning (`--chart-4`): Warm amber + `Clock` glyph + explicit `"Due Soon"` text.
2. **Luminance Separation in Multi-Series Charts**:
   - When plotting two series together, pair `--chart-1` (emerald) with `--chart-3` (deep charcoal light / bone dark) or `--chart-5` (cobalt) and differentiate line styles (`strokeDasharray="4 3"` on benchmark series) plus distinct point markers.

---

## 3. Core Visualization Components

### A. Velocity & Pipeline Sparkline (`templates/Sparkline.tsx`)
- Embed inside KPI cards (`Weekly Tasks Done`, `Application Response Rate`, `Interview Conversion`) or recruiter tables.
- Props: `data: number[]`, `label?: string`, `height?: number` (default `36`), `series?: 1 | 2 | 3 | 4 | 5` (maps cleanly to `var(--chart-1)`..`var(--chart-5)`).
- Features an accessible SVG `<polyline>`, subtle area tint (`fillOpacity="0.14"`), baseline reference rule (`--chart-grid`), and highlighted terminal data node. Returns `null` cleanly if `data.length < 2`.

### B. Circular Match-Score Gauge (`templates/MatchScoreCard.tsx`)
- Renders a `64×64` SVG progress ring animated via `.cr-ring-stroke` (`stroke-dashoffset` transition over `520ms --ease-glide`).
- Always displays both the graphic perimeter stroke and the exact tabular numeric percentage (`94%`) plus qualitative tier (`Strong Fit`, `Good Fit`, `Stretch`) inside or adjacent to the ring.

### C. Tabular Pipeline & Compensation Tables
- Header cells: `font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)] bg-[var(--secondary)]`.
- Numeric columns (`Match %`, `Base Band`, `Tasks Left`, `Stage Days`): Right-aligned `font-mono cr-tabular text-xs font-semibold`.
- Row dividers: `1px solid var(--border)` with gentle hover tint `hover:bg-[var(--background)]`.

---

## 4. State Parity & Screen-Reader Accessibility

- **Loading**: Render `.cr-skeleton` placeholder matching chart height (`aria-busy="true"`).
- **Empty**: Show calm dashed card explaining data requirement (*"Complete at least 2 days of tasks to display your weekly velocity trend."*).
- **Error**: Render `role="alert"` banner on `--cr-destructive-wash` with a `Retry` button.
- **Assistive Tables**: Wrap every SVG chart with `role="img"` and descriptive `aria-label` (e.g., `aria-label="Weekly completed tasks trend: 4, 6, 5, 8, 7, 9, 10"`). Multi-series dashboards MUST include a visually hidden `<table className="sr-only">` exposing exact period values.

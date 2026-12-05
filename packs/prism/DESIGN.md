# DESIGN.md — Prism — Product Analytics Visual Specification (v2.2.0)

## 1. Visual Architecture Thesis

**Prism** organizes complex product telemetry on a calm, hairline-ruled analytical spec sheet. Rather than bathing screens in heavy chrome or dark-only neon panels, Prism separates structural canvas from analytical instruments:

1. **Pale Ivory-Cool Analytical Sheet (`#fbfbfd`)**: Every light page opens on an understated cool-ivory canvas subdivided by crisp `1px` hairline borders (`#e5e5ef`). Empty margin rails frame the reading column so dashboards read like engineered telemetry reports.
2. **Pure White Instrument Cards (`#ffffff`)**: Conversion funnels, retention matrices, experiment scorecards, and live event tables sit on pure white `0.5rem` (`8px`) cards lifted by an almost imperceptible indigo-tinted hairline shadow.
3. **Violet Lead + Coral Comparison Polarity**: Electric violet (`#7856ff`) anchors primary CTAs, selected query filters, and primary cohort series; warm coral (`#ff6b57`) signals comparison cohorts, drop-off friction, and Variant B experiment overlays; emerald (`#10b981` graphic / `#047857` text ink) marks verified uplift.
4. **Deep Indigo Chapter Anchors (`#16132c`)**: SQL query previews, SDK install tabs, and executive benchmark callouts invert into deep indigo chapters with soft lavender (`#d8ccff`) accents, creating unmistakable visual landmarks without cluttering everyday workspace chrome.

---

## 2. Empirical Color Matrix & WCAG 2.2 Contrast Audit

All foreground/background pairs below are mathematically verified against WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` large text and UI components).

### Light Mode (`:root, [data-theme="light"], .light`)

| Token | Hex / Value | Role | Paired Surface | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--pr-canvas`) | `#fbfbfd` | Analytical spec sheet canvas | — | — | Surface |
| `--app-bg` | `#f4f4fa` | Studio sidebar & filter rail | — | — | Surface |
| `--surface` / `--card` | `#ffffff` | Chart cards, funnel & cohort tables | — | — | Surface |
| `--secondary` (`--pr-surface-control`) | `#ececf5` | Secondary buttons & segmented tracks | — | — | Surface |
| `--border` (`--pr-hairline`) | `#e5e5ef` | 1px sheet rules & card outlines | `#ffffff` | Structural | Hairline |
| `--foreground` (`--pr-ink`) | `#181826` | Headlines, KPIs, table primary values | `#fbfbfd` / `#ffffff` | `16.97:1` / `17.54:1` | AAA |
| `--pr-ink-secondary` | `#3f3f54` | Analytical descriptions & doc prose | `#ffffff` | `10.31:1` | AAA |
| `--muted-foreground` (`--pr-muted`) | `#62627a` | Axis ticks, timestamps, event keys | `#fbfbfd` / `#ffffff` | `5.73:1` / `5.92:1` | AA |
| `--primary` (`--pr-violet`) | `#7856ff` | Primary CTA, active funnel bar, ring | `#ffffff` ink on `#7856ff` | `4.59:1` | AA |
| `--pr-violet-hover` | `#6340f2` | Primary CTA hover fill | `#ffffff` ink on `#6340f2` | `5.92:1` | AA |
| `--highlight` (`--pr-coral`) | `#ff6b57` | Comparison bar, Variant B, drop-off | `#181826` ink on `#ff6b57` | `6.26:1` | AA |
| `--pr-coral-ink` | `#c93b28` | Inline drop-off & coral badge copy | `#ffffff` | `5.07:1` | AA |
| `--pr-emerald` | `#10b981` | Positive uplift bar, sparkline, dot | Graphic / Series 3 | UI Mark | Non-text |
| `--success` (`--pr-emerald-ink`) | `#047857` | Positive delta badge & status text | `#ffffff` | `5.48:1` | AA |
| `--warning` (`--pr-amber-ink`) | `#b45309` | Low sample-size & latency warnings | `#ffffff` | `5.02:1` | AA |
| `--destructive` (`--pr-crimson`) | `#cf2249` | Regression alerts & schema errors | `#ffffff` | `5.28:1` | AA |
| `--pr-chapter-bg` | `#16132c` | SQL blocks & dark executive bands | `#f4f4fa` ink on `#16132c` | `16.47:1` | AAA |
| `--pr-chapter-lavender` | `#d8ccff` | Eyebrows & highlights on dark chapter | `#16132c` | `12.03:1` | AAA |

### Dark Mode (`[data-theme="dark"], .dark`)

| Token | Hex / Value | Role | Paired Surface | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--background` (`--pr-canvas`) | `#0e0e16` | Night-indigo studio canvas | — | — | Surface |
| `--app-bg` | `#12121d` | Dark navigation rail & filter bar | — | — | Surface |
| `--surface` / `--card` | `#171723` | Elevated dark chart & cohort cards | — | — | Surface |
| `--secondary` (`--pr-surface-control`) | `#242438` | Dark secondary pill & toggle surface | — | — | Surface |
| `--border` (`--pr-hairline`) | `rgba(244, 244, 250, 0.11)` | Subtle dark 1px structural hairline | `#171723` | Structural | Hairline |
| `--foreground` (`--pr-ink`) | `#f4f4fa` | Porcelain headlines & KPI figures | `#0e0e16` / `#171723` | `17.54:1` / `16.20:1` | AAA |
| `--muted-foreground` (`--pr-muted`) | `#9d9db8` | Dark axis captions & timestamps | `#0e0e16` / `#171723` | `7.27:1` / `6.72:1` | AA / AAA |
| `--primary` (`--pr-violet`) | `#9175ff` | Primary CTA & Series 1 in dark mode | `#0e0e16` ink on `#9175ff` | `5.67:1` | AA |
| `--highlight` (`--pr-coral`) | `#ff8573` | Coral comparison series & alert copy | `#171723` | `7.48:1` | AAA |
| `--success` (`--pr-emerald`) | `#34d399` | Uplift delta & healthy pipeline text | `#171723` | `9.23:1` | AAA |
| `--warning` (`--pr-amber`) | `#fbbf24` | Power & threshold caution text | `#171723` | `10.63:1` | AAA |
| `--destructive` (`--pr-crimson`) | `#fb7185` | Regression & ingestion failure ink | `#171723` | `6.59:1` | AA |

### Cohort Retention Heatmap Scale (6-Tier AA Verified)

| Intensity Band | Retention Range | Light Fill / Ink (Ratio) | Dark Fill / Ink (Ratio) |
| :--- | :--- | :--- | :--- |
| **Tier 0** (`--pr-cohort-0`) | `0% – 14%` | `#f4f3fc` / `#181826` (`15.93:1`) | `#1c1c2c` / `#f4f4fa` (`15.31:1`) |
| **Tier 1** (`--pr-cohort-1`) | `15% – 29%` | `#e7e2ff` / `#181826` (`13.96:1`) | `#272347` / `#f4f4fa` (`13.52:1`) |
| **Tier 2** (`--pr-cohort-2`) | `30% – 44%` | `#d2c7ff` / `#181826` (`11.15:1`) | `#382f6e` / `#f4f4fa` (`10.65:1`) |
| **Tier 3** (`--pr-cohort-3`) | `45% – 64%` | `#7856ff` / `#ffffff` (`4.59:1`) | `#5a42b8` / `#ffffff` (`7.23:1`) |
| **Tier 4** (`--pr-cohort-4`) | `65% – 84%` | `#5d3ce6` / `#ffffff` (`6.45:1`) | `#9175ff` / `#0e0e16` (`5.67:1`) |
| **Tier 5** (`--pr-cohort-5`) | `85% – 100%` | `#4526c7` / `#ffffff` (`8.92:1`) | `#b19cff` / `#0e0e16` (`8.30:1`) |

---

## 3. Typography Scale & Hierarchy

**Font Pairing**: `Space Grotesk` (400, 500, 600, 700) for geometric editorial display and crisp UI chrome; `JetBrains Mono` (400, 500, 600) for tabular metrics, conversion rates, SQL syntax, event names, and cohort grid figures.

| Role | Family | Size (`px` / `rem`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | Space Grotesk | `48px` / `3rem` | `500` | `54px` (`1.125`) | `-0.025em` | Marketing H1, product positioning |
| **Section Statement** | Space Grotesk | `36px` / `2.25rem` | `500` | `42px` (`1.17`) | `-0.02em` | Pricing title, major chapter heading |
| **Studio Page Title** | Space Grotesk | `24px` / `1.5rem` | `600` | `30px` (`1.25`) | `-0.015em` | Funnel/cohort studio header |
| **Card Title** | Space Grotesk | `16px` / `1rem` | `600` | `22px` (`1.375`) | `-0.01em` | Chart deck header, inspector heading |
| **KPI Metric Figure** | JetBrains Mono | `32px` / `2rem` | `600` | `36px` (`1.125`) | `-0.02em` | Headline conversion %, DAU, uplift |
| **Body Primary** | Space Grotesk | `15px` / `0.9375rem` | `400` | `24px` (`1.6`) | `0` | Descriptions, documentation paragraphs |
| **UI Control / Nav** | Space Grotesk | `13px` / `0.8125rem` | `500` | `18px` (`1.38`) | `0` | Buttons, filter chips, sidebar links |
| **Data Table Cell** | JetBrains Mono | `12px` / `0.75rem` | `500` | `18px` (`1.5`) | `0` | Funnel counts, cohort percentages, SQL |
| **Eyebrow / Category** | JetBrains Mono | `11px` / `0.6875rem` | `600` | `16px` (`1.45`) | `+0.08em` | Uppercase section kickers, table headers |
| **Micro Caption** | JetBrains Mono | `10.5px` / `0.656rem` | `500` | `14px` (`1.33`) | `+0.02em` | Axis ticks, kbd caps, status badges |

**Rule**: Size and tight negative tracking establish hierarchy on display headlines—avoid inflating marketing headings to weight `800`. Always enable `font-variant-numeric: tabular-nums` (`.pr-tabular`) on numeric readouts.

---

## 4. Surface, Border, Radius & Shadow Grammar

### Spacing Rhythm (4px Base Grid)
- Micro inline gaps: `4px` (`xxs`), `8px` (`xs`), `12px` (`sm`)
- Standard card grid gutter: `16px` (`md`)
- Analytical card internal padding: `20px–24px` (`lg`)
- Studio frame padding: `24px–32px` (`xl`)
- Marketing chapter vertical cadence: `80px` (`section`)

### Border Radius Scale (`geometry: "rounded"`, default `0.5rem`)
- `0.25rem` (`4px`): Cohort retention cells, inline `<code>` event pills, `<kbd>` caps
- `0.375rem` (`6px`): Primary/secondary action buttons, inputs, select fields
- `0.5rem` (`8px`): Default chart cards, KPI tiles, funnel containers, callout panels
- `0.75rem` (`12px`): Command palette modal, settings drawer cards, deep indigo chapters
- `9999px`: Filter chips, status badges, segmented range toggles, live pulse dots

### Elevation & Shadow Formulas
- **Level 0 — Hairline Sheet**: Flat `--background` with `1px solid var(--pr-hairline)` structural rules. Zero shadow.
- **Level 1 — Chart Card (`--pr-shadow-card`)**: `0 1px 2px rgba(24, 24, 38, 0.04), 0 8px 24px -12px rgba(24, 24, 38, 0.08)` over `1px solid var(--border)`.
- **Level 2 — Hover Lift / Popover (`--pr-shadow-elevated`)**: `0 12px 32px -12px rgba(24, 24, 38, 0.14), 0 2px 6px rgba(24, 24, 38, 0.05)` paired with `translate3d(0, -2px, 0)`.
- **Level 3 — Floating Command Trigger (`--pr-shadow-pill`)**: `0 2px 8px rgba(24, 24, 38, 0.06), 0 1px 2px rgba(24, 24, 38, 0.04)`.
- **Decorative Halo (`--pr-prism-wash`)**: Soft violet-to-coral radial light positioned strictly behind hero instrument previews and pricing headers—never inside dense data tables.

---

## 5. Card Archetypes

1. **KPI Metric Tile (`.pr-metric-card`)**: Eyebrow label in uppercase mono, `32px` tabular figure, emerald/coral delta badge with `TrendUp`/`TrendDown` icon, and inline `<Sparkline />` footer.
2. **Conversion Funnel Deck (`ConversionFunnelChart.tsx`)**: Header toolbar with cohort comparison toggle, horizontal step bars growing smoothly from `scaleX(0.06)` to `1`, adjacent step-to-step conversion pill, and coral drop-off indicator.
3. **Cohort Retention Matrix (`RetentionCohortMatrix.tsx`)**: Horizontally scrollable table inside a bordered `--card` with sticky cohort label column, sample size column, and 6-tier violet intensity cells with exact numeric percentages.
4. **Deep Indigo SQL/SDK Chapter**: Inverted `--pr-chapter-bg` (`#16132c`) container at `0.75rem` radius with syntax-calm code text, copy confirmation, and lavender eyebrow metadata.
5. **Ruled Sheet Bento Cell**: Border-joined cells (`border-r`, `border-b` using `--pr-hairline`) on `--background` for marketing capability grids and benchmark tables—zero drop shadows.

---

## 6. Do & Don't Guardrails

### Do
- Pair pure `#ffffff` instrument cards over the `#fbfbfd` hairline-ruled canvas in Light mode (`#171723` over `#0e0e16` in Dark mode).
- Use `Space Grotesk` for structural UI/display and `JetBrains Mono` (`tabular-nums`) for every figure, event name, SQL fragment, and timestamp.
- Limit electric violet (`--primary`) to primary CTAs, active tabs/filters, and Series 1 charts so signal density stays scannable.
- Pair every color state (uplift, regression, warning, drop-off) with a directional icon or numeric prefix (`+`, `-`).

### Don't
- Don't use `rounded-2xl`, `rounded-3xl`, or `shadow-2xl` on analytics cards or modals.
- Don't use pure `#000000` (`bg-black`, `text-black`) or generic gray-950 (`bg-zinc-950`) containers.
- Don't apply translucent rainbow gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`) to buttons or KPI tiles.
- Don't rely on background tint alone inside cohort matrices—every occupied cell MUST render its tabular percentage value.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Prism — Product Analytics** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 160ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

### Z-Index Scale
| Layer | Token / Utility | Purpose |
| :--- | :--- | :--- |
| **Base Canvas** | `z-0` | Page background, subtle grids, ambient backdrop graphics |
| **Content** | `z-10` | Cards, tables, forms, inline metric rails |
| **Sticky Chrome** | `z-20` / `z-30` | Sticky topbars, table headers, pinned side rails |
| **Floating Overlays** | `z-40` | Dropdown menus, popovers, combobox listboxes, tooltips |
| **Dialogs & Palette** | `z-50` | Modal dialogs, slide-over drawers, `⌘K` command palette |
| **Notifications** | `z-[60]` | Live toast banners (`role="status"` / `aria-live="polite"`) |
| **Skip Navigation** | `z-[100]` | Keyboard-only `Skip to main content` focus target |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#7856ff` | `#9175ff` | Primary series & lead KPI trend |
| `--chart-2` | `#ff6b57` | `#ff8573` | Secondary comparison series |
| `--chart-3` | `#10b981` | `#34d399` | Positive / throughput / cohort series |
| `--chart-4` | `#f59e0b` | `#fbbf24` | Warning / threshold / delta series |
| `--chart-5` | `#0ea5e9` | `#38bdf8` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(24, 24, 38, 0.08)` | `rgba(244, 244, 250, 0.10)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#62627a` | `#9d9db8` | Tabular tick labels & legend captions |

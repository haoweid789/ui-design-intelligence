# ACCESSIBILITY.md — Prism — Product Analytics WCAG 2.2 AA Specification (v2.2.0)

## 1. Contrast Verification Matrix

Every semantic foreground/background pair and cohort intensity cell in `tokens.css` meets or exceeds WCAG 2.2 AA (`4.5:1` for normal text, `3.0:1` for large text and UI controls):

| Pair | Mode | Foreground | Background | Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary text on canvas | Light | `#181826` | `#fbfbfd` | `16.97:1` | AAA |
| Primary text on chart card | Light | `#181826` | `#ffffff` | `17.54:1` | AAA |
| Muted metadata on canvas | Light | `#62627a` | `#fbfbfd` | `5.73:1` | AA |
| Muted metadata on card | Light | `#62627a` | `#ffffff` | `5.92:1` | AA |
| Primary violet CTA button | Light | `#ffffff` | `#7856ff` | `4.59:1` | AA |
| Primary violet CTA hover | Light | `#ffffff` | `#6340f2` | `5.92:1` | AA |
| Coral comparison text on card | Light | `#c93b28` | `#ffffff` | `5.07:1` | AA |
| Emerald positive badge on card | Light | `#047857` | `#ffffff` | `5.48:1` | AA |
| Warning badge on card | Light | `#b45309` | `#ffffff` | `5.02:1` | AA |
| Destructive alert on card | Light | `#cf2249` | `#ffffff` | `5.28:1` | AA |
| Cohort Tiers 0–5 cells | Light | Paired `--pr-cohort-ink-0..5` | `--pr-cohort-0..5` | `4.59:1 – 15.93:1` | AA / AAA |
| Primary text on canvas | Dark | `#f4f4fa` | `#0e0e16` | `17.54:1` | AAA |
| Primary text on card | Dark | `#f4f4fa` | `#171723` | `16.20:1` | AAA |
| Muted metadata on card | Dark | `#9d9db8` | `#171723` | `6.72:1` | AA |
| Primary violet CTA button | Dark | `#0e0e16` | `#9175ff` | `5.67:1` | AA |
| Coral highlight on card | Dark | `#ff8573` | `#171723` | `7.48:1` | AAA |
| Emerald uplift on card | Dark | `#34d399` | `#171723` | `9.23:1` | AAA |
| Cohort Tiers 0–5 cells | Dark | Paired `--pr-cohort-ink-0..5` | `--pr-cohort-0..5` | `5.67:1 – 15.31:1` | AA / AAA |

---

## 2. Keyboard Navigation Map

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves focus strictly in logical visual order across skip link, topbar controls, sidebar nav, filter chips, funnel steps, cohort cells, and footer links. |
| `⌘K` / `Ctrl+K` | Global Studio | Opens `<CommandPalette />` (when not focused inside an editable code editor) and moves focus into the search `<input>`. |
| `ArrowUp` / `ArrowDown` | Command Palette & Funnel List | Moves active highlight through filtered commands or funnel steps without scrolling the background page (`e.preventDefault()`). |
| `ArrowLeft` / `ArrowRight` | Segmented Controls & Tabs | Switches timeframe pills (`7d / 30d / 90d`) or SDK code tabs within `role="tablist"`. |
| `Enter` / `Space` | Interactive Controls | Activates focused button, toggles filter chip (`aria-pressed`), selects funnel step, or commits highlighted command item. |
| `Escape` | Nested Overlays | Dismisses **only** the topmost open layer (command palette → modal/drawer → mobile nav drawer) using `e.stopPropagation()` and returns focus to the triggering button. |

---

## 3. Landmarks, Skip Link & Focus Architecture

1. **Universal Skip Link**: `AnalyticsStudioShell.tsx` and all standalone marketing layouts MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable DOM node, targeting `<main id="main-content">`.
2. **Visible Focus Rings**: `tokens.css` defines global `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#7856ff` light / `#9175ff` dark). Never suppress outlines with `outline-none` unless replacing with an explicit `focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]` or `focus-visible:ring-2`.
3. **Interactive Target Sizing**: Topbar controls, filter chips, and primary buttons maintain at least `36px–40px` height (`>= 24×24px` WCAG 2.2 Target Size minimum, `>= 40px` on mobile touch targets).
4. **Live Regions for Telemetry & Copies**: Code copy confirmations, filter result counts, and saved settings banners MUST render inside `role="status"` / `aria-live="polite"` regions; query execution failures use `role="alert"`.

---

## 4. Data Visualization Accessibility & Forced Colors

- **Colorblind-Safe Dual Encoding**: Never indicate positive/negative deltas, funnel drop-off, or cohort strength by hue alone. Always combine color with icons (`TrendUp`, `TrendDown`, `CheckCircle`, `Warning`), explicit signs (`+14.2%`, `-8.6%`), and printed numeric values inside cohort cells.
- **Screen-Reader Chart Summaries**: `<Sparkline />` sets `role="img"` with a descriptive `aria-label`. `<ConversionFunnelChart />` renders semantic `<button>` step rows with full step count, conversion rate, and drop-off readouts. `<RetentionCohortMatrix />` uses semantic `<table>`, `<thead>`, `<th scope="col">`, and `<th scope="row">`.
- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` remaps `--border`, `--pr-hairline` to `CanvasText` and `--focus-ring`, `--accent`, `--primary` to `Highlight`, ensuring hairline sheet boundaries, focus rings, and selected filter chips stay unmistakable when system colors override custom fills.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately settles funnel bars, cohort cells, event flashes, and scroll reveals without motion.

# EVALS.md — Prism — Product Analytics Verification Assertions (v2.2.0)

Run these 6 automated and visual evaluations whenever an AI coding agent builds or modifies an application using `uikit-prism`.

---

## Eval 1 — Token Fidelity & Zero Hardcoded Color Leakage
- **Assertion**: Every template and custom analytics view consumes CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, `var(--pr-cohort-0..5)`, `var(--chart-1..5)`) with zero hardcoded `#hex` or `rgb(...)` utility overrides inside TSX components.
- **Verification**:
  - Toggle `<html data-theme="dark">` / `.dark` and verify canvas transitions cleanly from `#fbfbfd` → `#0e0e16`, cards from `#ffffff` → `#171723`, primary violet from `#7856ff` (`#ffffff` ink) → `#9175ff` (`#0e0e16` ink), and cohort cells switch to dark intensity tiers with `>= 4.59:1` contrast.
- **Pass Criteria**: 0 hardcoded color classes (`bg-black`, `text-black`, `bg-zinc-950`, `bg-[#...]`) across app components.

## Eval 2 — Anti-Vibecode Geometry & CLI Lint Gate
- **Assertion**: Project passes `uikits-md check prism` with `0` errors and `0` warnings.
- **Verification**:
  - Run `npx uikits-md check prism --dir .`.
  - Confirm `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, generic rainbow gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`), and placeholder image references do not appear anywhere in scanned source files.
- **Pass Criteria**: `summary.errors === 0` and all default cards conform to `0.5rem` (`--radius`).

## Eval 3 — Conversion Funnel & Cohort Matrix Interactivity
- **Assertion**: `<ConversionFunnelChart />` and `<RetentionCohortMatrix />` respond to live analyst controls without page reload or layout shift.
- **Verification**:
  - Toggle cohort comparison on `<ConversionFunnelChart />` and verify Series 2 coral (`--chart-2`) comparison bars render beneath Series 1 violet (`--chart-1`) bars and update conversion deltas.
  - Click or keyboard-select a funnel step and verify the step diagnostic readout updates.
  - Select a retention cell in `<RetentionCohortMatrix />` and verify cohort inspection metadata displays sample size, retained users, and delta vs. weighted average.
- **Pass Criteria**: All controls produce deterministic state updates with `tabular-nums` alignment and zero console errors.

## Eval 4 — Compositor-Only Motion, Reduced Motion & No-JS Visibility
- **Assertion**: All 5 signature behaviors (`funnel-bar-grow`, `cohort-cell-cascade`, `metric-card-lift`, `event-row-flash`, `filter-chip-snap`) animate strictly on `transform` and `opacity`, pause offscreen ambient dots, and never trap content at `opacity: 0`.
- **Verification**:
  - Enable `prefers-reduced-motion: reduce` in browser emulation; verify `animation-name: none` and immediate `opacity: 1` visibility on funnel bars, cohort cells, and `<ScrollReveal />`.
  - Disable JavaScript (`scripting: none` or pre-hydration SSR HTML) and confirm `.pr-reveal` blocks render visibly (`opacity: 1`).
- **Pass Criteria**: Zero stuck invisible elements; zero layout-thrashing width/height animations.

## Eval 5 — Keyboard Flow, Nested Escape & WCAG 2.2 AA Contrast
- **Assertion**: Full studio workflow operates cleanly via keyboard alone and meets WCAG 2.2 AA contrast on every light/dark control and cohort cell.
- **Verification**:
  - Press `Tab` from document start → confirm visible `"Skip to content"` link jumps to `#main-content`.
  - Press `⌘K` / `Ctrl+K` → navigate results with `ArrowDown` / `ArrowUp` → press `Escape` → verify only the command palette closes and background drawer stays intact.
  - Open mobile drawer at `390×844` → press `Escape` → verify focus returns to the toggle button.
- **Pass Criteria**: 100% keyboard reachability, clean focus-visible violet rings, and zero WCAG AA contrast failures.

## Eval 6 — Strict Brand Safety & Responsive Zero-Overflow Gate
- **Assertion**: Rendered copy, synthetic telemetry fixtures, icons, and layouts contain zero third-party brand trademarks, zero placeholder URLs, and zero horizontal viewport overflow.
- **Verification**:
  - Verify `document.documentElement.scrollWidth <= window.innerWidth` at both `390×844` (mobile) and `1440×900` (desktop), with wide cohort matrices scrolling strictly inside their internal `overflow-x-auto` wrapper.
  - Confirm every icon imports from `@phosphor-icons/react` and all sample data uses neutral entities (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `example.com`).
- **Pass Criteria**: Zero horizontal overflow, zero brand leakage, and clean `tsc --noEmit` compilation.

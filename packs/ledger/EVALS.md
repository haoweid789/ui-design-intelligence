# EVALS.md — Ledger Fintech Studio Acceptance Suite (v2.2.0)

Every implementation built with `uikit-ledger` is scored out of **100 points**. Shipping requires a score of **>= 90 / 100** with **0 accessibility, brand-safety, TypeScript, or CLI linter errors**.

## Scoring Rubric (100 Points)

1. **Marketing Landing & Silk-Ribbon Hero (20 pts)**
   - Renders 4-column dashed `.ld-grid-frame` architecture (`max-w-[1180px]`), weight-300 dual-tone H1, single-voltage `var(--primary)` CTA, `<MeshHeroBackdrop />` `<canvas>` with bottom feather mask, `<BentoFlowCard />`, `<SplitPricingCards />`, and `<SdkCodeTabs />`.
   - Deduct 10 pts if static CSS `clip-path` polygons or empty media boxes replace real visuals.

2. **Payments Ledger Dashboard & App States (20 pts)**
   - Renders `<LedgerAppShell />`, 4-up KPI strip with `<Sparkline />`, filterable `.overflow-x-auto` payments table with right-aligned `tabular-nums`, plus styled **Loading Skeleton**, **Empty State**, **Ruby Error Banner**, and **Toast** states.

3. **Token-Driven Light & Dark Theme Parity (15 pts)**
   - Toggling `.dark` / `[data-theme="dark"]` swaps `--background` to `#061b31`, `--surface`/`--card` to `#0a2540`, `--foreground` to `#f6f9fc`, `--primary` to `#7a73ff`, and `--accent` to `#00d4ff` with **zero** hardcoded light hex leaks across all 6 non-canvas TSX templates.

4. **Motion Physics, ScrollReveal & Offscreen Pause (15 pts)**
   - Verifies compositor-only keyframes (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`), `.ld-arrow-cta` `+3px` chevron slide, `<ScrollReveal />` immediate mount check + horizontal-track outer-wrapper safety (`0` elements stuck at `opacity: 0`), `[data-offscreen="true"]` ambient pause, and `prefers-reduced-motion: reduce` compliance.

5. **Keyboard, Screen Reader & WCAG 2.2 AA Audit (15 pts)**
   - Verifies skip-to-content link on every page, `aria-current="page"`, mobile drawer/modal `role="dialog"` + `Esc` + focus restore, `SdkCodeTabs` `role="tablist"` / `aria-selected`, `<Sparkline />` `<title>` + `sr-only` table fallback, and contrast ratios `>= 4.5:1`.

6. **CLI Anti-Vibecode Check, TypeScript & Brand-Safety Gate (15 pts)**
   - `npx uikits-md check ledger --dir .` exits `0` with `0` errors.
   - `npx tsc --noEmit` exits `0` on all templates and pages.
   - Zero third-party trademarks, zero broken `<img>` elements (`complete === true && naturalWidth > 0`), and `0px` horizontal overflow at `390×844` and `1440×900`.

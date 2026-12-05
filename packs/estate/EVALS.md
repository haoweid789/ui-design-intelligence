# EVALS.md — Estate — Real Estate & Property Acceptance Suite (v2.2.0)

Use this deterministic 100-point rubric to grade every property portal, listing filter grid, mortgage estimator, and brokerage workflow generated with `uikit-estate`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Palette & Rounded Geometry** | `20 pts` | Exact Estate palette (`#ffffff`/`#f7f7f7`/`#222222`/`#1e2340`/`#00deb6`/`#ff385c`/`#da1249`), `0.75rem` (`12px`) cards, `8px` buttons, `9999px` search pills, dark ink over `#00deb6` mint (`>= 10.6:1` AAA), `Inter` + `JetBrains Mono` `tabular-nums`, and zero banned classes from `lint.json`. |
| **2. Motion & Reduced-Motion Engineering** | `20 pts` | Compositor-only `.es-listing-card` hover lift, `.es-heart-pop` bookmark feedback, `.es-bar-settle` affordability transitions, `<ScrollReveal>` with mount viewport check + passive fallback + horizontal-track outer-wrapper rule (`0` stuck `opacity: 0` elements), `[data-offscreen="true"]` pause, and full `prefers-reduced-motion: reduce` support. |
| **3. Property Portal & Interactive Parity** | `20 pts` | Working `<PropertyPortalShell>`, `<PropertyListingFilterGrid>` (`All`/`Buy`/`Rent`, bedroom select, heart bookmarking, safe clipboard copy, empty filter reset), `<MortgageCalculatorCard>` (slider, `10%`/`20%`/`25%` down, `15 yr`/`30 yr`, APR toggles), `<CommandPalette>` (`⌘K`), viewing forms, settings propagation, and 4-state views (Loading/Empty/Error/Toast). |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`) with zero hardcoded `#hex` utilities in templates, universal skip link (`#main-content`), `aria-current="page"`, `aria-pressed`, nested `Esc` dismissal, focus restoration, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Dual-mode `--chart-1..5`, `<Sparkline>` with `role="img"` + `aria-label`, `@phosphor-icons/react` exclusively, real verified local `<img>` media (`naturalWidth > 0`) or semantic architectural swatches, and zero third-party trademarks. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check estate --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Property Discovery & Filter Reset**: Search `"Harbor"`, switch mode tabs (`Buy` → `Rent` → `All`), filter `3+ Beds`, toggle coral `#ff385c` heart bookmarks (`aria-pressed`), copy a listing URL, enter a non-matching string, and click `"Clear Search Filters"` to restore all listings cleanly.
2. **Scenario B — Live Mortgage & Affordability Recalculation**: Drag Home Price slider from `$685,000` to `$1,120,000`, switch Down Payment (`20%` → `25%`), toggle Loan Term (`30 yr` → `15 yr`), switch APR (`6.25%` → `5.50%`), and verify live P&I + Tax+HOA dollar totals and stacked breakdown bar update immediately without layout jitter.
3. **Scenario C — Keyboard Navigation & Nested Escape**: Tab from document top to hit `<a href="#main-content">Skip to content</a>`; press `Cmd/Ctrl+K` to open `<CommandPalette>`, traverse items with `ArrowDown`/`ArrowUp`, select with `Enter`, and test `Escape` dismissal in both the command palette and `390×844` mobile nav drawer with focus restoration.
4. **Scenario D — Dual-Mode Light ↔ Dark Parity**: Toggle `data-theme="dark"` (or `.dark`) and confirm canvas switches to `#0f1219`, cards to `#181d29`, popovers to `#202736`, text to `#f8fafc`, and badges/sparklines/mortgage bars stay crisp with zero orphaned white surfaces.
5. **Scenario E — Reduced Motion & Offscreen Pause**: Emulate `prefers-reduced-motion: reduce` and confirm all `<ScrollReveal>` sections render immediately opaque with zero transform motion; verify `[data-offscreen="true"]` pauses shimmer sweeps cleanly.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text over `#00deb6` mint CTAs, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` `.es-reveal` node, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check estate --dir .`.

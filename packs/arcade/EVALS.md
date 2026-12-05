# EVALS.md — Arcade — Creator Commerce Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any storefront, creator dashboard, payout console, or preview built with `uikit-arcade`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Palette & Neo-Brutalist Grammar** | `20 pts` | Exact Arcade palette (`#ffffff`/`#f4f4f0`/`#000000`/`#ff90e8`/`#ffc900`/`#f1f333`/`#23a094`/`#dc341e`), `2px solid var(--border)` outlines, hard zero-blur `--ar-shadow-card` / `--ar-shadow-pill`, sharp `--radius: 0.25rem` (`4px` controls, `6px` cards), `Inter` `"ss04", "ss11"` + `Space Mono` `tabular-nums`, zero banned classes from `lint.json`. |
| **2. Tactile Motion & Reduced-Motion Safety** | `20 pts` | `.ar-btn-primary` offset press stamp (`140ms`), `.ar-card-interactive` hover pop, pausable `.ar-marquee-track` / `.ar-coin-float` with `[data-offscreen="true"]` pause, zero-blur `<ScrollReveal />` with horizontal-track outer-wrapper safety and `0` stuck `opacity: 0` nodes, plus complete `prefers-reduced-motion: reduce` support. |
| **3. Storefront & Full-Stack App Parity** | `20 pts` | Working `<CreatorStoreShell>`, `<BrutalistProductCard>` (category pills, search empty reset, `Buy Now` → `In Bag` counter), `<CreatorPayoutLedger>` (`7d`/`30d`/`All` 90%/10% recalculation + `Request Payout`), `<CommandPalette>` (`⌘K`, arrows, nested `Esc`), auth/settings state propagation, plus Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]` with `#ff90e8` offset shadows), black `#000000` ink on every bright pop fill (`>= 6.5:1`), universal `#main-content` skip link, `aria-current="page"`, drawer focus restore, and `@media (forced-colors: active)`. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | `--chart-1..5` `<Sparkline>` with `role="img"` + `aria-label`, `@phosphor-icons/react` exclusively, real verified local `<img>` assets (`naturalWidth > 0`), and zero third-party trademarks or brand assets. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check arcade --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Storefront Catalog Flow**: Filter drops across `Icons`, `Templates`, and `Audio`; type a non-matching search query to trigger the dashed empty state; click `Reset Filters`; add two products via `Buy Now` → `In Bag` and verify the yellow shopping-bag badge updates live to `2`.
2. **Scenario B — Creator Payout & Fee Math**: Toggle `7d`, `30d`, and `All` in `<CreatorPayoutLedger />`; verify Gross, 10% Platform Fee, and 90% Net Balance recalculate accurately in `font-mono tabular-nums`; click `Request Payout` and confirm transition to mint `Sent $...` confirmation state.
3. **Scenario C — Dual-Mode Light ↔ Dark Parity**: Toggle `[data-theme="dark"]` (or `.dark`) and confirm canvas switches to `#141413`, cards to `#1f1f1d`, borders to `#f4f4f0`, shadows to `4px 4px 0 #ff90e8`, and pop fills (`#ff90e8`, `#ffc900`, `#f1f333`, `#34d399`) keep `#000000` ink with zero unstyled white panels.
4. **Scenario D — Keyboard, Nested Escape & Settings Propagation**: Hit `Tab` from document top to confirm skip link; press `⌘K` / `Ctrl+K`, navigate `<CommandPalette />` via `ArrowDown` + `Enter`, and close with `Escape`; test mobile drawer `Escape` close + focus restore at `390×844`; save a store handle in Settings and confirm it updates the topbar brand immediately.
5. **Scenario E — Reduced Motion & Zero Stuck Reveals**: Scroll full page top-to-bottom confirming `0` stuck `.ar-reveal` nodes; emulate `prefers-reduced-motion: reduce` confirming marquee, coin float, and reveal transforms halt cleanly while content stays 100% visible.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text over pink/yellow/acid/mint pop fills, blurred `shadow-xl` / `rounded-3xl` violations, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` `.ar-reveal` element, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check arcade --dir .`.

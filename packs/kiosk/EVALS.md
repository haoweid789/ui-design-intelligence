# EVALS.md — Kiosk — Commerce Platform Acceptance Suite (v2.2.0)

Use this deterministic 100-point acceptance rubric to evaluate any storefront, express checkout, or merchant console built with `uikit-kiosk`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Polarity & Geometry** | `20 pts` | Exact Obsidian-Teal (`#02090a`/`#061a1c`/`290.7deg` gradient) + Light Express Checkout (`#ffffff`/`#f4f4f5`/`#008060`) polarity, mint `#5fd5b6` / lime `#95bf47` accents, `--radius: 0.5rem`, `300`-weight tight-tracked display + `JetBrains Mono` `tabular-nums`, zero banned classes from `lint.json`. |
| **2. Interactive Checkout & Fulfillment** | `20 pts` | Working `<StorefrontConversionCard>` (`-`/`+` quantity stepper, `KIOSK20` discount calculation, Express Pay confirmation) and `<MerchantOrderFulfillment>` (`All`/`Unfulfilled`/`Ready`/`Shipped` pills, per-row checkboxes, batch `Dispatch Labels`). |
| **3. Motion & Reduced-Motion Engineering** | `15 pts` | Compositor-only `.kk-reveal`, `.kk-fade-rise`, `.kk-btn-primary` spring, `.kk-arrow-cta` slide, zero stuck `opacity: 0` nodes, outer-track `<ScrollReveal>` safety on horizontal rails, `[data-offscreen="true"]` ambient pause, and `prefers-reduced-motion: reduce` support. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding (zero hardcoded `#hex` in JSX), `#02090a` ink on `#5fd5b6` mint (`11.2:1`), `#ffffff` ink on `#008060` emerald (`4.9:1`), skip link (`#main-content`), `aria-current="page"`, mobile drawer focus trap + restore, nested `Esc` in `<CommandPalette>`, and zero clickable `<div>` elements. |
| **5. Full App States, Media & Brand Safety** | `15 pts` | Styled Loading (`.kk-skeleton`), Empty (`All orders fulfilled`), Gateway Error (`Retry`), and Toast states; Settings propagation; `@phosphor-icons/react` exclusively; verified local `<img>` assets (`naturalWidth > 0`); zero third-party trademarks. |
| **6. Automated CLI & Build Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check kiosk --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Dual-Polarity Theme Parity**: Toggle between Obsidian-Teal Dark (`[data-theme="dark"]` / `.dark`) and Light Express Checkout (`[data-theme="light"]` / `.light`). Verify `<MerchantConsoleShell>`, `<StorefrontConversionCard>`, `<MerchantOrderFulfillment>`, `<CommandPalette>`, `<StatusBadge>`, and `<Sparkline>` adapt seamlessly with WCAG AA contrast and zero orphaned hardcoded surfaces.
2. **Scenario B — Express Checkout Calculation**: Adjust item quantity from `2` to `3`, toggle promo code `KIOSK20` off and on, verify live subtotal/discount/total currency math in `tabular-nums`, and click `Express Pay` to confirm `Order #KSK-4092 Confirmed`.
3. **Scenario C — Batch Merchant Fulfillment**: Filter orders via `Unfulfilled` / `Ready` / `Shipped`, check `#KSK-4092` and `#KSK-4090`, click `Dispatch Labels`, and confirm status pills transition to `Shipped` and selection count resets to `0`.
4. **Scenario D — Keyboard, Nested Escape & Mobile Drawer**: Press `Tab` from document top to confirm `<a href="#main-content">` skip link receives first focus; press `Cmd/Ctrl+K` to open `<CommandPalette>` and confirm `Esc` closes it without dismissing underlying drawers; open mobile nav drawer at `390×844`, verify focus trap, close via `Esc`, and confirm focus restores to the toggle button.
5. **Scenario E — Scroll Reveal, Offscreen Pause & Reduced Motion**: Scroll full landing page top-to-bottom confirming `0` stuck `.kk-reveal` elements, verify `[data-offscreen="true"]` pauses marquee/sweep loops, and emulate `prefers-reduced-motion: reduce` confirming immediate static visibility.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Pass Threshold**: **>= 90 / 100**.
- **Automatic Fail**: Any `#ffffff` text over `#5fd5b6` mint buttons, any broken `<img>`, any stuck `opacity: 0` `.kk-reveal` element, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check kiosk --dir .`.

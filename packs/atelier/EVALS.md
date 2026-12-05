# EVALS.md — Atelier — Luxury Gallery Acceptance Suite (v2.2.0)

Use this deterministic 6-assertion evaluation protocol and 100-point rubric to validate every storefront, lookbook, bag drawer, and atelier console built with `uikit-atelier`.

---

## 1. 100-Point Commercial Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Sharp 0px Geometry & Palette Integrity** | `20 pts` | Exact `#ffffff` canvas, `#f8f7f5` warm packshot plinths, `#0a0a0a` jet ink & primary CTAs, `#6e6c68` muted copy, `#8a7967` bronze-taupe editorial highlight, `0px` corners across all surfaces (`0` pill buttons or rounded cards), `Cormorant Garamond` + `11px` uppercase `Inter` + `JetBrains Mono` `tabular-nums`, and zero banned classes from `lint.json`. |
| **2. Five-Profile Motion & Reduced-Motion Engineering** | `20 pts` | Working `editorial-curtain-reveal` (`<ScrollReveal>` with mount check + passive scroll fallback + `0` stuck `opacity: 0`), `packshot-subtle-zoom` (`1.035` inside `overflow-hidden`), `drawer-silk-slide` (`380ms`), `underline-hairline-draw`, `lookbook-crossfade`, `[data-offscreen="true"]` ambient pause, and full `prefers-reduced-motion: reduce` + `@media (scripting: none)` guards. |
| **3. Interactive Storefront & Bag Parity** | `20 pts` | Operational `<MaisonStorefrontShell>`, `<LookbookPackshotGrid>` (collection filters, underline search, square colorway swatches, add-to-bag, empty filter reset), `<SlideOverBagDrawer>` (live subtotal, `+`/`-` quantity controls, remove item, empty state), `<CommandPalette>` (`⌘K`), underline forms, and settings propagation. |
| **4. Dual-Mode & WCAG 2.2 AA Compliance** | `20 pts` | 100% semantic CSS variables across Light and Gallery Night Dark (`#0a0a0a` / `#141413` / `#f8f7f5` inverted primary CTA) with zero hardcoded hex utilities in TSX, universal `#main-content` skip link, `aria-current="page"`, nested `Escape` dismissal, focus restoration, `@media (forced-colors: active)`, and verified `>= 4.5:1` text contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | Dual-mode `--chart-1..5`, `<Sparkline>` with `role="img"` + `aria-label` + sharp `0px` geometry, `@phosphor-icons/react` exclusively, real local `<img>` assets (`naturalWidth > 0`) or token-driven plinth SVGs, and zero third-party trademarks. |
| **6. Automated CLI, TypeScript & Layout Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check atelier --dir .` exits with `0` errors, `tsc --noEmit` exits `0`, and production build succeeds cleanly. |

---

## 2. Six Automated & Visual Evaluation Assertions

1. **Assertion 1 — Zero-Radius Geometry & Flat Packshot Audit**:
   Inspect computed `border-radius` on all buttons, packshot tiles, inputs, badges, and drawers; assert `0px` everywhere and confirm zero banned Tailwind radius/shadow classes (`rounded-sm` through `rounded-full`, `shadow-lg` through `shadow-2xl`).
2. **Assertion 2 — Lookbook Filter, Swatch & Empty Reset Loop**:
   Filter `<LookbookPackshotGrid />` by category (`OUTERWEAR` → `OBJECTS` → `ALL`), switch square finish swatches (`aria-pressed`), search a non-matching term to verify the flat empty plinth renders, then click `RESET FILTERS` to restore all pieces cleanly.
3. **Assertion 3 — Slide-Over Bag Drawer & Live Subtotal**:
   Add two items from the packshot grid, open `<SlideOverBagDrawer />`, confirm `drawer-silk-slide` entry, increment/decrement quantity (`+`/`-`), verify `tabular-nums` subtotal recalculation, and remove all items to confirm the minimalist empty bag state renders without layout shift.
4. **Assertion 4 — Keyboard Contract & Nested Escape Hierarchy**:
   Tab from page top to confirm `<a href="#main-content">Skip to content</a>`; press `⌘K`/`Ctrl+K` to open `<CommandPalette />`, move active rows with `ArrowDown`/`ArrowUp`, confirm `Enter` selection, and verify pressing `Escape` dismisses only the topmost overlay (Palette → Bag Drawer → Mobile Nav) while restoring focus to its trigger.
5. **Assertion 5 — Gallery Night Dark Mode Parity**:
   Switch `document.documentElement.dataset.theme = "dark"` (or `.dark`) and verify canvas resolves to `#0a0a0a`, packshot plinths to `#141413`, primary ink to `#f8f7f5`, primary CTAs invert to `#f8f7f5` fill with `#0a0a0a` ink, and zero white orphaned boxes remain.
6. **Assertion 6 — Reduced Motion, Scroll Visibility & CLI Verification**:
   Emulate `prefers-reduced-motion: reduce` and scroll top-to-bottom at `1440×900` and `390×844`; verify zero `.at-reveal` elements remain at `opacity: 0`, zero horizontal scroll overflow occurs, zero broken `<img>` tags exist, and both `uikits-md check atelier` and `tsc --noEmit` pass with `0` errors.

---

## 3. Pass Threshold & Immediate Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (Zero Tolerance)**: Any rounded pill CTA or `rounded-xl` card, any hardcoded light-only hex breaking dark mode, any stuck `opacity: 0` `.at-reveal` node, any broken `<img>` (`naturalWidth === 0`), any third-party brand leak, or any TypeScript / `uikits-md check` error.

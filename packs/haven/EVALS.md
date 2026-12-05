# EVALS.md — Haven — Hospitality & Stays Acceptance Suite (v2.2.0)

Use these **6 deterministic automated and visual evaluation assertions** to grade any AI coding agent implementing a hospitality marketplace, stay detail view, or host console with `uikit-haven`.

---

## 1. Six Evaluation Assertions (100-Point Rubric)

| Assertion | Weight | Pass Criteria & Verification Method |
| :--- | :--- | :--- |
| **Eval 1 — Palette, Typography & 14px / Pill Geometry** | `20 pts` | Pure white `#ffffff` canvas + `#f7f7f7` surface (`#0f1115` / `#181b22` dark), charcoal `#222222` ink, single coral-rose `#e63956` primary CTA (`#ff5470` dark), deep dusk `#1f2937` highlight, `Plus Jakarta Sans` + `JetBrains Mono` `tabular-nums`, `14px` (`0.875rem`) stay cards, `9999px` pill search bar, ink-only stars (zero yellow stars), and zero banned classes in `lint.json`. |
| **Eval 2 — Interactive Pill Search & Tax-Inclusive Pricing Toggle** | `20 pts` | `<PillSearchBar />` executes real filtering across `Where` destination suggestions, `When` night presets, and `Who` guest stepper (`1–12`). Toggling `"Display total with taxes"` (`role="switch"`) visibly updates every `<StayListingCard />` from nightly rate to total-with-taxes math with zero column jitter. |
| **Eval 3 — Stay Card Gallery, Wishlist Heart Pop & Copy Safety** | `15 pts` | Clicking stay photo dots crossfades slides via `.hv-gallery-fade`; clicking the wishlist heart toggles `aria-pressed`, fills `var(--hv-coral)`, and plays `.hv-heart-pop` on save; copy-link swaps `Copy` → `Check` with safe clipboard error fallback. |
| **Eval 4 — Motion Engineering, Reduced Motion & Offscreen Pause** | `15 pts` | Compositor-only `.hv-stay-card` hover lift, `.hv-sheet-glide` popovers, and `<ScrollReveal>` (mount viewport check + passive scroll fallback + outer-wrapper rule on horizontal tracks → `0` stuck `opacity: 0` cards). `[data-offscreen="true"]` pauses `.hv-shimmer-track` loops, and `prefers-reduced-motion: reduce` disables spatial motion cleanly. |
| **Eval 5 — Dual-Mode Light/Dark Parity & WCAG 2.2 AA Keyboard Flow** | `15 pts` | 100% semantic CSS variables across all 7 templates (zero hardcoded `#hex` in JSX); toggling `[data-theme="dark"]` leaves zero orphaned light boxes; Tab reaches `<a href="#main-content">Skip to content</a>` first; `Cmd/Ctrl+K` opens `<CommandPalette />` with `↑`/`↓`/`Enter` navigation; nested `Escape` closes only the topmost overlay and restores focus; Settings updates propagate to target views. |
| **Eval 6 — Brand Safety, Media Integrity & Automated CLI Gate** | `15 pts` | Zero third-party trademarks or competitor names; zero `placeholder.com`/`picsum.photos` or broken `<img>` (`naturalWidth === 0`); exclusively `@phosphor-icons/react` icons; `0px` horizontal overflow at `390×844` and `1440×900`; `npx uikits-md check haven --dir .` returns `0` errors; `tsc --noEmit` exits `0`. |

---

## 2. Pass Threshold & Automatic Disqualifiers

- **Passing Threshold**: **>= 90 / 100** with zero automatic disqualifiers.
- **Automatic Fail (Zero Tolerance)**:
  1. Any third-party brand, travel marketplace, or competitor trademark leaked into copy, fixtures, or comments.
  2. Any broken `<img>` (`complete === false || naturalWidth === 0`) or external placeholder image URL.
  3. Any stay card stuck at `opacity: 0` after scrolling top-to-bottom.
  4. Any TypeScript compilation error or error finding from `npx uikits-md check haven --dir .`.
  5. Hardcoded `#hex` light-only classes (`bg-white`, `text-[#222222]`) breaking `[data-theme="dark"]` / `.dark`.

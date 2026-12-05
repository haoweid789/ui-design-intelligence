# Register — Point of Sale — Motion Choreography (v2.2.0)

Register's motion system mirrors the physical feel of a modern countertop terminal: immediate mechanical keypad detents, smooth thermal receipt emergence, unhurried editorial serif reveals, and crisp slide-over drawers. Every animation animates compositor-only properties (`transform`, `opacity`) and obeys `prefers-reduced-motion: reduce`.

---

## 1. Timing & Easing Tokens

| Token | Value | Character | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--duration-fast` | `130ms` | Immediate | Keypad press, pill hover lift, tip preset toggle |
| `--duration-base` | `220ms` | Decisive | Receipt slip reveal, slide-over drawer open, command modal entry |
| `--duration-slow` | `360ms` | Editorial | `Cormorant Garamond` hero display fade, scroll-triggered sections |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Crisp landing | Pill button lifts and menu list entrances |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Symmetrical | Tab switches, drawer open/close, billing plan toggles |
| `--ease-decel` | `cubic-bezier(0.22, 1, 0.36, 1)` | Editorial settle | Serif headlines, receipt emergence, progressive scroll reveals |
| `--ease-detent` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | Tactile micro-spring | Numeric keypad digit entry and payment approved badge confirmation |

---

## 2. The 5 Registered Motion Profiles

All 5 profiles are registered in `meta.json` (`motionProfile`) and implemented in `tokens.css` as compositor-only `@keyframes`:

| Profile ID | Keyframe & Class | Duration & Curve | Behavioral Intent |
| :--- | :--- | :--- | :--- |
| `keypad-detent-pop` | `rgKeypadDetentPop` / `.rg-keypad-pop` | `150ms var(--ease-detent)` | Confirms every custom amount keypad digit with a tight `0.95 -> 1.02 -> 1.0` scale detent |
| `receipt-slide-up` | `rgReceiptSlideUp` / `.rg-receipt-rise` | `220ms var(--ease-decel)` | Smoothly rises newly added ticket items and approved digital receipt slips (`+14px -> 0`) |
| `serif-hero-fade` | `rgSerifHeroFade` / `.rg-hero-fade` | `360ms var(--ease-decel)` | Brings above-the-fold editorial display headlines and hero workbench copy into focus |
| `pill-cta-lift` | `rgPillCtaLift` / `.rg-pill-lift` | `220ms var(--ease-out)` | Introduces primary cobalt charge pills and gives subtle `-1px` vertical feedback on hover |
| `drawer-crisp-open` | `rgDrawerCrispOpen` / `.rg-drawer-open` | `220ms var(--ease-snappy)` | Opens slide-over digital receipt inspectors and mobile nav drawers cleanly (`+16px -> 0`) |

Additionally, `.rg-status-dot` and `.rg-skeleton` share `@keyframes rgStatusPulse` (`2s ease-in-out infinite`) to indicate live contactless reader standby or loading placeholders.

---

## 3. Stagger & Viewport Reveal Rules

- **Above-the-Fold Guarantee**: Hero content MUST render immediately visible on mount (`opacity: 1`). Never hide hero headings behind a scroll observer that requires scrolling to trigger.
- **Progressive Scroll Reveal (`ScrollReveal.tsx`)**: Elements below the fold use `html.js-ready .rg-reveal` transitioning to `.is-in` once `IntersectionObserver` reports intersection (or immediately if `rect.top < window.innerHeight - 24` on mount).
- **Stagger Budget**: Cap sequential row or card staggers at `40ms` per item with a `240ms` maximum total offset so sales tables and hardware grids never feel sluggish.
- **No-JS Safety**: `@media (scripting: none)` guarantees `.rg-reveal` always resolves to `opacity: 1; transform: none;` when JavaScript is unavailable.

---

## 4. Offscreen Ambient Pause & Reduced Motion Mandate

1. **Offscreen Pause**: Any container hosting repeating ambient animations (live contactless pulse dots, hourly chart highlight beacons, or loading skeletons) MUST track visibility via `IntersectionObserver` and set `data-offscreen="true"` when outside the viewport. `tokens.css` pauses all repeating pulses immediately:
   ```css
   [data-offscreen="true"] .rg-status-dot,
   [data-offscreen="true"] .rg-skeleton {
     animation-play-state: paused !important;
   }
   ```
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - All transitions, keyframes, keypad detents, receipt slide-ups, and repeating status pulses are disabled (`animation: none !important; transition: none !important;`).
   - Scroll reveal wrappers stay statically visible (`opacity: 1 !important; transform: none !important;`).
   - Interactive feedback remains unmistakable via instant border, fill, and text updates without motion sickness triggers.

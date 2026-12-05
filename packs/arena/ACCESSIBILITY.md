# Arena — Console Store Accessibility Specification (`ACCESSIBILITY.md` v2.2.0)

Arena targets **WCAG 2.2 Level AA** across both Dark Midnight (default) and Light Showcase modes, with strict keyboard parity for console storefront browsing, custom listboxes, command palettes, and modals.

---

## 1. Verified Contrast Audit

| Surface / Control | Dark Mode Pair | Ratio | Light Mode Pair | Ratio |
| :--- | :--- | :---: | :--- | :---: |
| Body Copy on Canvas | `#f2f6ff` on `#0a0f1c` | `17.67:1` | `#0f172a` on `#f4f7fc` | `16.63:1` |
| Body Copy on Card | `#f2f6ff` on `#131c31` | `15.67:1` | `#0f172a` on `#ffffff` | `17.85:1` |
| Secondary Copy on Card | `#9cb0d4` on `#131c31` | `7.73:1` | `#475569` on `#ffffff` | `7.58:1` |
| Primary Cobalt Pill | `#ffffff` on `#0070d1` | `4.95:1` | `#ffffff` on `#005bb5` | `6.64:1` |
| Filled Cyan Pill / Tab | `#0a0f1c` on `#38bdf8` | `8.93:1` | `#ffffff` on `#0369a1` | `5.93:1` |
| Commerce Pre-Order Pill | `#ffffff` on `#c93d08` | `5.05:1` | `#ffffff` on `#c2410c` | `5.18:1` |
| Cobalt Footer Links | `#ffffff` on `#0070d1` | `4.95:1` | `#ffffff` on `#005bb5` | `6.64:1` |
| Error Banner Text | `#ffffff` on `#e11d48` | `4.7:1` | `#ffffff` on `#be123c` | `6.2:1` |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Any screen | Reveals visible `Skip to content` pill jumping directly to `<main>` |
| `⌘K` / `Ctrl+K` | Global | Opens or closes the storefront Command Palette (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Command Palette & `ArenaSelect` | Cycles highlighted option with wrap-around and updates `aria-activedescendant` |
| `Home` / `End` | `ArenaSelect` listbox | Jumps directly to first or last option |
| `Enter` / `Space` | Custom buttons, tabs, options | Activates control or commits selected dropdown option |
| `Escape` (Nested) | `ArenaSelect` inside Drawer / Modal | Capture-phase listener closes the open dropdown and calls `stopPropagation()` + `stopImmediatePropagation()`, returning focus to trigger without dismissing parent modal or drawer |
| `Escape` (Nested) | Command Palette with query | First `Escape` clears the active search filter; second `Escape` closes the palette and restores focus to the invoking trigger |
| `Escape` | Title Detail Modal | Closes the modal and returns focus to the button that opened it |

---

## 3. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: Global `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`#38bdf8` dark / `#005bb5` light) with `2px` offset—never suppress focus outlines without an equivalent high-contrast ring.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` turns off all `@keyframes` loops (`arLivePulse`, `arSkeletonPulse`), flattens `.ar-tile` hover scaling, and guarantees `.ar-reveal` stays immediately visible at `opacity: 1`.
- **High-Contrast / Forced Colors**: `@media (forced-colors: active)` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--primary`, and `--accent` to `Highlight`.
- **Touch Target Sizing**: All primary buttons, carousel paddles, wishlist toggles, and nav controls maintain comfortable hit targets (`>= 36px`–`44px`) with generous spacing on `390px` mobile containers.

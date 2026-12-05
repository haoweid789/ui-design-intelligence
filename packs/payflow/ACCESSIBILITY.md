# Payflow — Accessibility Specification (WCAG 2.2 AA, v2.2.0)

Payflow pairs bold poster typography and warm editorial cream with strict WCAG 2.2 AA/AAA legibility, full keyboard control, and assistive-tech clarity.

---

## 1. Audited Contrast Benchmarks

- **Light Warm Cream (`#faf7f2`)**: Jet ink `#111111` (`17.67:1 AAA`), secondary `#3d3935` (`10.71:1 AAA`), muted ink `#59534d` (`7.10:1 AAA`), accessible burnt-orange link/signal `#c2410c` (`4.85:1 AA` on `#faf7f2`, `5.18:1 AA` on `#ffffff`).
- **Light Action Capsules & Badges**: Jet capsule `#111111` with `#ffffff` (`18.88:1 AAA`) or `#faf7f2` (`17.67:1 AAA`), vermilion highlight `#ea580c` paired strictly with `#111111` ink (`5.30:1 AA`), micro amber-gold badge `#fbbf24` with `#111111` ink (`11.31:1 AAA`).
- **Dark Espresso-Black (`#121110` / `#1d1b19`)**: Warm ivory `#faf7f2` (`17.65:1 AAA`), muted stone `#a8a29e` (`6.81:1 AA`), dark primary amber `#f59e0b` with `#121110` ink (`8.78:1 AAA`), warm signal orange `#fb923c` on `#1d1b19` (`7.59:1 AAA`).

---

## 2. Keyboard Navigation Map

| Interaction | Required Keyboard Behavior |
| :--- | :--- |
| **Skip Link** | First tab stop is `<a href="#main-content">Skip to main content</a>`. |
| **Card Wallet Fan & Mode Toggles** | Interactive tabs expose `role="tab"` + `aria-selected`; contact split chips expose `aria-pressed`. |
| **Custom Type Select (`PayflowSelect`)** | `Enter`/`Space`/`ArrowDown`/`ArrowUp` opens listbox; `ArrowUp`/`ArrowDown`/`Home`/`End` navigates; `Enter`/`Space` selects; capture-phase `Escape` (`stopImmediatePropagation()`) closes listbox first without dismissing enclosing dialogs. |
| **Global `⌘K` Command Palette** | `Meta+K` / `Ctrl+K` toggles dialog (`role="dialog" aria-modal="true"`); first `Escape` clears active search query; second `Escape` closes and restores focus to previous element. |
| **Receipt Inspector Drawer** | `Escape` closes drawer and restores focus to the triggering receipt row button. |
| **Send & Split Validation** | Invalid inputs mark `aria-invalid="true"`, inline errors render inside `role="alert"`, and posted payments announce via `role="status" aria-live="polite"`. |

---

## 3. Touch Targets, Reduced Motion & Forced Colors

- **Touch Targets**: All capsule CTAs, floating header actions, and circular satellite arrows meet or exceed `40px–44px` hit area.
- **Focus Rings**: Consistent `2px solid var(--focus-ring)` (`outline-offset: 2px`) across every button, link, chip, and input.
- **`prefers-reduced-motion: reduce`**: Disables all orbital slides, headline rises, wallet fanning, send pops, and ambient dot pulses while maintaining full content visibility.
- **`forced-colors: active`**: Maps borders/inputs to `CanvasText` and primary/highlight/focus rings to `Highlight`.

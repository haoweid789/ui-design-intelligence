# Bankline — Accessibility Specification (WCAG 2.2 AA, v2.2.0)

Financial software serves customers across every age group, assistive device, and lighting environment. Bankline treats WCAG 2.2 AA compliance (and AAA on primary balances and disclosures) as non-negotiable.

---

## 1. Audited Contrast Benchmarks

- **Light Default Canvas (`#ffffff`)**: Primary ink `#0f1c2e` (`17.13:1 AAA`), secondary `#334155` (`10.35:1 AAA`), muted disclosure ink `#4b5a6f` (`7.02:1 AAA` on white, `6.48:1 AA` on `#f3f6fa`).
- **Light Action Buttons**: Trust Blue `#0b5ed7` with `#ffffff` (`5.84:1 AA`), Forest Green `#0f7b4c` with `#ffffff` (`5.31:1 AA`), Deep disclosure link `#084bb0` on `#ffffff` (`7.94:1 AAA`).
- **Dark Companion (`#0b111c` / `#131c2e`)**: Primary ink `#f1f5f9` (`17.25:1 AAA`), muted ink `#94a3b8` (`6.64:1 AA`), dark Trust Blue `#60a5fa` with `#0b111c` ink (`7.43:1 AAA`), dark Open Green `#34d399` with `#0b111c` ink (`9.83:1 AAA`).
- **Non-Text UI Contrast**: Input underlines (`#9fb2c8` / `#354c73`), active tab indicators (`2px solid var(--primary)`), and card borders maintain clear visual separation across both themes.

---

## 2. Keyboard Navigation Map

| Interaction | Required Keyboard Behavior |
| :--- | :--- |
| **Skip Navigation** | First tab stop on every page is `<a href="#main-content">Skip to main content</a>`. |
| **Persona & Screen Tabs** | `Tab` moves across controls; active screen exposes `aria-current="page"`. |
| **Custom Account Select** | `Enter`/`Space`/`ArrowDown`/`ArrowUp` opens listbox; `ArrowUp`/`ArrowDown`/`Home`/`End` moves highlight; `Enter`/`Space` commits; capture-phase `Escape` closes dropdown first (`stopPropagation()`) without closing an enclosing modal or drawer. |
| **Global `⌘K` Command Palette** | `Meta+K` or `Ctrl+K` opens dialog (`role="dialog" aria-modal="true"`); first `Escape` clears non-empty query; second `Escape` closes palette and restores focus to trigger element. |
| **Receipt Inspector Drawer** | Focus moves into drawer on open; `Escape` closes drawer and returns focus to the triggering statement row button. |
| **Transfer Validation** | Invalid fields set `aria-invalid="true"` and associate inline errors via `aria-describedby`; submission confirmation renders in an `aria-live="polite"` region. |

---

## 3. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: Every interactive element inherits `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` — never `outline: none` without an equivalent visible ring.
- **Touch Targets**: Primary CTA buttons, transfer submits, and mobile nav controls maintain at least `40px–44px` height on narrow screens.
- **`prefers-reduced-motion: reduce`**: Disables all transforms, hover lifts, count settles, and ambient pulses while keeping all content fully visible (`opacity: 1`).
- **`forced-colors: active`**: Maps `--border` and `--input` to `CanvasText` and `--primary`, `--highlight`, `--focus-ring` to `Highlight` so Windows High Contrast Mode preserves every form boundary and button.

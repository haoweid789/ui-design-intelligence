# ACCESSIBILITY.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

| Foreground | Background | Ratio | Compliance | Context |
| :--- | :--- | :--- | :--- | :--- |
| `#1e3932` (House Green) | `#f7f5f0` (Warm Oat-Cream) | **11.2:1** | AAA | Body & headings on Light canvas |
| `#1e3932` (House Green) | `#ffffff` (Pure White Card) | **12.2:1** | AAA | Menu titles & card content |
| `#526861` (Muted Botanical) | `#f7f5f0` (Warm Oat-Cream) | **5.6:1** | AA | Calorie metadata, store hours |
| `#006241` (Apron Green) | `#ffffff` (Pure White Card) | **7.35:1** | AAA | Section titles & active tabs |
| `#ffffff` (White Ink) | `#00754a` (Brew Green CTA) | **5.67:1** | AA+ | Primary filled pill buttons & FAB |
| `#cba258` (Roasted Gold) | `#1e3932` (House Green Band) | **5.29:1** | AA | Loyalty star ceremony & tier rings |
| `#7c5914` (Dark Roast Gold) | `#ffffff` (Pure White Card) | **5.9:1** | AA | Gold tier label on light surfaces |
| `#b91c1c` (Crimson Error) | `#ffffff` (Pure White Card) | **6.4:1** | AA | Validation error text |
| `#f4f1ea` (Oat Ivory) | `#111c19` (Roasted-Pine Dark) | **13.9:1** | AAA | Dark mode primary reading text |
| `#0c1a16` (Deep Pine Ink) | `#34d399` (Dark Primary Mint) | **10.2:1** | AAA | Dark mode filled pill buttons |

---

## 2. Keyboard Navigation Map

| Interaction | Keys | Required Behavior |
| :--- | :--- | :--- |
| **Skip Navigation** | `Tab` on initial focus | Reveals `.cf-skip-link` jumping directly to `<main id="main-content">` |
| **Command Palette** | `Cmd+K` / `Ctrl+K` | Opens modal (`role="dialog" aria-modal="true"`), traps logical navigation, focuses search input |
| **Nested Escape** | `Escape` | Closes open custom Select listbox first (capture-phase `stopPropagation`), then clears active search query, then closes drawer/palette and restores trigger focus |
| **Custom Select** | `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Space` | Full ARIA `role="listbox"` / `role="option"` navigation with `aria-activedescendant` |
| **Drink Customizer** | `Tab`, `Enter`, `Space` | `aria-pressed` on size/milk pills; labeled `- / +` shot buttons announce live price & calorie updates via `aria-live="polite"` |

---

## 3. Focus Visibility, Target Size & Forced Colors

- **Focus Rings**: Every focusable button, pill, link, and input renders a crisp `2px solid var(--focus-ring)` outline with `2px` offset (`:focus-visible`).
- **Touch Target Floors**: All interactive pills, steppers, and icon controls meet at least `36px–44px` hit area (well above WCAG 2.2 SC 2.5.8 `24×24px` minimum).
- **Forced Colors (`@media (forced-colors: active)`)**: Adds explicit `1px solid CanvasText` borders on cards, pill buttons, and dark House Green bands so visual structure persists in Windows High Contrast mode.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates keyframe pops, reveals, and press scaling while keeping all text and interactive controls visible.

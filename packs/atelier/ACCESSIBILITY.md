# ACCESSIBILITY.md — Atelier — Luxury Gallery WCAG 2.2 AA Specification (v2.2.0)

Minimalism must never compromise clarity or operability. Atelier enforces full WCAG 2.2 AA compliance (with AAA foreground ink contrast) across both Light and Gallery Night Dark modes, keyboard-complete overlays, screen-reader landmarks, and high-contrast forced-colors resilience.

---

## 1. Verified Contrast Audit Table

| Foreground Role | Background Role | Light Ratio | Dark Ratio | WCAG 2.2 Verdict |
| :--- | :--- | :--- | :--- | :--- |
| Primary Ink (`--foreground`) | Gallery Canvas (`--background`) | `19.80:1` (`#0a0a0a` / `#ffffff`) | `18.49:1` (`#f8f7f5` / `#0a0a0a`) | AAA Pass |
| Primary Ink (`--foreground`) | Packshot Plinth (`--at-packshot`) | `18.49:1` (`#0a0a0a` / `#f8f7f5`) | `17.22:1` (`#f8f7f5` / `#141413`) | AAA Pass |
| Muted Ink (`--muted-foreground`) | Gallery Canvas (`--background`) | `5.24:1` (`#6e6c68` / `#ffffff`) | `7.78:1` (`#a6a29a` / `#0a0a0a`) | AA / AAA Pass |
| Muted Ink (`--muted-foreground`) | Packshot Plinth (`--at-packshot`) | `4.89:1` (`#6e6c68` / `#f8f7f5`) | `7.25:1` (`#a6a29a` / `#141413`) | AA / AAA Pass |
| Primary CTA Label (`--primary-foreground`) | Primary CTA Fill (`--primary`) | `19.80:1` (`#ffffff` / `#0a0a0a`) | `18.49:1` (`#0a0a0a` / `#f8f7f5`) | AAA Pass |
| Bronze Editorial Highlight (`--highlight`) | Gallery Canvas (`--background`) | `4.19:1` (`#8a7967` / `#ffffff`) | `8.40:1` (`#b8a692` / `#0a0a0a`) | AA Large & UI (`>= 3:1`) / AAA Dark |
| Bronze Small Text (`--at-highlight-ink`) | Gallery Canvas / Packshot | `6.25:1` / `5.84:1` (`#6d5e4e`) | `10.12:1` (`#c8b7a4`) | AA / AAA Small Text Pass |
| Destructive Error (`--destructive`) | Gallery Canvas (`--background`) | `7.45:1` (`#9e2a2b` / `#ffffff`) | `6.82:1` (`#e07a7b` / `#0a0a0a`) | AAA / AA Pass |
| Availability Success (`--success`) | Gallery Canvas (`--background`) | `7.95:1` (`#2d5a3d` / `#ffffff`) | `8.62:1` (`#7db892` / `#0a0a0a`) | AAA Pass |
| Low-Edition Warning (`--warning`) | Gallery Canvas (`--background`) | `5.90:1` (`#8a5a18` / `#ffffff`) | `9.09:1` (`#d9a760` / `#0a0a0a`) | AA / AAA Pass |

---

## 2. Keyboard Interaction Contract

| Key / Chord | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | First Tab stop lands on `<a href="#main-content">Skip to content</a>`; logical DOM order follows header left → center → utilities → main content → footer. |
| `⌘K` / `Ctrl+K` | Global | Opens `<CommandPalette />` catalog & clienteling search dialog; focuses search input immediately. |
| `ArrowDown` / `ArrowUp` | Command Palette & Menus | Moves active row selection cleanly without scrolling the underlying storefront page. |
| `Enter` / `Space` | Buttons, Swatches, Links | Activates primary buttons, selects colorway/size chips (`aria-pressed`), and triggers active command palette item. |
| `Escape` (Nested) | Drawers, Modals, Palettes | Closes **only** the topmost open layer (`e.stopPropagation()`): Command Palette → Slide-Over Bag Drawer → Mobile Navigation Drawer, restoring focus to the exact trigger button that opened it. |

---

## 3. Landmarks, Skip Link & Focus Rings

1. **Universal Skip Link**:
   Every page (including standalone campaign landing pages) places `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first interactive element, targeting `<main id="main-content">`.
2. **High-Contrast Sharp Focus Rings**:
   `:focus-visible` draws a crisp `2px solid var(--focus-ring)` with `2px` offset (`0px` square geometry). Underline inputs (`.at-input-underline`) strengthen their bottom hairline to `var(--at-underline)` and pair with a visible `:focus-visible` indicator when navigated via keyboard.
3. **Touch Targets**:
   Although micro-uppercase labels sit at `11px`, every interactive control (nav links, swatch buttons, quantity steppers, primary CTAs, close buttons) maintains comfortable hit areas (`min-h-[44px]` for primary bars and `min-h-[36px] min-w-[36px]` minimum on dense controls, expanding to `44px` on touch breakpoints).
4. **Live Regions & Screen-Reader Semantics**:
   - `<SlideOverBagDrawer />` and `<CommandPalette />` expose `role="dialog" aria-modal="true" aria-label="..."`.
   - Active navigation tabs set `aria-current="page"`; selected colorway swatches and filter chips set `aria-pressed="true"`.
   - Bag additions, filter count updates, and preference saves announce concisely via `role="status" aria-live="polite"`.

---

## 4. Forced-Colors & Reduced-Motion Support

- **Windows High Contrast (`@media (forced-colors: active)`)**:
  `tokens.css` maps `--border`, `--at-underline`, `--focus-ring`, `--accent`, and `--primary` to system keywords (`CanvasText` and `Highlight`) so underline-only inputs, `0px` buttons, and hairline dividers remain completely discernible when custom colors are overridden.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**:
  All curtain reveals, packshot zooms, drawer slides, hairline draws, and plinth pulses collapse instantly to static visible states.

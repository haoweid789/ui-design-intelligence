# ACCESSIBILITY.md — Arcade — Creator Commerce WCAG 2.2 AA Contract (v2.2.0)

`Arcade — Creator Commerce` targets **WCAG 2.2 Level AA** (achieving AAA across primary paper and pop-swatch ink pairs) in both Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) themes.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#000000`) on `--background` (`#ffffff`) | Light | `21.00:1` | AAA (Body & Display) |
| `--foreground` (`#000000`) on `--surface` (`#f4f4f0`) | Light | `19.05:1` | AAA (Cards & Ledgers) |
| `--muted-foreground` (`#4a4a47`) on `--surface` (`#f4f4f0`) | Light | `8.06:1` | AAA (Handles & Headers) |
| `--primary-foreground` (`#000000`) on `--primary` (`#ff90e8`) | Light & Dark | `10.41:1` | AAA (Primary CTAs & Pills) |
| `--highlight-foreground` (`#000000`) on `--highlight` (`#ffc900`) | Light & Dark | `13.61:1` | AAA (Payout Header & Bag) |
| `#000000` ink on `--ar-acid` (`#f1f333`) | Light & Dark | `17.61:1` | AAA (Audio & Promo Chips) |
| `--success-foreground` (`#000000`) on `--success` (`#23a094`) | Light | `6.53:1` | AA (In Bag & Paid Badges) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc341e`) | Light | `4.61:1` | AA (Refund & Hold Alerts) |
| `--foreground` (`#f4f4f0`) on `--background` (`#141413`) | Dark | `16.72:1` | AAA (Dark Storefront Canvas) |
| `--muted-foreground` (`#b5b5ae`) on `--surface` (`#1f1f1d`) | Dark | `8.01:1` | AAA (Dark Metadata) |
| `--success-foreground` (`#000000`) on `--success` (`#34d399`) | Dark | `10.92:1` | AAA (Dark Paid Badges) |
| `--destructive-foreground` (`#000000`) on `--destructive` (`#f87171`) | Dark | `7.59:1` | AAA (Dark Error Badges) |

> **Pop-Fill Guardrail**: Never place `#ffffff` text over `#ff90e8`, `#ffc900`, `#f1f333`, or `#23a094` (white on `#23a094` scores only `3.22:1` and fails AA normal text). Always pair bright pop fills with `#000000` ink via `var(--primary-foreground)`, `var(--highlight-foreground)`, and `var(--success-foreground)`.

---

## 2. Landmarks, Skip Links & Interactive Semantics

1. **Universal Skip Link**: `<CreatorStoreShell />` (and every standalone landing page) renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element targeting `<main id="main-content">`.
2. **Navigation & Toggle State**: Active nav tabs expose `aria-current="page"`; category filters, `7d`/`30d`/`All` range pills, and `Buy Now` toggles expose `aria-pressed`; shopping bag tallies and payout confirmations announce updates via `aria-live="polite"`.
3. **Tables & Search**: `<CreatorPayoutLedger />` uses semantic `<thead>` and `<th scope="col">` headers; `<BrutalistProductCard />` pairs an explicit `aria-label="Search digital drops"` with a one-click `"Reset Filters"` button on empty matches.
4. **Icon Hygiene**: Decorative `@phosphor-icons/react` icons adjacent to labels carry `aria-hidden="true"`; icon-only buttons (`List`, `X`) declare explicit `aria-label` strings.

---

## 3. Focus, Nested Escape, Motion & High Contrast

- **Focus-Visible Ring**: `tokens.css` sets `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#ff90e8`). Never remove outlines without an equally clear focus indicator.
- **Dialogs & Nested Escape**: Mobile drawer and `<CommandPalette />` render with `role="dialog"` and `aria-modal="true"`. `<CommandPalette />` binds `ArrowUp`/`ArrowDown`/`Enter` and calls `e.stopPropagation()` on `Escape` so nested overlays dismiss one layer at a time; closing the mobile drawer restores focus to `menuButtonRef`.
- **Reduced Motion, No-JS & Forced Colors**: `tokens.css` honors `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)` (mapping `--border` and `--ar-shadow-ink` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight`).
- **Chart Accessibility**: `<Sparkline />` declares `role="img"` and an informative `aria-label`.

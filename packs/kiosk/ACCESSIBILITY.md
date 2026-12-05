# ACCESSIBILITY.md — Kiosk — Commerce Platform WCAG 2.2 AA Contract (v2.2.0)

`Kiosk — Commerce Platform` enforces **WCAG 2.2 Level AA** across both Dark Obsidian-Teal Editorial (`:root`, `[data-theme="dark"]`, `.dark`) and Light Express Checkout (`[data-theme="light"]`, `.light`) modes, guaranteeing high-legibility monetary telemetry, keyboard-navigable fulfillment queues, and motion-safe storefront reveals.

---

## 1. Verified Contrast Matrix (Dark Editorial & Light Checkout)

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#ffffff`) on `--background` (`#02090a`) | Dark | `20.1:1` | AAA (Body & Hero Display) |
| `--foreground` (`#ffffff`) on `--surface` (`#061a1c`) | Dark | `17.9:1` | AAA (Cards & Toolbars) |
| `--muted-foreground` (`#99b3ad`) on `--surface` (`#061a1c`) | Dark | `8.0:1` | AAA (Table Headers & SKUs) |
| `--primary-foreground` (`#02090a`) on `--primary` (`#5fd5b6`) | Dark | `11.2:1` | AAA (Primary Express CTAs) |
| `--highlight` (`#95bf47`) on `--surface` (`#061a1c`) | Dark | `8.4:1` | AAA (Conversion Uplift Tickers) |
| `--destructive-foreground` (`#02090a`) on `--destructive` (`#ef4444`) | Dark | `5.3:1` | AA (Decline & Void Actions) |
| `--foreground` (`#02090a`) on `--background` (`#ffffff`) | Light | `20.1:1` | AAA (Express Checkout Copy) |
| `--muted-foreground` (`#52525b`) on `--surface` (`#f4f4f5`) | Light | `7.0:1` | AAA (Subtotals & Captions) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#008060`) | Light | `4.9:1` | AA (Light Express Pay CTAs) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc2626`) | Light | `4.8:1` | AA (Light Payment Alerts) |
| `--warning` (`#b45309`) on `--background` (`#ffffff`) | Light | `5.0:1` | AA (Unfulfilled Status Pills) |

> **Mint Pairing Guardrail**: ALWAYS pair `#02090a` obsidian ink over bright `#5fd5b6` mint or `#95bf47` lime buttons (`11.2:1` AAA)—never place `#ffffff` text directly over mint.

---

## 2. Landmarks, Skip Links & Native Commerce Controls

1. **Universal Skip Link**: `<MerchantConsoleShell />` renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as its first focusable child, targeting `<main id="main-content">`. Standalone storefront and checkout pages MUST include the same skip link.
2. **Active Navigation State**: Active merchant console navigation tabs expose `aria-current="page"`, and fulfillment status filter pills expose `aria-pressed={filter === tab}` inside `role="group" aria-label="Filter fulfillment status"`.
3. **Native Interactive Semantics**: Every order selection checkbox (`aria-label="Select order #KSK-4092"`), filter pill, quantity `-`/`+` button, and modal close button MUST use native `<button type="button">` or `<input type="checkbox">`—never clickable `<div>` rows or spans.
4. **Decorative Icon Hygiene**: All `@phosphor-icons/react` icons paired with visible text carry `aria-hidden="true"`. Icon-only buttons (`Minus`, `Plus`, `List`, `X`) carry explicit `aria-label` strings.

---

## 3. Focus Management, Drawers & Nested Escape Contract

- **Focus-Visible Indicator**: `tokens.css` sets `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#5fd5b6` in Dark, `#008060` in Light). Never strip focus outlines without an equivalent high-contrast focus ring.
- **Mobile Drawer & `<CommandPalette />`**:
  - Expose `role="dialog"`, `aria-modal="true"`, and descriptive `aria-label`.
  - Trap `Tab` and `Shift+Tab` inside the open mobile navigation drawer, lock `document.body.style.overflow`, and restore focus back to the trigger button on close.
  - **Nested Escape Priority**: `<CommandPalette />` registers its `Escape` listener in the capture phase (`stopPropagation()`), ensuring nested overlays close cleanly one layer at a time without dismissing outer drawers.

---

## 4. Live Checkout Announcements, Motion & Forced Colors

- **Checkout & Queue Live Regions**: `<StorefrontConversionCard />` marks the Express Pay confirmation trigger with `aria-live="polite"`, and `<MerchantOrderFulfillment />` announces live filtered order counts via `aria-live="polite"`. All form inputs pair with explicit `<label htmlFor={id}>` bindings.
- **Reduced Motion & No-JS Visibility**: `@media (prefers-reduced-motion: reduce)` and `ScrollReveal` skip entrance transforms and pause `.kk-marquee` / `.kk-sweep` / `.kk-skeleton`; `@media (scripting: none)` keeps `.kk-reveal` immediately visible at `opacity: 1`.
- **High-Contrast Mode (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` / `--ring` to `Highlight` across both Dark and Light selectors.
- **Accessible Telemetry**: `<Sparkline />` sets `role="img"` and descriptive `aria-label`, and complex revenue charts pair with a visually hidden `<table className="sr-only">` summary.

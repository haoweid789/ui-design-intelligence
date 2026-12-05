# ACCESSIBILITY.md — Estate — Real Estate & Property WCAG 2.2 AA Contract (v2.2.0)

`Estate — Real Estate & Property` targets **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`, default) and Dark (`[data-theme="dark"]`) modes, enforcing high-contrast mint CTAs, keyboard-first property search, screen-reader-safe pricing tables, and deterministic motion safeguards.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#222222`) on `--background` (`#ffffff`) | Light | `15.9:1` | AAA (Headings & Listing Titles) |
| `--es-body-secondary` (`#53535f`) on `--background` (`#ffffff`) | Light | `7.6:1` | AAA (Editorial & Neighborhood Copy) |
| `--muted-foreground` (`#6c6c6c`) on `--surface` (`#f7f7f7`) | Light | `4.9:1` | AA (Addresses & Bed/Bath Specs) |
| `--primary-foreground` (`#1e2340`) on `--primary` (`#00deb6`) | Light | `10.6:1` | AAA (Mint Search & Primary CTAs) |
| `--es-teal-link` (`#11828d`) on `--background` (`#ffffff`) | Light | `4.67:1` | AA (Inline Neighborhood Links) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#da1249`) | Light | `5.3:1` | AA (Validation Errors & Alerts) |
| `--foreground` (`#f8fafc`) on `--background` (`#0f1219`) | Dark | `17.9:1` | AAA (Dark Headings & Prices) |
| `--muted-foreground` (`#94a3b8`) on `--card` (`#181d29`) | Dark | `6.8:1` | AA (Dark Metadata & Chart Axes) |
| `--primary-foreground` (`#0f1219`) on `--primary` (`#00deb6`) | Dark | `12.4:1` | AAA (Dark Mint CTAs & Active Tabs) |
| `--primary` (`#00deb6`) on `--es-navy-hero` (`#1e2340`) | Both | `10.6:1` | AAA (Monthly Mortgage Readout) |

> **Mint Contrast Rule**: NEVER place `#ffffff` text over `#00deb6` bright mint fills (`1.7:1` — fails WCAG). Always pair `#00deb6` with `var(--primary-foreground)` (`#1e2340` light / `#0f1219` dark).

---

## 2. Skip Links, Landmarks & Control Semantics

1. **Universal Skip Link**: First focusable element on every page (`PropertyPortalShell.tsx` and standalone landing pages) MUST be `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Active Navigation & Native Buttons**: Active portal nav pills set `aria-current="page"`. Interactive cards, mode tabs (`All`/`Buy`/`Rent`), down-payment presets, and APR buttons use native `<button type="button">` with `aria-pressed`—never clickable `<div>` elements.
3. **Wishlist & Copy Controls**: Heart save buttons expose explicit `aria-pressed={isSaved}` and dynamic `aria-label` (`"Save property"` / `"Remove bookmark"`). Copy-link buttons expose descriptive labels (`"Copy link for 3 Bed Architectural Townhouse"`) and announce failures via `role="status"`.
4. **Select & Range Inputs**: Bedroom/sort dropdowns set explicit `aria-label` (`"Minimum bedrooms"`), and the Home Price range slider exposes labeled live `tabular-nums` currency readouts (`$685,000`).

---

## 3. Focus Management, Dialogs & Nested Escape Contract

- **Focus-Visible Outlines**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#00deb6`). Never strip focus rings without an equivalent high-contrast outline.
- **Dialogs, Drawers & `⌘K` Palette**:
  - `<CommandPalette />` and the `<PropertyPortalShell />` mobile drawer set `role="dialog"`, `aria-modal="true"`, and explicit `aria-label`.
  - Pressing `Escape` calls `stopPropagation()` and dismisses only the topmost layer (e.g., closing an open select listbox or `⌘K` palette before an underlying drawer), restoring keyboard focus to the element that triggered the dialog.

---

## 4. Motion, Forced Colors & Screen-Reader Safety

- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables `.es-reveal`, `.es-listing-card` hover transforms, `.es-heart-pop`, `.es-bar-settle`, and `.es-shimmer-track` sweeps in CSS and immediately reveals `<ScrollReveal>` on mount in React.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight` so Windows High Contrast preserves card borders and focus rings cleanly.
- **No-JS Visibility (`@media (scripting: none)`)**: Keeps `.es-reveal` fully opaque (`opacity: 1; transform: none;`) when JavaScript is unavailable.
- **Accessible Data-Viz**: `<Sparkline />` sets `role="img"` and descriptive `aria-label`, and complex valuation charts pair with a visually hidden `<table className="sr-only">` summary.

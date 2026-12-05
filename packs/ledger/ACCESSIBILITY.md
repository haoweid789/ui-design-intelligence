# ACCESSIBILITY.md — Ledger Fintech Studio WCAG 2.2 AA Contract (v2.2.0)

Every page, dashboard, checkout widget, and developer portal built with `uikit-ledger` MUST satisfy WCAG 2.2 Level AA across both Light (`[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes.

## 1. Skip Links & Semantic Landmarks (All Pages)
- Every page—including standalone marketing landing pages without `<LedgerAppShell />`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable DOM element.
- Wrap primary page content inside `<main id="main-content">` and maintain an unbroken heading hierarchy (`h1` → `h2` → `h3`).

## 2. Keyboard Navigation, Focus Rings & Dialog Semantics
- **Active Navigation**: Current sidebar and topbar navigation links carry `aria-current="page"`.
- **Mobile Drawer, Modals & `⌘K` Command Palette**: Implement `role="dialog"`, `aria-modal="true"`, accessible `aria-label` or `aria-labelledby`, `Escape` dismissal, backdrop click dismissal, and focus restoration back to the triggering control (`toggleBtnRef.current?.focus()`).
- **SDK Language Switcher (`templates/SdkCodeTabs.tsx`)**: Renders `role="tablist"`, `role="tab"`, and `aria-selected` on each language button, with `aria-live="polite"` on the clipboard confirmation trigger so screen readers announce `"Copied"` or `"Copy failed"`.
- **Visible Focus**: `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`#533afd` light / `#00d4ff` dark) with `2px` offset. Never remove focus outlines without an equivalent high-contrast focus indicator.

## 3. Financial Contrast & Color Independence
- Verified Light pairings: `#061b31` on `#ffffff` (**17.3:1 AAA**), `#50617a` on `#ffffff` (**6.2:1 AA**), `#ffffff` on `#533afd` (**5.7:1 AA**), `#061b31` on `#00d4ff` (**10.9:1 AAA**), `#ffffff` on `#ea2261` (**4.6:1 AA**).
- Verified Dark pairings: `#f6f9fc` on `#061b31` (**16.5:1 AAA**), `#b4c2d4` on `#0a2540` (**8.6:1 AAA**), `#ffffff` on `#7a73ff` (**4.55:1 AA**), `#061b31` on `#00d4ff` (**10.9:1 AAA**).
- Never rely on color alone for payment status (`Succeeded`, `Pending`, `Refunded`, `Disputed`)—always pair semantic dots with explicit text labels.

## 4. Form & Currency Accessibility
- Bind every currency, card, webhook, and search input to a visible `<label htmlFor>`, exposing `aria-invalid="true"` and `aria-describedby` pointing to inline ruby error messages (`var(--destructive)`).

## 5. Reduced Motion, Forced Colors & Data-Viz Fallbacks
- Honors `@media (prefers-reduced-motion: reduce)` (pausing `<MeshHeroBackdrop />`, `ldDashFlow`, `ldPulseRing`, and instant scroll reveals), `@media (scripting: none)`, and `@media (forced-colors: active)` (`CanvasText` / `Highlight`).
- `<Sparkline />` and revenue charts expose `role="img"`, `<title>`, descriptive `aria-label`, and a companion `<table className="sr-only">` data summary.

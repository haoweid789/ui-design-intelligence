# ACCESSIBILITY.md — Monolith Stark Cloud WCAG 2.2 AA Contract (v2.2.0)

Every page, dashboard route, modal, and interactive control built with `uikit-monolith` MUST meet **WCAG 2.2 AA** across both Light (`:root` / `.light`) and Dark (`[data-theme="dark"]` / `.dark`) themes.

---

## 1. Landmarks & Universal Skip Link
- **All Pages (Landing & Console)**: Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 ...">Skip to content</a>` as the first focusable element inside the root container, paired with `<main id="main-content">` (`templates/DeploymentShell.tsx` ships this by default; standalone landing pages must also include it).
- **Navigation Semantics**: Wrap tab bars and header link groups in `<nav aria-label="...">` and mark the active tab or route with `aria-current="page"`.

## 2. Keyboard Choreography, Dialogs & Command Palette
- **Command Palette (`templates/CommandPalette.tsx`)**: Implements `role="dialog"`, `aria-modal="true"`, `role="listbox"`, `role="option"`, `aria-selected`, and `aria-activedescendant`. Supports `Cmd/Ctrl+K` toggle, `ArrowUp`/`ArrowDown` cycling, `Enter` activation, `Escape` close (`stopPropagation()` when nested), and deterministic focus restoration to the previously focused trigger element.
- **Modals & Drawers**: Every overlay must lock or trap focus cleanly, close on `Escape` and backdrop click, and return focus to its invoking button on dismissal.
- **Focus Indicators**: `:focus-visible` renders a crisp `2px solid var(--focus-ring)` outline (`#0070f3` light / `#3291ff` dark) with `2px` offset—never remove focus rings with `outline-none` unless replacing them with an equivalent visible focus indicator.

## 3. Live Regions, Telemetry & Non-Color Status Signals
- **Status Pills (`templates/DeployStatusPill.tsx`)**: Always pair indicator dots (`#50e3c2`, `#f5a623`, `#ee0000`) with explicit visible text (`Ready`, `Building`, `Error`) and mark the dot `aria-hidden="true"` so status is never conveyed by color alone.
- **Build Logs (`templates/BuildLogStream.tsx`)**: Wrap log output in `role="log"` with a descriptive `aria-label` and use `aria-live="polite"` on clipboard copy feedback (`"Copied"` / `"Copy failed"`).
- **Data Visualization (`templates/Sparkline.tsx`)**: Pair every SVG chart (`role="img"` + descriptive `aria-label`) with a `<table className="sr-only">` summary exposing point count, minimum, maximum, and latest values.

## 4. Contrast, Reduced Motion, Forced Colors & No-JS Resilience
- **Contrast Minimums**: Body text (`#171717` / `#666666` light; `#ededed` / `#a1a1a1` dark) exceeds `4.5:1`; primary actions (`#000000`/`#ffffff`) reach `21:1`; error text (`#ee0000` light / `#ff4545` dark) and focus links (`#0070f3` light / `#3291ff` dark) pass WCAG AA.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` immediately reveal content (`opacity: 1; transform: none`) and freeze `moPulseDot`, `moLogLineIn`, `moHairlineLift`, and `moSkeletonPulse`.
- **Forced Colors & No-JS**: `tokens.css` remaps `--border`, `--focus-ring`, and `--accent` to `CanvasText` / `Highlight` under `@media (forced-colors: active)`, and keeps `.mo-reveal` / `.mo-reveal` visible under `@media (scripting: none)`.

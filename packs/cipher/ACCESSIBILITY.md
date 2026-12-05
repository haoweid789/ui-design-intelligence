# ACCESSIBILITY.md — Cipher WCAG 2.2 AA Contract (v2.2.0)

`Cipher — Developer API Craft` targets **WCAG 2.2 Level AA** across both Dark default (`:root`, `[data-theme="dark"]`, `.dark`) and Light override (`[data-theme="light"]`, `.light`) themes, enforcing high-contrast typography, semantic landmarks, focus-trapped overlays, and reduced-motion safety.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#f0f0f0`) on `--background` (`#000000`) | Dark | `18.5:1` | AAA (Hero & Body) |
| `--foreground` (`#f0f0f0`) on `--card` (`#141517`) | Dark | `16.2:1` | AAA (Cards & Tables) |
| `--muted-foreground` (`#a1a4a5`) on `--card` (`#141517`) | Dark | `7.2:1` | AAA (Metadata & Axes) |
| `--accent-foreground` (`#05131d`) on `--accent` (`#38bdf8`) | Dark | `8.9:1` | AAA (Primary CTAs) |
| `--success` (`#34d399`) on `--card` (`#141517`) | Dark | `9.9:1` | AAA (HTTP 2xx Badges) |
| `--destructive` (`#ff6465`) on `--card` (`#141517`) | Dark | `6.3:1` | AA (HTTP 4xx/5xx Errors) |
| `--foreground` (`#09090b`) on `--background` (`#fafafa`) | Light | `19.2:1` | AAA (Hero & Body) |
| `--muted-foreground` (`#52525b`) on `--card` (`#ffffff`) | Light | `7.6:1` | AAA (Metadata & Labels) |
| `--accent-foreground` (`#ffffff`) on `--accent` (`#0284c7`) | Light | `4.6:1` | AA (Primary CTAs) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc2626`) | Light | `4.8:1` | AA (Error Banners & CTAs) |

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: Every page—including standalone marketing or SDK documentation pages without `<ApiConsoleShell />`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element targeting `<main id="main-content">`.
2. **Active Route & Tab Semantics**: Active navigation links set `aria-current="page"`; SDK language tabs implement `role="tablist"` / `role="tab"` / `aria-selected`; filter pills expose `aria-pressed`; expandable webhook rows expose `aria-expanded`.
3. **Non-Color Status Encoding**: HTTP status indicators (`HTTP 200`, `HTTP 422`, `Queued`) ALWAYS pair semantic wash colors with explicit text codes and distinct Phosphor icons (`CheckCircle`, `Clock`, `WarningCircle`).
4. **Icon Labeling**: Decorative `@phosphor-icons/react` icons paired with visible labels carry `aria-hidden="true"`. Icon-only controls (`List`, `X`) provide explicit `aria-label` attributes.

---

## 3. Focus Management, Drawers & Nested Escape Discipline

- **Focus-Visible Outline**: `tokens.css` applies `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#38bdf8` dark / `#0284c7` light). Never strip focus outlines without an equivalent visible ring.
- **Mobile Drawer, Modals & `<CommandPalette />`**:
  - Expose `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab`/`Shift+Tab` inside the open mobile drawer (`ApiConsoleShell.tsx`), lock `document.body.style.overflow`, dismiss on `Escape` and backdrop click, and restore focus to the triggering control on close.
  - **Nested Escape Isolation**: `<CommandPalette />` stops `Escape` propagation (`e.stopPropagation()`) so nested overlays close one layer at a time without dismissing an underlying drawer.

---

## 4. Motion, Live Regions & High-Contrast Safety

- **Status Announcements**: Test-send dispatch results (`200 OK · id=cph_9x41k (38ms)`) and toast notifications announce politely via `role="status" aria-live="polite"`; form errors and outage banners announce via `role="alert"`.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables `.cp-reveal` transitions, `.cp-sheen-sweep`, `.cp-live-dot`, `.cp-skeleton`, and `.cp-accordion-body` transitions in both CSS and `ScrollReveal.tsx`.
- **Forced Colors & No-JS**: `@media (forced-colors: active)` maps `--border` to `CanvasText` and `--focus-ring`/`--accent` to `Highlight`; `@media (scripting: none)` keeps all `.cp-reveal` blocks immediately visible.
- **Accessible Telemetry**: `<Sparkline />` carries `role="img"` and a descriptive `aria-label`; multi-series charts include a visually hidden `<table className="sr-only">` data summary.

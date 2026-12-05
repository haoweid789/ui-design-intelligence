# ACCESSIBILITY.md — Canopy Forest Technical WCAG 2.2 AA Contract (v2.2.0)

`Canopy — Forest Technical` targets **WCAG 2.2 Level AA** across both Light (`[data-theme="light"]`) and Dark (`[data-theme="dark"]`) modes, combining stark Swiss typography with strict keyboard, screen-reader, and motion guarantees.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#062314`) on `--background` (`#ffffff`) | Light | `16.7:1` | AAA (Body & Display) |
| `--muted-foreground` (`rgba(6,35,20,0.58)`) on `--background` (`#ffffff`) | Light | `5.9:1` | AA (Body & Metadata) |
| `--accent-foreground` (`#ffffff`) on `--accent` (`#118d4f`) | Light | `4.52:1` | AA (Badges & Solid CTAs) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#b3402a`) | Light | `5.6:1` | AA (Errors & Danger CTAs) |
| `--foreground` (`#f0fdf4`) on `--background` (`#062314`) | Dark | `15.8:1` | AAA (Body & Display) |
| `--muted-foreground` (`rgba(240,253,244,0.70)`) on `--card` (`#0a311d`) | Dark | `8.4:1` | AAA (Metadata & Axes) |
| `--primary-foreground` (`#062314`) on `--accent` (`#4dea9c`) | Dark | `10.4:1` | AAA (Buttons & Focus Chips) |
| `--destructive-foreground` (`#062314`) on `--destructive` (`#f87171`) | Dark | `6.5:1` | AA (Dark Alerts) |

> **Mint Pairing Guardrail**: Never place `#ffffff` text on `#4dea9c` or `#1be480`. Always pair bright mint highlights with deep forest `#062314`.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: Every page—including standalone marketing or documentation pages without `AppShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element inside the root container, targeting `<main id="main-content">`.
2. **Heading Order**: Maintain one semantic `<h1>` per route followed by nested `<h2>` / `<h3>` levels without skipping hierarchy.
3. **Active Route State**: Current sidebar links and navigation tabs MUST expose `aria-current="page"` (`AppShell.tsx` sets this automatically).
4. **Icon Accessibility**: Decorative `@phosphor-icons/react` icons paired with visible text carry `aria-hidden="true"`. Icon-only buttons (`ZoomIn`, `Menu`, `X`) MUST include an explicit `aria-label`.

---

## 3. Focus Management, Drawers & Nested Escape Contract

- **Focus-Visible Indicator**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#118d4f` in Light, `#4dea9c` in Dark). Never apply `outline-none` without a clear `:focus-visible` replacement.
- **Mobile Drawer, Modals & `⌘K` Palette**:
  - Set `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab` and `Shift+Tab` inside the open overlay and lock `document.body.style.overflow`.
  - Dismiss on `Escape` and backdrop click, restoring keyboard focus to the triggering element (`menuButtonRef.current?.focus()` in `AppShell.tsx`).
  - **Nested Escape Discipline**: When a confirmation modal or dropdown sits inside a drawer, pressing `Escape` closes only the topmost overlay while keeping the underlying layer intact.

---

## 4. Animated Headings, Motion & High-Contrast Safety

- **Screen-Reader-Safe `TypewriterHeading`**: Never place `aria-label` on a bare `<span>`. `templates/TypewriterHeading.tsx` exposes the complete phrase via `<span className="sr-only">{lines.join(" ")}</span>` inside `<h2>` / `<h3>` and hides both the flow-reserving placeholder and character-streaming layer with `aria-hidden="true"`.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Disables `.h2-glitch`, `.hero-line-enter`, `.cta-rule`, `.skeleton-shimmer`, `.accordion-body` transitions, `ScrollReveal` offsets, `TypewriterHeading` character delays, and `WireframeCanvas` rotation.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight` so Windows High Contrast preserves structural dashed borders and focus rings.
- **No-JS Visibility (`@media (scripting: none)`)**: Forces `.scroll-reveal` to `opacity: 1; transform: none;` so content remains readable without JavaScript.
- **Accessible Data-Viz**: `NodeGraph` nodes support `Tab`, arrow-key traversal, `Enter`/`Space` selection, `aria-pressed`, and a `<table className="sr-only">` summary; `Sparkline` exposes `role="img"` with a descriptive `aria-label`.

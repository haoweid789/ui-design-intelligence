# ACCESSIBILITY.md — Aether Weightless Frontier WCAG 2.2 AA Contract (v2.2.0)

`Aether — Weightless Frontier` targets **WCAG 2.2 Level AA** across both Optical Light (`:root`, `[data-theme="light"]`, `.light`) and Obsidian Dark (`[data-theme="dark"]`, `.dark`) modes, combining calm negative-tracked display typography with rigorous keyboard, screen-reader, and motion accessibility guarantees.

---

## 1. Verified Contrast Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#121317`) on `--background` (`#ffffff`) | Light | `18.56:1` | AAA (Display & Body) |
| `--foreground` (`#121317`) on `--card` / `--surface` (`#f8f9fc`) | Light | `17.63:1` | AAA (Cards & Panels) |
| `--muted-foreground` (`#45474d`) on `--card` (`#f8f9fc`) | Light | `8.82:1` | AAA (Subtitles & Metadata) |
| `--ae-ink-subtle` (`#6a6a71`) on `--background` (`#ffffff`) | Light | `5.37:1` | AA (Captions & Timestamps) |
| `--ae-blue-500` (`#1a73e8`) on `--background` (`#ffffff`) | Light | `4.51:1` | AA (Inline Text Links) |
| `--ae-badge-fg` (`#1558b0`) on `--ae-badge-bg` (`#e8f0fe`) | Light | `5.90:1` | AA (Tonal Info Badges) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#d93025`) | Light | `4.77:1` | AA (Error & Danger Pills) |
| `--foreground` (`#f8f9fc`) on `--background` (`#121317`) | Dark | `17.63:1` | AAA (Display & Body) |
| `--foreground` (`#f8f9fc`) on `--card` (`#18191d`) | Dark | `16.68:1` | AAA (Dark Bento Cards) |
| `--muted-foreground` (`#b2bbc5`) on `--card` (`#18191d`) | Dark | `9.04:1` | AAA (Dark Metadata & Axes) |
| `--accent-foreground` (`#121317`) on `--accent` (`#8ab4f8`) | Dark | `8.81:1` | AAA (Dark Accent Controls) |
| `--destructive-foreground` (`#121317`) on `--destructive` (`#f28b82`) | Dark | `7.77:1` | AAA (Dark Error Alerts) |

> **Accent & Highlight Contrast Guardrail**: In Light mode, `--accent` (`#3279f9`) with `#ffffff` achieves `4.01:1` (valid for large text, bold badges, focus rings, and non-text UI graphics >= `3:1`). Use `--primary` (`#121317` with `#ffffff`, `18.56:1`) for solid primary pill buttons, `--ae-blue-500` (`#1a73e8`, `4.51:1`) for small inline links on `#ffffff`, and `#121317` ink (`7.41:1`) over `--highlight` (`#0ebc5f`) fills—never white small text on `#0ebc5f`.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: Every page—including standalone marketing or documentation routes without an AppShell—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable control, targeting `<main id="main-content">`.
2. **Heading Hierarchy**: Maintain one semantic `<h1>` per route followed sequentially by `<h2>` and `<h3>` without skipping levels.
3. **Interactive Tablists & Filters**:
   - `templates/AgentSurfaceSwitcher.tsx` implements full WAI-ARIA Tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`, roving `tabIndex`, and `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation).
   - `templates/UseCaseFilterGrid.tsx` pairs explicit `<label>` checkboxes and `aria-label="Search use cases"` with an `aria-live="polite"` filtered workflow counter.
   - `templates/PlanTierGrid.tsx` exposes `aria-pressed={annual}` on its billing cycle pill toggle.
4. **Icon Semantics**: Decorative `@phosphor-icons/react` glyphs adjacent to visible text carry `aria-hidden="true"`. Icon-only buttons (`Menu`, `X`, `Copy`) MUST supply an explicit `aria-label`.

---

## 3. Focus Management, Overlays & Nested Escape Contract

- **Focus-Visible Indicator**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#3279f9` Light, `#8ab4f8` Dark). Never suppress focus outlines without an equally high-contrast `:focus-visible` indicator.
- **Modals, Drawers & `⌘K` Command Palette**:
  - Apply `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab` and `Shift+Tab` inside open overlays, lock `document.body.style.overflow`, and restore focus to the triggering element on close.
  - **Nested Escape Discipline**: When a confirmation dialog or popover opens above a slide-over drawer, pressing `Escape` dismisses only the topmost layer first.

---

## 4. Motion, Forced Colors, No-JS & Data-Viz Fallbacks

- **Reduced Motion (`prefers-reduced-motion: reduce`)**: `<OrbitalParticleCanvas />` renders a single calm static orbital constellation frame without `requestAnimationFrame`; `<ScrollReveal />` reveals immediately on mount; `tokens.css` disables `.ae-reveal`, `.ae-chip-in`, `.ae-surface-bar`, `.ae-orbital-pulse`, `.ae-skeleton`, `.ae-card`, and `.ae-pill` transitions and animations.
- **No-JS Visibility (`@media (scripting: none)`)**: `.ae-reveal` remains visible at `opacity: 1` whenever JavaScript is unavailable or prior to hydration (`html.js-ready`).
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText`, `--focus-ring` / `--accent` to `Highlight`, and guarantees visible `1px solid CanvasText` edges on `.ae-card` and `.ae-pill`.
- **Accessible Data-Viz**: `<Sparkline />` carries `role="img"`, a descriptive `aria-label`, and a companion `<table className="sr-only">` data summary.

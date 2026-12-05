# ACCESSIBILITY.md — Beacon Glass Launcher WCAG 2.2 AA Contract (v2.2.0)

Beacon is engineered as a **keyboard-first, screen-reader-verified desktop utility design system**. Every marketing page, launcher overlay, extension grid, and settings console built with `uikit-beacon` MUST uphold the six WCAG 2.2 AA invariants below.

---

## 1. Skip Link & Semantic Landmarks (All Pages)
- Every page—including standalone marketing landing pages that do not mount an AppShell—MUST render a keyboard-focusable skip link as the first interactive control in the DOM:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-[8px] bg-[var(--primary)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--primary-foreground)]">Skip to content</a>`
- Wrap primary page content inside `<main id="main-content">` and mark active navigation links with `aria-current="page"`.

## 2. Dual-Mode Frosted Glass Contrast
- **Obsidian Dark (`:root`, `[data-theme="dark"]`, `.dark`)**: `.bc-glass` (`rgba(20, 21, 26, 0.78)` over `#07080a`) preserves `>= 14.5:1` AAA contrast for `#ffffff` (`--foreground`) and `>= 6.2:1` AA contrast for `#a1a1aa` (`--muted-foreground`). Primary crimson buttons pair `#ff6363` (`--primary`) with obsidian `#07080a` (`--primary-foreground`, `6.9:1` AA+)—never white text on `#ff6363` small controls.
- **Alabaster Light (`[data-theme="light"]`, `.light`)**: `.bc-glass` (`rgba(255, 255, 255, 0.88)` over `#f8f8fa`) preserves `>= 15.8:1` AAA contrast for `#111215` and `>= 6.5:1` AA for `#52525b`. Primary rose-crimson `#e11d48` pairs with `#ffffff` (`4.68:1` AA).

## 3. Command Palette, Combobox & Nested Escape Contract
- `GlassLauncher` implements full WAI-ARIA combobox + listbox semantics: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `role="listbox"`, and `role="option"` with `aria-selected`.
- `ArrowUp` and `ArrowDown` cycle results without leaving the input; `Escape` clears non-empty search text or category filters first (`event.stopPropagation()`) before allowing a second `Escape` to dismiss an enclosing dialog.
- Modals and mobile drawers MUST set `role="dialog"`, `aria-modal="true"`, trap `Tab`/`Shift+Tab`, lock body scroll, and restore focus to the opener on close.

## 4. Focus Rings & Windows High Contrast (`forced-colors`)
- `:focus-visible` renders a crisp `2px solid var(--focus-ring)` outline with `2px` offset (`#ff6363` dark / `#e11d48` light). Never strip outlines without an equivalent high-contrast focus indicator.
- `@media (forced-colors: active)` overrides `--border`, `--input`, `--focus-ring`, `--accent`, and `--primary` with system `CanvasText` and `Highlight` keywords.

## 5. Reduced Motion & No-JS Progressive Resilience
- `@media (prefers-reduced-motion: reduce)` disables `.bc-launcher-pop`, `.bc-beam-pulse`, `.bc-keycap-snap`, `.bc-skeleton`, and `.bc-reveal` transitions.
- `ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches`, checks initial viewport bounds immediately on mount, and degrades cleanly under `@media (scripting: none)`.

## 6. Accessible Telemetry & Data Visualization
- `Sparkline.tsx` provides `role="img"`, a descriptive `aria-label`, and a companion `<table className="sr-only">` exposing minimum, maximum, latest, and sample counts to assistive technology.

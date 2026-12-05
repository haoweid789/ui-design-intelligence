# ACCESSIBILITY.md — Obsidian Precision WCAG 2.2 AA Contract (v2.2.0)

Every marketing page, workspace shell, command palette, pricing rail, and telemetry chart built with `uikit-obsidian` MUST satisfy **WCAG 2.2 Level AA** across both Dark (`[data-theme="dark"], .dark`) and Light (`[data-theme="light"], .light`) themes.

## 1. Skip Links & Semantic Landmarks (All Routes)
- Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[5px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]">Skip to content</a>` as the very first focusable element on every page—including standalone marketing and auth routes that do not mount `<WorkspaceShell />`.
- Wrap primary content inside `<main id="main-content">`, primary sidebars inside `<nav aria-label="...">`, and top toolbars inside `<header>`.

## 2. Keyboard Navigation & Non-Destructive Shortcuts
- **Command Palette (`⌘K` / `Ctrl+K`)**: Opens `<CommandPalette />` with `role="dialog"`, `aria-modal="true"`, `aria-label="Command palette"`, `role="listbox"` / `role="option"` (`aria-selected`), `ArrowUp`/`ArrowDown` navigation, `Enter` activation, and `Escape` closure that restores focus to the triggering element.
- **Single-Key Triage Shortcuts (`J`, `K`, `C`, `/`)**: Always inspect `document.activeElement` and ignore bare-key shortcuts whenever focus sits inside an `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]` element.
- **Active Navigation & Tabs**: Active sidebar buttons set `aria-current="page"`. Category filters in `<CustomerEditorialGrid />` expose `role="tablist"` / `role="tab"` with `aria-selected`. Yearly billing switches in `<PricingColumns />` expose `role="switch"` with `aria-checked`.
- **Mobile Drawer**: Renders `role="dialog"` + `aria-modal="true"`, closes on `Escape` or scrim click, and restores focus to the hamburger toggle button.

## 3. Contrast, Focus Visibility & Forced Colors
- **Dark Mode**: `#f7f8f8` on `#08090a` (`18.9:1` AAA), `#d0d6e0` on `#08090a` (`13.6:1` AAA), `#8a8f98` on `#0f1011` (`5.8:1` AA), `#ffffff` on `#5e6ad2` (`4.7:1` AA).
- **Light Mode**: `#111214` on `#fafafa` (`17.9:1` AAA), `#5c606b` on `#ffffff` (`6.3:1` AA), `#ffffff` on `#5e6ad2` (`4.7:1` AA), `#ffffff` on `#d9383a` (`4.9:1` AA).
- **Focus Ring & High Contrast**: `:focus-visible` renders a `2px solid var(--focus-ring)` outline with `2px` offset. `@media (forced-colors: active)` maps `--border`, `--input`, `--focus-ring`, and `--accent` to `CanvasText` and `Highlight` in both themes.

## 4. Reduced Motion, No-JS & Data-Viz Fallbacks
- `@media (prefers-reduced-motion: reduce)` disables `obReveal`, `obCmdkPop`, `obBeamSweep`, `obSkeletonShimmer`, and hover transitions; `<ScrollReveal />` reveals immediately on mount when reduced motion is active.
- `@media (scripting: none)` guarantees `.ob-reveal` content stays visible (`opacity: 1; transform: none`).
- `<Sparkline />` sets `role="img"` and a descriptive `aria-label`; full multi-series charts MUST provide an accompanying `<table className="sr-only">` data summary.

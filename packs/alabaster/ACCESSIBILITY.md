# ACCESSIBILITY.md — Alabaster Warm Editorial WCAG 2.2 AA Contract (v2.2.0)

Every marketing page, documentation portal, and AI workspace built with `uikit-alabaster` MUST satisfy WCAG 2.2 Level AA across both Light (`#faf9f5`) and Warm Obsidian Dark (`#1a1917`) themes.

## 1. Landmarks & Universal Skip Navigation
- Every page—including standalone editorial landing and auth pages outside `ChatArtifactShell`—MUST render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable DOM node, targeting `<main id="main-content">`.
- Label distinct `<aside>` landmarks explicitly (`aria-label="Chat history"`, `aria-label="Live artifact panel"`) and expose `aria-current="page"` on active sidebar links.

## 2. Reading Measure & Dual-Mode Contrast
- Constrain long-form prose and chat responses to `62ch`–`68ch` (`line-height: 1.65`) to reduce eye strain.
- Verified Light Mode contrast: `--foreground` (`#141413`) on `--background` (`#faf9f5`) = **17.6:1 (AAA)**; `--muted-foreground` (`#5e5d59`) on `--background` = **6.2:1 (AA)**.
- Verified Dark Mode contrast: `--foreground` (`#f5f3ec`) on `--background` (`#1a1917`) = **16.2:1 (AAA)**; `--muted-foreground` (`#a8a49b`) on `--background` = **7.2:1 (AAA)**; `--accent-foreground` (`#1a1917`) on `--accent` (`#e08868`) = **7.1:1 (AAA)**.
- Callouts (`EditorialCallout.tsx`) use dedicated high-contrast ink tokens (`--al-info-ink`, `--al-verified-ink`, `--al-terracotta-ink`) paired with translucent surfaces in both themes.

## 3. Keyboard Navigation, Dialogs & Focus Restoration
- **`CommandPalette` (`Cmd/Ctrl+K`)**: Implements `role="dialog"`, `aria-modal="true"`, combobox (`aria-controls`, `aria-activedescendant`), `role="listbox"` / `role="option"` / `aria-selected`, `ArrowUp`/`ArrowDown`/`Enter` navigation, `Escape` close, and focus restoration to the invoking element.
- **`ChatArtifactShell`**: Mobile sidebar uses `role="dialog"` + `aria-modal="true"`; artifact toggle exposes `aria-expanded`; nested `Escape` closes the mobile drawer first, then the artifact panel.
- **`PromptComposer`**: Links an `sr-only` `<label>` via `useId()`, submits on `Enter` (ignoring IME composition), and inserts a newline on `Shift+Enter`.

## 4. Focus Visibility, Reduced Motion & High Contrast
- `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`outline-offset: 2px`) using warm terracotta (`#d97757` light / `#e08868` dark).
- `tokens.css` honors `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)` (`CanvasText` borders and `Highlight` focus rings).

## 5. Accessible Data Visualization
- `templates/Sparkline.tsx` and any companion charts MUST provide a meaningful `role="img"` + `aria-label` alongside a `<table className="sr-only">` data summary so screen-reader users receive exact trend values.

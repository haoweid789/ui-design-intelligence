# ACCESSIBILITY.md — Workgrid — Multi-Status OS (WCAG 2.2 AA, v2.2.0)

## 1. Audited Contrast Matrix

| Element | Light Mode Pair | Light Ratio | Dark Mode Pair | Dark Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary grid ink | `#1b1f3b` on `#ffffff` | `16.0:1` | `#f2f4fb` on `#0f111c` | `16.9:1` | AAA |
| Secondary prose | `#3f4563` on `#ffffff` | `9.2:1` | `#d4daf0` on `#0f111c` | `13.4:1` | AAA |
| Column header labels | `#5b617d` on `#f5f6fa` | `5.6:1` | `#9fa6c3` on `#181b2b` | `6.7:1` | AA+ |
| Primary indigo CTA | `#ffffff` on `#4f46e5` | `6.29:1` | `#0f111c` on `#818cf8` | `6.9:1` | AA+ |
| Status cell: Done | `#ffffff` on `#007a55` | `5.3:1` | `#0f111c` on `#34d399` | `10.6:1` | AA / AAA |
| Status cell: Working | `#ffffff` on `#b45309` | `5.02:1` | `#0f111c` on `#fbbf24` | `11.5:1` | AA / AAA |
| Status cell: Stuck | `#ffffff` on `#cc294b` | `5.25:1` | `#0f111c` on `#fb7185` | `7.2:1` | AA / AAA |
| Status cell: Review | `#ffffff` on `#0267a8` | `5.9:1` | `#0f111c` on `#38bdf8` | `9.4:1` | AA / AAA |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Starts at Skip Link (`Skip to main content`), traverses toolbar, table cells, and actions with `2px` electric-indigo `--wg-focus-ring` |
| `Cmd+K` / `Ctrl+K` | Global | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and focuses search input |
| `Enter` / `Space` | Status Pill Button | Cycles item status (`Working -> Stuck -> Done -> Review`) and announces new state via `aria-live="polite"` |
| `ArrowDown` / `ArrowUp` | Select & Command Palette | Moves active highlight with wrap-around |
| `Home` / `End` | Custom Select | Jumps directly to first or last option |
| `Escape` (Capture Phase) | Custom Select | Closes open dropdown FIRST via `stopPropagation()` + `stopImmediatePropagation()`, returning focus to Select trigger without dismissing parent drawer/dialog |
| `Escape` (Nested) | Command Palette | First press clears non-empty query; second press closes modal and restores trigger focus |

---

## 3. Screen-Reader & Semantic Landmarks

- Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` inside `<WorkOsShell />` targeting `<main id="main-content" tabIndex={-1}>`.
- Every clickable status cell sets a descriptive `aria-label` (e.g., `Status: Working. Click to cycle status for Billing migration`).
- Stacked progress rollup bars include `role="progressbar"` or an explicit screen-reader breakdown (`3 Done, 2 Working, 1 Review, 1 Stuck`).
- Every `<Sparkline />` includes an `sr-only` `<table>` listing all sprint velocity data points.

---

## 4. Forced Colors & Reduced Motion

- `@media (forced-colors: active)` applies `1px solid CanvasText` to tables, rows, buttons, and inputs, and `2px solid Highlight` to focused controls.
- `@media (prefers-reduced-motion: reduce)` collapses transition and animation durations to `0.01ms` and keeps `.wg-reveal` fully visible.

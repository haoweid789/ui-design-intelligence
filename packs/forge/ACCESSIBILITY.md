# ACCESSIBILITY.md — Forge — AI Code IDE Accessibility Standard (v2.2.0)

Forge targets **WCAG 2.2 Level AA** across every Dark (`#111113`) and Light (`#f7f7f5`) screen, exceeding **AAA** (`>= 7:1`) on primary editor text, primary amber buttons in dark mode, and syntax highlights.

---

## 1. Verified WCAG 2.2 Contrast Audit Matrix

| Surface Pair | Mode | Foreground | Background | Ratio | Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary editor ink on canvas | Dark | `#ededf0` | `#111113` | **16.14:1** | AAA |
| Primary editor ink on pane | Dark | `#ededf0` | `#18181c` | **15.15:1** | AAA |
| Line numbers & metadata on gutter | Dark | `#8e8e9a` | `#141417` | **5.68:1** | AA |
| Muted metadata on pane | Dark | `#8e8e9a` | `#18181c` | **5.47:1** | AA |
| Primary button ink on warm amber | Dark | `#111113` | `#f59e0b` | **8.78:1** | AAA |
| Sky syntax highlight on pane | Dark | `#38bdf8` | `#18181c` | **8.26:1** | AAA |
| Diff addition marker on pane | Dark | `#4ade80` | `#18181c` | **10.16:1** | AAA |
| Diff removal marker on pane | Dark | `#fb7185` | `#18181c` | **6.58:1** | AA |
| Destructive CTA ink on rose | Dark | `#111113` | `#f43f5e` | **5.14:1** | AA |
| Primary ink on warm code paper | Light | `#141416` | `#f7f7f5` | **17.15:1** | AAA |
| Primary ink on white code pane | Light | `#141416` | `#ffffff` | **18.40:1** | AAA |
| Muted metadata on warm code paper | Light | `#575764` | `#f7f7f5` | **6.63:1** | AA |
| White ink on daylight amber CTA | Light | `#ffffff` | `#b45309` | **5.02:1** | AA |
| Daylight sky syntax on white pane | Light | `#0369a1` | `#ffffff` | **5.93:1** | AA |
| Daylight diff add on white pane | Light | `#15803d` | `#ffffff` | **5.02:1** | AA |
| Daylight diff remove on white pane | Light | `#be123c` | `#ffffff` | **6.29:1** | AA |

---

## 2. Keyboard Navigation Map

Every interactive workflow inside Forge operates completely via keyboard without trapping focus:

| Key / Shortcut | Context | Observable Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves sequentially through skip link, topbar actions, explorer tree, editor tabs, diff buttons, and terminal prompt with `2px solid var(--focus-ring)` (`#f59e0b` dark / `#b45309` light) and `2px` offset. |
| `⌘K` / `Ctrl+K` | Global (outside text inputs unless bound) | Opens `<CommandPalette />`, captures current focused element, and focuses the search field. |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` & Tab/List menus | Moves active `aria-selected` highlight through filtered commands with boundary clamping. |
| `Enter` | Command Palette / File Explorer / Terminal | Executes selected command, switches active file tab, or appends a new command block in `<BlockTerminalPanel />`. |
| `Escape` (Nested) | Command Palette / Filter Inputs / Mobile Drawer | **Level 1**: Clears non-empty search query inside `<CommandPalette />` without closing the dialog. **Level 2**: Closes the topmost open overlay/drawer and restores focus to its triggering button. |

---

## 3. Skip Link, Landmarks & ARIA Semantics

- **Skip Link**: `<IdeWorkbenchShell />` renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to workbench</a>` as the first focusable DOM node, jumping directly past the navigation chrome into `<main id="main-content">`.
- **Colorblind-Safe Diff Encoding**: Every added or removed line in `<PatchDiffViewer />` pairs color washes (`--diff-add-wash` / `--diff-remove-wash`) with explicit `+` / `-` textual prefixes and `aria-label` diff status indicators (`Accepted`, `Rejected`, `Pending`).
- **Live Status Announcements**: Terminal execution completion, copy confirmation (`Copied`), and patch queue updates announce cleanly via `aria-live="polite"` or `role="status"` regions; runtime failures use `role="alert"`.
- **Target Sizing**: Primary toolbar and mobile buttons keep comfortable hit areas (`>= 32px` dense desktop IDE controls, `>= 44px` on auth forms and touch breakpoints).

---

## 4. Forced-Colors & Reduced-Motion Support

- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` remaps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight`, ensuring split-pane dividers, active editor tabs, and diff boundaries stay crisp in forced-colors mode.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables slide/scale animations across `.fg-reveal`, `.fg-diff-hunk-enter`, `.fg-terminal-block-enter`, `.fg-tab[data-active="true"]::after`, and `.fg-palette-open`, and renders `.fg-agent-caret` as a steady non-flashing amber bar.

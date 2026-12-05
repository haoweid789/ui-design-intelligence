# ACCESSIBILITY.md — Orchestra WCAG 2.2 AA Contract (v2.2.0)

Every orchestration shell, trace waterfall, tool connector matrix, command palette, documentation portal, and landing page built with `uikit-orchestra` MUST satisfy **WCAG 2.2 Level AA** across both Dark (`:root, [data-theme="dark"], .dark`) and Light (`[data-theme="light"], .light`) themes.

---

## 1. Verified Contrast Audit

### Dark Mode (Default)
- Primary text on canvas (`#edf2f7` on `#090d12`): **17.30 : 1 (AAA)**
- Primary text on deck (`#edf2f7` on `#111822`): **15.83 : 1 (AAA)**
- Secondary prose on deck (`#c3d4e6` on `#111822`): **11.79 : 1 (AAA)**
- Muted metadata on deck (`#8899ad` on `#111822`): **6.12 : 1 (AA)**
- Primary ice-blue button (`#07131c` on `#38bdf8`): **8.76 : 1 (AAA)** — white text on `#38bdf8` (`2.13:1`) is strictly forbidden.
- Emerald badge text on deck (`#34d399` on `#111822`): **9.28 : 1 (AAA)**
- Solid emerald pill (`#041a12` on `#10b981`): **7.13 : 1 (AAA)**
- Destructive action button (`#090d12` on `#f43f5e`): **5.31 : 1 (AA)**

### Light Mode (`.light` / `[data-theme="light"]`)
- Primary text on canvas (`#0f172a` on `#f7fafc`): **17.03 : 1 (AAA)**
- Primary text on deck (`#0f172a` on `#ffffff`): **17.85 : 1 (AAA)**
- Muted metadata on deck (`#475569` on `#ffffff`): **7.58 : 1 (AAA)**
- Primary button & inline links (`#ffffff` on `#0369a1` / `#0369a1` on `#ffffff`): **5.93 : 1 (AA)**
- Graphical ice accent & focus rings (`#0284c7` on `#ffffff`): **4.10 : 1 (AA Non-Text UI & Large Display)**
- Emerald status ink (`#047857` on `#ffffff`): **5.48 : 1 (AA)**
- Destructive action button (`#ffffff` on `#be123c`): **6.29 : 1 (AA)**

---

## 2. Skip Link & Semantic Landmarks

- Place `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]">Skip to content</a>` as the first focusable node on every page—including standalone marketing, docs, and auth routes.
- Wrap page content in `<main id="main-content">`, primary sidebars in `<nav aria-label="...">`, top toolbars in `<header>`, and alerts in `role="alert"`.

---

## 3. Keyboard Navigation Map

| Shortcut / Key | Target Control | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | All interactive elements | Crisp `2px solid var(--focus-ring)` outline (`outline-offset: 2px`) via `:focus-visible`. |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens modal (`role="dialog"`, `aria-modal="true"`), focuses search input, stores trigger ref. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` listbox | Moves `aria-selected="true"` highlight across `role="option"` rows without page scroll. |
| `Enter` | Focused command / tree toggle | Executes selected command or expands/collapses span subtree (`aria-expanded`). |
| `Escape` (Nested) | `<CommandPalette />` | First press clears non-empty search query; second press closes modal and restores trigger focus. |
| `Escape` | Mobile nav drawer / inspector | Closes overlay and restores focus to opening toggle button. |
| Bare Keys (`R`, `G`, `/`) | Workspace hotkeys | MUST ignore events when focus is inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]`. |

---

## 4. Non-Color Signifiers, Forced Colors & Reduced Motion

- **Non-Color Encoding**: `<StatusBadge />` pairs color tints with explicit text labels and distinct icons (`CheckCircle`, `ArrowsClockwise`, `Warning`, `XCircle`, `Clock`, pulsing dot). Span kinds render monospace tags (`PLAN`, `LLM`, `TOOL`, `EVAL`) alongside bar hue.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` in both Dark and Light themes.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` freezes `.oc-trace-edge`, `.oc-node-ring`, and `.oc-skeleton` and strips reveal/drawer transitions; `@media (scripting: none)` keeps `.oc-reveal` visible at `opacity: 1`.
- **Chart Accessibility**: `<Sparkline />` sets `role="img"` + descriptive `aria-label` and renders a sibling `<table className="sr-only">` with all sample values.

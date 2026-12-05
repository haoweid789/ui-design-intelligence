# ACCESSIBILITY.md — Console WCAG 2.2 AA Contract (v2.2.0)

Every internal-tools workbench, SQL/API query panel, CI build pipeline matrix, command palette, documentation portal, and landing page built with `uikit-console` MUST satisfy **WCAG 2.2 Level AA** across both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) polarity.

---

## 1. Verified Contrast Audit

### Light Mode (Default)
- Primary charcoal ink on warm bone canvas (`#1c1b19` on `#f5f4f0`): **15.64 : 1 (AAA)**
- Primary charcoal ink on white inspector pane (`#1c1b19` on `#ffffff`): **17.21 : 1 (AAA)**
- Secondary operational prose on white pane (`#44413c` on `#ffffff`): **10.16 : 1 (AAA)**
- Muted telemetry on warm bone / white (`#635f57` on `#f5f4f0` / `#ffffff`): **5.77 : 1 / 6.35 : 1 (AA)**
- Primary decisive blue pill (`#ffffff` on `#2563eb`): **5.17 : 1 (AA)**
- Decisive blue link on warm bone / white (`#2563eb` on `#f5f4f0` / `#ffffff`): **4.70 : 1 / 5.17 : 1 (AA)**
- Charcoal operational chrome (`#f5f4f0` on `#1c1b19`): **15.64 : 1 (AAA)**
- Muted topbar links on charcoal (`#b6b3ab` on `#1c1b19`): **8.22 : 1 (AAA)**
- Passed emerald status ink on white / bone (`#047857`): **5.48 : 1 / 4.98 : 1 (AA)**
- Queued amber status ink on white / bone (`#b45309`): **5.02 : 1 / 4.56 : 1 (AA)**
- Failed crimson status ink & destructive pill (`#be123c` on `#ffffff` / `#ffffff` on `#be123c`): **6.29 : 1 (AA)**

### Dark Mode (`.dark` / `[data-theme="dark"]`)
- Warm bone ink on warm charcoal canvas (`#f3f2ee` on `#141413`): **16.46 : 1 (AAA)**
- Warm bone ink on dark inspector pane (`#f3f2ee` on `#1e1d1b`): **15.04 : 1 (AAA)**
- Muted telemetry on dark pane / canvas (`#a3a097` on `#1e1d1b` / `#141413`): **6.44 : 1 (AA) / 7.05 : 1 (AAA)**
- Primary sky-blue pill (`#141413` on `#60a5fa`): **7.25 : 1 (AAA)** — white text on `#60a5fa` (`2.54:1`) is strictly forbidden.
- Sky-blue inline link on dark pane (`#60a5fa` on `#1e1d1b`): **6.62 : 1 (AA)**
- Warm bone utilitarian pill (`#141413` on `#f3f2ee`): **16.46 : 1 (AAA)**
- Dark passed emerald (`#34d399` on `#1e1d1b`): **8.76 : 1 (AAA)**
- Dark queued amber (`#fbbf24` on `#1e1d1b`): **10.09 : 1 (AAA)**
- Dark destructive pill (`#141413` on `#fb7185`): **6.85 : 1 (AA)**

---

## 2. Skip Link & Semantic Landmarks

- Place `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]">Skip to content</a>` as the first focusable node on EVERY page—including standalone marketing, docs, and auth routes.
- Structure landmarks cleanly with `<header>` for charcoal top chrome, `<nav aria-label="...">` for left rails and sub-tabs, `<main id="main-content">` for primary scrollable workbenches, `<aside aria-label="...">` for inspectors, and `role="alert"` for execution errors.

---

## 3. Keyboard Navigation Map

| Shortcut / Key | Target Control | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | All interactive elements | Crisp `2px solid var(--focus-ring)` outline (`outline-offset: 2px`) via `:focus-visible`. |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens modal (`role="dialog"`, `aria-modal="true"`), focuses search input, stores previous trigger element. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` listbox | Moves `aria-selected="true"` highlight across `role="option"` rows without background page scroll. |
| `Enter` | Selected command / table row | Executes command or selects query/pipeline row for inspection. |
| `Cmd+Enter` / `Ctrl+Enter` | `<QueryBuilderPanel />` editor | Executes the active SQL or REST query and updates live execution status (`aria-live="polite"`). |
| `Escape` (Nested) | `<CommandPalette />` | First press clears non-empty filter query (invoking `stopPropagation()`); second press closes dialog and restores focus. |
| `Escape` | Job Log Drawer & Mobile Nav | Dismisses topmost overlay and restores keyboard focus to the opening trigger control. |
| Bare Hotkeys | Global shortcuts | MUST ignore events whenever focus resides in `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]`. |

---

## 4. Non-Color Signifiers, Forced Colors & Reduced Motion

- **Non-Color Encoding**: `<StatusBadge />` always pairs tinted fills with explicit status text and distinct `@phosphor-icons/react` symbols (`CheckCircle`, `Clock`, `Warning`, `XCircle`, `CircleDashed`, or pulsing `.cn-status-dot`). Build stages (`Lint`, `Unit`, `Build`, `Deploy`) pair hue with explicit icon and `aria-label` state text.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` in both Light and Dark modes.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` halts `.cn-query-pulse`, `.cn-status-dot`, and `.cn-skeleton` and removes panel/drawer transitions; `@media (scripting: none)` guarantees `.cn-reveal` remains at `opacity: 1`.
- **Accessible Telemetry Charts**: `<Sparkline />` sets `role="img"` + descriptive `aria-label` and prints a sibling `<table className="sr-only">` containing exact numeric values.

# ACCESSIBILITY.md — Glacier WCAG 2.2 AA Contract (v2.2.0)

Every data cloud console, virtual warehouse cost table, SQL analytics workbench, command palette, pricing matrix, and marketing page built with `uikit-glacier` MUST satisfy **WCAG 2.2 Level AA** across both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) polarity.

---

## 1. Verified Contrast Audit

### Light Mode (Default)
- Deep slate ink on pure white canvas (`#0f1d2e` on `#ffffff`): **17.00 : 1 (AAA)**
- Deep slate ink on cool ice-grey band (`#0f1d2e` on `#f2f6fa`): **15.65 : 1 (AAA)**
- Secondary prose on white / ice-grey (`#2d435a` on `#ffffff` / `#f2f6fa`): **10.18 : 1 / 9.38 : 1 (AAA)**
- Muted telemetry on white / ice-grey (`#4c637a` on `#ffffff` / `#f2f6fa`): **6.23 : 1 / 5.73 : 1 (AA)**
- Bold primary sky-blue pill (`#ffffff` on `#0284c7`): **4.10 : 1 (AA Large / UI `>= 3:1`)** — paired with `#0369a1` hover & compact button fill at **5.93 : 1 (AA Normal)**
- Small blue links, eyebrows, and table IDs (`#0369a1` on `#ffffff` / `#f2f6fa`): **5.93 : 1 / 5.46 : 1 (AA Normal)**
- Glacier cyan highlight badge (`#0f1d2e` on `#0ea5e9`): **6.13 : 1 (AA Normal)**
- Arctic navy footer & SQL well (`#ffffff` on `#071828`): **17.94 : 1 (AAA)**
- Muted arctic footer links (`#a7bfd4` on `#071828`): **9.44 : 1 (AAA)**
- Running emerald status ink on white / ice-grey (`#047857`): **5.48 : 1 / 5.05 : 1 (AA)**
- Credit warning amber ink on white / ice-grey (`#b45309`): **5.02 : 1 / 4.62 : 1 (AA)**
- Error crimson ink & destructive pill (`#be123c` on `#ffffff` / `#ffffff` on `#be123c`): **6.29 : 1 (AA)**

### Dark Mode (`.dark` / `[data-theme="dark"]`)
- Frost-white ink on arctic-night canvas (`#edf4fb` on `#09111a`): **17.11 : 1 (AAA)**
- Frost-white ink on midnight-slate card (`#edf4fb` on `#111d2c`): **15.32 : 1 (AAA)**
- Muted telemetry on canvas / surface (`#8ea7bf` on `#09111a` / `#111d2c`): **7.62 : 1 (AAA) / 6.82 : 1 (AA)**
- Primary sky-blue pill (`#09111a` on `#38bdf8`): **8.86 : 1 (AAA)** — white ink on `#38bdf8` (`2.14:1`) is strictly forbidden.
- Sky-blue inline link on surface (`#38bdf8` on `#111d2c`): **7.93 : 1 (AAA)**
- Dark hover sky-blue pill (`#09111a` on `#7dd3fc`): **11.38 : 1 (AAA)**
- Dark running emerald (`#34d399` on `#111d2c`): **8.84 : 1 (AAA)**
- Dark budget warning amber (`#fbbf24` on `#111d2c`): **10.18 : 1 (AAA)**
- Dark destructive pill (`#09111a` on `#fb7185`): **7.05 : 1 (AAA)**

---

## 2. Skip Link & Semantic Landmarks

- Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--primary-foreground)]">Skip to content</a>` as the first focusable node on EVERY page—including standalone marketing, pricing, docs, and auth screens.
- Use `<header>` for sticky navigation, `<nav aria-label="...">` for left workspace rails and tabs, `<main id="main-content">` for primary scrollable content, `<aside aria-label="...">` for inspectors, and `role="alert"` for execution or budget failures.

---

## 3. Keyboard Navigation Map

| Shortcut / Key | Target Control | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | All interactive elements | Crisp `2px solid var(--focus-ring)` outline (`outline-offset: 2px`) via `:focus-visible`. |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens modal (`role="dialog"`, `aria-modal="true"`), focuses search input, stores opening element reference. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` listbox | Moves `aria-selected="true"` highlight across `role="option"` rows without scrolling the underlying page. |
| `Enter` | Selected command / warehouse row | Activates command or opens warehouse/schema inspector detail. |
| `Cmd+Enter` / `Ctrl+Enter` | `<SqlQueryWorkbench />` editor | Runs the active SQL worksheet and announces latency via `aria-live="polite"`. |
| `Escape` (Nested) | `<CommandPalette />` | First press clears non-empty filter text (calling `stopPropagation()`); second press closes dialog and restores trigger focus. |
| `Escape` | Mobile Nav & Detail Drawers | Dismisses active overlay and restores focus to the trigger button. |
| Bare Hotkeys | Global shortcuts | MUST ignore keystrokes whenever focus resides inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]`. |

---

## 4. Non-Color Signifiers, Forced Colors & Reduced Motion

- **Non-Color Encoding**: `<StatusBadge />` pairs tinted fills with explicit status labels and distinct `@phosphor-icons/react` symbols (`CheckCircle`, `Pause`, `Lightning`, `Warning`, `XCircle`, `CircleDashed`, or pulsing `.gl-status-pulse` dot). Warehouse `.gl-meter-fill` bars expose `role="progressbar"` with `aria-valuenow`, `aria-valuemin={0}`, `aria-valuemax={100}`, and visible numeric percentages.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` in both Light and Dark polarity.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` halts `.gl-status-pulse`, `.gl-skeleton`, `.gl-meter-fill`, and `.gl-pill-lift` and removes reveal transitions; `@media (scripting: none)` keeps `.gl-reveal` at `opacity: 1`.
- **Accessible Charts**: `<Sparkline />` sets `role="img"` + descriptive `aria-label` alongside a sibling `<table className="sr-only">` reporting every sample value.

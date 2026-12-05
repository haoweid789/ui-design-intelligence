# ACCESSIBILITY.md — Leafdb WCAG 2.2 AA Contract (v2.2.0)

Every document database studio, JSON aggregation workbench, sharded cluster topology monitor, command palette, documentation portal, and landing page built with `uikit-leafdb` MUST satisfy **WCAG 2.2 Level AA** across both Dark (`:root, [data-theme="dark"], .dark`) and Light (`[data-theme="light"], .light`) polarity.

---

## 1. Verified Contrast Audit

### Dark Mode (Default)
- Frost-mint ink on deep evergreen-slate ground (`#f2f8f5` on `#001e2b`): **15.99 : 1 (AAA)**
- Frost-mint ink on canopy card (`#f2f8f5` on `#062a3a`): **13.94 : 1 (AAA)**
- Secondary prose on canopy card (`#c4d7d0` on `#062a3a`): **9.98 : 1 (AAA)**
- Muted telemetry on ground / canopy card (`#8faab0` on `#001e2b` / `#062a3a`): **7.00 : 1 (AAA) / 6.10 : 1 (AA)**
- Primary spring-leaf CTA (`#001e2b` on `#00ed64`): **10.89 : 1 (AAA)** — white ink on `#00ed64` (`1.58:1`) is strictly forbidden.
- Spring-leaf hover CTA (`#001e2b` on `#2df580`): **11.87 : 1 (AAA)**
- Spring-leaf link on ground / canopy card (`#00ed64` on `#001e2b` / `#062a3a`): **10.89 : 1 / 9.50 : 1 (AAA)**
- Deep forest badge (`#f2f8f5` on `#00684a`): **6.34 : 1 (AA)**
- Soft dark forest badge (`#00ed64` on `#003b30`): **7.97 : 1 (AAA)**
- Cyan index telemetry (`#38bdf8` on `#062a3a`): **7.00 : 1 (AAA)**
- Amber rebalance warning (`#fbbf24` on `#062a3a`): **8.99 : 1 (AAA)**
- Violet `$vectorSearch` accent (`#c084fc` on `#062a3a`): **5.68 : 1 (AA)**
- Orange `$search` accent (`#ff8a5b` on `#062a3a`): **6.46 : 1 (AA)**
- Coral degraded status & destructive pill (`#fb7185` on `#062a3a` / `#001e2b` on `#fb7185`): **5.57 : 1 / 6.39 : 1 (AA)**

### Light Mode (`.light` / `[data-theme="light"]`)
- Deep evergreen-slate ink on white / tinted surface (`#001e2b` on `#ffffff` / `#f5f9f7`): **17.20 : 1 / 16.20 : 1 (AAA)**
- Secondary docs prose on white (`#2c434f` on `#ffffff`): **10.38 : 1 (AAA)**
- Muted captions on white / tinted surface (`#4e6672` on `#ffffff` / `#f5f9f7`): **6.06 : 1 / 5.70 : 1 (AA)**
- Primary accessible forest CTA (`#ffffff` on `#00684a`): **6.82 : 1 (AA)**
- Forest hover CTA (`#ffffff` on `#00573e`): **8.63 : 1 (AAA)**
- Forest inline link on white / surface / mint tier (`#00684a` on `#ffffff` / `#f5f9f7` / `#e3fcef`): **6.82 : 1 / 6.42 : 1 / 6.31 : 1 (AA)**
- Spring-leaf highlight pill (`#001e2b` on `#00ed64`): **10.89 : 1 (AAA)**
- Light destructive button (`#ffffff` on `#be123c`): **6.29 : 1 (AA)**

---

## 2. Skip Link & Semantic Landmarks

- Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>` as the first focusable node on EVERY route—including landing, docs, pricing, and auth screens.
- Structure landmarks cleanly using `<header>` for top studio chrome, `<nav aria-label="...">` for collection sidebars and docs rails, `<main id="main-content">` for primary scrollable workbenches, `<aside aria-label="...">` for inspector drawers, and `role="alert"` for JSON or replica failures.

---

## 3. Keyboard Navigation Map

| Shortcut / Key | Target Control | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | All interactive controls | Crisp `2px solid var(--focus-ring)` outline (`outline-offset: 2px`) via `:focus-visible`. |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens modal (`role="dialog"`, `aria-modal="true"`), focuses search input, stores opening trigger element. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` listbox | Moves `aria-selected="true"` highlight across `role="option"` actions without scrolling background panes. |
| `Enter` | Selected command / JSON node | Activates command or expands/collapses JSON tree branches (`aria-expanded`). |
| `Cmd+Enter` / `Ctrl+Enter` | `<AggregationPipelineCard />` editor | Runs the active JSON aggregation pipeline and announces results via `aria-live="polite"`. |
| `Escape` (Nested) | `<CommandPalette />` | First press clears non-empty search text (`stopPropagation()`); second press closes modal and restores trigger focus. |
| `Escape` | Node Inspector & Mobile Nav | Dismisses topmost overlay and restores focus cleanly to the opening button. |
| Bare Hotkeys | Global shortcuts | MUST ignore keystrokes whenever focus is inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable="true"]`. |

---

## 4. Non-Color Signifiers, Forced Colors & Reduced Motion

- **Non-Color Encoding**: `<StatusBadge />` pairs tinted washes with explicit text labels and distinct `@phosphor-icons/react` symbols (`CheckCircle`, pulsing `.lf-leaf-pulse`, `Clock`, `Warning`, `XCircle`, `CircleDashed`). Pipeline stage chips (`$vectorSearch`, `$match`, `$group`, `$project`, `$sort`, `$lookup`) combine distinct hue accents with explicit `$operator` text labels.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` in both Dark and Light modes.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` freezes `.lf-pipe-flow`, `.lf-leaf-pulse`, and `.lf-skeleton` and removes drawer/tree/shard transitions; `@media (scripting: none)` holds `.lf-reveal` at `opacity: 1`.
- **Accessible Telemetry Charts**: `<Sparkline />` emits `role="img"` + descriptive `aria-label` alongside a sibling `<table className="sr-only">` exposing exact sample values.

# Mint — Developer Docs — Design Specification (`v2.2.0`)

**Mint** is a reading-optimized developer documentation and API reference system modeled on an architectural drafting sheet. Pure white `#ffffff` reading columns hold `68ch` technical prose, faint `#f8faf9` drafting-tint rails frame navigation and callouts, crisp `#e4ebe8` 1px blueprint rules replace heavy shadows, and calibrated `#0d9373` leaf-emerald active rails paired with `#0284c7` sky method highlights keep developer attention focused on endpoints, parameters, and runnable code.

---

## 1. Empirical Palette Matrix (Light & Dark + Verified WCAG 2.2 Ratios)

### Light Mode — Drafting Sheet (Default `:root, [data-theme="light"], .light`)

| Role | Token | Hex / Value | Foreground / Ground Pairing | Measured Contrast | WCAG 2.2 Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Reading Canvas** | `--background`, `--mt-bg` | `#ffffff` | Primary prose & docs sheet | — | Base surface |
| **Drafting Rail & Surface** | `--surface`, `--app-bg`, `--mt-surface` | `#f8faf9` | Sidebar nav, callout base, footer | — | Secondary surface |
| **Raised Control Ground** | `--mt-surface-raised`, `--secondary` | `#f1f5f3` | Inline code chips, tab strips | — | Control surface |
| **Active Rail Wash** | `--mt-surface-active`, `--accent-wash` | `#e4f5ef` / `#e9f7f2` | Active sidebar item & tip wash | — | Tint surface |
| **Primary Ink** | `--foreground`, `--mt-ink` | `#11181c` | `#11181c` on `#ffffff` / `#f8faf9` | **17.93:1** / **17.10:1** | **AAA** |
| **Prose Reading Ink** | `--mt-ink-secondary` | `#36444a` | `#36444a` on `#ffffff` | **10.08:1** | **AAA** |
| **Secondary / TOC Ink** | `--muted-foreground`, `--mt-muted` | `#5a686e` | `#5a686e` on `#ffffff` / `#f8faf9` | **5.77:1** / **5.50:1** | **AA** |
| **Leaf-Emerald Primary** | `--primary`, `--accent`, `--mt-emerald` | `#0d9373` | `#ffffff` on `#0d9373` (bold CTA/UI) | **3.86:1** | **AA Large & UI** |
| **Deep Leaf-Emerald Text** | `--mt-emerald-deep`, `--success` | `#0a7a5f` | `#0a7a5f` on `#ffffff` / `#e9f7f2` | **5.30:1** / **4.81:1** | **AA Normal Text** |
| **Sky Method Highlight** | `--highlight`, `--mt-sky` | `#0284c7` | UI graphic / focus / icon accent | **4.10:1** | **AA Large & UI** |
| **Deep Sky Method Ink** | `--mt-sky-deep`, `--info` | `#0369a1` | `#0369a1` on `#ffffff` / `#ebf6fe` | **5.93:1** / **5.41:1** | **AA Normal Text** |
| **Amber PUT / Warning** | `--mt-amber`, `--warning` | `#b45309` / `#92400e` | `#92400e` on `#fef7e6` wash | **6.64:1** | **AA Normal Text** |
| **Crimson DELETE / Error** | `--destructive` | `#dc2626` | `#dc2626` on `#ffffff` / `#b91c1c` on `#fef0f0` | **4.83:1** / **5.83:1** | **AA Normal Text** |
| **Violet PATCH / Webhook** | `--mt-violet`, `--patch-color` | `#7c3aed` / `#6d28d9` | `#6d28d9` on `#f5f0ff` wash | **6.36:1** | **AA Normal Text** |
| **Dark Code Chamber** | `--mt-code-bg` / `--mt-code-fg` | `#0f1716` / `#eef5f2` | `#eef5f2` on `#0f1716` | **16.44:1** | **AAA** |
| **Code Comment / Muted** | `--mt-code-muted` | `#9db2aa` | `#9db2aa` on `#0f1716` | **8.13:1** | **AAA** |
| **Blueprint Hairline Rule** | `--border`, `--mt-border` | `#e4ebe8` | Column splits, tables, cards | Subtle structural rule | Structural |
| **Strong Input Ring** | `--input`, `--mt-border-strong` | `#c8d6d1` | Editable playground inputs | Crisp interactive edge | Structural |

> **Contrast Rule for Light Mode**: Use `#0d9373` (`--primary`) for `2.5px` active rails, focus rings, icons, and bold primary CTA pills (`3.86:1` passes WCAG 2.2 AA UI component & bold display thresholds), and pair `#0a7a5f` (`--mt-emerald-deep`, `5.30:1 AA`) for hover CTAs, active sidebar text, inline links, and `POST` method badges so small typography always exceeds `4.5:1`. Likewise, pair `#0369a1` (`--mt-sky-deep`, `5.93:1 AA`) for `GET` method chips and info callout headings.

### Dark Mode — Deep Pine-Slate (`[data-theme="dark"], .dark`)

| Role | Token | Hex / Value | Foreground / Ground Pairing | Measured Contrast | WCAG 2.2 Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dark Reading Canvas** | `--background`, `--mt-bg` | `#0b1110` | Deep pine-slate primary sheet | — | Base surface |
| **Dark Drafting Surface** | `--surface`, `--card`, `--mt-surface` | `#121c1a` | Sidebar rail, cards, playground | — | Secondary surface |
| **Dark Primary Ink** | `--foreground`, `--mt-ink` | `#eef5f2` | `#eef5f2` on `#0b1110` / `#121c1a` | **17.22:1** / **15.73:1** | **AAA** |
| **Dark Muted / TOC Ink** | `--muted-foreground`, `--mt-muted` | `#9db2aa` | `#9db2aa` on `#0b1110` / `#121c1a` | **8.51:1** / **7.77:1** | **AAA** |
| **Dark Emerald Accent** | `--primary`, `--accent`, `--mt-emerald` | `#2dd4a8` | `#2dd4a8` on `#0b1110` / `#121c1a` | **10.07:1** / **9.19:1** | **AAA** |
| **Dark CTA Ink on Emerald** | `--primary-foreground`, `--mt-emerald-ink` | `#061a15` | `#061a15` on `#2dd4a8` | **9.51:1** | **AAA** |
| **Dark Sky Highlight** | `--highlight`, `--info` | `#38bdf8` | `#38bdf8` on `#0b1110` / `#0c2230` | **8.90:1** / **7.62:1** | **AAA** |
| **Dark Amber Warning** | `--warning` | `#fbbf24` | `#fbbf24` on `#121c1a` / `#28200d` | **10.42:1** / **9.66:1** | **AAA** |
| **Dark Coral DELETE** | `--destructive` | `#f87171` | `#f87171` on `#121c1a` / `#2b1416` | **6.29:1** / **6.25:1** | **AA** |
| **Dark Violet PATCH** | `--patch-color` | `#a78bfa` | `#a78bfa` on `#121c1a` / `#1f1730` | **6.39:1** / **6.31:1** | **AA** |
| **Dark Blueprint Hairline** | `--border` | `rgba(238, 245, 242, 0.10)` | Crisp luminous structural rule | Subtle structural rule | Structural |

---

## 2. Typography Scale (`Inter` + `JetBrains Mono`)

Mint restricts itself strictly to two typefaces: **Inter** for UI navigation, headings, and prose, and **JetBrains Mono** for endpoints, parameters, JSON responses, status codes, and eyebrow labels. Italics are avoided in technical prose; emphasis comes from weight (`500`/`600`), ink contrast, or inline code chips.

| Token / Level | Font Family | Size (`px` / `rem`) | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Portal Display** | `Inter` | `48px` (`3rem`) | `600` | `1.08` (`52px`) | `-0.03em` (`-1.44px`) | Developer portal landing hero headline |
| **Doc Title (`h1`)** | `Inter` | `32px` (`2rem`) | `600` | `1.18` (`38px`) | `-0.025em` (`-0.8px`) | Active guide title or endpoint resource heading |
| **Section (`h2`)** | `Inter` | `22px` (`1.375rem`) | `600` | `1.30` (`28.6px`) | `-0.015em` (`-0.33px`) | Major documentation section (indexed in TOC) |
| **Subsection (`h3`)** | `Inter` | `17px` (`1.0625rem`) | `600` | `1.40` (`24px`) | `-0.01em` (`-0.17px`) | Schema groups, response subsections, card titles |
| **Lead Intro** | `Inter` | `17px` (`1.0625rem`) | `400` | `1.60` (`27px`) | `0` | Opening summary beneath `h1` |
| **Prose Body** | `Inter` | `15.5px–16px` (`1rem`) | `400` | `1.65` (`26px`) | `0` | 68ch–74ch long-form guide paragraphs |
| **Dense UI / Nav** | `Inter` | `13px–14px` (`0.875rem`) | `400–500` | `1.50` (`21px`) | `0` | Sidebar tree items, table descriptions, TOC links |
| **Caption / Helper** | `Inter` | `12px` (`0.75rem`) | `400–500` | `1.45` (`17.4px`) | `0` | Parameter hints, timestamps, legal footer links |
| **Eyebrow Mono** | `JetBrains Mono` | `10.5px–11px` (`0.6875rem`) | `600` | `1.30` | `+0.09em` | Uppercase sidebar section headers (`REST REFERENCE`), TOC header |
| **Code Slab** | `JetBrains Mono` | `12px–13px` (`0.8125rem`) | `400` | `1.65` (`21px`) | `0` | Multi-line code examples, cURL, JSON response bodies |
| **Inline Code & Path** | `JetBrains Mono` | `12.5px` (`0.78rem`) | `500` | `1.35` | `0` | Inline property keys, route paths, HTTP method badges (`tabular-nums`) |

---

## 3. Surface, Border & Blueprint Rule Grammar

- **Flat Drafting Sheet First**: Structure comes from `1px solid var(--border)` (`#e4ebe8` light / `rgba(238,245,242,0.10)` dark) horizontal and vertical rules separating the topbar (`56px`), sidebar (`256px`), prose column, and sticky right rail (`288px–320px`).
- **Two-Step Ground Contrast**: Navigation rails, callouts, and code-panel headers rest on `var(--surface)` (`#f8faf9` / `#121c1a`), while primary prose cards and reading columns sit on `var(--background)` (`#ffffff` / `#0b1110`).
- **Dotted Drafting Stage (`.mt-drafting-stage`)**: Interactive architecture previews and diagram wells apply a `16px × 16px` `1px` radial dot matrix (`--mt-dot-grid`) on `var(--surface)` so technical diagrams feel anchored to an engineer's graph pad.
- **Radius Discipline (`0.5rem` base)**:
  - `4px` (`0.25rem`): Inline code spans, compact sidebar HTTP method tags, `<kbd>` shortcut keys.
  - `6px` (`0.375rem`, `--radius-btn`): Sidebar links, primary/secondary buttons, text inputs, code file tabs.
  - `8px` (`0.5rem`, `--radius`): Default cards, callouts, dark code slabs, playground containers, command palette dialog.
  - `12px` (`0.75rem`): Featured landing guide tiles and pricing panels.
  - `9999px` (`--radius-pill`): Version selectors (`v2.4`), metric delta badges, active rail hairline caps.

---

## 4. Elevation & Shadow Formulas

Documentation surfaces stay nearly flat to avoid visual haze around dense code. Elevation is reserved strictly for interactive depth:

| Tier | Token | Light Mode Formula | Dark Mode Formula | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Level 0 — Blueprint Flat** | `border: 1px solid var(--border)` | No shadow | No shadow | Sidebar, tables, inline callouts, property rows |
| **Level 1 — Drafting Card** | `--mt-shadow-card` | `0 1px 2px rgba(17, 24, 28, 0.04), 0 0 0 1px rgba(17, 24, 28, 0.03)` | `0 2px 10px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(238, 245, 242, 0.04)` | Guide cards, metric cards, code slabs, playground container |
| **Level 2 — Popover Lift** | `--mt-shadow-elevated` | `0 8px 24px -4px rgba(17, 24, 28, 0.08), 0 2px 6px rgba(17, 24, 28, 0.04)` | `0 12px 32px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(238, 245, 242, 0.06)` | Version switcher dropdowns, sticky interactive cards |
| **Level 3 — Command Modal** | `--mt-shadow-dialog` | `0 20px 48px -8px rgba(17, 24, 28, 0.16), 0 4px 12px rgba(17, 24, 28, 0.06)` | `0 20px 56px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(238, 245, 242, 0.08)` | `⌘K` Command Palette and mobile drawer |

---

## 5. Signature Card & Documentation Archetypes

1. **Active-Rail Sidebar Item (`.mt-rail-item`)**: `13px` Inter label with optional right-aligned compact HTTP method badge; active state applies `var(--mt-surface-active)`, `var(--mt-emerald-deep)` `600` weight text, and a `2.5px` left leaf-emerald bar (`.mt-rail-indicator`).
2. **Try-It REST Playground (`ApiPlaygroundPanel`)**: Header bar showing HTTP method pill + monospace endpoint path + Bearer auth lock; editable path/query fields with `REQUIRED` crimson tags; JSON payload editor; multi-language `cURL`/`TS`/`Python`/`Go` code slab; emerald `Send Request` button; animated JSON response pane with status code and tabular latency (`ms`).
3. **Callout + Multi-Tab Code Slab (`CalloutCodeCard`)**: Semantic tinted callout (`note` sky, `tip` emerald, `warning` amber, `danger` crimson) stacked above a `#0f1716` syntax slab featuring file tabs, line numbers, highlighted emerald border lines, and spring-confirmed copy button.
4. **API Schema Property Row**: Ruled bottom hairline (`1px solid var(--border)`), monospace property name, inline type chip (`string`, `enum`, `object`), optional `REQUIRED` badge, and secondary prose explanation.
5. **Endpoint Telemetry Card (`EndpointMetricCard`)**: Monospace uppercase label, compact status pill, `24px` tabular figure, semantic delta pill, and embedded `<Sparkline />`.

---

## 6. Do / Don't Guardrails

### Do
- Constrain technical reading prose to `68ch–74ch` (`max-w-[74ch]`) so developers scan parameters and paragraphs cleanly.
- Keep `#0d9373` leaf-emerald scarce: active sidebar rail, primary playground CTA, active code tab highlight, and focus outline.
- Use `var(--mt-emerald-deep)` (`#0a7a5f` light / `#2dd4a8` dark) for all small emerald text and active links to guarantee `>= 4.5:1` contrast.
- Pair every HTTP endpoint with its color-coded monospace `StatusBadge` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).
- Use dark pine-charcoal `.mt-code-slab` for multi-line code in both Light and Dark modes so syntax contrast never degrades.

### Don't
- Do not flood full page sections with emerald or sky fills—color signals state and method semantics, never wallpaper.
- Do not use pure `#000000` ink (`text-black`, `bg-black`), `rounded-2xl`/`rounded-3xl` cards, or heavy `shadow-2xl` elevation.
- Do not hide the copy button until hover only—keep it permanently visible in the code slab header for touch and keyboard users.
- Do not mix more than two fonts (`Inter` + `JetBrains Mono`) anywhere in the portal.

---

## 7. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Mint — Developer Docs** full-pill actions paired with `var(--radius)` (`0.5rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.48`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

### Z-Index Scale
| Layer | Token / Utility | Purpose |
| :--- | :--- | :--- |
| **Base Canvas** | `z-0` | Page background, subtle grids, ambient backdrop graphics |
| **Content** | `z-10` | Cards, tables, forms, inline metric rails |
| **Sticky Chrome** | `z-20` / `z-30` | Sticky topbars, table headers, pinned side rails |
| **Floating Overlays** | `z-40` | Dropdown menus, popovers, combobox listboxes, tooltips |
| **Dialogs & Palette** | `z-50` | Modal dialogs, slide-over drawers, `⌘K` command palette |
| **Notifications** | `z-[60]` | Live toast banners (`role="status"` / `aria-live="polite"`) |
| **Skip Navigation** | `z-[100]` | Keyboard-only `Skip to main content` focus target |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#0d9373` | `#2dd4a8` | Primary series & lead KPI trend |
| `--chart-2` | `#0284c7` | `#38bdf8` | Secondary comparison series |
| `--chart-3` | `#b45309` | `#fbbf24` | Positive / throughput / cohort series |
| `--chart-4` | `#7c3aed` | `#a78bfa` | Warning / threshold / delta series |
| `--chart-5` | `#dc2626` | `#f87171` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(17, 24, 28, 0.08)` | `rgba(238, 245, 242, 0.09)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5a686e` | `#9db2aa` | Tabular tick labels & legend captions |

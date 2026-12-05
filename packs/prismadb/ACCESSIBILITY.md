# ACCESSIBILITY.md — Prismadb WCAG 2.2 AA Verification & Keyboard Spec (v2.2.0)

**Compliance Target:** WCAG 2.2 Level AA across both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes, verified on desktop (`1440×900`) and mobile (`390×844`) viewports.

---

## 1. Verified Contrast Audit Matrix

| Pairing | Mode | Foreground | Background | Ratio | Grade |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Body & Model Heading on Canvas | Light | `#111827` | `#f9fafb` | `16.98:1` | **AAA** |
| Body & Model Heading on White Card | Light | `#111827` | `#ffffff` | `17.74:1` | **AAA** |
| Secondary Prose on White Card | Light | `#374151` | `#ffffff` | `10.31:1` | **AAA** |
| Muted Column Types on White Card | Light | `#4b5563` | `#ffffff` | `7.56:1` | **AAA** |
| Muted Captions on Drafting Canvas | Light | `#4b5563` | `#f9fafb` | `7.23:1` | **AAA** |
| Primary Pill CTA (`.pm-btn-pill`) | Light | `#ffffff` | `#111827` | `17.74:1` | **AAA** |
| Accessible Teal Primary (`.pm-btn-primary`) | Light | `#ffffff` | `#0f766e` | `5.47:1` | **AA** |
| Indigo Relation Highlight | Light | `#ffffff` | `#4f46e5` | `6.29:1` | **AA** |
| Emerald Synced Badge Ink | Light | `#047857` | `#ffffff` | `5.48:1` | **AA** |
| Amber Drift Warning Ink | Light | `#b45309` | `#ffffff` | `5.02:1` | **AA** |
| Crimson Failed Migration Ink | Light | `#be123c` | `#ffffff` | `6.29:1` | **AA** |
| Porcelain Ink on Dark Canvas | Dark | `#f3f6fa` | `#0c1017` | `17.58:1` | **AAA** |
| Porcelain Ink on Dark Studio Card | Dark | `#f3f6fa` | `#151b26` | `15.92:1` | **AAA** |
| Muted Annotations on Dark Canvas | Dark | `#94a3b8` | `#0c1017` | `7.43:1` | **AAA** |
| Muted Annotations on Dark Card | Dark | `#94a3b8` | `#151b26` | `6.73:1` | **AA** |
| Dark Teal Primary Accent (`#2dd4bf`) | Dark | `#0c1017` | `#2dd4bf` | `10.24:1` | **AAA** |
| Dark Indigo Highlight (`#818cf8`) | Dark | `#0c1017` | `#818cf8` | `6.39:1` | **AA** |
| Dark Porcelain Pill CTA | Dark | `#0c1017` | `#f3f6fa` | `17.58:1` | **AAA** |

> **Hard Contrast Rule:** Never place `#ffffff` text over dark-mode `#2dd4bf` teal or `#818cf8` indigo fills. Always read `var(--primary-foreground)` and `var(--highlight-foreground)` (`#0c1017` in Dark mode).

---

## 2. Keyboard Navigation & Shortcut Map

| Shortcut / Key | Target Component | Expected Observable Behavior |
| :--- | :--- | :--- |
| `Tab` (first focus) | `<OrmStudioShell />` | Reveals `<a href="#main-content">Skip to studio workspace</a>` pill and jumps focus directly into `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens global schema & query launcher (`role="dialog" aria-modal="true"`) and moves focus into the search input |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` | Cycles highlighted command item cleanly without scrolling the page behind the backdrop |
| `Enter` | `<CommandPalette />` | Executes the active command, resets search text, closes modal, and restores focus to trigger |
| `Escape` (Nested) | `<CommandPalette />` | First press clears non-empty filter query (`stopPropagation()`); second press closes dialog and restores focus to previous active element |
| `Escape` (Drawer) | `<OrmStudioShell />` | Closes mobile slide-over studio sidebar (`role="dialog"`) and restores focus to the menu toggle button |
| `Cmd+Enter` / `Ctrl+Enter` | `<TypedQueryEditor />` | Executes the active TypeScript ORM query inside the focused `<textarea>` without clicking |
| `Space` / `Enter` | `<SchemaRelationDiagram />` | Selects a typed foreign-key relation chip or DOM model card (`aria-pressed="true"`), highlights source/target models and exact `PK`/`FK` field rows, and updates active `schema.pmdb` footer |

---

## 3. Landmarks, ARIA Roles & Live Regions

- **Landmarks**: Every studio route renders `<header>`, `<nav aria-label="...">`, `<aside aria-label="...">`, and `<main id="main-content">` with a single `<h1>` per page.
- **Active Navigation**: Active sidebar links set `aria-current="page"`; docs right-rail active anchors set `aria-current="location"`; toggle buttons (`main`/`preview`, cardinality filters, query presets) set `aria-pressed`; output tabs (`Typed Output`, `Generated SQL`, `Explain Plan`) use `role="tablist"` and `role="tab" aria-selected`.
- **Live Announcements**: Clipboard copy actions (`Copy schema.pmdb`, `Copy SQL`) announce completion via `aria-live="polite"`; migration and SQL errors render inside `role="alert"` banners; toasts announce inside `role="status" aria-live="polite"`.
- **Non-Color Status Encoding**: `<StatusBadge />` pairs every semantic status hue (`synced`, `migrating`, `pooled`, `drifted`, `failed`, `neutral`) with a distinct `@phosphor-icons/react` icon glyph and explicit text label—never relying on color alone.

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: Global `:focus-visible` renders a crisp `2px solid var(--focus-ring)` outline with `2px` offset (`#0f766e` light / `#2dd4bf` dark). Never remove `:focus-visible` outlines.
- **Target Sizing**: Primary pills (`40px`–`48px` tall), compact studio controls (`>= 32px`), and mobile tap buttons (`>= 40px`) exceed WCAG 2.2 Target Size Minimum (`24×24px`).
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText`, and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` so Windows High Contrast users retain crisp card edges and focus cues.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates stroke-dash traces, card transforms, badge pops, and pulse loops while keeping every control instantly visible (`opacity: 1`).

# ACCESSIBILITY.md — Strata — Database Studio WCAG 2.2 AA Contract (v2.2.0)

`Strata — Database Studio` enforces **WCAG 2.2 Level AA** across both Light Studio (`[data-theme="light"]`) and Obsidian Dark Studio (`[data-theme="dark"]`) modes, ensuring dense SQL consoles, schema tables, and RLS builders remain fully accessible via keyboard and assistive technology.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#171717`) on `--background` (`#fcfcfc`) | Light | `17.4:1` | AAA (Body & Display) |
| `--muted-foreground` (`#525252`) on `--surface` (`#f4f5f4`) | Light | `7.0:1` | AAA (Metadata & Columns) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#168053`) | Light | `5.0:1` | AA (Buttons & Active Tabs) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc2626`) | Light | `4.8:1` | AA (SQL Error Alerts) |
| `--warning` (`#b45309`) on `--background` (`#fcfcfc`) | Light | `5.0:1` | AA (Lag & Warning Badges) |
| `--foreground` (`#ededed`) on `--background` (`#121212`) | Dark | `15.9:1` | AAA (Body & SQL Ink) |
| `--muted-foreground` (`#a1a1aa`) on `--surface` (`#1c1c1c`) | Dark | `6.5:1` | AA (Dark Captions & Timings) |
| `--primary-foreground` (`#091811`) on `--primary` (`#3ecf8e`) | Dark | `9.6:1` | AAA (Dark CTAs & Active Pills) |
| `--st-code-accent` (`#3ecf8e`) on `--st-code-bg` (`#121212`) | Both | `9.8:1` | AAA (Generated Postgres DDL) |
| `--destructive-foreground` (`#121212`) on `--destructive` (`#f87171`) | Dark | `7.1:1` | AAA (Dark Danger Alerts) |

> **Emerald Contrast Rule**: NEVER pair `#ffffff` text with bright `#3ecf8e`. Use `#ffffff` exclusively over `#168053` in Light mode, and `#091811` dark pine ink over `#3ecf8e` in Dark mode.

---

## 2. Semantic Landmarks, Skip Links & Navigation

1. **Universal Skip Link**: Every page—including marketing pages without `<DatabaseStudioShell />`—MUST place `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element targeting `<main id="main-content">`.
2. **Active Route Semantics**: Active workspace navigation buttons expose `aria-current="page"`; schema table tabs use `role="tablist"` / `role="tab"` with `aria-selected`; RLS role/operation toggles use `aria-pressed`.
3. **Icon Hygiene**: Decorative `@phosphor-icons/react` icons beside text labels carry `aria-hidden="true"`. Icon-only controls (`X`, `List`, `Copy`) provide explicit `aria-label`.

---

## 3. Focus Management, Dialogs & Nested Escape Discipline

- **Focus-Visible Outlines**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#168053` Light, `#3ecf8e` Dark). Never suppress outlines without an equally visible replacement.
- **Mobile Navigation Drawer & `<CommandPalette />`**:
  - Expose `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab` / `Shift+Tab` inside the mobile drawer (`DatabaseStudioShell.tsx`), lock `document.body.style.overflow`, dismiss on `Escape` or backdrop click, and restore focus to the triggering element on close.
  - **Nested Escape**: `<CommandPalette />` captures `Escape` (`stopPropagation()`) so closing an overlay stacked above a drawer dismisses only the topmost layer.

---

## 4. Tables, Charts, Reduced Motion & Forced Colors

- **Schema & Query Tables**: Render semantic `<thead>`, `<th scope="col">`, and `<tbody>` markup; wrap `<Sparkline />` in `role="img"` with an informative `aria-label`.
- **Live Feedback**: Clipboard copy buttons (`RlsPolicyMatrix.tsx`) and toast regions announce status changes via `aria-live="polite"` / `role="status"`, and SQL error banners use `role="alert"`.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` disable reveal offsets, query sweeps, and pulse loops cleanly; `@media (scripting: none)` ensures content renders immediately at `opacity: 1`.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight` across Light and Dark scopes.

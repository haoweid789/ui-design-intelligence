# ACCESSIBILITY.md — Folio — Block Workspace WCAG 2.2 AA Contract (v2.2.0)

`Folio — Block Workspace` targets **WCAG 2.2 Level AA** across both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) modes, uniting warm editorial legibility with keyboard-first slash editing, database navigation, and reduced-motion guarantees.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#191918`) on `--background` (`#ffffff`) | Light | `17.6:1` | AAA (Body & Display) |
| `--foreground` (`#191918`) on `--surface` (`#f6f5f4`) | Light | `16.1:1` | AAA (Sidebar & Toolbars) |
| `--muted-foreground` (`#6f6e69`) on `--background` (`#ffffff`) | Light | `5.1:1` | AA (Metadata & Headers) |
| `--fl-tint-blue-ink` (`#1b6ec2`) on `--fl-tint-blue` (`#f2f9ff`) | Light | `4.9:1` | AA (In-Progress Pills & Tags) |
| `--fl-tint-amber-ink` (`#9a5010`) on `--fl-tint-amber` (`#fff5ed`) | Light | `5.8:1` | AA (Spec Tags & Callouts) |
| `--fl-tint-pink-ink` (`#c0264b`) on `--fl-tint-pink` (`#fbebf4`) | Light | `5.3:1` | AA (Blocked Pills & Alerts) |
| `--fl-tint-green-ink` (`#1f4d3a`) on `--fl-tint-green` (`#dbeddb`) | Light | `8.2:1` | AAA (Done Status Pills) |
| `--foreground` (`#f4f4f2`) on `--background` (`#191918`) | Dark | `16.1:1` | AAA (Body & Display) |
| `--muted-foreground` (`#a6a5a0`) on `--surface` (`#20201f`) | Dark | `6.7:1` | AA (Metadata & Axes) |
| `--accent-foreground` (`#09131e`) on `--accent` (`#4493f8`) | Dark | `6.4:1` | AA (Buttons & Active Tabs) |
| `--destructive-foreground` (`#191918`) on `--destructive` (`#f87171`) | Dark | `6.6:1` | AA (Error Actions) |

> **CTA Contrast Guardrail**: In Light mode, `#ffffff` on `#2383e2` passes UI/large text (`3.95:1`); for small dense button text (`<= 14px`), use `--fl-blue-interactive` (`#0075de`, `4.64:1` AA) or `--fl-accent-hover` (`#1b6ec2`, `5.1:1` AA) so button captions exceed `4.5:1` cleanly.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: Every page—including standalone landing or doc pages without `<BlockWorkspaceShell />`—MUST place `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` first in tab order targeting `<main id="main-content">`.
2. **Heading Order**: Enforce a single `<h1>` per page followed by ordered `<h2>` and `<h3>` headings without skipping levels.
3. **Active Route State**: Current workspace navigation tabs and sidebar pages MUST expose `aria-current="page"` (`BlockWorkspaceShell.tsx` sets this automatically).
4. **Icon Semantics**: Decorative `@phosphor-icons/react` icons beside text carry `aria-hidden="true"`. Icon-only controls (`List`, `X`, close buttons) require explicit `aria-label` strings.

---

## 3. Focus Management, Slash Menus & Nested Escape Contract

- **Focus-Visible Ring**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#2383e2` Light / `#4493f8` Dark). Never remove outlines without an equal or stronger focus indicator.
- **Slash Menu, Command Palette & Mobile Drawer**:
  - `CommandPalette.tsx` and mobile drawers set `role="dialog"`, `aria-modal="true"`, and descriptive `aria-label`.
  - `BlockSlashEditor.tsx` renders its slash menu as `<ul role="listbox">` with `role="option"` actions and `role="checkbox"` + `aria-checked` on checklist rows.
  - Mobile drawer locks `document.body.style.overflow` and restores focus to the menu toggle button on `Escape` or backdrop click.
  - **Nested Escape Discipline**: Pressing `Escape` inside a slash menu or modal calls `e.stopPropagation()` so only the topmost layer closes without dismissing an underlying drawer or page peek.

---

## 4. Motion, Forced Colors & Data-Viz Accessibility

- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Disables `.fl-reveal`, `.fl-pop-in`, `.fl-hero-enter`, `.fl-caret`, `.fl-skeleton`, `.fl-arrow-cta`, and `.fl-accordion-body` animations and transitions; `ScrollReveal.tsx` immediately marks content visible.
- **No-JS Visibility (`@media (scripting: none)`)**: Forces `.fl-reveal` to `opacity: 1; transform: none;` so content never hides when JavaScript is disabled.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight` in both Light and Dark themes.
- **Accessible Data & Views**: `<Sparkline />` sets `role="img"` + `aria-label`; `<DatabaseRollupView />` exposes `aria-pressed` on Table/Board/filter toggles and keeps full semantic `<table>` structure available for assistive technologies.

# ACCESSIBILITY.md — Canvas — Multiplayer Studio WCAG 2.2 AA Contract (v2.2.0)

`Canvas — Multiplayer Studio` targets **WCAG 2.2 Level AA** across both Crisp White Light (`[data-theme="light"]`) and Graphite Studio Dark (`[data-theme="dark"]`) modes, enforcing high-contrast reading surfaces, keyboard-first design-tool controls, and motion safety.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#111111`) on `--background` (`#ffffff`) | Light | `18.88:1` | AAA (Body & Display) |
| `--foreground` (`#111111`) on `--surface` (`#f5f5f5`) | Light | `17.32:1` | AAA (Rails & Panels) |
| `--muted-foreground` (`#555555`) on `--background` (`#ffffff`) | Light | `7.46:1` | AAA (Labels & Metadata) |
| `--accent-ink` (`#0066cc`) on `--background` (`#ffffff`) | Light | `5.57:1` | AA (Small Links & Readouts) |
| `--success-ink` (`#0f7a41`) on `--surface` (`#f5f5f5`) | Light | `4.96:1` | AA (Published Badges) |
| `--warning-ink` (`#b45309`) on `--surface` (`#f5f5f5`) | Light | `4.61:1` | AA (Detached Warnings) |
| `--destructive-ink` (`#c8330a`) on `--surface` (`#f5f5f5`) | Light | `4.90:1` | AA (Validation Errors) |
| `--foreground` (`#ffffff`) on `--background` (`#1e1e1e`) | Dark | `16.67:1` | AAA (Workspace & Display) |
| `--muted-foreground` (`#a1a1aa`) on `--surface` (`#252526`) | Dark | `5.98:1` | AA (Inspector Labels) |
| `--accent` (`#0d99ff`) on `--background` (`#1e1e1e`) | Dark | `5.57:1` | AA (Active Outlines & Links) |
| `--success-ink` (`#34d399`) on `--background` (`#1e1e1e`) | Dark | `8.67:1` | AAA (Sync Status) |
| `--destructive-ink` (`#ff6b4a`) on `--background` (`#1e1e1e`) | Dark | `5.92:1` | AA (Conflict Alerts) |

> **Light-Mode Ink Discipline**: Use vibrant `#0d99ff` / `#14ae5c` / `#f24e1e` for selection outlines, focus indicators, icons, and solid interactive chrome (`>= 3:1` graphical contrast), and pair small `10.5px–13px` Light-mode badge/link text with `--accent-ink`, `--success-ink`, `--warning-ink`, and `--destructive-ink` so body-sized labels always exceed `4.5:1`.

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: The first focusable control on every route (including standalone marketing stages without `<StudioCanvasShell />`) MUST be `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` targeting `<main id="main-content">`.
2. **Active Route State**: Workspace tabs inside `<StudioCanvasShell />` expose `aria-current="page"` on the selected view.
3. **Icon & Toolbar Labeling**: Vector tool buttons inside `<MultiplayerStage />` expose `role="toolbar"`, explicit `aria-label` including shortcut (`"Move (V)"`), and `aria-pressed={active}`. Decorative `@phosphor-icons/react` icons beside text carry `aria-hidden="true"`.

---

## 3. Focus Management, Dialogs & Nested Escape Discipline

- **Focus-Visible Rings**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#0d99ff`). Never strip focus outlines without providing an equally visible ring.
- **Mobile Drawer & `<CommandPalette />`**: Both expose `role="dialog"` and `aria-modal="true"`. `<StudioCanvasShell />` locks `document.body.style.overflow` while the mobile menu is open, closes on `Escape`, and restores focus to `menuButtonRef`. `<CommandPalette />` supports `ArrowUp` / `ArrowDown` (`role="listbox"` / `role="option"` / `aria-selected`), `Enter` execution, and `Escape` dismissal.
- **Nested Escape Contract**: When a confirmation dialog opens above a slide-over inspector drawer, pressing `Escape` dismisses only the topmost layer.

---

## 4. Inspector Controls, Motion & Forced-Colors Safety

- **Range Sliders & Swatches**: All geometry sliders (`gap`, `radius`) and token swatches in `<TokenInspectorPanel />` expose explicit `aria-label` / `aria-pressed` attributes and live `font-mono tabular-nums` numeric readouts.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` and `ScrollReveal.tsx` immediately disable reveal glides, cursor drift, prompt pop, and selection marquee loops; `@media (scripting: none)` keeps `.cv-reveal` visible at `opacity: 1`.
- **High-Contrast Mode**: `@media (forced-colors: active)` maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight`.
- **Chart Semantics**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.

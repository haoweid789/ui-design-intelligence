# ACCESSIBILITY.md — Blitz — Browser Game Portal WCAG 2.2 AA Contract (v2.2.0)

`Blitz — Browser Game Portal` targets **WCAG 2.2 Level AA** across both OLED Dark default (`:root`, `[data-theme="dark"]`, `.dark`) and Light Portal mode (`[data-theme="light"]`, `.light`), preserving snappy arcade interaction without sacrificing keyboard, screen-reader, or motion accessibility.

---

## 1. Contrast Verification Matrix

| Surface & Foreground Pairing | Mode | Ratio | WCAG 2.2 Result |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#f8fafc`) on `--background` (`#0f1117`) | Dark | `17.9:1` | AAA (Headings & Body) |
| `--muted-foreground` (`#94a3b8`) on `--surface` (`#17191f`) | Dark | `7.0:1` | AAA (Telemetry & Metadata) |
| `--highlight-foreground` (`#0f1a00`) on `--highlight` (`#c7ff5b`) | Dark | `15.5:1` | AAA (Filter Pills & READY CTAs) |
| `--accent-foreground` (`#0b0d14`) on `--accent` (`#00e5ff`) | Dark | `13.3:1` | AAA (Cyan Triggers & Skip Link) |
| `--violet-foreground` (`#ffffff`) on `--violet` (`#6842ff`) | Both | `5.5:1` | AA (3D Play & Ready CTAs) |
| `--foreground` (`#0f172a`) on `--background` (`#f8fafc`) | Light | `17.2:1` | AAA (Headings & Body) |
| `--muted-foreground` (`#475569`) on `--surface` (`#ffffff`) | Light | `7.6:1` | AAA (Telemetry & Metadata) |
| `--accent-foreground` (`#ffffff`) on `--accent` (`#0369a1`) | Light | `5.9:1` | AA (Active Nav & Guest Play) |
| `--highlight-foreground` (`#ffffff`) on `--highlight` (`#4d7c0f`) | Light | `5.0:1` | AA (Active Filter Pills & READY) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#dc2626`) | Light | `4.8:1` | AA (Disconnect & Danger Actions) |

> **Acid Accent Contrast Guardrail**: Never place `#ffffff` ink over `#c7ff5b` acid lime or `#00e5ff` electric cyan. Always bind fills and foregrounds to semantic token pairs (`--highlight` + `--highlight-foreground`, `--accent` + `--accent-foreground`).

---

## 2. Landmarks, Skip Links & Navigation Semantics

1. **Universal Skip Link**: First focusable element in `<GamePortalShell />` (and every standalone marketing/docs route) is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to games</a>`, jumping directly to `<main id="main-content">`.
2. **Active Category & Progress Semantics**: Current category rail buttons expose `aria-current="page"`; toggle buttons (`Genre`, `Region`, `PLAY INSTANTLY`, `READY UP`) set `aria-pressed`; the sticky XP level meter sets `role="progressbar"` with `aria-valuenow`, `aria-valuemin="0"`, and `aria-valuemax="100"`.
3. **Live Regions**: Active stage indicators (`NOW READY: ...`) and room code copy confirmation (`ROOM: ORBIT-882` → `COPIED` / `COPY FAILED`) use `aria-live="polite"`; server disconnect banners use `role="alert"`.
4. **Decorative Icon Hygiene**: Decorative `@phosphor-icons/react` icons beside visible labels carry `aria-hidden="true"`. Icon-only controls (`Toggle category menu`, `Collapse sidebar`, `Close search`) MUST specify an explicit `aria-label`.

---

## 3. Focus Management, Canvas Isolation & Nested Escape Contract

- **Focus-Visible Outline**: `tokens.css` defines `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#00e5ff` in Dark, `#6842ff` in Light). Never remove outlines without a clear `:focus-visible` indicator.
- **Mobile Drawer & `⌘K` Command Palette**:
  - Set `role="dialog"`, `aria-modal="true"`, and `aria-label` or `aria-labelledby`.
  - Trap `Tab` / `Shift+Tab` inside the open drawer, lock `document.body.style.overflow`, dismiss on `Escape` or backdrop click, and restore focus to the triggering element on close.
  - **Nested Escape Discipline**: When `<CommandPalette />` or a confirmation dialog opens over Theater Mode or a slide-over lobby drawer, `Escape` calls `e.stopPropagation()` and closes only the topmost layer.
- **Gameplay Input Isolation**: Global shortcuts (`Cmd/Ctrl+K`) MUST yield cleanly when the player focuses an `<input>`, `<textarea>`, or an active WebGL/HTML5 `<canvas>` capturing WASD/Space/Arrow keys.

---

## 4. Motion, Forced Colors & Data-Viz Accessibility

- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disables `.bz-squircle-card` hover scale, `.bz-btn-*` depression transforms, `.bz-pulse-dot` / `.bz-shimmer-track` loops, `.bz-theater-enter`, `.bz-drawer-enter`, and `<ScrollReveal />` transitions immediately.
- **No-JS & High-Contrast Safety**: `@media (scripting: none)` keeps `.bz-reveal` at `opacity: 1; transform: none;`; `@media (forced-colors: active)` maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight`.
- **Accessible Telemetry**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`; multi-series leaderboard or server-health charts pair with a `<table className="sr-only">` readout.

# ACCESSIBILITY.md — Apex — Aerospace & Mobility (v2.2.0)

**Apex — Aerospace & Mobility** targets **WCAG 2.2 AA** compliance across both Dark Mode (Cinema-Black default) and Light Mode (Daylight Hangar spec sheet), with AAA body-text contrast across primary surfaces.

---

## 1. Verified Contrast Audit Matrix

| Surface / Control Pair | Mode | Foreground | Background | Ratio | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary body on cinema canvas | Dark | `#f7f8fa` | `#050507` | `19.16:1` | **AAA** |
| Primary body on telemetry module | Dark | `#f7f8fa` | `#101116` | `17.74:1` | **AAA** |
| Secondary prose on cinema canvas | Dark | `#c9ced8` | `#050507` | `12.90:1` | **AAA** |
| Muted telemetry label on canvas | Dark | `#939aa8` | `#050507` | `7.20:1` | **AAA** |
| Muted telemetry label on module | Dark | `#939aa8` | `#101116` | `6.67:1` | **AA+** |
| Muted label on elevated surface | Dark | `#939aa8` | `#181a22` | `6.14:1` | **AA** |
| Crimson primary CTA label | Dark | `#ffffff` | `#e11d2e` | `4.75:1` | **AA** |
| Crimson CTA hover state | Dark | `#ffffff` | `#c81626` | `5.84:1` | **AA** |
| Inline crimson alert copy | Dark | `#ff4d5a` | `#101116` | `5.80:1` | **AA** |
| Inverted ghost CTA text | Dark | `#050507` | `#ffffff` | `20.36:1` | **AAA** |
| Orbital cyan data readout | Dark | `#38bdf8` | `#101116` | `8.80:1` | **AAA** |
| Nominal GO status text | Dark | `#22c55e` | `#101116` | `8.27:1` | **AAA** |
| Range HOLD caution text | Dark | `#f59e0b` | `#101116` | `8.78:1` | **AAA** |
| Primary body on daylight canvas | Light | `#090a0d` | `#f7f8fa` | `18.63:1` | **AAA** |
| Primary body on spec sheet card | Light | `#090a0d` | `#ffffff` | `19.80:1` | **AAA** |
| Secondary prose on spec sheet | Light | `#2c313c` | `#ffffff` | `13.03:1` | **AAA** |
| Muted telemetry label on canvas | Light | `#505664` | `#f7f8fa` | `6.92:1` | **AA+** |
| Muted telemetry label on sheet | Light | `#505664` | `#ffffff` | `7.35:1` | **AAA** |
| Daylight crimson CTA & text | Light | `#ffffff` / `#c81626` | `#c81626` / `#ffffff` | `5.84:1` | **AA** |
| Inverted daylight ghost CTA | Light | `#ffffff` | `#090a0d` | `19.80:1` | **AAA** |
| Daylight orbital cyan text | Light | `#0369a1` | `#ffffff` | `5.93:1` | **AA** |
| Daylight GO / HOLD statuses | Light | `#15803d` / `#b45309` | `#ffffff` | `5.02:1` | **AA** |

---

## 2. Keyboard Interaction Contract

Every Apex application surface MUST support full keyboard navigation with zero pointer dependency:

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Traverses interactive elements in visual DOM order; first stop is the Skip Link (`#main-content`). |
| `⌘K` / `Ctrl+K` | Global | Opens or toggles `CommandPalette.tsx`; auto-focuses the search input. |
| `ArrowUp` / `ArrowDown` | Command Palette & Lists | Moves active highlight cyclically through filtered results without scrolling background page. |
| `ArrowLeft` / `ArrowRight` | Trajectory Scrub & Tabs | Steps orbital flight stages (`LIFTOFF`, `MAX-Q`, `MECO`, `ORBIT`, `LANDING`) or configurator trim tabs. |
| `Enter` / `Space` | Buttons, Options & Palette | Activates focused control, toggles vehicle option packages, or executes selected command. |
| `Escape` | Nested Overlays | Dismisses **only the topmost** open overlay (Command Palette -> Modal -> Mobile Drawer -> Expanded Filter Popover) via `e.stopPropagation()` and restores focus to the triggering element. |

---

## 3. Landmarks, Skip Link & Focus Management

1. **Universal Skip Link**:
   Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-[var(--ax-ghost-border)] focus:bg-[var(--background)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-[var(--foreground)]">Skip to main content</a>` as the first focusable DOM node on every page and inside `MissionShowcaseShell.tsx`.
2. **Focus-Visible Rings**:
   `:focus-visible` enforces `outline: 2px solid var(--focus-ring); outline-offset: 2px;` (`#ffffff` in Dark Mode, `#090a0d` in Light Mode) so focus outlines remain razor-clear even against crimson CTAs. Never strip focus outlines with `outline-none` unless replacing them with an equivalent `focus-visible:ring-2` token.
3. **Touch Target Minimums**:
   Primary ghost CTAs, crimson CTAs, mobile nav triggers, and form inputs maintain `min-h-[44px]` (`>= 44×44px` hit area per WCAG 2.2 Target Size).
4. **Focus Trapping & Restoration**:
   Both the mobile navigation drawer in `MissionShowcaseShell.tsx` and the modal dialog in `CommandPalette.tsx` trap `Tab`/`Shift+Tab` focus while open, mark background regions inert or `aria-modal="true"`, and return focus to the opener button on close.

---

## 4. Screen Reader & Non-Visual Parity

- **Live Telemetry Updates**: Use `aria-live="polite"` on summary status strips and toast notifications—never `aria-live="assertive"` on high-frequency ticking clocks or altitude counters so screen readers are never flooded.
- **Trajectory & Chart Summaries**: `OrbitalTrajectoryCanvas.tsx` and `Sparkline.tsx` provide descriptive `role="img"` + `aria-label` attributes plus an accompanying `<table className="sr-only">` exposing exact waypoint coordinates, altitudes, velocities, and deltas.
- **Status Beyond Color**: `StatusBadge.tsx` always pairs hue with explicit uppercase text (`GO FOR LAUNCH`, `HOLD`, `ABORT`, `NOMINAL`, `CALIBRATING`) and distinct Phosphor icons (`CheckCircle`, `Warning`, `Lightning`, `Pulse`).
- **Form Validation**: Bind invalid inputs with `aria-invalid="true"` and `aria-describedby` pointing to inline `var(--ax-crimson-text)` error text.

---

## 5. Reduced Motion, No-JS & Forced Colors

- **`prefers-reduced-motion: reduce`**: Disables all keyframes (`.ax-counter-roll`, `.ax-stage-curtain`, `.ax-trajectory-path`, `.ax-spec-bar-fill`, `.ax-beacon`, `.ax-skeleton`), removes transition durations on `.ax-ghost-btn::before`, halts `requestAnimationFrame` canvas loops, and forces `.ax-reveal` to immediate full opacity.
- **`@media (scripting: none)`**: Guarantees `.ax-reveal` sections remain visible at `opacity: 1` without JavaScript.
- **`@media (forced-colors: active)`**: Remaps `--border`, `--input`, `--ax-border-strong`, and `--ax-ghost-border` to `CanvasText`, and `--focus-ring`, `--ring`, `--primary`, `--accent` to `Highlight` so Windows High Contrast Mode preserves every structural hairline and active control.

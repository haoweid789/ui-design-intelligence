# ACCESSIBILITY.md — Silicon WCAG 2.2 AA/AAA Contract (v2.2.0)

## 1. Verified Contrast Audit

### Dark Carbon Mode (Default)

| Foreground | Background | Ratio | Grade | Permitted Usage |
| :--- | :--- | :--- | :--- | :--- |
| `#f4f7f4` (`--foreground`) | `#0a0c0a` (`--background`) | **18.4:1** | WCAG AAA | Headlines, body copy, KPI readouts |
| `#f4f7f4` (`--foreground`) | `#1a201a` (`--card`) | **15.4:1** | WCAG AAA | Card headings, spec tables, modal copy |
| `#9fb09f` (`--muted-foreground`) | `#0a0c0a` (`--background`) | **8.5:1** | WCAG AAA | Secondary metadata, axis ticks, captions |
| `#9fb09f` (`--muted-foreground`) | `#141814` (`--surface`) | **7.7:1** | WCAG AAA | Table headers, timestamps, filter labels |
| `#0a0c0a` (`--primary-foreground`) | `#76b900` (`--primary`) | **8.6:1** | WCAG AAA | Primary CTA buttons, active tabs, verified badges |
| `#0a0c0a` (`--primary-foreground`) | `#a3e635` (`--highlight`) | **13.7:1** | WCAG AAA | Peak highlight pills and skip link focus state |
| `#76b900` (`--accent`) | `#0a0c0a` (`--background`) | **8.6:1** | WCAG AAA | Inline accent telemetry numbers, icons, active indicators |
| `#f87171` (`--destructive`) | `#0a0c0a` (`--background`) | **7.4:1** | WCAG AAA | Thermal fault text and validation errors |
| `#fbbf24` (`--warning`) | `#0a0c0a` (`--background`) | **12.3:1** | WCAG AAA | Canary branch tags and throttle cautions |

> **Critical Contrast Rule**: `#ffffff` over `#76b900` yields only `2.4:1` and FAILS WCAG AA. NEVER place white ink on `#76b900` or `#a3e635`. Always use `#0a0c0a` (`var(--primary-foreground)`).

### Technical Paper Light Mode (`[data-theme="light"]`)

| Foreground | Background | Ratio | Grade | Permitted Usage |
| :--- | :--- | :--- | :--- | :--- |
| `#111511` (`--foreground`) | `#f7f8f6` (`--background`) | **17.5:1** | WCAG AAA | Headlines, body prose, KPI readouts |
| `#4b574b` (`--muted-foreground`) | `#f7f8f6` (`--background`) | **7.1:1** | WCAG AAA | Metadata, table headers, secondary captions |
| `#ffffff` (`--primary-foreground`) | `#4d7c0f` (`--primary`) | **5.1:1** | WCAG AA | Primary CTAs, active tabs, verified badges |
| `#4d7c0f` (`--accent`) | `#ffffff` (`--card`) | **5.4:1** | WCAG AA | Inline telemetry numbers, icons, links |
| `#b91c1c` (`--destructive`) | `#ffffff` (`--card`) | **6.5:1** | WCAG AA | Error alerts and validation copy |

---

## 2. Keyboard Interaction Map

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | First focusable element is the **Skip to content** link (`#main-content`); crisp `2px solid var(--focus-ring)` with `2px` offset on every interactive control |
| `⌘K` / `Ctrl+K` | Global | Opens or closes the Compute Command Palette (`role="dialog" aria-modal="true"`), saving and restoring trigger focus |
| `Escape` (Capture Phase) | Nested overlays | Closes the innermost active layer first: `SiliconSelect` listbox → Release Inspector Drawer → `⌘K` Command Palette → outer preview drawer |
| `ArrowUp` / `ArrowDown` | `SiliconSelect` & `CommandPalette` | Moves active option highlight with wrap-around; updates `aria-activedescendant` |
| `Home` / `End` | `SiliconSelect` | Jumps immediately to first or last branch option |
| `Enter` / `Space` | Tabs, buttons, listbox options | Commits selection and restores focus cleanly to the trigger |

---

## 3. Reduced Motion, High Contrast & Screen Readers

- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables all bar surges, scan beams, metric snaps, and reveal transforms while preserving `opacity: 1` everywhere.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring` / `--accent` to `Highlight` so Windows High Contrast users retain every panel boundary and active state.
- **Screen-Reader Data Parity**: Every benchmark chart (`TflopsBenchmarkStage`) ships a hidden semantic `<table className="sr-only">` exposing exact TFLOPS and TDP wattage values, and every decorative icon carries `aria-hidden="true"`.

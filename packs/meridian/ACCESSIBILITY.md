# ACCESSIBILITY.md — Meridian — Enterprise Ops WCAG 2.2 AA Compliance Spec (v2.2.0)

Mission-critical operations consoles are used across 12-hour shifts in dim NOC rooms and bright field environments by operators relying on keyboards, screen readers, high-contrast modes, and reduced-motion preferences. Every Meridian component targets **WCAG 2.2 Level AA** minimum, with primary reading surfaces exceeding **Level AAA**.

---

## 1. Verified WCAG 2.2 Contrast Audit Matrix

| Mode | Foreground | Background | Role | Measured Ratio | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Dark** | `#eef2f6` (`--foreground`) | `#0b0d10` (`--background`) | Primary headlines & prose on ground | `17.30:1` | **AAA Pass** |
| **Dark** | `#eef2f6` (`--foreground`) | `#13171d` (`--surface`) | Table text & panel headers | `15.98:1` | **AAA Pass** |
| **Dark** | `#eef2f6` (`--foreground`) | `#1a2029` (`--popover`) | Command palette & active rows | `14.55:1` | **AAA Pass** |
| **Dark** | `#8b95a5` (`--muted-foreground`) | `#0b0d10` (`--background`) | Secondary metadata & eyebrows | `6.43:1` | **AA Pass** |
| **Dark** | `#8b95a5` (`--muted-foreground`) | `#13171d` (`--surface`) | Table timestamps & chart axis | `5.94:1` | **AA Pass** |
| **Dark** | `#0b0d10` (`--primary-foreground`) | `#f5b700` (`--primary`) | Primary Signal Amber CTA button | `10.80:1` | **AAA Pass** |
| **Dark** | `#f5b700` (`--mr-amber`) | `#13171d` (`--surface`) | Amber KPI stats & SEV-2 labels | `9.98:1` | **AAA Pass** |
| **Dark** | `#4da6ff` (`--highlight`) | `#13171d` (`--surface`) | Active links, SEV-3 & focus edges | `7.03:1` | **AAA Pass** |
| **Dark** | `#ef4444` (`--destructive`) | `#13171d` (`--surface`) | SEV-1 incident text & error labels | `4.78:1` | **AA Pass** |
| **Dark** | `#0b0d10` (`--destructive-foreground`) | `#ef4444` (`--destructive`) | Filled destructive action button | `5.17:1` | **AA Pass** |
| **Dark** | `#22c55e` (`--success`) | `#13171d` (`--surface`) | Nominal operational status text | `7.89:1` | **AAA Pass** |
| **Light** | `#0f1419` (`--foreground`) | `#f4f6f8` (`--background`) | Primary prose on daylight canvas | `17.09:1` | **AAA Pass** |
| **Light** | `#0f1419` (`--foreground`) | `#ffffff` (`--surface`) | Panel copy & table values | `18.51:1` | **AAA Pass** |
| **Light** | `#4b5563` (`--muted-foreground`) | `#ffffff` (`--surface`) | Metadata & eyebrows on cards | `7.56:1` | **AAA Pass** |
| **Light** | `#ffffff` (`--primary-foreground`) | `#b45309` (`--primary`) | Light-mode amber-ochre CTA | `5.02:1` | **AA Pass** |
| **Light** | `#b45309` (`--primary`) | `#f4f6f8` (`--background`) | Light-mode amber text readout | `4.64:1` | **AA Pass** |
| **Light** | `#0369a1` (`--highlight`) | `#f4f6f8` (`--background`) | Light-mode telemetry blue link | `5.48:1` | **AA Pass** |
| **Light** | `#ffffff` (`--destructive-foreground`) | `#b91c1c` (`--destructive`) | Light-mode crimson alert button | `6.47:1` | **AA Pass** |
| **Light** | `#15803d` (`--success`) | `#ffffff` (`--surface`) | Light-mode nominal status text | `5.02:1` | **AA Pass** |

---

## 2. Complete Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Any page | Reveals `<a href="#main-content">Skip to content</a>` fixed top-left in Signal Amber (`var(--primary)`) with `2px` focus outline |
| `Cmd+K` / `Ctrl+K` | Global console | Opens `<CommandPalette>` and immediately moves focus into the search input |
| `ArrowDown` / `ArrowUp` | `<CommandPalette>` | Steps active highlight through filtered commands; wraps cleanly or clamps safely within bounds |
| `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` | `<OntologyGraphPanel>` | Cycles focus and selection across topology nodes, updating the live inspection readout |
| `Enter` / `Space` | Buttons, rows, graph nodes, palette items | Executes action, toggles expandable incident trace, selects node, or triggers command |
| `Escape` (Nested) | Palette over mobile drawer / modal over detail view | Calls `e.stopPropagation()` so **only** the topmost open overlay closes; underlying drawers remain open |
| `Tab` / `Shift+Tab` | Open mobile drawer or modal (`aria-modal="true"`) | Cycles strictly within focusable controls inside the dialog; closing restores focus to the originating trigger button |

---

## 3. Skip Link, Landmarks & ARIA Semantics

- **Skip Link**: Mandatory on EVERY page (landing, docs, auth, and console) pointing to `<main id="main-content">`.
- **Landmarks**: Use semantic `<header>`, `<nav aria-label="...">`, `<aside>`, `<main id="main-content">`, and `<footer>`. Never duplicate `<main>`.
- **Active State**: Navigation links mark the active section with `aria-current="page"`; severity filter buttons and toggle controls expose `aria-pressed="true" | "false"`.
- **Expandable Rows**: Incident trace accordions expose `aria-expanded` on the row toggle button and `aria-controls` pointing to the trace region ID.
- **Live Announcements**: Copy confirmations, saved settings, and incident acknowledgments announce via `role="status" aria-live="polite"`; critical API outages use `role="alert"`.

---

## 4. Focus Rings & Target Sizing

- **Universal Focus Ring**: `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` renders high-contrast Ice Telemetry Blue (`#4da6ff` dark, `#0369a1` light) across every interactive element—never remove outlines without an equivalent high-contrast replacement.
- **Touch & Pointer Targets**: Primary CTAs and form inputs enforce `40px`–`44px` height; compact dense toolbar buttons keep minimum `28px × 28px` hitboxes separated by `>= 8px` gaps (`WCAG 2.2 Target Size Minimum 2.5.8`).

---

## 5. Forced Colors & High-Contrast Support

`tokens.css` includes `@media (forced-colors: active)` mapping `--border`, `--input`, and `--mr-border-strong` to `CanvasText` and `--focus-ring`, `--ring`, `--primary`, and `--accent` to `Highlight`. Status badges always pair color with an explicit uppercase text label (`SEV-1`, `SEV-2`, `SEV-3`, `NOMINAL`, `DEGRADED`, `OFFLINE`) so zero operational status relies on hue alone.

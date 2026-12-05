# ACCESSIBILITY.md — Harbor — Container Platform (v2.2.0)

Harbor enforces **WCAG 2.2 AA** compliance out of the box across both Light (`#faf9f7`) and Dark (`#0d1117`) modes, keyboard-first developer workflows, screen-reader live regions, reduced-motion preferences, and Windows Forced Colors mode.

---

## 1. Verified Contrast Audit

Every foreground/background combination in `tokens.css` was mathematically audited against WCAG 2.2 relative luminance ratios (`>= 4.5:1` for normal text, `>= 3.0:1` for large text and UI boundaries):

| Mode | Foreground | Background | Ratio | Requirement | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Light | `#141923` (`--foreground`) | `#faf9f7` (`--background`) | `16.73:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#141923` (`--foreground`) | `#ffffff` (`--surface`) | `17.60:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#3c4454` (`--hb-ink-secondary`) | `#faf9f7` (`--background`) | `9.30:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#525b6c` (`--muted-foreground`) | `#faf9f7` (`--background`) | `6.50:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#ffffff` (`--primary-foreground`) | `#1d63ed` (`--primary`) | `5.17:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#1d63ed` (`--primary`) | `#faf9f7` (`--background`) | `4.92:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#ffffff` (`--hb-blue-ink`) | `#144fc4` (`--hb-blue-deep`) | `7.13:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#faf9f7` (`--hb-ink-inverse`) | `#141923` (`--hb-charcoal`) | `16.73:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#93c5fd` (`--hb-blue-light`) | `#141923` (`--hb-charcoal`) | `9.76:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#047857` (`--success`) | `#ffffff` (`--surface`) | `5.48:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#b45309` (`--warning`) | `#ffffff` (`--surface`) | `5.02:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#be123c` (`--destructive`) | `#ffffff` (`--surface`) | `6.29:1` | `>= 4.5:1` | PASS (AA) |
| Dark | `#f1f5f9` (`--foreground`) | `#0d1117` (`--background`) | `17.27:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#f1f5f9` (`--foreground`) | `#151b24` (`--surface`) | `15.79:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#94a3b8` (`--muted-foreground`) | `#151b24` (`--surface`) | `6.75:1` | `>= 4.5:1` | PASS (AA) |
| Dark | `#0d1117` (`--primary-foreground`) | `#3b82f6` (`--primary`) | `5.15:1` | `>= 4.5:1` | PASS (AA) |
| Dark | `#3b82f6` (`--primary`) | `#151b24` (`--surface`) | `4.70:1` | `>= 4.5:1` | PASS (AA) |
| Dark | `#0d1117` (`--destructive-foreground`) | `#fb7185` (`--destructive`) | `7.03:1` | `>= 4.5:1` | PASS (AAA) |

---

## 2. Skip Link, Landmarks & Heading Hierarchy

- **Mandatory Skip Link**: Every layout (`ContainerHubShell.tsx` and standalone marketing pages) renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element inside the page, targeting `<main id="main-content" tabIndex={-1}>`.
- **Landmark Structure**: Exactly one `<header>`, one `<nav aria-label="Primary runtime navigation">`, one `<main id="main-content">`, optional `<aside aria-label="...">` for inspectors, and one `<footer>`.
- **Single `<h1>` Rule**: Exactly one `<h1>` per route with sequential `<h2>` → `<h3>` nesting and zero skipped heading levels.

---

## 3. Keyboard Navigation Map & Nested Escape

| Shortcut / Key | Target Component | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | All interactive controls | Deterministic visual DOM focus order with `2px solid var(--focus-ring)` (`outline-offset: 2px`) |
| `Cmd+K` / `Ctrl+K` | `CommandPalette` | Opens global container runtime command launcher and focuses search input |
| `ArrowUp` / `ArrowDown` | `CommandPalette` | Moves highlighted option within `role="listbox"`, updates `aria-selected` |
| `Enter` | `CommandPalette`, buttons, rows | Executes active command or opens selected layer/container inspector |
| `Escape` (Nested) | `CommandPalette` | **First press** clears non-empty search query (`e.stopPropagation()`); **second press** closes dialog and restores focus to trigger |
| `Escape` | Layer drawer, Log drawer, Mobile nav | Closes active overlay (`e.stopPropagation()`), preventing accidental closure of outer drawers, and restores focus to opener |
| `Space` / `Enter` | OS / Arch tabs, Image tag tabs | Switches active `role="tab"` (`aria-selected="true"`) without scrolling the page |

---

## 4. Non-Color Signifiers, Live Regions & Forced Colors

- **Never Color Alone**: Every `<StatusBadge />` combines a distinct `@phosphor-icons/react` shape (`CheckCircle`, `Warning`, `XCircle`, `Pause`, `CircleDashed`, or pulsing live indicator) plus explicit status text (`Running`, `Healthy`, `Building`, `Paused`, `Degraded`, `Exited`).
- **Polite Live Announcements**: Copying CLI commands (`harbor pull ...`), copying SHA256 digests, starting/stopping Compose services, or saving settings updates an `aria-live="polite"` status region so assistive tech hears immediate confirmation (`Copied digest sha256:9f4b...` or `Restarted service api-gateway`).
- **Touch Target Discipline**: All primary buttons, outline buttons, and tab groups maintain `>= 36px` height (`>= 44px` on mobile touch viewports via padding).
- **Reduced Motion & Forced Colors**:
  - `@media (prefers-reduced-motion: reduce)` immediately disables all transforms, reveals, and pulses.
  - `@media (forced-colors: active)` remaps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--primary`, `--accent`, and `--highlight` to `Highlight` so focus outlines and borders stay crisp in High Contrast themes.

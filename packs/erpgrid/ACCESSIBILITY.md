# Erpgrid — Enterprise Suite — Accessibility Specification (WCAG 2.2 AA)

## 1. Contrast Compliance Audit

Every foreground/background pair across Warm Neutral Light (default) and Dark Charcoal modes clears **WCAG 2.2 AA** (`>= 4.5:1` normal text, `>= 3:1` large text & UI controls):

| Mode | Foreground | Background | Measured Ratio | Requirement | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Light | `#1a1918` (`--foreground`) | `#f8f7f5` (`--background`) | `16.40:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#1a1918` (`--foreground`) | `#ffffff` (`--surface`) | `17.56:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#57534e` (`--muted-foreground`) | `#f8f7f5` (`--background`) | `7.13:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#57534e` (`--muted-foreground`) | `#ffffff` (`--surface`) | `7.63:1` | `>= 4.5:1` | PASS (AAA) |
| Light | `#ffffff` (`--primary-foreground`) | `#0a6ed1` (`--primary`) | `5.04:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#0a6ed1` (`--accent`) | `#f8f7f5` (`--background`) | `4.71:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#ffffff` | `#c73828` (`--destructive`) | `5.22:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#157347` (`--success`) | `#ffffff` (`--surface`) | `5.87:1` | `>= 4.5:1` | PASS (AA) |
| Light | `#9a5b00` (`--warning`) | `#ffffff` (`--surface`) | `5.43:1` | `>= 4.5:1` | PASS (AA) |
| Dark | `#f4f3f1` (`--foreground`) | `#121211` (`--background`) | `16.90:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#a8a29e` (`--muted-foreground`) | `#1c1b1a` (`--surface`) | `6.82:1` | `>= 4.5:1` | PASS (AA+) |
| Dark | `#121211` (`--primary-foreground`) | `#60a5fa` (`--primary`) | `7.37:1` | `>= 4.5:1` | PASS (AAA) |
| Dark | `#f87171` (`--destructive`) | `#1c1b1a` (`--surface`) | `6.22:1` | `>= 4.5:1` | PASS (AA) |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Navigates sequentially starting at the Skip Link (`#main-content`) through header controls, ledger filters, and row action buttons. |
| `Cmd+K` / `Ctrl+K` | Global | Opens the Enterprise Command Palette (`role="dialog" aria-modal="true"`) and focuses the search field. |
| `ArrowUp` / `ArrowDown` | Command Palette & Custom Entity Select | Moves active selection with wrap-around and updates `aria-activedescendant`. |
| `Home` / `End` | Custom Entity Select (`ErpgridSelect`) | Jumps directly to the first or last legal entity option. |
| `Enter` / `Space` | Custom Select / PO Actions / Tree Nodes | Commits selection, approves/holds POs, or toggles subsidiary tree branches. |
| `Escape` (Capture Phase) | Custom Entity Select | Closes ONLY the open listbox first (`stopPropagation` + `stopImmediatePropagation`) and returns focus to the trigger button. |
| `Escape` (Nested) | Command Palette | First press clears active query if non-empty; second press closes modal and restores prior focus. |
| `Escape` | Audit Trail Drawer / Create PO Modal | Closes active sheet and returns keyboard focus to its triggering button. |

---

## 3. Skip Link, Focus Rings & Semantic Tables

- **Skip Link**: Render `<a href="#main-content" className="ep-skip-link">Skip to content</a>` at the top of every shell pointing to `<main id="main-content">`.
- **Focus Ring**: `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`#0a6ed1` light / `#60a5fa` dark) with `2px` offset.
- **Accessible Tables**: Use real `<table>`, `<thead>`, `<th scope="col">`, and `<tbody aria-live="polite">` announcements when approving or holding purchase orders.

---

## 4. Reduced Motion & Forced Colors

- `@media (prefers-reduced-motion: reduce)` collapses all animations and transitions to `0.01ms` and pauses `.ep-live-dot`.
- `@media (forced-colors: active)` applies explicit `1px solid CanvasText` frames and `2px solid Highlight` focus outlines.

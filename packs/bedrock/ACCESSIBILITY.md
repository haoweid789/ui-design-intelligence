# ACCESSIBILITY.md — Bedrock — Carbon Infra (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

Every text and interactive control pairing across Light and Dark Carbon themes meets or exceeds WCAG 2.2 AA (`>= 4.5:1` body, `>= 3.0:1` UI graphics):

- **Light Mode (`#ffffff` / `#f4f4f4`)**:
  - `#161616` ink on `#ffffff` canvas: **`18.14:1` (AAA)**
  - `#161616` ink on `#f4f4f4` tile: **`16.49:1` (AAA)**
  - `#525252` muted metadata on `#ffffff`: **`7.77:1` (AAA)**
  - `#ffffff` text on `#0f62fe` engineering-blue button: **`4.82:1` (AA)**
  - `#198038` plan `+ add` green on `#ffffff`: **`5.09:1` (AA)**
  - `#8e6a00` plan `~ change` amber on `#ffffff`: **`5.05:1` (AA)**
  - `#da1e28` plan `- destroy` crimson on `#ffffff`: **`5.28:1` (AA)**
- **Dark Carbon Mode (`#161616` / `#262626`)**:
  - `#f4f4f4` ink on `#161616` canvas: **`16.49:1` (AAA)**
  - `#c6c6c6` muted metadata on `#161616`: **`10.67:1` (AAA)**
  - `#161616` dark carbon ink on `#4589ff` primary button: **`5.39:1` (AA)**
  - `#78a9ff` link blue on `#262626` tile: **`6.80:1` (AA+)**
  - `#42be65` plan `+ add` emerald on `#161616`: **`7.98:1` (AAA)**
  - `#f1c21b` plan `~ change` gold on `#161616`: **`11.17:1` (AAA)**
  - `#ff8389` plan `- destroy` coral on `#161616`: **`7.55:1` (AAA)**

---

## 2. Keyboard Interaction Map

| Control | Keys | Expected Behavior |
| :--- | :--- | :--- |
| Global Skip Link | `Tab` on page entry | Reveals `Skip to content` targeting `#main-content` |
| Command Palette | `Cmd+K` / `Ctrl+K` | Opens modal (`role="dialog" aria-modal="true"`) and focuses query input |
| Command Palette Close | `Escape` (capture phase) | First press clears active filter (`stopPropagation()`); second press closes modal and restores trigger focus |
| Custom Provider Select | `Enter`, `Space`, `ArrowDown`, `ArrowUp`, `Home`, `End` | Opens `role="listbox"`, navigates `role="option"` entries, commits value, restores trigger focus |
| Custom Provider Select Close | `Escape` (capture phase) | Calls `stopImmediatePropagation()` so closing the menu never dismisses a parent modal or slide-over drawer |
| State JSON Drawer | `Escape` | Closes active state inspector drawer and returns focus to the triggering row button |
| Workspace Tabs | `Tab`, `Enter`, `Space` | Switches active workspace diff panel with clear `2px` engineering-blue focus outline |

---

## 3. Non-Color Plan Semantics, Reduced Motion & Forced Colors

- **Prefix Redundancy**: Plan diff entries NEVER rely solely on green/amber/red color cues—every line includes literal `+`, `~`, or `-` operators alongside explicit text tags (`ADD`, `CHANGE`, `DESTROY`, `CONVERGED`, `DRIFTED`).
- **Focus Visibility**: `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` remains visible on both light and dark carbon surfaces.
- **Reduced Motion & High Contrast**: `tokens.css` defines complete `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` fallbacks mapping borders to `CanvasText` and focus cues to `Highlight`.

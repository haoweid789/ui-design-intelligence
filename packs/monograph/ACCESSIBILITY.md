# ACCESSIBILITY.md — Monograph — Plain-Text DB (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

All primary foreground/background pairs exceed WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3.0:1` UI components):

- **Light Mode**:
  - `#111111` ink on `#ffffff` canvas: **`18.88:1` (AAA)**
  - `#111111` ink on `#f5f5f4` surface: **`17.34:1` (AAA)**
  - `#52524e` muted metadata on `#ffffff` canvas: **`7.77:1` (AAA)**
  - `#ffffff` label on `#c2410c` burnt-orange primary button: **`5.18:1` (AA)**
  - `#0b5cad` link blue on `#ffffff` canvas: **`6.65:1` (AA+)**
  - `#15692b` success green on `#ffffff` canvas: **`6.78:1` (AA+)**
  - `#111111` ink on `#facc15` announcement strip: **`13.52:1` (AAA)**
- **Dark Mode**:
  - `#f0f0ee` ink on `#101010` canvas: **`16.76:1` (AAA)**
  - `#a3a39e` muted metadata on `#101010` canvas: **`7.46:1` (AAA)**
  - `#101010` ink on `#fb923c` warm-orange primary button: **`8.88:1` (AAA)**
  - `#60a5fa` link blue on `#101010` canvas: **`7.61:1` (AAA)**
  - `#4ade80` success emerald on `#101010` canvas: **`11.46:1` (AAA)**

---

## 2. Keyboard Interaction Map

| Control | Keys | Expected Behavior |
| :--- | :--- | :--- |
| Global Skip Link | `Tab` on initial load | Reveals `Skip to content` button targeting `#main-content` |
| Command Palette | `Cmd+K` / `Ctrl+K` | Opens modal (`role="dialog" aria-modal="true"`) and focuses search input |
| Command Palette Close | `Escape` (capture phase) | First press clears active query (`stopPropagation()`); second press closes dialog and restores prior trigger focus |
| Custom Select Dropdown | `Enter`, `Space`, `ArrowDown`, `ArrowUp`, `Home`, `End` | Opens listbox (`role="listbox"`), navigates options (`role="option"`), commits selection, and restores trigger focus |
| Custom Select Close | `Escape` (capture phase) | Calls `stopImmediatePropagation()` so closing an open dropdown never closes a parent modal or slide-over drawer |
| ASCII Topology Nodes | `Tab`, `Enter`, `Space` | Selects primary, router, or replica node and announces updated telemetry via live region |
| Tab Strips | `ArrowLeft` / `ArrowRight` / `Enter` | Switches active schema branch or pricing tab with visible `2px` burnt-orange focus ring |

---

## 3. Focus Rings, Landmarks & Screen-Reader Semantics

- **Focus Indicators**: Every interactive element inherits `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#c2410c` light / `#fb923c` dark) — never stripped with `outline: none` without a higher-contrast replacement.
- **ASCII Diagram Semantics**: Unicode box-drawing characters are marked `aria-hidden="true"` inside `<pre>` while adjacent interactive buttons and an `sr-only` topology summary convey cluster hierarchy cleanly to assistive technology.
- **DDL Diff Accessibility**: Never rely solely on green/red tinting for `+` / `-` lines; every line includes literal `+` / `-` / ` ` text prefixes and semantic status labels (`SAFE`, `BLOCKED`, `MERGED`).
- **Reduced Motion & Forced Colors**: `tokens.css` includes complete `@media (prefers-reduced-motion: reduce)` and `@media (forced-colors: active)` overrides mapping borders to `CanvasText` and focus rings to `Highlight`.

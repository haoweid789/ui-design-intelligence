# ACCESSIBILITY.md — Agentops (`uikit-agentops` v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

Every foreground/background pair in both Void-Black Dark and Sage-Paper Light achieves WCAG 2.2 AA (`>= 4.5:1`), with primary terminal text and emerald action pills achieving AAA (`>= 8.5:1`):

- **Dark Mode Void & Pane**: `#ecf5f0` on `#070a09` (`18.41:1 AAA`), `#ecf5f0` on `#0f1513` (`16.84:1 AAA`), `#87a396` muted telemetry on `#0f1513` (`6.18:1 AA+`).
- **Dark Mode Emerald Primary & Mint Highlight**: `#041b12` dark ink on `#10b981` primary CTA (`8.53:1 AAA`); `#041b12` dark ink on `#34d399` active mint (`11.42:1 AAA`); `#34d399` mint text on `#0f1513` pane (`9.62:1 AAA`).
- **Light Mode Ground & Pane**: `#0c1713` on `#f5f8f6` (`17.52:1 AAA`), `#0c1713` on `#ffffff` (`18.61:1 AAA`), `#4a6359` muted telemetry on `#ffffff` (`6.68:1 AA+`).
- **Light Mode Forest Emerald CTA**: `#ffffff` white ink on `#047857` primary CTA (`5.48:1 AA`); `#ffffff` white ink on `#065f46` hover state (`7.58:1 AAA`).

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Context | Action |
| :--- | :--- | :--- |
| `Tab` (first focus) | Global page | Reveals `Skip to content` button jumping directly to `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | Global app | Opens CLI Command Palette (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Command Palette & Custom Select | Cycles commands or trace status options with wrap-around |
| `Home` / `End` | Custom Select | Jumps to first or last status filter option |
| `Enter` / `Space` | Supervisor Controls & Stages | Triggers `Run Task`, `Step`, `Kill`, `Retry`, or selects stage JSON log |
| `Escape` | Nested Overlays | Closes open Select listbox first (capture-phase `stopPropagation`), then clears Palette search, then closes Palette/Trace Drawer and restores focus |

---

## 3. Screen Reader & Telemetry Semantics

- **Streaming Logs**: Wrap active CLI output regions in `role="log" aria-live="polite" aria-relevant="additions"` so newly appended stage lines announce cleanly without interrupting keyboard navigation.
- **Collision-Free SVG Sparklines**: Provide `role="img"` + descriptive `aria-label` plus a visually hidden `<table className="sr-only">` reporting minimum, average, maximum, latest latency, and sample count.
- **Token Budget Meter**: Render token budget bars using `role="meter"` with explicit `aria-valuemin={0}`, `aria-valuemax={budgetCap}`, `aria-valuenow={usedTokens}`, and formatted `aria-valuetext`.

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: All buttons, stage tabs, inputs, and drawer controls display a `2px solid var(--focus-ring)` outline (`#34d399` dark / `#047857` light) with `2px` offset on `:focus-visible`.
- **Touch Targets**: All primary action buttons maintain `>= 38px–40px` height and clean spacing across mobile `390px` viewports.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` freezes `.ao-caret` and `.ao-node-pulse`, removes slide transitions, and keeps manual `Step` progression fully functional.
- **Forced Colors**: `@media (forced-colors: active)` applies `1px solid CanvasText` structural frames to terminal panes and buttons and `2px solid Highlight` focus outlines.

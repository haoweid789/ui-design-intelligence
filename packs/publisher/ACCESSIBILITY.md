# ACCESSIBILITY.md — Publisher — Independent Press

## 1. WCAG 2.2 AA / AAA Contrast Audit

Every text and interactive pairing in Light and Dark studio modes meets or exceeds WCAG 2.2 AA (`>= 4.5:1` body text, `>= 3.0:1` large display and UI controls):

| Surface / Control Pair | Light Mode Hex | Light Ratio | Dark Mode Hex | Dark Ratio | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Ink on Canvas | `#15171a` / `#ffffff` | **18.0:1** | `#f4f6f8` / `#111316` | **17.4:1** | AAA |
| Primary Ink on Surface | `#15171a` / `#f3f5f8` | **16.5:1** | `#f4f6f8` / `#1a1d22` | **15.5:1** | AAA |
| Secondary Body on Canvas | `#333b46` / `#ffffff` | **11.4:1** | `#d4dae3` / `#111316` | **13.3:1** | AAA |
| Muted Metadata on Surface | `#525d6b` / `#f3f5f8` | **6.0:1** | `#9ca6b4` / `#1a1d22` | **6.8:1** | AA+ |
| Primary 6px Button | `#ffffff` / `#15171a` | **18.0:1** | `#111316` / `#f4f6f8` | **17.4:1** | AAA |
| Growth Badge (Solid) | `#ffffff` / `#15803d` | **5.14:1** | `#111316` / `#30cf43` | **9.6:1** | AA / AAA |
| Growth Badge (Soft Pill) | `#14532d` / `#dcfce7` | **8.7:1** | `#4ade80` / `#18291e` | **8.4:1** | AAA |
| Dark-Band Closer CTA | `#15171a` / `#30cf43` | **9.0:1** | `#111316` / `#30cf43` | **9.6:1** | AAA |
| Destructive Alert Text | `#be123c` / `#ffe4e6` | **5.08:1** | `#fb7185` / `#2c161b` | **6.2:1** | AA |

---

## 2. Keyboard Navigation & Nested Escape Contract

| Interaction | Expected Keyboard Behavior |
| :--- | :--- |
| **Skip Navigation** | First `Tab` reveals `Skip to content` targeting `#main-content`. |
| **Command Palette** | `Cmd/Ctrl+K` opens `[role="dialog"][aria-modal="true"]`, moves focus to search input, `ArrowUp`/`ArrowDown` cycle options, `Enter` executes. First `Escape` clears a non-empty query; second `Escape` closes palette and restores prior focus. |
| **Custom Select (`PublisherSelect`)** | `ArrowDown`/`ArrowUp`/`Home`/`End` open and move option focus, `Enter`/`Space` commits. Capture-phase `Escape` closes the dropdown and stops propagation before closing a parent drawer or modal. |
| **Slide-Over Member Drawer** | `Escape` closes the drawer cleanly and returns focus to the triggering subscriber row without bubbling to an outer shell drawer. |
| **Sliders & Segmented Toggles** | Native `<input type="range">` paired with `<label htmlFor>` and live numeric readout; toggles expose `aria-pressed`. |

---

## 3. Focus Rings, Reduced Motion & Forced Colors

- **Focus Visible**: `2px solid var(--focus-ring)` (`#15803d` light / `#30cf43` dark) with `2px` offset ensures unmistakably crisp focus on white, cool slate, and obsidian surfaces.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables band rises, hover lifts, drawer slides, and live signal pulses while keeping all content immediately readable (`opacity: 1`).
- **Windows High Contrast / Forced Colors**: `@media (forced-colors: active)` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--primary`, `--accent`, and `--highlight` to `Highlight`.

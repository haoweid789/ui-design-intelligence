# ACCESSIBILITY.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. WCAG 2.2 AA / AAA Contrast Verification

| Foreground | Background | Ratio | Compliance | Context |
| :--- | :--- | :--- | :--- | :--- |
| `#f2f5ff` (Ice Chrome) | `#151724` (Carbon Halftone) | **15.8:1** | AAA | Dark mode headlines & body |
| `#f2f5ff` (Ice Chrome) | `#23283d` (Bevel Plate) | **13.1:1** | AAA | Cartridge cards & panels |
| `#9ba7d4` (Muted Periwinkle) | `#151724` (Carbon Halftone) | **7.4:1** | AAA | Metadata, serials, timestamps |
| `#120d00` (Deep Espresso Ink) | `#f59e0b` (Amber LED CTA) | **9.9:1** | AAA | Dark mode primary amber switches |
| `#0f1120` (Carbon Ink) | `#818cf8` (Periwinkle Badge) | **6.6:1** | AA+ | Highlighted genre badges |
| `#38bdf8` (Circuit Cyan) | `#151724` (Carbon Halftone) | **8.7:1** | AAA | Technical bus & FPS readouts |
| `#34d399` (Save Emerald) | `#151724` (Carbon Halftone) | **9.2:1** | AAA | Saved memory-card status |
| `#151724` (Carbon Ink) | `#dce1f2` (Chrome Light) | **13.6:1** | AAA | Light mode primary text |
| `#ffffff` (White Ink) | `#b45309` (Light Amber CTA) | **5.02:1** | AA | Light mode primary buttons |

---

## 2. Keyboard Navigation Map

| Interaction | Keys | Required Behavior |
| :--- | :--- | :--- |
| **Skip Navigation** | `Tab` on page entry | Reveals `.c1-skip-link` jumping straight to `<main id="main-content">` |
| **Command Palette** | `Cmd+K` / `Ctrl+K` | Opens modal (`role="dialog" aria-modal="true"`), focuses input immediately |
| **Nested Escape** | `Escape` | Closes open custom `Select` listbox first (capture-phase `stopPropagation`), then clears search text, then closes drawer/palette and restores focus |
| **Custom Select** | `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Space` | Full ARIA `role="listbox"` / `role="option"` selection with `aria-activedescendant` |
| **Memory Card Slots** | `Tab`, `Enter`, `Space` | `aria-pressed` on `Save to Memory Card` switches; announces updated block count via `aria-live="polite"` |

---

## 3. Focus Rings, Reduced Motion & Forced Colors

- **Focus Rings**: Every focusable switch, cartridge tile, tab, and input renders a crisp `2px solid var(--focus-ring)` outline with `2px` offset (`:focus-visible`).
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Halts LED blink cycles, circuit trace dashes, marquee scrolls, and button press shifts while keeping every HUD readout visible.
- **Forced Colors (`@media (forced-colors: active)`)**: Replaces decorative bevel shadows with crisp `1px solid CanvasText` structural frames and `Highlight` focus outlines.

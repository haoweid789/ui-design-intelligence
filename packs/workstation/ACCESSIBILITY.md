# ACCESSIBILITY.md — Workstation WCAG 2.2 AA Verification Spec (v2.2.0)

## 1. Verified Contrast Matrix

All color pairs meet or exceed WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` large text & UI components):

- **Light Canvas + Primary Ink**: `#ffffff` / `#10141a` -> **18.6:1 (AAA)**
- **Light Surface Card + Muted Ink**: `#f4f6f9` / `#4a5568` -> **6.9:1 (AA)**
- **Light Signal CTA**: `#0064e0` / `#ffffff` -> **5.39:1 (AA)**
- **Light Binary Dark Band**: `#0f172a` / `#f2f5fa` -> **16.5:1 (AAA)**
- **Dark Canvas + Primary Ink**: `#0b0e14` / `#f2f5fa` -> **17.7:1 (AAA)**
- **Dark Surface Card + Muted Ink**: `#151a24` / `#9aa7bc` -> **6.6:1 (AA)**
- **Dark Signal CTA**: `#2563eb` / `#ffffff` -> **5.17:1 (AA)**
- **Dark Chevron & Focus Ring**: `#60a5fa` on `#0b0e14` -> **7.6:1 (AAA)**

## 2. Keyboard Navigation Map

| Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves visible `2px solid var(--ring)` focus outline sequentially; first stop is **Skip to content** |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes the `role="dialog" aria-modal="true"` Quick Command Palette |
| `ArrowUp` / `ArrowDown` | Custom Select & Palette | Cycles active option with wrap-around |
| `Home` / `End` | Custom Select | Jumps directly to first or last option |
| `Enter` / `Space` | Custom Select, Tier Buttons | Commits selection and restores focus to trigger |
| `Escape` | Nested Priority | Capture-phase closes open **Select** first -> then **Command Palette** -> then **Spec Drawer** -> finally outer preview drawer |

## 3. Screen Reader & Landmark Structure

- Single `<main id="ws-main-content">` paired with a visible-on-focus skip link.
- Configurator groups wrapped in `<fieldset>` + `<legend>` with `aria-pressed` on selectable silicon/memory/storage/display tier buttons.
- Live status announcements (`aria-live="polite"`) for added fleet orders, saved preferences, and clipboard copies.
- Hero studio `<img>` always carries a descriptive `alt` attribute describing the hardware rig; decorative icons carry `aria-hidden="true"`.

## 4. Motion & Forced-Colors Support

- `@media (prefers-reduced-motion: reduce)` collapses all transitions and keyframes to `0.01ms` and reveals every `.ws-reveal` node immediately.
- `@media (forced-colors: active)` applies explicit `1px solid CanvasText` boundaries to `.ws-device-card` and `.ws-studio-dark` and `2px solid Highlight` focus outlines.

# ACCESSIBILITY.md — Slidecraft — AI Decks (v2.2.0)

Slidecraft targets **WCAG 2.2 AA** compliance across both Twilight Dark and Sky-Paper Light modes, with AAA body contrast on primary deck canvases.

---

## 1. Verified Contrast Audit

- **Dark Mode Primary Text**: `#f5f7ff` on `#0c1024` = `17.60:1` (AAA); on `#161c3a` = `15.56:1` (AAA).
- **Dark Mode Muted Text**: `#a9b7d6` on `#161c3a` = `8.27:1` (AAA).
- **Dark Mode Primary Sky CTA**: `#081521` dark midnight ink on `#38bdf8` luminous sky = `8.60:1` (AAA). White text on `#38bdf8` is strictly prohibited.
- **Light Mode Primary Text**: `#11162b` on `#f7f9ff` = `17.00:1` (AAA); on `#ffffff` = `17.90:1` (AAA).
- **Light Mode Primary Sky-Cobalt CTA**: `#ffffff` on `#0369a1` = `5.93:1` (AA).
- **Light Mode Muted Text**: `#4d5878` on `#ffffff` = `7.04:1` (AAA).

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Global | Reveals `"Skip to content"` link jumping focus to `#main-content` |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes the Slidecraft Command Palette (`role="dialog" aria-modal="true"`) |
| `ArrowUp` / `ArrowDown` | Select dropdowns, Command Palette, Slide Outline | Moves active highlight / selection cleanly with loop or bounds |
| `Home` / `End` | Custom Select listbox | Jumps directly to first or last option |
| `Enter` / `Space` | Buttons, Select options, Layout pills | Activates focused control or commits highlighted selection |
| `Escape` | Capture-phase nested layers | Closes open Select listbox first (stopping propagation), then Command Palette or detail drawer, restoring trigger focus |

---

## 3. Focus, ARIA & System Preferences

- **Focus Rings**: Every interactive control renders a `2px solid var(--focus-ring)` outline with `2px` offset on `:focus-visible`.
- **Touch Targets**: Primary pill buttons maintain `>= 38px–44px` height; mobile nav toggle buttons maintain `>= 40px × 40px` tap area.
- **Screen Reader Landmarks**: Single `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>` per page; `aria-current="page"` on active view tabs; `aria-live="polite"` / `role="status"` on settings save and copy-link feedback toasts.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` suppresses all keyframe motion, glide transitions, and sky drift while keeping every slide and section at `opacity: 1`.
- **High Contrast (`forced-colors: active`)**: Remaps `--border`, `--input`, `--focus-ring`, `--accent`, and `--primary` to `CanvasText` and `Highlight` system keywords so active outlines and controls remain unmistakably clear.

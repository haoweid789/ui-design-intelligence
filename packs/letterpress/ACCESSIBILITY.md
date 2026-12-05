# ACCESSIBILITY.md — Letterpress WCAG 2.2 AA Compliance Protocol (v2.2.0)

Letterpress enforces **WCAG 2.2 AA** across both Daylight Rag Paper and Evening Dark Folio modes, with **AAA** contrast achieved on all primary reading surfaces and highlighted text.

---

## 1. Verified Contrast Audit Matrix

| Pairing | Foreground | Background | Ratio | Level |
| :--- | :--- | :--- | :--- | :--- |
| Light primary prose on rag paper | `#1f1d1a` | `#fbf8f1` | **15.85:1** | AAA |
| Light soft prose on white sheet | `#3b3731` | `#ffffff` | **11.81:1** | AAA |
| Light muted caption on rag paper | `#5e5850` | `#fbf8f1` | **6.63:1** | AA |
| Light yellow marker highlight | `#1f1d1a` | `#fde047` | **12.75:1** | AAA |
| Light primary cobalt button | `#ffffff` | `#1d4ed8` | **6.70:1** | AA |
| Light inline cobalt link on paper | `#1d4ed8` | `#fbf8f1` | **6.32:1** | AA |
| Light pastel stocks (Mint/Lilac/Peach/Sky) | `#1f1d1a` | `#f4faf5`..`#f2f7ff` | **>= 15.63:1** | AAA |
| Light verified / warning / destructive | `#ffffff` | `#166534` / `#b45309` / `#b91c1c` | **7.13 / 5.02 / 6.47:1** | AA–AAA |
| Dark primary prose on evening folio | `#f5f1e8` | `#151412` | **16.33:1** | AAA |
| Dark muted caption on evening sheet | `#aba498` | `#201e1b` | **6.73:1** | AA |
| Dark evening plum marker highlight | `#f5f1e8` | `#5b3e82` | **7.58:1** | AAA |
| Dark primary cobalt button | `#151412` | `#60a5fa` | **7.24:1** | AAA |
| Dark inline cobalt link on sheet | `#60a5fa` | `#201e1b` | **6.54:1** | AA |

---

## 2. Keyboard Navigation & Nested Escape Map

| Key / Shortcut | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves focus strictly in visual reading order; first stop is the Skip-to-Content link |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes `CommandPalette` (`role="dialog" aria-modal="true"`) and focuses search input |
| `ArrowUp` / `ArrowDown` | Select & CommandPalette | Steps highlighted option with wrap-around and updates `aria-activedescendant` |
| `Home` / `End` | Custom Select | Jumps directly to first or last option in the listbox |
| `Enter` / `Space` | Buttons & Options | Activates controls or commits highlighted dropdown selection |
| `Escape` (capture phase) | Open Custom Select | Stops propagation cleanly so the dropdown closes **without** closing a parent modal or preview drawer, and returns focus to trigger |
| `Escape` | Open Modal / Palette / Drawer | Closes top-most overlay and restores focus to the invoking trigger element |

---

## 3. Non-Color Cues & Semantic Markup

- **Underlined Links**: Every inline link uses `.lp-inline-link` (`text-decoration: underline`) so link recognition never depends on cobalt color vision.
- **Highlighter Emphasis**: `.lp-mark` increases `font-weight` to `600` alongside its background wash so emphasized clauses remain legible in grayscale, print, and Windows High Contrast mode.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` remaps `--border` to `CanvasText`, `--focus-ring` and `--accent` to `Highlight`, and `--lp-highlight` / `--lp-highlight-ink` to system `Mark` / `MarkText`.
- **Focus Visibility**: Every interactive element exposes a `2px solid var(--focus-ring)` outline with `2px` offset (`:focus-visible`). Never remove focus outlines without supplying an equally prominent visible ring.
- **Landmarks & Skip Link**: Every layout includes `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, and `<footer>`, preceded by `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`.

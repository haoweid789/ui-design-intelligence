# ACCESSIBILITY.md — Dealpulse — Community Deals (WCAG 2.2 AA, v2.2.0)

## 1. Audited Contrast Matrix

| Element | Light Mode Pair | Light Ratio | Dark Mode Pair | Dark Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary feed ink | `#151922` on `#f2f4f7` | `15.6:1` | `#f1f5f9` on `#0d1017` | `17.6:1` | AAA |
| Card title ink | `#151922` on `#ffffff` | `17.4:1` | `#f1f5f9` on `#161b26` | `15.4:1` | AAA |
| Muted MSRP / meta | `#525b6e` on `#ffffff` | `6.8:1` | `#94a3b8` on `#161b26` | `6.8:1` | AA+ |
| Action green CTA | `#ffffff` on `#15803d` | `5.14:1` | `#081a0e` on `#22c55e` | `8.9:1` | AA / AAA |
| Hot crimson signal | `#c81e3f` on `#ffffff` | `5.3:1` | `#fb7185` on `#161b26` | `6.6:1` | AA+ |
| Warm orange signal | `#c2410c` on `#ffffff` | `5.1:1` | `#fb923c` on `#161b26` | `7.9:1` | AA / AAA |
| Cold cobalt signal | `#1d4ed8` on `#ffffff` | `6.7:1` | `#60a5fa` on `#161b26` | `6.9:1` | AA+ |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Begins at Skip Link (`Skip to main content`), traverses vote buttons, voucher copy buttons, and CTAs with `2px` green `--dp-focus-ring` |
| `Cmd+K` / `Ctrl+K` | Global | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and focuses deal search |
| `Enter` / `Space` | Hot/Cold Vote Buttons | Casts `+10°` / `-10°` vote and announces new temperature via polite `aria-live="polite"` status region |
| `ArrowDown` / `ArrowUp` | Select & Command Palette | Moves highlighted item with wrap-around |
| `Home` / `End` | Custom Select | Jumps directly to first or last category option |
| `Escape` (Capture Phase) | Custom Select | Closes open category dropdown FIRST (`stopPropagation` + `stopImmediatePropagation`) without closing host modal or drawer |
| `Escape` (Nested) | Command Palette / Post Modal | Clears search query first; second press closes modal and restores trigger focus |

---

## 3. Screen-Reader & Semantic Landmarks

- Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` targeting `<main id="main-content" tabIndex={-1}>`.
- Give every Hot/Cold vote button explicit `aria-label` (e.g., `Vote hot +10 degrees for Kestrel ANC Studio Headphones, current +412 degrees`).
- Pair struck MSRP values with `<span className="sr-only">Original price</span>` or clear semantic context.
- Every `<Sparkline />` price chart includes an `sr-only` `<table>` listing historical prices.

---

## 4. Forced Colors & Reduced Motion

- `@media (forced-colors: active)` restores visible `1px solid CanvasText` card/button boundaries and `2px solid Highlight` focus outlines.
- `@media (prefers-reduced-motion: reduce)` stops `.dp-hot-pulse` and collapses transitions to `0.01ms`.

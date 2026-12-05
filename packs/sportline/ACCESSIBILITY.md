# ACCESSIBILITY.md — Sportline — Athletic Retail (WCAG 2.2 AA, v2.2.0)

## 1. Audited Contrast Matrix

| Element | Light Mode Pair | Light Ratio | Dark Mode Pair | Dark Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary gallery ink | `#111111` on `#ffffff` | `19.0:1` | `#ffffff` on `#0a0a0a` | `19.7:1` | AAA |
| Concrete plinth text | `#111111` on `#f5f5f5` | `17.4:1` | `#ffffff` on `#161616` | `18.1:1` | AAA |
| Muted SKU / colorway | `#59595e` on `#ffffff` | `7.0:1` | `#a1a1aa` on `#0a0a0a` | `7.8:1` | AAA |
| Stark primary pill CTA | `#ffffff` on `#111111` | `19.0:1` | `#0a0a0a` on `#ffffff` | `19.7:1` | AAA |
| Drop-alert red badge | `#ffffff` on `#dc2626` | `4.83:1` | `#0a0a0a` on `#f87171` | `7.4:1` | AA / AAA |
| In-stock status text | `#047857` on `#ffffff` | `5.48:1` | `#34d399` on `#0a0a0a` | `11.1:1` | AA / AAA |
| Overlaid Hero copy | `#ffffff` on dark scrim (`rgba(10,10,10,0.82)`) | `14.2:1+` | `#ffffff` on dark scrim | `14.2:1+` | AAA |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Starts at Skip Link (`Skip to main content`), traverses nav, size grid tiles, and Bag controls with crisp `2px` `--sp2-focus-ring` |
| `Cmd+K` / `Ctrl+K` | Global | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and focuses drop search |
| `Enter` / `Space` | Size Grid Tile / Add to Bag | Selects `US`/`EU` size (updating `aria-pressed`) or adds item to bag with polite `aria-live` count announcement |
| `ArrowDown` / `ArrowUp` | Select & Command Palette | Moves highlighted option with wrap-around |
| `Home` / `End` | Custom Select | Jumps to first or last sport filter option |
| `Escape` (Capture Phase) | Custom Select | Closes sport dropdown FIRST (`stopPropagation` + `stopImmediatePropagation`) without dismissing host drawer or palette |
| `Escape` (Nested) | Bag Drawer / Command Palette | Clears non-empty search query first; second press closes modal and restores trigger focus |

---

## 3. Screen-Reader & Photography Landmarks

- Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` targeting `<main id="main-content" tabIndex={-1}>`.
- Provide descriptive `alt` text on `/images/hero-runner.webp` describing the white carbon-plated running shoe on its concrete plinth.
- Announce live bag additions (`Added Stride Carbon 01 size US 10 to bag — 2 items, $490`) via `role="status" aria-live="polite"`.
- Disable sold-out size chips semantically (`disabled` + explicit `aria-label="Size US 11.5 — Sold out"`).

---

## 4. Forced Colors & Reduced Motion

- `@media (forced-colors: active)` enforces `1px solid CanvasText` boundaries on plinth cards, size tiles, and pill CTAs plus `2px solid Highlight` focus rings.
- `@media (prefers-reduced-motion: reduce)` collapses transitions and headline slam animations to `0.01ms`.

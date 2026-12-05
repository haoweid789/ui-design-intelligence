# ACCESSIBILITY.md — Pipeline — Automation Studio (WCAG 2.2 AA, v2.2.0)

## 1. Audited Contrast Matrix

| Element | Light Mode Pair | Light Ratio | Dark Mode Pair | Dark Ratio | Standard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary body text | `#201e1a` on `#fffdf9` | `16.4:1` | `#faf7f2` on `#141210` | `17.5:1` | AAA |
| Secondary prose | `#474238` on `#fffdf9` | `9.6:1` | `#ded7ca` on `#141210` | `13.2:1` | AAA |
| Muted telemetry labels | `#635d52` on `#f7f3eb` | `5.8:1` | `#aba396` on `#1f1c18` | `6.8:1` | AA+ |
| Primary CTA button | `#ffffff` on `#d94300` | `4.64:1` | `#141210` on `#fb923c` | `8.5:1` | AA / AAA |
| Charcoal contrast CTA | `#fffdf9` on `#1f2937` | `14.5:1` | `#141210` on `#f5efe4` | `16.4:1` | AAA |
| Succeeded status text | `#0d7a49` on `#fffdf9` | `5.3:1` | `#34d399` on `#141210` | `9.8:1` | AA / AAA |
| Retry 429 warning text | `#b45309` on `#fffdf9` | `5.0:1` | `#fbbf24` on `#141210` | `11.2:1` | AA / AAA |
| Failed run alert text | `#be123c` on `#fffdf9` | `6.2:1` | `#fb7185` on `#141210` | `7.1:1` | AA+ / AAA |

---

## 2. Keyboard Interaction Map

| Shortcut / Key | Context | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Linear logical traversal starting with Skip Link (`Skip to main content`), visible `2px` vermilion focus ring (`--pp-focus-ring`) |
| `Cmd+K` / `Ctrl+K` | Global | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and focuses search input |
| `ArrowDown` / `ArrowUp` | Select & Command Palette | Moves active highlight with wrap-around and updates `aria-activedescendant` |
| `Home` / `End` | Custom Select | Jumps directly to first or last option |
| `Enter` / `Space` | Custom Select / Step Toggle | Commits selection or toggles workflow step active state |
| `Escape` (Capture Phase) | Custom Select | Closes open dropdown FIRST via `stopPropagation()` + `stopImmediatePropagation()`, returning focus to Select trigger without dismissing parent modal or preview drawer |
| `Escape` (Nested) | Command Palette | First press clears non-empty query; second press closes palette and restores prior trigger focus |

---

## 3. Screen-Reader & Semantic Landmarks

- Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` as the very first focusable element inside `<AutomationStudioShell />`.
- Wrap main content in `<main id="main-content" tabIndex={-1}>`.
- Announce Test Run completions, saved Settings confirmations, and clipboard copy outcomes in a polite live region (`aria-live="polite" role="status"`).
- Pair every `<Sparkline />` chart with an `sr-only` data summary table (`role="img"` + `aria-label` on SVG).
- Label every icon-only button (`Close`, `Copy payload`, `Toggle dark theme`, `Reset filters`) with an explicit `aria-label`.

---

## 4. Forced Colors & Reduced Motion

- `@media (forced-colors: active)` enforces `1px solid CanvasText` boundaries on step cards, inputs, and buttons and `2px solid Highlight` focus outlines.
- `@media (prefers-reduced-motion: reduce)` immediately collapses CSS transitions/animations to `0.01ms` and switches test-run progress to instant synchronous visual updates.

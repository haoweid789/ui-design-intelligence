# Mint — Developer Docs — Accessibility Specification (`v2.2.0`)

Mint targets **WCAG 2.2 AA** compliance across every Light drafting sheet and Dark pine-slate documentation screen, with AAA text contrast across primary prose, code slabs, and interactive dark controls.

---

## 1. Verified WCAG 2.2 Contrast Audit Table

Every color pairing below is computed using standard sRGB relative luminance (`(L1 + 0.05) / (L2 + 0.05)`):

| Surface / Component | Mode | Foreground | Background | Ratio | Requirement | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Primary headings & UI labels | Light | `#11181c` | `#ffffff` | **17.93:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Sidebar item ink | Light | `#11181c` | `#f8faf9` | **17.10:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Long-form 68ch reading prose | Light | `#36444a` | `#ffffff` | **10.08:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| TOC links & descriptions | Light | `#5a686e` | `#ffffff` | **5.77:1** | `>= 4.5:1` (AA) | **AA Pass** |
| Sidebar muted links | Light | `#5a686e` | `#f8faf9` | **5.50:1** | `>= 4.5:1` (AA) | **AA Pass** |
| Primary CTA & active rail (bold/UI) | Light | `#ffffff` | `#0d9373` | **3.86:1** | `>= 3.0:1` (UI/Large) | **AA UI/Large** |
| Deep emerald small links & hover CTA | Light | `#0a7a5f` | `#ffffff` | **5.30:1** | `>= 4.5:1` (AA) | **AA Pass** |
| Active rail text & POST badge | Light | `#0a7a5f` | `#e9f7f2` | **4.81:1** | `>= 4.5:1` (AA) | **AA Pass** |
| GET badge & info callout title | Light | `#0369a1` | `#ebf6fe` | **5.41:1** | `>= 4.5:1` (AA) | **AA Pass** |
| PUT badge & warning callout title | Light | `#92400e` | `#fef7e6` | **6.64:1** | `>= 4.5:1` (AA) | **AA Pass** |
| DELETE / REQUIRED badge & error | Light | `#b91c1c` | `#fef0f0` | **5.83:1** | `>= 4.5:1` (AA) | **AA Pass** |
| PATCH badge & webhook tag | Light | `#6d28d9` | `#f5f0ff` | **6.36:1** | `>= 4.5:1` (AA) | **AA Pass** |
| Code slab body text | Light | `#eef5f2` | `#0f1716` | **16.44:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Code slab comments & line numbers | Light | `#9db2aa` | `#0f1716` | **8.13:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Code slab emerald token | Light | `#2dd4a8` | `#0f1716` | **9.61:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark reading prose & headings | Dark | `#eef5f2` | `#0b1110` | **17.22:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark card & sidebar primary ink | Dark | `#eef5f2` | `#121c1a` | **15.73:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark muted TOC & metadata | Dark | `#9db2aa` | `#121c1a` | **7.77:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark primary button (`#061a15` on emerald) | Dark | `#061a15` | `#2dd4a8` | **9.51:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark emerald text on active wash | Dark | `#2dd4a8` | `#0f2923` | **8.15:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark sky GET badge | Dark | `#38bdf8` | `#0c2230` | **7.62:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark amber PUT badge | Dark | `#fbbf24` | `#28200d` | **9.66:1** | `>= 4.5:1` (AA) | **AAA Pass** |
| Dark coral DELETE badge | Dark | `#f87171` | `#2b1416` | **6.25:1** | `>= 4.5:1` (AA) | **AA Pass** |

---

## 2. Keyboard Navigation & Nested Escape Map

| Key Combination | Scope | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves focus strictly in DOM reading order: Skip Link → Topbar → Sidebar → Main Prose → Playground → TOC. |
| `⌘K` / `Ctrl+K` | Global (`DocsPortalShell`) | Prevents default browser search and opens `<CommandPalette />`, focusing the search input immediately. |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` | Cycles through filtered guides, endpoints, SDKs, and actions without wrapping unexpectedly past bounds. |
| `Enter` | `<CommandPalette />` / Tablists / Buttons | Activates the highlighted search item, switches SDK code tab, or executes `Send Request`. |
| `Escape` (Nested Layer 1) | `<CommandPalette />` with non-empty query | Clears the search text and resets highlight index to `0` while keeping the dialog open (`e.stopPropagation()`). |
| `Escape` (Nested Layer 2) | `<CommandPalette />` with empty query | Closes the command palette and restores focus to the page. |
| `Escape` (Portal Layer) | `DocsPortalShell` overlays | Closes version selector popover first; if none is open, dismisses the mobile navigation drawer. |

---

## 3. Skip Link, Landmarks & Focus Rings

- **Universal Skip Link**: Every page renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the very first focusable element inside `DocsPortalShell`, jumping directly to `<main id="main-content">`.
- **Landmark Semantics**: Use distinct `<header>`, `<nav aria-label="Documentation navigation">`, `<main id="main-content">`, and `<aside aria-label="On this page and interactive playground">` landmarks so screen-reader rotor navigation works effortlessly.
- **Visible Focus Outlines**: `:focus-visible` renders a crisp `2px solid var(--focus-ring)` (`#0d9373` light / `#2dd4a8` dark) with `outline-offset: 2px`. Never strip focus rings without providing an equal-contrast replacement.
- **Live Regions**: Clipboard copy actions in `ApiPlaygroundPanel` and `CalloutCodeCard` update an `aria-live="polite"` status node (`"Snippet copied to clipboard"`) so assistive technology announces confirmation alongside the visual checkmark.
- **Tablist Semantics**: Code language switchers use `role="tablist"`, `role="tab"`, and `aria-selected`, while active sidebar documents expose `aria-current="page"`.

---

## 4. Forced-Colors & Reduced-Motion Support

- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight`, keeping active rails, code slabs, and input boundaries crisp without relying on subtle tint fills.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Neutralizes every keyframe and reveal transform while preserving instant state updates for active rails, copied confirmations, and live JSON response panes.

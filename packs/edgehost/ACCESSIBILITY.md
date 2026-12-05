# ACCESSIBILITY.md — Edgehost WCAG 2.2 AA/AAA Audit & Keyboard Contract (v2.2.0)

Edgehost is engineered to meet **WCAG 2.2 Level AA** across every light and dark interactive state, achieving **Level AAA** on primary typography, deep teal-slate contrast cards, and dark-mode electric-cyan pill actions.

---

## 1. Contrast Compliance Verification

| Element | Light Foreground / Fill | Light Ratio | Dark Foreground / Fill | Dark Ratio | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Canvas Body Text** | `#0f2228` on `#f3f7f8` | `15.21:1` | `#edf7f9` on `#071317` | `17.29:1` | AAA Pass |
| **Stage Card Text** | `#0f2228` on `#ffffff` | `16.41:1` | `#edf7f9` on `#0f2127` | `15.21:1` | AAA Pass |
| **Secondary Prose** | `#334e57` on `#ffffff` | `8.87:1` | `#b8d4dc` on `#0f2127` | `10.65:1` | AAA Pass |
| **Muted Metadata** | `#4a656e` on `#ffffff` (`#f3f7f8`) | `6.22:1` (`5.76:1`) | `#8ab0bb` on `#0f2127` (`#071317`) | `7.11:1` (`8.08:1`) | AA+ / AAA Pass |
| **Primary Action Pill** | `#ffffff` on `#0e7490` | `5.36:1` | `#071317` on `#22d3ee` | `10.43:1` | AA / AAA Pass |
| **Contrast Card Pill** | `#071317` on `#22d3ee` | `10.43:1` | `#071317` on `#22d3ee` | `10.43:1` | AAA Pass |
| **Contrast Card Body** | `#edf7f9` on `#0f2228` | `15.06:1` | `#edf7f9` on `#0b191e` | `16.34:1` | AAA Pass |
| **Inline Link Accent** | `#0e7490` on `#ffffff` (`#f3f7f8`) | `5.36:1` (`4.97:1`) | `#22d3ee` on `#0f2127` | `9.17:1` | AA / AAA Pass |
| **Status: Ready** | `#047857` on `#ffffff` | `5.48:1` | `#34d399` on `#0f2127` | `8.62:1` | AA / AAA Pass |
| **Status: Building** | `#b45309` on `#ffffff` | `5.02:1` | `#fbbf24` on `#0f2127` | `9.93:1` | AA / AAA Pass |
| **Status: Failed** | `#be123c` on `#ffffff` | `6.29:1` | `#fb7185` on `#0f2127` | `6.16:1` | AA+ Pass |

> **Hard Contrast Rule**: Never place `#ffffff` text directly on `#22d3ee` electric cyan or `#14b8a6` electric teal. Always bind `#0e7490` to `#ffffff` ink and `#22d3ee` to `#071317` deep slate ink.

---

## 2. Keyboard Navigation & Overlay Map

| Key / Chord | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first press) | Global document | Reveals `<a href="#main-content">Skip to content</a>` fixed top-left pill; `Enter` jumps focus to `<main id="main-content">` |
| `Cmd+K` / `Ctrl+K` | Global workspace | Opens `<CommandPalette />` and focuses the search input immediately |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` | Traverses filtered deployment/function actions cleanly without scrolling the background page |
| `Enter` | `<CommandPalette />` / Pills | Executes highlighted command or activates focused pill control |
| `Escape` | Topmost overlay (`CommandPalette`, mobile drawer, deploy modal) | Calls `e.stopPropagation()` so **only** the topmost open overlay closes; restores keyboard focus to the invoking trigger button |
| `Tab` / `Shift+Tab` | Segmented env tabs & PoP pills | Moves across interactive controls with visible `2px solid var(--focus-ring)` outline (`outline-offset: 2px`) |

---

## 3. ARIA Landmarks, Live Regions & Target Sizing

- **Landmarks**: Every page renders one `<header>`, one `<nav aria-label="...">` (with `aria-current="page"` on the active route), one `<main id="main-content">`, and one `<footer>`.
- **Toggle Controls**: Environment tabs (`All`, `Production`, `Preview`, `Failed`) and PoP region pills (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`) MUST set `aria-pressed={isSelected}`.
- **Live Feedback**: Clipboard copy actions (`"Copied preview URL"`), deployment triggers (`"Atomic deploy queued"`), and live edge invocations announce status via `role="status"` / `aria-live="polite"`.
- **Touch Target Floors**: Primary pills measure `>= 38px` tall (`40px` recommended), navigation targets `>= 36px` tall, and compact inline icon buttons maintain `>= 32px × 32px` hit areas with clear spacing (`>= 8px`).

---

## 4. Forced Colors, Reduced Motion & No-JS Fallbacks

- **Windows High Contrast (`@media (forced-colors: active)`)**: `tokens.css` automatically maps `--border` and `--eh-contrast-border` to `CanvasText` and `--focus-ring`, `--primary`, `--accent`, and `--highlight` to `Highlight`, ensuring stages, contrast cards, and focus outlines remain crisp without relying on subtle tint fills.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates all reveal transforms, pill spring overshoots, sweep animations, and PoP beacon pulses while retaining full functional clarity.
- **No-JS Visibility (`@media (scripting: none)`)**: Keeps `.eh-reveal` sections immediately visible at `opacity: 1; transform: none`.

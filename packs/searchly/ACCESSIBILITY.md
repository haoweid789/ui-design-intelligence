# ACCESSIBILITY.md — Searchly WCAG 2.2 AA Accessibility Contract (v2.2.0)

Searchly ships with WCAG 2.2 AA compliance verified across both default Midnight-Navy Dark mode and Cloud-White Light mode, plus full keyboard navigation, screen-reader landmarks, reduced-motion safety, and Windows High Contrast (`forced-colors: active`) support.

---

## 1. Verified Contrast Audit Summary

| Surface & Element | Dark Mode Ratio | Light Mode Ratio | WCAG 2.2 Requirement | Status |
| :--- | :---: | :---: | :---: | :---: |
| Primary headings & hit titles on canvas | `17.26 : 1` (`#f1f5ff` / `#0a1026`) | `16.93 : 1` (`#0f172a` / `#f7f9fc`) | `>= 4.5 : 1` (`>= 7.0 : 1` AAA) | **AAA Pass** |
| Primary ink on elevated surface panels | `15.26 : 1` (`#f1f5ff` / `#131c3d`) | `17.85 : 1` (`#0f172a` / `#ffffff`) | `>= 4.5 : 1` (`>= 7.0 : 1` AAA) | **AAA Pass** |
| Secondary body & hit snippets on panels | `11.40 : 1` (`#cbd5f5` / `#131c3d`) | `10.35 : 1` (`#334155` / `#ffffff`) | `>= 4.5 : 1` | **AAA Pass** |
| Muted facet counts & timestamps on panels | `6.61 : 1` (`#94a3c8` / `#131c3d`) | `7.58 : 1` (`#475569` / `#ffffff`) | `>= 4.5 : 1` | **AA / AAA Pass** |
| Primary CTA button label (`--primary-foreground`) | `5.17 : 1` (`#ffffff` / `#2563eb`) | `6.70 : 1` (`#ffffff` / `#1d4ed8`) | `>= 4.5 : 1` | **AA / AA+ Pass** |
| Inline blue links on panels | `6.55 : 1` (`#60a5fa` / `#131c3d`) | `6.70 : 1` (`#1d4ed8` / `#ffffff`) | `>= 4.5 : 1` | **AA Pass** |
| Cyan latency gauges & telemetry labels | `7.77 : 1` (`#38bdf8` / `#131c3d`) | `5.93 : 1` (`#0369a1` / `#ffffff`) | `>= 4.5 : 1` | **AAA / AA Pass** |
| Status badges (`indexed`, `warning`, `error`) | `8.66` / `9.97` / `6.19 : 1` | `5.48` / `5.02` / `6.29 : 1` | `>= 4.5 : 1` | **AA / AAA Pass** |

> **Critical Contrast Rule:** Never place `#ffffff` text over `#38bdf8` cyan in Dark mode (`2.16:1` fail). Always pair dark cyan backgrounds with `--highlight-foreground` (`#0a1026`, `8.79:1 AAA`), and keep dark primary buttons on `#2563eb` (`5.17:1 AA` with `#ffffff`).

---

## 2. Mandatory Skip Link & Landmark Structure

Every marketing page, docs route, and console shell MUST expose a skip link as the very first focusable element:

```tsx
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
>
  Skip to content
</a>
```

Pair with semantic `<header>`, `<nav aria-label="...">`, `<main id="main-content">`, `<aside aria-label="...">`, and `<footer>` landmarks so assistive technologies jump straight past topbars and facet rails.

---

## 3. Complete Keyboard Navigation & Nested `Escape` Map

| Shortcut / Key | Target Component | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through all interactive links, facet toggles, hit rows, sliders, and buttons with `2px solid var(--focus-ring)` (`outline-offset: 2px`). |
| `⌘K` / `Ctrl+K` | `CommandPalette` | Opens global search & console command modal, saves `document.activeElement`, and focuses the search combobox immediately. |
| `ArrowUp` / `ArrowDown` | `CommandPalette` | Cycles highlighted option with clean modulo wrap-around (`aria-selected="true"`). |
| `Enter` | `CommandPalette` | Executes the active command and closes the modal cleanly. |
| `Escape` (nested) | `CommandPalette` & `InstantSearchPlayground` | First press inside a non-empty search input clears the query and calls `e.stopPropagation()`. Second press (when empty) closes the outer dialog and restores focus to the trigger control. |
| `Escape` | Mobile Sidebar Drawer (`SearchPlatformShell`) | Closes the `role="dialog"` mobile navigation drawer and restores focus to `toggleBtnRef`. |
| `Space` / `Enter` | `RelevanceRankingPanel` reorder buttons | Reorders ranking criteria without requiring pointer drag-and-drop; live preview region announces new composite order via `aria-live="polite"`. |
| `ArrowLeft` / `ArrowRight` | Weight sliders & pricing sliders | Adjusts numeric weights smoothly while updating associated `sr-mono` numeric readouts synchronously. |

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Focus Indicators**: `tokens.css` enforces `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#38bdf8` cyan on dark midnight navy; `#1d4ed8` blue on light cloud-white). Never remove focus outlines without replacing them with an equivalent high-contrast ring.
- **Target Sizes**: Primary marketing CTAs stand `44px–52px` tall; console toolbar buttons stand `36px` tall (`>= 24px` WCAG 2.2 AA Target Size Minimum) with `>= 8px` gaps between adjacent controls.
- **Screen-Reader Live Regions**: Search result counts (`6 results in 4.1 ms`), live relevance rank shifts, and save notices announce politely via `aria-live="polite"`; query timeouts and API errors announce immediately via `role="alert"`.
- **High-Contrast Mode (`@media (forced-colors: active)`)**: `tokens.css` maps `--border`, `--input`, `--focus-ring`, `--accent`, `--primary`, and `--highlight` to system `CanvasText` and `Highlight` keywords so hit rows, focus rings, and score bars remain crisp in OS high-contrast themes.
- **Reduced Motion**: Both CSS (`@media (prefers-reduced-motion: reduce)`) and `ScrollReveal.tsx` (`window.matchMedia`) disable transforms and looping pulses automatically.

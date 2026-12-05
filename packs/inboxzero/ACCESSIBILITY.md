# ACCESSIBILITY.md — Inboxzero WCAG 2.2 AA Accessibility Contract (v2.2.0)

Every inbox workspace, triage list, async video-thread clip card, command palette, form, and marketing page built with `uikit-inboxzero` MUST meet **WCAG 2.2 Level AA** across both Dark (`:root, [data-theme="dark"], .dark`) and Light (`[data-theme="light"], .light`) themes.

---

## 1. Verified WCAG 2.2 Contrast Audit

| Theme | Pairing | Measured Ratio | Status |
| :--- | :--- | :--- | :--- |
| **Dark** | `#f4f3f8` primary ink on `#0c0b10` canvas | **17.76 : 1** | Pass AAA |
| **Dark** | `#f4f3f8` primary ink on `#16151d` triage list | **16.41 : 1** | Pass AAA |
| **Dark** | `#c8c4d8` message prose on `#16151d` | **10.65 : 1** | Pass AAA |
| **Dark** | `#9a95ad` muted metadata on `#16151d` | **6.28 : 1** | Pass AA |
| **Dark** | `#9a95ad` muted metadata on `#1e1c28` popover | **5.81 : 1** | Pass AA |
| **Dark** | `#ffffff` button ink on `#7c3aed` `--accent` | **5.70 : 1** | Pass AA |
| **Dark** | `#60a5fa` cobalt links on `#16151d` | **7.13 : 1** | Pass AAA |
| **Dark** | `#ffffff` play ink on `#2563eb` cobalt fill | **5.17 : 1** | Pass AA |
| **Dark** | `#ffffff` destructive ink on `#dc2626` | **4.83 : 1** | Pass AA |
| **Light** | `#16151d` primary ink on `#ffffff` canvas | **18.12 : 1** | Pass AAA |
| **Light** | `#16151d` primary ink on `#f6f6fa` sidebar/list | **16.81 : 1** | Pass AAA |
| **Light** | `#5a566b` muted metadata on `#ffffff` | **7.05 : 1** | Pass AAA |
| **Light** | `#5a566b` muted metadata on `#f6f6fa` | **6.54 : 1** | Pass AA |
| **Light** | `#ffffff` button ink on `#6d28d9` `--accent` | **7.10 : 1** | Pass AAA |
| **Light** | `#2563eb` cobalt link on `#ffffff` | **5.17 : 1** | Pass AA |
| **Light** | `#ffffff` destructive ink on `#b91c1c` | **6.47 : 1** | Pass AA |

---

## 2. Complete Keyboard Shortcut & Focus Map

| Shortcut | Scope | Required Behavior & Guard |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Reaches skip-to-content link first; moves cleanly across landmarks with visible `:focus-visible` ring |
| `⌘K` / `Ctrl+K` | Global | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and moves focus into the search input |
| `J` / `ArrowDown` | Triage List | Advances focus to next message row (ignored when typing inside `<input>`, `<textarea>`, `<select>`, `[contenteditable]`) |
| `K` / `ArrowUp` | Triage List | Moves focus to previous message row (ignored inside editable fields) |
| `E` | Triage List | Archives/marks focused message Done and announces `"Archived <subject>"` via `aria-live="polite"` |
| `H` | Triage List | Snoozes focused message until tomorrow morning and announces via `aria-live="polite"` |
| `R` | Triage List / Detail | Focuses the reply composer input without inserting a stray `"r"` character (`e.preventDefault()`) |
| `C` | Workspace | Opens the Compose / Record modal outside editable fields |
| `Space` | Async Clip Card | Plays or pauses the focused video-thread clip when focus is on the player region |
| `Escape` | Nested Overlays | Dismisses **only the topmost** open dialog, command palette, or mobile drawer and restores focus to its triggering button |

### Non-Hijacking Input Guard (Mandatory)
Every single-letter keyboard handler (`J`, `K`, `E`, `H`, `R`, `C`) MUST ignore events when `event.metaKey || event.ctrlKey || event.altKey` is active or when `event.target` matches `input`, `textarea`, `select`, or `[contenteditable="true"]`.

---

## 3. Skip Link, Landmarks & ARIA Semantics

- **Skip Link**: Every page renders `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]">Skip to content</a>` as the first focusable DOM element.
- **Landmarks**: Use `<header>` for workspace topbar/site nav, `<nav aria-label="...">` for channel/inbox rail, `<main id="main-content">` for primary list/detail split, `<aside aria-label="...">` for clip/contact inspector, and `<footer>` for closing navigation.
- **Active States**: Set `aria-current="page"` on active sidebar nav links, `role="tablist"` / `role="tab"` + `aria-selected` on split-inbox tabs, `role="listbox"` / `role="option"` + `aria-selected` inside `<CommandPalette />` and `<TriageMessageList />`, and `role="switch"` + `aria-checked` on preference toggles.
- **Non-Color Status Encoding**: `<StatusBadge />` pairs a distinct icon or shape with explicit visible text (never color dots alone).

---

## 4. Focus Rings, Forced Colors & Reduced Motion

- **Focus Visibility (`tokens.css`)**: `:focus-visible` paints a high-visibility `2px solid var(--focus-ring)` outline with `2px` offset (`#8b5cf6` in dark mode, `#6d28d9` in light mode) on every interactive control—never remove outlines with `outline-none` unless a matching visible focus border/ring replaces it.
- **Windows High Contrast (`@media (forced-colors: active)`)**: Maps `--border` and `--input` to `CanvasText`, and `--focus-ring`, `--accent`, and `--highlight` to `Highlight` in both themes so focus indicators and active splits never disappear.
- **Reduced Motion & No-JS**: `@media (prefers-reduced-motion: reduce)` halts all 8 keyframes and CSS transitions; `@media (scripting: none)` keeps `.iz-reveal` nodes at `opacity: 1; transform: none`.
- **Charts & Waveforms**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`; decorative waveform bars carry `aria-hidden="true"` alongside an accessible status text summary (`"Recording 00:42"` or `"Playing 01:12 of 02:14"`).

# ACCESSIBILITY.md — Broadsheet — Tech Editorial WCAG 2.2 AA Contract (v2.2.0)

`Broadsheet — Tech Editorial` targets **WCAG 2.2 Level AA** across both Dark Editorial (`[data-theme="dark"]`, default) and Broadsheet Paper Light (`[data-theme="light"]`) modes, enforcing AAA acid-mint ink contrast, keyboard-complete newsroom navigation, accessible ticker controls, and strict reduced-motion & forced-colors resilience.

---

## 1. WCAG 2.2 Contrast Audit Table

| Surface & Foreground Pairing | Mode | Measured Ratio | WCAG 2.2 Grade |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#f4f4f6`) on `--background` (`#111114`) | Dark (Default) | `17.16:1` | **AAA** (Masthead, Headlines, Primary Copy) |
| `--foreground` (`#f4f4f6`) on `--surface` (`#1c1c21`) | Dark (Default) | `15.45:1` | **AAA** (Slate StoryStream Tiles & Panels) |
| `--bs-ink-secondary` (`#d4d4dc`) on `--background` (`#111114`) | Dark (Default) | `12.79:1` | **AAA** (Long-Form Reading Decks & Excerpts) |
| `--muted-foreground` (`#9e9ea8`) on `--surface` (`#1c1c21`) | Dark (Default) | `6.39:1` | **AA** (Timestamps, Bylines, Axis Labels) |
| `--primary-foreground` (`#0b0d0e`) on `--primary` (`#3cffd0`) | Dark (Default) | `15.22:1` | **AAA** (Acid-Mint CTAs & Mint Feature Tiles) |
| `--highlight-foreground` (`#ffffff`) on `--highlight` (`#6c2eff`) | Dark (Default) | `6.05:1` | **AA** (Electric Violet Color-Block Tiles) |
| `--bs-violet-text` (`#b794ff`) on `--background` (`#111114`) | Dark (Default) | `7.80:1` | **AAA** (Violet Exclusive Badges on Dark Canvas) |
| `--bs-tile-amber-ink` (`#0b0d0e`) on `--bs-tile-amber` (`#ffd60a`) | Dark (Default) | `13.80:1` | **AAA** (Review Score & Verdict Feature Blocks) |
| `--bs-tile-coral-ink` (`#0b0d0e`) on `--bs-tile-coral` (`#ff4d79`) | Dark (Default) | `6.11:1` | **AA** (Hot-Coral Breaking Dispatch Tiles) |
| `--bs-link-hover` (`#60a5fa`) on `--background` (`#111114`) | Dark (Default) | `7.41:1` | **AAA** (Headline & Inline Link Hover Blue) |
| `--foreground` (`#111114`) on `--background` (`#fafaf9`) | Light Paper | `18.05:1` | **AAA** (Broadsheet Paper Headlines & Copy) |
| `--muted-foreground` (`#5c5c66`) on `--background` (`#fafaf9`) | Light Paper | `6.33:1` | **AA** (Light Timestamps & Metadata) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#0f766e`) | Light Paper | `5.47:1` | **AA** (Deep Mint-Teal Light CTAs) |
| `--highlight-foreground` (`#ffffff`) on `--highlight` (`#5b21b6`) | Light Paper | `8.98:1` | **AAA** (Print-Mode Violet Color Blocks) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#be123c`) | Light Paper | `6.29:1` | **AA** (Correction & Validation Alerts) |

> **Acid-Mint Contrast Lock**: NEVER place `#ffffff` text over `#3cffd0` acid-mint (`1.29:1` — fails WCAG). Every acid-mint button, active tab pill, or mint color-block story tile MUST read `var(--primary-foreground)` (`#0b0d0e`) or `var(--bs-tile-mint-ink)` (`#0b0d0e`, `15.22:1 AAA`).

---

## 2. Keyboard Interaction Map

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| **`Tab` / `Shift+Tab`** | Global | First stop hits `<a href="#main-content">Skip to content</a>`; moves cleanly across ticker pause control, masthead section pills, search trigger, StoryStream filters, bookmark/copy buttons, and dispatch links. |
| **`⌘K` / `Ctrl+K`** | Global (outside textareas) | Opens `<CommandPalette />` and auto-focuses the editorial search input. |
| **`ArrowDown` / `ArrowUp`** | `<CommandPalette />` | Cycles highlighted dispatch/section/CMS desk row without scrolling the background document (`e.preventDefault()`). |
| **`Enter`** | Focused control / Palette | Activates selected command palette destination, desk filter pill, bookmark star, or dispatch CTA. |
| **`Escape` (Nested Priority)** | Overlays & Drawers | Calls `e.stopPropagation()` to close ONLY the topmost open layer (e.g., closes `<CommandPalette />` first without collapsing an open mobile drawer underneath; restores keyboard focus to the triggering control on dismissal). |

---

## 3. Skip Link, Landmarks & Live Regions

1. **Universal Skip Link**: `<EditorialStreamShell />` mounts `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the very first focusable node paired with `<main id="main-content">`.
2. **Semantic Landmarks & Pressed States**:
   - Active masthead sections set `aria-current="page"`.
   - StoryStream desk filter pills, `"Saved"` filter toggle, ticker pause toggle, and bookmark stars use native `<button type="button">` with explicit `aria-pressed`.
   - Chronological feeds render inside a semantic `<ol>` inside `<section aria-label="Chronological StoryStream feed">` with `<article>` and `<time>` elements per dispatch.
3. **Live Announcements**: Clipboard fallbacks, toast confirmations, and filter result notices announce politely via `role="status"` (`aria-live="polite"`), while critical wire errors and validation failures use `role="alert"`.
4. **Live-Wire Ticker Accessibility (WCAG 2.2.2 Pause, Stop, Hide)**: The scrolling ticker exposes an accessible pause/resume toggle button (`aria-pressed`), pauses automatically on pointer hover, pauses offscreen via `IntersectionObserver`, and stops completely under `prefers-reduced-motion: reduce`.

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Focus Rings**: `tokens.css` sets `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#3cffd0` dark / `#0f766e` light). Never remove focus outlines without an equivalent high-contrast replacement.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Halts `.bs-ticker-track`, `.bs-skeleton`, `.bs-headline-slam`, `.bs-tile-pop`, `.bs-bookmark-snap`, `.bs-pill-shift`, and `.bs-reveal` transitions; `ScrollReveal.tsx` immediately sets `visible = true` on mount.
- **No-JS Visibility (`@media (scripting: none)`)**: Ensures `.bs-reveal` and `.bs-reveal-headline` remain `opacity: 1; transform: none;`.
- **Forced Colors (`@media (forced-colors: active)`)**: Maps `--border` and `--input` to `CanvasText` and `--focus-ring`, `--accent`, `--primary`, and `--highlight` to `Highlight` so Windows High Contrast preserves every `1px` tile outline and focus indicator.

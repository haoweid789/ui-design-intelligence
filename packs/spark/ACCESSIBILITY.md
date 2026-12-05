# ACCESSIBILITY.md — Spark WCAG 2.2 AA Accessibility Contract (v2.2.0)

Every showcase page, benchmark comparator, module graph explorer, command palette, and three-column documentation portal built with `uikit-spark` MUST satisfy **WCAG 2.2 Level AA** across both default Dark Mode (`[data-theme="dark"], .dark`) and Editorial Paper Light Mode (`[data-theme="light"], .light`).

---

## 1. Verified Contrast Audit (Dark & Editorial Paper Light)

| Mode | Foreground / Background Pair | Contrast Ratio | WCAG Tier | Rule |
| :--- | :--- | :--- | :--- | :--- |
| **Dark** | `#f3f4f8` on `#101116` (Body / H1 on canvas) | **17.15 : 1** | AAA | Default primary reading polarity |
| **Dark** | `#f3f4f8` on `#181a22` (Text on ruled cell) | **15.79 : 1** | AAA | Feature cells, cards, benchmark rows |
| **Dark** | `#c5c9d6` on `#181a22` (Soft prose) | **10.50 : 1** | AAA | Documentation body & blockquotes |
| **Dark** | `#9499ad` on `#181a22` (Muted metadata) | **6.13 : 1** | AA | Descriptions, TOC links, timestamps |
| **Dark** | `#071c14` on `#34d399` (Primary mint CTA) | **9.22 : 1** | AAA | Mandatory dark ink on mint fills—never white |
| **Dark** | `#34d399` on `#181a22` (Mint text / badge) | **9.03 : 1** | AAA | Speedup metrics & active nav states |
| **Dark** | `#a78bfa` on `#181a22` (Violet links) | **6.38 : 1** | AA | Use `--sp-violet-text` (`#a78bfa`) for small text; reserve `#8b5cf6` for borders/bars/large graphics |
| **Dark** | `#1a0707` on `#f87171` (Error pill) | **7.05 : 1** | AAA | Destructive pill fills |
| **Light** | `#16181d` on `#fafaf8` (Ink on paper) | **16.99 : 1** | AAA | Editorial paper body & serif headings |
| **Light** | `#16181d` on `#ffffff` (Ink on card) | **17.76 : 1** | AAA | Code panels, module cards, tables |
| **Light** | `#585e6e` on `#fafaf8` (Muted metadata) | **6.20 : 1** | AA | Sidebar links, dates, outline rail |
| **Light** | `#ffffff` on `#047857` (Primary light CTA) | **5.48 : 1** | AA | Normal-text emerald buttons (`--primary`) |
| **Light** | `#047857` on `#fafaf8` (Emerald inline link) | **5.25 : 1** | AA | Inline links (`--sp-mint-text`); `#059669` (`3.61:1`) reserved for UI strokes & large accents |
| **Light** | `#6d28d9` on `#fafaf8` (Violet docs link) | **6.80 : 1** | AA | Active guide links, inline code, pager titles |
| **Light** | `#b91c1c` on `#ffffff` (Error copy) | **6.47 : 1** | AA | Build failure callouts & form errors |

---

## 2. Skip Link & Semantic Landmarks

- Every page MUST render a visible-on-focus skip link as the very first focusable element:
  ```tsx
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
  >
    Skip to content
  </a>
  ```
- Structure every shell with `<header>`, `<nav aria-label="...">` (marking active routes with `aria-current="page"`), `<main id="main-content">`, optional `<aside aria-label="On this page">`, and `<footer>`.

---

## 3. Complete Keyboard Map & Focus Management

| Shortcut / Control | Expected Behavior |
| :--- | :--- |
| `Cmd+K` / `Ctrl+K` | Opens `<CommandPalette />` (`role="dialog" aria-modal="true"`) and moves focus immediately into the search input |
| `ArrowUp` / `ArrowDown` (Palette) | Cycles `role="option"` entries updating `aria-selected="true"` |
| `Enter` (Palette) | Executes active item and closes palette cleanly |
| `Escape` (Nested Overlays) | Closes **only** the topmost active layer (`CommandPalette` → Module Inspector Drawer → Mobile Nav Drawer) and restores focus to the exact trigger element |
| `ArrowLeft` / `ArrowRight` (Tabs) | Switches benchmark scenario tabs (`HmrBenchmarkPanel`) and package-manager install tabs (`role="tablist"` / `role="tab"`) |
| `Tab` / `Shift+Tab` | Moves across controls with unobstructed `2px solid var(--focus-ring)` (`2px` offset) rings on `:focus-visible` |
| Typing in `<input>` / `<textarea>` | Single-letter shortcuts (if enabled) MUST inspect `document.activeElement` and never hijack form input |

---

## 4. Reduced Motion, No-JS & Forced Colors (`tokens.css`)

- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately disables `.sp-hero-halo`, `.sp-cell-glow::after`, `.sp-hmr-bar`, `.sp-code-tab::after`, `.sp-pill-snap`, `.sp-skeleton`, and `.sp-reveal` animations/transitions; `ScrollReveal.tsx` bypasses `IntersectionObserver` and reveals synchronously on mount.
- **No-JS Fallback**: `@media (scripting: none)` and progressive `html.js-ready` gating guarantee `.sp-reveal` sections remain `opacity: 1; transform: none;` whenever JavaScript is disabled or slow.
- **Windows High Contrast / Forced Colors**: `@media (forced-colors: active)` maps `--border`, `--input`, `--focus-ring`, `--accent`, `--primary`, and `--highlight` to system `CanvasText` and `Highlight` keywords in both Light and Dark themes.
- **Touch Targets**: Maintain >= `36px`–`40px` height on primary/outline buttons, search controls, and mobile drawer toggles; ensure `44px` minimum tap targets on touch viewports.

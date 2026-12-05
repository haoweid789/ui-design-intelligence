# Neobank — Metal Banking Accessibility Specification (`ACCESSIBILITY.md`)

## 1. WCAG 2.2 AA Contrast Audit

Every foreground/background pairing in both Dark (`#0b0d12`) and Light (`#f5f7fa`) modes meets or exceeds WCAG 2.2 AA (`>= 4.5:1` for standard text, `>= 3.0:1` for large text and graphical UI components):

| Mode | Foreground | Background | Ratio | Grade |
| :--- | :--- | :--- | :---: | :---: |
| Dark | `#f5f7fb` (`--nb-ink`) | `#0b0d12` (`--nb-bg`) | `18.12:1` | AAA |
| Dark | `#f5f7fb` (`--nb-ink`) | `#151923` (`--nb-surface`) | `16.07:1` | AAA |
| Dark | `#98a3ba` (`--nb-muted`) | `#151923` (`--nb-surface`) | `6.61:1` | AA |
| Dark | `#ffffff` (`--nb-primary-ink`) | `#2563eb` (`--nb-primary`) | `5.17:1` | AA |
| Dark | `#0b0d12` (`--nb-contrast-pill-ink`) | `#f5f7fb` (`--nb-contrast-pill-bg`) | `18.12:1` | AAA |
| Dark | `#10b981` (`--nb-highlight`) | `#0b0d12` (`--nb-bg`) | `8.18:1` | AAA |
| Dark | `#051c13` (`--nb-highlight-ink`) | `#10b981` (`--nb-highlight`) | `7.86:1` | AAA |
| Light | `#0e1118` (`--nb-ink`) | `#f5f7fa` (`--nb-bg`) | `17.52:1` | AAA |
| Light | `#4a5568` (`--nb-muted`) | `#ffffff` (`--nb-surface`) | `7.58:1` | AAA |
| Light | `#ffffff` (`--nb-primary-ink`) | `#1d4ed8` (`--nb-primary`) | `6.70:1` | AA+ |
| Light | `#047857` (`--nb-highlight`) | `#ffffff` (`--nb-surface`) | `5.48:1` | AA |

---

## 2. Keyboard Navigation & Nested Escape Contract

| Control / Surface | Key Bindings | Focus & Propagation Behavior |
| :--- | :--- | :--- |
| **Skip Link** | `Tab` on page entry → `Enter` | Moves keyboard focus directly to `<main id="main-content">`. |
| **Custom Currency Select** | `Enter`/`Space`, `ArrowUp`/`ArrowDown`, `Home`/`End`, `Escape` | Capture-phase `Escape` closes the open listbox (`stopImmediatePropagation()`) without closing a parent modal or slide-over drawer; returns focus to trigger button. |
| **Global `⌘K` Command Palette** | `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, `Escape` | First `Escape` clears non-empty search query; second `Escape` closes dialog and restores focus to triggering control. |
| **Card Freeze & Security Switches** | `Space` / `Enter` on `role="switch"` (`aria-checked`) | Immediately updates lock state and announces change via polite live status text. |
| **Transfer Trace Drawer** | `Escape` or close button | Closes drawer (`role="dialog" aria-modal="true"`) and restores focus to originating ledger row. |

---

## 3. Touch Targets, Focus Rings & High Contrast (`forced-colors`)

- **Touch Targets**: Primary pill buttons maintain `>= 40px` desktop height (`44px–48px` on hero and mobile CTAs); icon buttons stay at least `36px × 36px` (`>= 44px` hit target on coarse pointers).
- **Focus Indicator**: `:focus-visible` paints a crisp `2px solid var(--focus-ring)` outline with `2px` offset (`#60a5fa` dark / `#1d4ed8` light), never suppressed with `outline: none` unless replaced by an equivalent ring.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border`, `--input`, `--focus-ring`, `--primary`, and `--highlight` to system `CanvasText` and `Highlight` keywords so Windows High Contrast preserves every hairline and active ring.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` halts `.nb-metal-sheen`, `.nb-live-dot`, `.nb-skeleton`, and all reveals while keeping every element opaque and readable.

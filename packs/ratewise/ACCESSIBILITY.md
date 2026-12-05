# Ratewise — Finance Compare Accessibility Specification (`ACCESSIBILITY.md`)

## 1. WCAG 2.2 AA Contrast Audit

Every foreground/background pairing in both Editorial Light (`#ffffff` / `#eef6f2`) and Spruce Dark (`#0b1411` / `#13221d`) modes meets or exceeds WCAG 2.2 AA (`>= 4.5:1` standard text, `>= 3.0:1` UI components):

| Mode | Foreground | Background | Ratio | Grade |
| :--- | :--- | :--- | :---: | :---: |
| Light | `#102820` (`--rw-ink`) | `#ffffff` (`--rw-bg`) | `15.53:1` | AAA |
| Light | `#102820` (`--rw-ink`) | `#eef6f2` (`--rw-surface`) | `14.12:1` | AAA |
| Light | `#102820` (`--rw-ink`) | `#e8f8c2` (`--rw-lime-panel`) | `13.50:1` | AAA |
| Light | `#3f584f` (`--rw-muted`) | `#ffffff` (`--rw-bg`) | `7.52:1` | AAA |
| Light | `#3f584f` (`--rw-muted`) | `#eef6f2` (`--rw-surface`) | `6.84:1` | AA+ |
| Light | `#ffffff` (`--rw-primary-ink`) | `#0c6b48` (`--rw-primary`) | `6.34:1` | AA+ |
| Light | `#ffffff` | `#074730` (`--rw-forest`) | `10.89:1` | AAA |
| Light | `#0b5cad` (`--rw-link-blue`) | `#ffffff` (`--rw-bg`) | `6.81:1` | AA+ |
| Dark | `#edf7f2` (`--rw-ink`) | `#0b1411` (`--rw-bg`) | `16.72:1` | AAA |
| Dark | `#96b4a8` (`--rw-muted`) | `#13221d` (`--rw-surface`) | `7.34:1` | AAA |
| Dark | `#0b1411` (`--rw-primary-ink`) | `#34d399` (`--rw-primary`) | `10.64:1` | AAA |
| Dark | `#0b1411` (`--rw-highlight-ink`) | `#a3e635` (`--rw-highlight`) | `12.92:1` | AAA |

---

## 2. Keyboard Navigation & Nested Escape Contract

| Control / Surface | Key Bindings | Focus & Propagation Behavior |
| :--- | :--- | :--- |
| **Skip Link** | `Tab` on page entry → `Enter` | Moves keyboard focus directly to `<main id="main-content">`. |
| **Custom Topic & Sort Select** | `Enter`/`Space`, `ArrowUp`/`ArrowDown`, `Home`/`End`, `Escape` | Capture-phase `Escape` closes the open listbox (`stopImmediatePropagation()`) before any parent drawer or modal; restores focus to trigger button. |
| **Global `⌘K` Rate Lookup Palette** | `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, `Escape` | First `Escape` clears non-empty query; second `Escape` closes dialog and restores trigger focus. |
| **Deposit & Term Range Sliders** | `ArrowLeft`/`ArrowRight`, `Home`/`End`, `PageUp`/`PageDown` | Updates live APY/APR projections immediately with accessible `<label>` and formatted tabular readout. |
| **Rate Brief Calculator Drawer** | `Escape` or close button | Closes drawer (`role="dialog" aria-modal="true"`) and restores focus to triggering brief card. |

---

## 3. Touch Targets, Focus Rings & High Contrast (`forced-colors`)

- **Touch Targets**: Primary 4px spruce action buttons maintain `>= 40px` height (`44px` on hero and mobile comparison cards); icon toggles stay `>= 36px × 36px`.
- **Focus Indicator**: `:focus-visible` renders a `2px solid var(--focus-ring)` outline (`#0c6b48` light / `#34d399` dark) with `2px` offset.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border`, `--input`, `--focus-ring`, `--primary`, and `--highlight` to system `CanvasText` and `Highlight` keywords.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` freezes `.rw-live-dot`, `.rw-skeleton`, and all transitions while maintaining immediate content visibility.

# ACCESSIBILITY.md — Haven — Hospitality & Stays WCAG 2.2 AA Contract (v2.2.0)

`Haven — Hospitality & Stays` enforces **WCAG 2.2 Level AA** compliance across both Light (`:root`, `[data-theme="light"]`, default) and Dark (`[data-theme="dark"]`, `.dark`) modes—combining verified color contrast, keyboard-complete hospitality booking controls, nested `Escape` dismissal, screen-reader-friendly pricing toggles, and strict reduced-motion and forced-colors safeguards.

---

## 1. WCAG 2.2 Contrast Audit Table

Every pairing below was computed against the exact sRGB luminance values shipped in `tokens.css`:

| Foreground & Surface Pairing | Mode | Contrast Ratio | WCAG 2.2 Verification |
| :--- | :--- | :--- | :--- |
| `--foreground` (`#222222`) on `--background` (`#ffffff`) | Light | `15.91:1` | **AAA** (Headings, stay locations, prices, stars) |
| `--foreground` (`#222222`) on `--surface` (`#f7f7f7`) | Light | `14.85:1` | **AAA** (Filter ribbon, date cells, secondary panels) |
| `--hv-body-secondary` (`#3f3f3f`) on `--background` (`#ffffff`) | Light | `10.53:1` | **AAA** (Stay narratives, house rules, reviews) |
| `--muted-foreground` (`#6a6a6a`) on `--background` (`#ffffff`) | Light | `5.41:1` | **AA** (Dates, guest counts, fee subtext) |
| `--muted-foreground` (`#6a6a6a`) on `--surface` (`#f7f7f7`) | Light | `5.05:1` | **AA** (Inactive controls & footer footnotes) |
| `--primary-foreground` (`#ffffff`) on `--primary` (`#e63956`) | Light | `4.13:1` | **AA** (Large/bold `48px` Reserve CTAs & graphical search orb) |
| `--primary-foreground` (`#ffffff`) on `--hv-coral-hover` (`#cc2945`) | Light | `5.29:1` | **AA** (Normal text hover & pressed CTA state) |
| `--hv-coral-text` (`#c42742`) on `--background` (`#ffffff`) | Light | `5.65:1` | **AA** (Inline accent links & saved status badge text) |
| `--highlight-foreground` (`#ffffff`) on `--highlight` (`#1f2937`) | Light | `14.68:1` | **AAA** (Selected date circles & deep dusk bands) |
| `--destructive-foreground` (`#ffffff`) on `--destructive` (`#c13515`) | Light | `5.54:1` | **AA** (Validation alerts & cancellation warnings) |
| `--success` (`#0f766e`) on `--background` (`#ffffff`) | Light | `5.47:1` | **AA** (Confirmed bookings & Instant Book labels) |
| `--warning` (`#b45309`) on `--background` (`#ffffff`) | Light | `5.02:1` | **AA** (Seasonal scarcity & check-in alerts) |
| `--foreground` (`#f5f5f7`) on `--background` (`#0f1115`) | Dark | `17.35:1` | **AAA** (Dark headlines, locations, & rates) |
| `--foreground` (`#f5f5f7`) on `--surface` (`#181b22`) | Dark | `15.83:1` | **AAA** (Dark stay cards & booking rails) |
| `--muted-foreground` (`#9ca3af`) on `--surface` (`#181b22`) | Dark | `6.79:1` | **AA** (Dark dates, specs, & chart axes) |
| `--primary-foreground` (`#0f1115`) on `--primary` (`#ff5470`) | Dark | `6.08:1` | **AA** (Dark coral CTAs & search orb) |
| `--hv-coral-text` (`#ff6b84`) on `--surface` (`#181b22`) | Dark | `6.31:1` | **AA** (Dark saved tags & inline accent links) |

> **Coral Contrast Discipline**: Use `#e63956` with white ink strictly on bold/large buttons (`>= 14px` semibold/bold or `44px–48px` primary Reserve CTAs and graphical search orbs); for small normal-weight inline text or status badges on white, use `--hv-coral-text` (`#c42742`, `5.65:1 AA`). In dark mode, pair `--primary` (`#ff5470`) with dark `--primary-foreground` (`#0f1115`, `6.08:1 AA`).

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Target Control | Required Behavior |
| :--- | :--- | :--- |
| `Tab` (first focus stop) | Skip Link (`#main-content`) | Reveals `"Skip to content"` pill at top-left (`z-[100]`) and jumps straight to `<main id="main-content">`. |
| `Tab` / `Shift+Tab` | Global Pill Search & Cards | Moves predictably across `Where` input, `When` preset trigger, `Who` guest stepper, coral search orb, category tabs, tax switch, and stay card buttons. |
| `Cmd+K` / `Ctrl+K` | `<CommandPalette />` | Opens the destination, collection, and host-tool command palette from anywhere outside multiline editors. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` | Cycles highlighted destination/action items without scrolling the underlying page (`e.preventDefault()`). |
| `Enter` / `Space` | Active Control / Palette Item | Executes selected command, toggles `"Display total with taxes"` (`role="switch"`), toggles wishlist heart (`aria-pressed`), or switches photo gallery dot. |
| `Escape` (Nested Priority) | Topmost Overlay Layer | Calls `e.stopPropagation()` to dismiss only the topmost layer (search popover → command palette → mobile drawer) and restores focus to the triggering control. |

---

## 3. Skip Link, Landmarks & ARIA Semantics

- **Skip Link**: First focusable element inside `<StayMarketplaceShell />` links directly to `<main id="main-content">`.
- **Navigation Landmarks**: Main product navigation (`Homes`, `Retreats`, `Local Guides`) marks the active route with `aria-current="page"`. Category ribbon exposes `role="tablist"` with `role="tab"` and `aria-selected`.
- **Tax-Inclusive Pricing Toggle**: Uses native `<button type="button" role="switch" aria-checked={taxesEnabled}>` so screen readers announce `"Display total price including taxes and fees, switch, on/off"`.
- **Wishlist & Gallery Controls**: Heart buttons expose dynamic `aria-label` (`"Save Cedar Glass Pavilion to wishlist"` / `"Remove ... from wishlist"`) and `aria-pressed={isSaved}`. Photo slide dots announce `"View photo 2 of 3: ..."`.
- **Touch Target Floor**: Primary Reserve CTAs (`48px`), global search orb (`44px–48px`), guest stepper buttons (`32px–36px` with generous spacing), and mobile drawer links (`>= 44px`) maintain clean hit areas.

---

## 4. Focus Rings, Reduced Motion & Forced Colors

- **Visible Keyboard Rings**: `tokens.css` sets `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#e63956` light / `#ff5470` dark). Never remove focus outlines without supplying an equal high-contrast alternative.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Eliminates card lift, heart pop, gallery scale, sheet glide, shimmer sweeps, and reveal motion in both CSS and `ScrollReveal.tsx` while keeping instant state changes visible.
- **Windows High Contrast (`@media (forced-colors: active)`)**: Maps `--border` to `CanvasText` and `--focus-ring`, `--accent`, and `--primary` to `Highlight` so cards, pills, and active controls remain legible in system high-contrast modes.
- **No-JS Safety (`@media (scripting: none)`)**: Ensures `.hv-reveal` renders at full `opacity: 1` with zero transform offset when scripting is disabled.

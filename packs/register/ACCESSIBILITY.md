# Register — Point of Sale — Accessibility Specification (v2.2.0)

`uikit-register` targets **WCAG 2.2 Level AA** minimum across every Light and Dark surface, with primary ink pairings achieving **Level AAA (`> 16:1`)** for rapid readability under bright storefront lighting or dim evening service.

---

## 1. Verified Contrast Audit

| Pairing | Light Mode | Dark Mode | Standard |
| :--- | :---: | :---: | :---: |
| Primary ink on canvas (`--foreground` / `--background`) | `#121212` on `#ffffff` (`18.73:1`) | `#f5f5f7` on `#0e0e10` (`17.71:1`) | AAA |
| Primary ink on studio card (`--foreground` / `--surface`) | `#121212` on `#f5f5f5` (`17.18:1`) | `#f5f5f7` on `#18181c` (`16.26:1`) | AAA |
| Muted labels on surface (`--muted-foreground` / `--surface`) | `#595959` on `#f5f5f5` (`6.42:1`) | `#a0a0ad` on `#18181c` (`6.85:1`) | AA+ |
| Faint hints on surface (`--rg-faint` / `--surface`) | `#6e6e6e` on `#f5f5f5` (`4.68:1`) | `#828290` on `#18181c` (`4.67:1`) | AA |
| Primary cobalt CTA (`--primary-foreground` / `--primary`) | `#ffffff` on `#005ad9` (`6.06:1`) | `#ffffff` on `#2563eb` (`5.17:1`) | AA+ / AA |
| Companion dark/ivory pill (`--highlight-foreground` / `--highlight`) | `#ffffff` on `#121212` (`18.73:1`) | `#0e0e10` on `#f5f5f7` (`17.71:1`) | AAA |
| Approved payment status (`--success` / `--surface`) | `#007a33` on `#f5f5f5` (`5.03:1`) | `#22c55e` on `#18181c` (`7.77:1`) | AA / AAA |
| Pending tip status (`--warning` / `--surface`) | `#a65600` on `#f5f5f5` (`4.87:1`) | `#f59e0b` on `#18181c` (`8.24:1`) | AA / AAA |
| Refund / declined status (`--destructive` / `--surface`) | `#c4142c` on `#f5f5f5` (`5.53:1`) | `#f87171` on `#18181c` (`6.40:1`) | AA |
| Footer links on obsidian (`--rg-inverse-muted` / `--rg-surface-inverse`) | `#c2c2c8` on `#0d0d0f` (`10.95:1`) | `#52525b` on `#f5f5f7` (`7.12:1`) | AAA |

---

## 2. Keyboard Navigation & Nested `Escape` Protocol

| Key / Shortcut | Scope | Required Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves through skip link, header controls, active screen controls, and footer with `2px solid var(--focus-ring)` (`2px` offset) |
| `Cmd+K` / `Ctrl+K` | Global | Opens or closes the merchant `<CommandPalette />` (`role="dialog" aria-modal="true"`) |
| `ArrowDown` / `ArrowUp` | Select & Command Palette | Moves active highlight with wrap-around; updates `aria-activedescendant` |
| `Home` / `End` | Custom Select | Jumps directly to the first or last payment/tax option |
| `Enter` / `Space` | Buttons, Tabs, Select, Keypad | Activates control or commits active listbox option |
| `Escape` (Capture Phase) | Custom Select Dropdown | Intercepts in capture phase (`stopPropagation` + `stopImmediatePropagation`), closes ONLY the dropdown, restores trigger focus without closing any parent modal or drawer |
| `Escape` (Nested) | Command Palette | First press clears a non-empty search query; second press closes the modal and returns focus to the opener button |
| `Escape` | Receipt Drawer / Mobile Nav | Closes topmost overlay and returns focus to the triggering row or menu button |

---

## 3. Landmarks, Touch Targets & Assistive Semantics

- **Skip Link**: Every application shell renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` pointing directly to `<main id="main-content">`.
- **Touch Target Ergonomics**: Pill buttons (`40–48px` height), keypad keys (`48px` height), and quantity steppers (`>= 28px` desktop, `>= 36px` touch layouts) preserve reliable counter thumb accuracy during peak rushes.
- **Screen Reader Data Access**: Every `<Sparkline />` and hourly sales chart provides both an informative `aria-label` and an `sr-only` `<table>` summarizing min, average, max, and latest figures.
- **Live Status Announcements**: Payment approval slips and saved Settings confirmations use polite status regions (`role="status" aria-live="polite"`) without stealing focus unexpectedly.

---

## 4. Reduced Motion & High Contrast (`forced-colors`)

- `@media (prefers-reduced-motion: reduce)` immediately disables all transforms, transitions, keypad detents, receipt slides, and pulsing reader indicators while keeping content `opacity: 1`.
- `@media (forced-colors: active)` remaps `--border`, `--input`, `--focus-ring`, `--primary`, and `--accent` to system `CanvasText` and `Highlight` keywords so Windows High Contrast mode preserves crisp boundaries on every card and keypad key.

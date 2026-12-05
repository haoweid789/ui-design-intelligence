# ACCESSIBILITY.md — WCAG 2.2 AA Compliance & Keyboard Protocol for `uikit-vault` (v2.2.0)

Institutional trading desks operate under high cognitive load and keyboard-first speed. **Vault — Crypto Exchange** enforces WCAG 2.2 AA across every surface (with AAA on primary ink and bullion-gold CTAs), full keyboard reachability, predictable nested `Escape` dismissal, colorblind-safe trading cues, and Windows High Contrast (`forced-colors`) compatibility.

---

## 1. Verified WCAG 2.2 Contrast Audit Table

Every ratio below was computed directly from W3C relative luminance against the exact surface token in `tokens.css`:

| Mode | Foreground Token | Background Token | Computed Ratio | WCAG Grade |
| :--- | :--- | :--- | :--- | :--- |
| Dark | `--foreground` (`#eaecef`) | `--background` (`#0b0e11`) | `16.35:1` | AAA |
| Dark | `--foreground` (`#eaecef`) | `--surface` (`#161a1e`) | `14.78:1` | AAA |
| Dark | `--vt-ink-secondary` (`#b7bdc6`) | `--surface` (`#161a1e`) | `9.25:1` | AAA |
| Dark | `--muted-foreground` (`#848e9c`) | `--surface` (`#161a1e`) | `5.27:1` | AA |
| Dark | `--muted-foreground` (`#848e9c`) | `--secondary` (`#1e2329`) | `4.77:1` | AA |
| Dark | `--primary-foreground` (`#0b0e11`) | `--primary` (`#f0b90b`) | `10.74:1` | AAA |
| Dark | `--vt-gold-ink` (`#f0b90b`) | `--surface` (`#161a1e`) | `9.70:1` | AAA |
| Dark | `--vt-bid` (`#0ecb81`) | `--surface` (`#161a1e`) | `8.23:1` | AAA |
| Dark | `--vt-on-bid` (`#0b0e11`) | `--vt-bid` (`#0ecb81`) | `9.10:1` | AAA |
| Dark | `--vt-ask` (`#f6465d`) | `--surface` (`#161a1e`) | `4.96:1` | AA |
| Dark | `--vt-on-ask` (`#0b0e11`) | `--vt-ask` (`#f6465d`) | `5.49:1` | AA |
| Light | `--foreground` (`#1e2329`) | `--background` (`#fafafa`) | `15.15:1` | AAA |
| Light | `--foreground` (`#1e2329`) | `--surface` (`#ffffff`) | `15.82:1` | AAA |
| Light | `--muted-foreground` (`#5e6673`) | `--surface` (`#ffffff`) | `5.79:1` | AA |
| Light | `--muted-foreground` (`#5e6673`) | `--background` (`#fafafa`) | `5.55:1` | AA |
| Light | `--primary-foreground` (`#0b0e11`) | `--primary` (`#c99400`) | `7.11:1` | AAA |
| Light | `--vt-gold-ink` (`#8a6400`) | `--surface` (`#ffffff`) | `5.38:1` | AA |
| Light | `--vt-bid` (`#057a4b`) | `--surface` (`#ffffff`) | `5.40:1` | AA |
| Light | `--vt-on-bid` (`#ffffff`) | `--vt-bid` (`#057a4b`) | `5.40:1` | AA |
| Light | `--vt-ask` (`#c92a42`) | `--surface` (`#ffffff`) | `5.39:1` | AA |
| Light | `--vt-on-ask` (`#ffffff`) | `--vt-ask` (`#c92a42`) | `5.39:1` | AA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Context | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global workspace | Moves linearly through skip link, top nav, pair selector, orderbook rows, ticket inputs, and blotter actions without trapping focus outside modal dialogs. |
| `⌘K` / `Ctrl+K` | Global terminal | Opens `<CommandPalette />` market & action switcher and focuses the search input immediately. |
| `ArrowDown` / `ArrowUp` | `<CommandPalette />` listbox | Moves `aria-selected` highlight through filtered trading pairs and desk commands. |
| `Enter` | Command item, orderbook row, or ticket submit | Selects highlighted market, copies clicked price into `<SpotTradeTicket />`, or submits order ticket. |
| `Escape` (Nested) | Overlays, drawers, palettes | Calls `e.stopPropagation()` so ONLY the topmost open overlay (e.g., Command Palette above a Mobile Drawer) closes, restoring focus directly to the opening trigger element. |

---

## 3. Skip Link, Landmarks & Focus Rings

1. **Skip Link**: `<ExchangeTerminalShell />` renders `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable DOM node, jumping straight past ticker navigation to `<main id="main-content">`.
2. **Focus-Visible Rings**: Every interactive control uses `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#f0b90b` bullion gold on dark / `#8a6400` bronze-gold on light) — never suppress focus rings with `outline-none` unless paired with an explicit `focus-visible:outline-2` replacement.
3. **Target Size (WCAG 2.5.8)**: Primary execution buttons (`>= 40px` height), header icon switches (`32px` with surrounding padding), and mobile drawer links (`>= 40px` height) keep tap targets comfortable without triggering accidental market orders.

---

## 4. Screen-Reader Live Regions & Colorblind Redundancy

- **Order Execution Receipts**: `<SpotTradeTicket />` renders an `aria-live="polite"` status container announcing order fill confirmations, validation errors (`role="alert"`), and limit-price injections from the orderbook.
- **Avoid Live-Tick Spam**: Never mark rapid high-frequency price tickers `aria-live="assertive"`; screen-reader users query live prices on focus while fill confirmations and connection drops announce politely.
- **Non-Color Indicators**: Every `<StatusBadge />`, buy/sell tab, and price delta combines color with explicit text (`BUY`, `SELL`, `FILLED`, `PARTIAL`, `OPEN`, `+2.48%`, `-0.84%`) and verified `@phosphor-icons/react` glyphs (`TrendUp`, `TrendDown`, `CheckCircle`, `Warning`, `LockSimple`).

---

## 5. Forced Colors & Reduced Motion

- `@media (forced-colors: active)` in `tokens.css` maps `--border`, `--input`, `--focus-ring`, `--accent`, and `--primary` to system `CanvasText` and `Highlight` so terminal boundaries and active buttons stay distinct under Windows High Contrast themes.
- `@media (prefers-reduced-motion: reduce)` immediately halts depth-bar animations, tick flashes, toast entrances, row snaps, and live connection beacons without hiding content.

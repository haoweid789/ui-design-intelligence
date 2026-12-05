# DESIGN.md — Vault — Crypto Exchange Visual Specification (v2.2.0)

**Vault — Crypto Exchange** is an institutional trading-floor design system built for spot exchanges, perpetual derivatives terminals, liquidity depth desks, and qualified digital-asset custody dashboards. Every pixel favors zero-latency legibility: stepped slate-black surfaces (`#0b0e11` canvas, `#161a1e` modules), crisp `0.25rem` (`4px`) corners, `1px` structural hairlines (`#2b3139`), bright `#eaecef` tabular numerals, a single disciplined bullion-gold accent (`#f0b90b` dark / `#c99400` light) permanently locked to dark slate ink (`#0b0e11`), and strict directional bid-green (`#0ecb81`) / ask-red (`#f6465d`) market encoding.

---

## 1. Visual Atmosphere & Structural Principles

1. **Color-Block Separation Over Soft Shadows**: Institutional execution panes separate through deliberate luminance steps (`#080a0d` chrome gutter -> `#0b0e11` canvas -> `#161a1e` module -> `#1e2329` input well -> `#2b3139` hairline) rather than blurred drop shadows or translucent glass overlays.
2. **Single Primary Brand Voltage**: Bullion gold (`var(--primary)`) performs the sole brand emphasis role — primary execution CTAs, active navigation markers, featured VIP fee tabs, and keyboard focus outlines. No secondary decorative brand hue competes with market signals.
3. **Dual-Mode Context Split**: High-density execution workspaces and dark marketing bands default to **Dark Mode** (`#0b0e11` / `#161a1e`). Transactional deposit, wire settlement, tax reporting, and custody attestation surfaces switch cleanly to **Light Mode** (`#fafafa` / `#ffffff`) using the exact same semantic CSS variables.
4. **Crisp 4px Geometry**: Every module frame, numeric input, buy/sell button, and tab strip locks to `0.25rem` (`4px`). Overlays and command dialogs step gently to `0.375rem` (`6px`). Pill rounding (`9999px`) is restricted solely to live connection beacons and circular ticker emblems.

---

## 2. Empirical Palette Matrix & Verified WCAG 2.2 Ratios

All contrast figures below are calculated via W3C relative luminance against the exact paired background token.

### Dark Mode (Default — `:root, [data-theme="dark"], .dark`)

| Semantic Token | Vault Alias | Hex / RGBA | Role | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--vt-bg` | `#0b0e11` | Primary trading-floor canvas | `16.35:1` AAA vs `--foreground` |
| `--app-bg` | `--vt-app-bg` | `#080a0d` | Deep terminal gutter & chart well | `17.42:1` AAA vs `--foreground` |
| `--surface` / `--card` | `--vt-surface` | `#161a1e` | Orderbook, ticket & chart modules | `14.78:1` AAA vs `--foreground` |
| `--popover` / `--secondary` | `--vt-surface-2` | `#1e2329` | Command dialog, inputs & secondary buttons | `13.36:1` AAA vs `--foreground` |
| `--muted` | `--vt-surface-3` | `#2b3139` | Active tab fill, keycap & slider track | `11.12:1` AAA vs `--foreground` |
| `--foreground` | `--vt-ink` | `#eaecef` | Primary headings, prices & active labels | `14.78:1` AAA on `#161a1e` |
| `--vt-ink-secondary` | `--vt-ink-secondary` | `#b7bdc6` | Secondary copy & sub-headers | `9.25:1` AAA on `#161a1e` |
| `--muted-foreground` | `--vt-muted` | `#848e9c` | Column headers, timestamps & units | `5.83:1` AA on `#0b0e11` / `5.27:1` AA on `#161a1e` |
| `--primary` / `--accent` | `--vt-gold` | `#f0b90b` | Bullion-gold primary CTA & focus voltage | `10.74:1` AAA with `#0b0e11` ink |
| `--vt-gold-hover` | `--vt-gold-hover` | `#fcd535` | Bullion-gold hover state | `13.55:1` AAA with `#0b0e11` ink |
| `--primary-foreground` | `--vt-on-gold` | `#0b0e11` | Mandatory ink over bullion gold | `10.74:1` AAA on `#f0b90b` |
| `--highlight` / `--success` | `--vt-bid` | `#0ecb81` | Bid prices, Buy CTA, positive delta, depth bars | `9.10:1` AAA on `#0b0e11` / `8.23:1` AAA on `#161a1e` |
| `--vt-on-bid` | `--vt-on-bid` | `#0b0e11` | High-contrast ink on Buy action buttons | `9.10:1` AAA on `#0ecb81` |
| `--destructive` | `--vt-ask` | `#f6465d` | Ask prices, Sell CTA, negative delta, depth bars | `5.49:1` AA on `#0b0e11` / `4.96:1` AA on `#161a1e` |
| `--destructive-foreground` | `--vt-on-ask` | `#0b0e11` | High-contrast ink on Sell action buttons | `5.49:1` AA on `#f6465d` |
| `--warning` | `--warning` | `#f59e0b` | Margin alert & partial-fill amber | `8.14:1` AAA on `#161a1e` |
| `--vt-cyan` | `--vt-cyan` | `#38bdf8` | Perpetual funding basis & custody node status | `8.16:1` AAA on `#161a1e` |
| `--border` | `--vt-border` | `#2b3139` | Standard 1px hairline between modules | Structural partition |
| `--input` | `--vt-border-strong` | `#474d57` | Input field borders & overlay strokes | Structural control outline |

### Light Mode (Transactional — `[data-theme="light"], .light`)

| Semantic Token | Vault Alias | Hex / RGBA | Role | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--vt-bg` | `#fafafa` | Transactional custody & settlement canvas | `15.15:1` AAA vs `--foreground` |
| `--app-bg` | `--vt-app-bg` | `#f2f4f7` | Recessed workspace gutter | `14.36:1` AAA vs `--foreground` |
| `--surface` / `--card` | `--vt-surface` | `#ffffff` | Module cards, wire forms & receipts | `15.82:1` AAA vs `--foreground` |
| `--secondary` | `--vt-surface-2` | `#f2f4f7` | Hover row & subtle control surface | `14.36:1` AAA vs `--foreground` |
| `--foreground` | `--vt-ink` | `#1e2329` | Primary slate ink on light | `15.82:1` AAA on `#ffffff` |
| `--muted-foreground` | `--vt-muted` | `#5e6673` | Table column headers & secondary copy | `5.79:1` AA on `#ffffff` / `5.55:1` AA on `#fafafa` |
| `--primary` / `--accent` | `--vt-gold` | `#c99400` | Accessible light bullion button fill | `7.11:1` AAA with `#0b0e11` ink |
| `--vt-gold-ink` | `--vt-gold-ink` | `#8a6400` | Accessible bullion text/links on light | `5.38:1` AA on `#ffffff` / `5.15:1` AA on `#fafafa` |
| `--primary-foreground` | `--vt-on-gold` | `#0b0e11` | Mandatory dark ink over light bullion fills | `7.11:1` AAA on `#c99400` |
| `--highlight` / `--success` | `--vt-bid` | `#057a4b` | Light bid prices, Buy CTA (`#ffffff` ink) | `5.40:1` AA on `#ffffff` / `5.17:1` AA on `#fafafa` |
| `--destructive` | `--vt-ask` | `#c92a42` | Light ask prices, Sell CTA (`#ffffff` ink) | `5.39:1` AA on `#ffffff` / `5.17:1` AA on `#fafafa` |
| `--warning` | `--warning` | `#9a5504` | Light margin warning & partial fill | `5.71:1` AA on `#ffffff` / `5.47:1` AA on `#fafafa` |
| `--border` | `--vt-border` | `#e6e8ec` | Light 1px hairline border | Structural partition |
| `--input` | `--vt-border-strong` | `#cdd1d6` | Light form input & table border | Structural control outline |

---

## 3. Typography Scale & Tabular Discipline

Vault pairs **Inter** (UI labels, tight institutional headings, navigation) with **JetBrains Mono** (`font-variant-numeric: tabular-nums` enforced across every price, lot size, percentage, spread, and wallet hash). Display headings stay authoritative at weight `600`–`700` so claims hold ground beside dense data grids.

| Role | Font Family | Size (px / rem) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Inter` | `56px` / `3.5rem` | `700` | `1.06` (`59px`) | `-0.03em` | Institutional landing hero headline |
| **Section Display** | `Inter` | `36px` / `2.25rem` | `700` | `1.14` (`41px`) | `-0.025em` | Reserve proofs, security bands, tier headers |
| **Module Heading** | `Inter` | `20px` / `1.25rem` | `600` | `1.30` (`26px`) | `-0.015em` | Custody overview titles, modal headings |
| **Pane Title** | `Inter` | `13px` / `0.8125rem` | `600` | `1.38` (`18px`) | `0em` | Terminal module tab headers (`Order Book`, `Spot`) |
| **Body Standard** | `Inter` | `14px` / `0.875rem` | `400` | `1.50` (`21px`) | `0em` | Documentation copy, confirmations, descriptions |
| **Dense UI Label** | `Inter` | `12px` / `0.75rem` | `500` | `1.33` (`16px`) | `0em` | Ticket field labels, dropdown items, filter chips |
| **Ticker Hero Price** | `JetBrains Mono` | `24px` / `1.5rem` | `600` | `1.15` (`28px`) | `-0.02em` | Top ticker mark price & spread midpoint (`tabular-nums`) |
| **Book / Blotter Row** | `JetBrains Mono` | `12px` / `0.75rem` | `500` | `1.40` (`17px`) | `0em` | Orderbook ticks, lot sizes, fills (`tabular-nums`) |
| **Micro Caption / KBD** | `JetBrains Mono` | `10.5px` / `0.656rem` | `500` | `1.25` (`13px`) | `0.04em` | Column headers, `⌘K` hints, maker/taker bps tags |

---

## 4. Surface, Border & Shadow Grammar

- **Zero-Elevation Terminal Grid**: Place `.vt-module` containers (`var(--surface)`, `1px solid var(--border)`, `4px` radius) over `var(--app-bg)` separated by `4px` (`gap-1`) seams inside active trading workspaces, and `16px`–`24px` gutters inside custody or marketing layouts.
- **Shadow Formula**:
  - **Module Anchor (`--vt-shadow-module`)**: `0 1px 0 rgba(0, 0, 0, 0.45)` in dark (`0 1px 2px rgba(30, 35, 41, 0.04)` in light) — grounds panes without soft halo blur.
  - **Overlay Dialog (`--vt-shadow-overlay`)**: `0 20px 44px -10px rgba(0, 0, 0, 0.72), 0 0 0 1px #474d57` in dark (`0 16px 36px -10px rgba(30, 35, 41, 0.16), 0 0 0 1px #cdd1d6` in light) — strictly for command switchers, confirmation modals, and floating execution toasts.
- **Depth Wash Bars**: Cumulative orderbook liquidity fills render behind row numerals as right-anchored or left-anchored blocks using `var(--vt-bid-wash)` and `var(--vt-ask-wash)` with crisp `2px` ends, never obscuring numeral legibility.

---

## 5. Spacing Cadence & Responsive Grid

- **Base Grid**: `4px` quantum (`4`, `8`, `12`, `16`, `24`, `32`, `72`).
- **Trading Terminal Container**: `max-w-[1440px]`, dense `4px` module gutters, 12-column desktop layout (`3` cols market watchlist / `6` cols price chart + blotter / `3` cols orderbook + spot ticket, or `8/4` simplified split).
- **Marketing & Custody Container**: `max-w-[1280px]`, `72px` section vertical spacing (`48px` on mobile), `16px`–`24px` card gutters.
- **Breakpoints**: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`. Below `1024px`, the terminal stacks vertically into tabbed panes (`Chart` / `Book` / `Trade`) so zero horizontal scroll occurs at `390px`.

---

## 6. Module & Card Archetypes

1. **Market Ticker Strip**: `48px`–`56px` sticky bar carrying pair selector (`BTC/USDT`), live WebSocket beacon, mono mark price, 24h change with icon, 24h quote volume, perpetual funding timer, `⌘K` market switcher, and Light/Dark toggle.
2. **Order Book Depth Module (`.vt-module`)**: Precision tick dropdown (`0.1`, `1.0`, `10.0`), view mode toggle (`Both` / `Bids` / `Asks`), 3-column tabular header (`Price`, `Size`, `Total`), 6 ask rows descending to live spread bar, and 6 bid rows with right-anchored `.vt-depth-bar` fills.
3. **Zero-Latency Spot / Perp Ticket (`.vt-module`)**: `Buy` / `Sell` split rail (`var(--vt-bid)` vs `var(--vt-ask)`), `Limit` / `Market` / `Stop-Limit` tabs, numeric inputs with right-aligned currency unit suffixes (`USDT`, `BTC`), 4 quick-allocation presets (`25%`, `50%`, `75%`, `100%`), fee & total readout, and full-width primary execution CTA.
4. **Custody & Reserves KPI Card**: Compact `4px`-radius module showing metric label, `24px` mono figure, colorblind-safe `<StatusBadge />`, and `<Sparkline />`.
5. **Fee Tier Comparison Column**: Flat `var(--surface)` tier cards divided by `1px solid var(--border)` hairlines; the institutional Prime tier receives a `2px solid var(--primary)` top accent rule and bullion header chip (`#0b0e11` ink) instead of inverting the entire card background.

---

## 7. Do / Don't Guardrails

### Do
- Pair every `var(--primary)` bullion-gold fill with `var(--primary-foreground)` (`#0b0e11`) for `10.74:1` dark / `7.11:1` light AAA legibility.
- Enforce `.vt-tabular` (`font-mono tabular-nums`) and right alignment on all numerical table columns.
- Use `var(--vt-gold-ink)` (`#8a6400`) for inline gold text/links when rendering Light transactional mode.
- Pair every positive/negative delta with both an explicit sign (`+`/`-`) and an icon (`TrendUp`/`TrendDown`).

### Don't
- Never put white text on `#f0b90b` or `#c99400` bullion gold.
- Never use `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-hue neon gradients.
- Never hardcode `#hex` values in JSX templates or rely on pure `#000000` (`bg-black`).
- Never repurpose bid-green (`#0ecb81`) or ask-red (`#f6465d`) for marketing card backgrounds or non-directional neutral buttons.

---

## 8. Component State Recipes, Z-Index & Data-Viz Palette

All component primitives below follow **Vault — Crypto Exchange** full-pill actions paired with `var(--radius)` (`0.25rem`) containers (`--duration-fast: 140ms`, `--disabled-opacity: 0.46`) and bind 100% to semantic CSS custom properties so Light and Dark modes switch with zero hardcoded hex overrides.

### Button State Recipes (`Primary` / `Secondary` / `Ghost`)
- **Primary Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Secondary Button**: `inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`
- **Ghost Button**: `inline-flex items-center justify-center gap-2 rounded-full bg-transparent px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--disabled-opacity)]`

### Input State Recipes (`Default` / `Focus` / `Error` / `Disabled`)
- **Default**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors duration-150`
- **Focus**: `focus:border-[var(--focus-ring)] focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]/25`
- **Error (`aria-invalid="true"`)**: `border-[var(--destructive)] text-[var(--foreground)] focus:border-[var(--destructive)] focus:ring-2 focus:ring-[var(--destructive)]/25` paired with `text-xs text-[var(--destructive)]` inline message
- **Disabled**: `disabled:cursor-not-allowed disabled:bg-[var(--surface-muted)] disabled:border-[var(--border)] disabled:opacity-[var(--disabled-opacity)]`

### Badge & Card / Surface Recipes
- **Neutral Badge**: `inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-[var(--font-mono)] text-xs font-medium text-[var(--muted-foreground)]`
- **Semantic Status Badges**: Pair `text-[var(--success)] border-[var(--success)]/35 bg-[var(--success)]/10`, `text-[var(--warning)] border-[var(--warning)]/35 bg-[var(--warning)]/10`, and `text-[var(--destructive)] border-[var(--destructive)]/35 bg-[var(--destructive)]/10` with a `1.5` dot or Phosphor icon.
- **Resting Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)]`
- **Interactive / Elevated Surface**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]`
- **Recessed Muted Panel**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--foreground)]`

### Z-Index Scale
| Layer | Token / Utility | Purpose |
| :--- | :--- | :--- |
| **Base Canvas** | `z-0` | Page background, subtle grids, ambient backdrop graphics |
| **Content** | `z-10` | Cards, tables, forms, inline metric rails |
| **Sticky Chrome** | `z-20` / `z-30` | Sticky topbars, table headers, pinned side rails |
| **Floating Overlays** | `z-40` | Dropdown menus, popovers, combobox listboxes, tooltips |
| **Dialogs & Palette** | `z-50` | Modal dialogs, slide-over drawers, `⌘K` command palette |
| **Notifications** | `z-[60]` | Live toast banners (`role="status"` / `aria-live="polite"`) |
| **Skip Navigation** | `z-[100]` | Keyboard-only `Skip to main content` focus target |

### Data Visualization Palette (`--chart-1` .. `--chart-5`)

| Token | Light Mode | Dark Mode | Semantic Series Role |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#8a6400` | `#f0b90b` | Primary series & lead KPI trend |
| `--chart-2` | `#057a4b` | `#0ecb81` | Secondary comparison series |
| `--chart-3` | `#c92a42` | `#f6465d` | Positive / throughput / cohort series |
| `--chart-4` | `#0369a1` | `#38bdf8` | Warning / threshold / delta series |
| `--chart-5` | `#474d57` | `#b7bdc6` | Anomaly / error / cap series |
| `--chart-grid` | `rgba(30, 35, 41, 0.08)` | `rgba(234, 236, 239, 0.08)` | Horizontal/vertical axis hairlines |
| `--chart-axis` | `#5e6673` | `#848e9c` | Tabular tick labels & legend captions |

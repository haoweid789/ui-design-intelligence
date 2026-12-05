# APP_PATTERNS.md — 11 Production Screen Blueprints for `uikit-vault` (v2.2.0)

All 11 screens share one coherent sample workflow: **Northstar Prime** (`vault.example.com`) — an institutional crypto exchange and qualified custody platform handling BTC/USDT & ETH/USDT spot execution, perpetual margin desks, reserve attestations, and API key administration.

---

## 1. Marketing Landing Page

- **Default Theme**: Dark (`#0b0e11` canvas, `#161a1e` modules).
- **Layout Architecture**:
  - **Top Navigation (`56px`)**: Northstar Prime bullion wordmark (`var(--primary)` mark + `var(--foreground)` label), 4 links (`Markets`, `Spot`, `Custody`, `Fees`), right cluster (`Log In` ghost button, `Open Desk` `.vt-btn-primary` with `#0b0e11` ink).
  - **Split Institutional Hero (`72px` vertical padding)**: Left 7 columns carry `56px` weight-700 headline (`Sub-Millisecond Spot & Custody Infrastructure`), concise institutional subhead (`var(--vt-ink-secondary)`), dual CTA row (`.vt-btn-primary` + `.vt-btn-secondary`), and 3 inline mono KPI counters (`$18.4B 24h Volume`, `0.8ms Median Match`, `104.2% Audited Reserves`). Right 5 columns embed a live interactive `<OrderBookDepthPanel />` with working tick grouping and bid/ask clicks.
  - **Live Markets Board**: 5-column sortable table (`Pair`, `Last Price`, `24h Change`, `7d Sparkline`, `Action`) using `.vt-tabular`, `<Sparkline />`, and compact `Trade` controls.
  - **Proof-of-Reserves & Security Band**: 3-column `.vt-module` cards (`Segregated Cold Vaults`, `Real-Time Merkle Proofs`, `FIX 4.4 & WebSocket Feeds`) wrapped in `<ScrollReveal />`.

## 2. Exchange Terminal Workspace (`ExchangeTerminalShell`)

- **Default Theme**: Dark (`#0b0e11` / `#080a0d` gutter).
- **Layout Architecture**:
  - Wrap with `<ExchangeTerminalShell />` providing skip link, sticky `56px` ticker header (pair switcher, mark price, 24h delta badge, funding countdown, `⌘K` market switcher, Light/Dark mode switch), and responsive drawer.
  - **12-Column Trading Grid (`gap-1` / `4px` seams)**:
    - Left/Center 6–7 cols: Price-action module (timeframe toggles `1m / 15m / 1H / 4H / 1D`, OHLCV summary header, procedural SVG/Canvas chart) stacked above the **Open Orders / Fill History** blotter.
    - Middle 2–3 cols: `<OrderBookDepthPanel />` connected so clicking any price row updates the limit price inside `<SpotTradeTicket />`.
    - Right 3 cols: `<SpotTradeTicket />` with `Buy`/`Sell` switch, `Limit`/`Market`/`Stop-Limit` tabs, percentage allocation buttons, and `.vt-fill-toast` confirmation receipts.

## 3. Markets List, Watchlist & Activity Blotter + Search/Filter

- **Controls**: Instant ticker search input (`Filter by pair, base, or quote`), market-class filter tabs (`All`, `Spot`, `Perpetual`, `Institutional`), and favorite star toggle.
- **Columns**: Pair symbol + base name, Last Price (`.vt-tabular`), 24h Change (`TrendUp`/`TrendDown` + signed `%`), 24h Quote Volume, 7d `<Sparkline />`, and `Trade` button.
- **Row Interaction**: Hover shifts surface from `var(--surface)` to `var(--vt-surface-hover)` in `90ms`; selecting a row routes directly to the pair terminal or updates the active pair in place.

## 4. Asset & Order Detail View

- **Trigger**: Clicking an open order, fill receipt, or custody asset opens a structured right-hand detail drawer or dedicated detail view (`max-w-[560px]` drawer on desktop, full-screen sheet on mobile) with nested `Escape` dismissal.
- **Contents**:
  - Header: Order ID (`ORD-98412-BTC`), pair (`BTC/USDT`), and `<StatusBadge />` (`FILLED`, `PARTIAL`, `OPEN`, `CANCELLED`).
  - Tabular Fill Breakdown: Side (`BUY` / `SELL`), Order Type (`Limit GTC`), Average Fill Price, Executed Qty vs Order Qty, Maker/Taker Fee (`0.02%`), Execution Latency (`1.1 ms`), and Settlement Hash.
  - Action Footer: `Copy Execution Receipt` (with inline `Check` confirmation) and `Cancel Remaining` (`.vt-btn-ask` when open).

## 5. Settings Affecting Target Screens

- **Settings Panel Sections**:
  1. **Theme & Surface Mode**: Toggle `Dark Trading Floor` (`data-theme="dark"`) vs `Light Transactional` (`data-theme="light"`) — updates every module immediately across Terminal, Custody, and Docs.
  2. **Orderbook Precision & Depth Density**: Select default tick grouping (`0.1`, `1.0`, `10.0`) and row depth (`6`, `10`, `14` levels) — persists to `<OrderBookDepthPanel />`.
  3. **Execution Safeguards**: Toggle `Require order confirmation above $50,000` and `Price-collar protection (+/- 2.5%)` — immediately reflected inside `<SpotTradeTicket />` validation and confirmation banners.
  4. **API Key & IP Allowlist**: Read-only key prefix display, permission scopes (`Read`, `Spot Trade`, `Withdraw Disabled`), and revocation modal.

## 6. Developer Docs & FIX / REST API Reference

- **Layout**: 3-column docs workspace (`240px` collapsible left nav, `760px` readable prose column, `260px` on-this-page outline on desktop).
- **Signature Elements**:
  - Method badges (`GET` in `var(--vt-bid-wash)`/`var(--vt-bid)`, `POST` in `var(--accent-wash)`/`var(--vt-gold-ink)`, `DELETE` in `var(--vt-ask-wash)`/`var(--vt-ask)`).
  - Copyable WebSocket subscription payloads (`wss://stream.example.com/v2/book`) rendered in `var(--vt-surface-2)` with `1px solid var(--border)` and `JetBrains Mono`.
  - Parameter tables with `tabular-nums` rate-limit weights and latency SLAs.

## 7. Fee Schedule & Institutional Tier Matrix (Pricing)

- **Structure**: 3-column `.vt-module` tier comparison (`Desk Standard`, `Prime Institutional` featured, `Market Maker VIP`) plus a compact tabular volume schedule.
- **Featured Highlight**: `Prime Institutional` sits on `var(--surface)` with a `2px solid var(--primary)` top border bar and a bullion-gold `Most Active` badge (`#0b0e11` ink) — never flooding the whole card yellow.
- **Columns**: 30d Volume Threshold, Maker Fee (`0.04%` -> `0.00%` -> `-0.01%` rebate), Taker Fee (`0.08%` -> `0.03%` -> `0.015%`), API Rate Limit, Custody SLA, and `.vt-btn-primary` / `.vt-btn-secondary` action.

## 8. Authentication & Hardware Security Key Flow

- **Surface**: Clean centered `420px` `.vt-module` over `var(--background)` (supports both Dark default and Light transactional mode).
- **Flow**: Institutional work email (`ops@example.com`), password with show/hide toggle, primary `.vt-btn-primary` sign-in button, divider, and **Hardware Passkey / FIDO2** secondary button (`LockSimple` icon).
- **Security Signals**: Phishing-guard domain check badge (`https://vault.example.com`) and explicit 2FA TOTP 6-digit tabular input with auto-advance.

## 9. Create / Edit Form — Order Entry & Custody Withdrawal

- **Spot / Perp Order Form (`<SpotTradeTicket />`)**:
  - Side toggle (`Buy` / `Sell`), Order Type tabs (`Limit`, `Market`, `Stop-Limit`), numeric inputs with inline suffix labels, `25%/50%/75%/100%` allocation pills, live available balance check, and clear inline validation messages (`aria-invalid` + `aria-describedby`).
- **Custody Cold-Vault Withdrawal Form**:
  - Light transactional mode option, asset picker (`BTC`, `ETH`, `USDC`), allowlisted destination vault selector, network fee estimate in `JetBrains Mono`, quorum approval progress (`2 of 3 signers`), and explicit two-step review confirmation.

## 10. Empty, Loading & Disconnected/Error States

- **Loading Skeleton**: Calm `var(--muted)` hairline bars matching exact row heights (`24px` book rows, `40px` table rows) with restrained opacity shift; zero spinning full-screen overlays.
- **Empty Blotter / No Open Orders**: Centered icon (`FolderSimple` / `BookOpen`), single-line explanation (`No open limit orders on BTC/USDT`), and direct action (`Populate limit from best bid`).
- **Feed Disconnected / Rejection Error**: Inline `var(--destructive-wash)` banner with `1px solid var(--destructive-border)`, `Warning` icon, crisp reason (`Matching engine feed interrupted — reconnecting in 2s` or `Insufficient available USDT margin`), and explicit `Reconnect Feed` / `Adjust Size` button.

## 11. Global Exchange Footer

- **Layout**: Border-top `1px solid var(--border)` over `var(--surface)` (or optional light transactional reset on standalone marketing pages), `max-w-[1280px]` container with 5 structured link columns (`Markets`, `Execution`, `Custody`, `Developers`, `Compliance`), real-time system status chip (`Matching Engine: 99.998% Operational`), and bottom legal/risk disclosure strip in `12px` `var(--muted-foreground)`.

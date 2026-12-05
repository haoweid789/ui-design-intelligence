# CONTENT.md — Voice, Microcopy & Tabular Formatting for `uikit-vault` (v2.2.0)

Vault speaks like a **senior institutional execution desk**: exact, calm, transparent about risk and settlement mechanics, and completely free of retail hype, exclamation marks, or speculative promises.

---

## 1. Brand Voice & Tone Principles

| Attribute | Do Write | Never Write |
| :--- | :--- | :--- |
| **Authoritative & Calm** | `Sub-millisecond matching across 140 spot and perpetual pairs.` | `To the moon! Supercharge your crypto gains today!` |
| **Mechanism-First** | `Segregated multi-signature cold storage with hourly Merkle attestations.` | `Bank-grade next-gen security you can trust 100%!` |
| **Risk-Transparent** | `Estimated fee: 0.02% maker · 0.05% taker. Slippage depends on depth.` | `Zero-stress instant trades with effortless profits.` |
| **Scannable Action Verbs** | `Place Buy Order`, `Cancel Open Orders`, `Export Audit CSV`, `Rotate API Key` | `Let's Go`, `Submit Now`, `Click Here`, `Awesome!` |

---

## 2. Tabular Numeric Formatting Rules

Every numeric figure MUST render in `JetBrains Mono` with `font-variant-numeric: tabular-nums` (`.vt-tabular`):

- **Quote Prices**: Match pair tick precision exactly — `94,280.50` for `BTC/USDT` (2 decimals), `3,418.25` for `ETH/USDT` (2 decimals), `184.62` for `SOL/USDT` (2 decimals), `0.000482` for sub-cent pairs (6 decimals). Always pad trailing zeros so decimal points stack vertically.
- **Quantities & Depth Totals**: Fixed precision per base asset (`0.4250 BTC`, `12.800 ETH`). Right-align numeric columns in tables and orderbooks.
- **Signed Percentages & Funding Rates**: Always display explicit `+` or `-` signs (`+2.48%`, `-0.84%`, `+0.0100% / 8h`). Never omit `+` on positive deltas.
- **Basis Points & Latency**: Use lowercase units with single space or compact form consistent across a module (`1.5 bps`, `0.8 ms`, `104.2%`).
- **Addresses & Order IDs**: Truncate long hashes cleanly with center ellipsis and monospace formatting (`0x74a9…c81f`, `ORD-98412-BTC`) paired with a one-click `Copy` action.

---

## 3. Microcopy Patterns for Core States

### Order Ticket & Validation
- **Empty quantity**: `Enter order quantity in BTC or choose an allocation preset.`
- **Insufficient balance**: `Order notional ($18,856.10) exceeds available balance ($12,450.00 USDT).`
- **Price collar warning**: `Limit price is 4.2% above mark price ($94,280.50). Confirm intent before routing.`
- **Fill confirmation toast**: `Filled · Buy 0.2500 BTC @ 94,280.50 USDT · Fee 4.71 USDT`

### Empty States
- **Open Orders**: `No open orders on BTC/USDT.` + action `Fill from best bid`
- **Watchlist Search**: `No markets match "XYZ". Clear filter to view all spot and perpetual pairs.`
- **API Keys**: `No active API keys. Create a read-only or spot-execution key with an IP allowlist.`

### Error & Connectivity States
- **WebSocket Drop**: `Orderbook feed disconnected. Attempting automatic reconnect (attempt 2 of 5).` + `Reconnect now`
- **Rate Limit**: `API request cap reached (1,200 weight/min). Retry after 14s or enable WebSocket streaming.`
- **Custody Quorum Hold**: `Withdrawal queued — awaiting 1 additional hardware signer approval before broadcast.`

---

## 4. Neutral Entity Fixtures

Use only brand-safe institutional entities and RFC 2606 domains in demos, docs, and templates:
- **Sample Exchange / Entities**: `Northstar Prime`, `Kestrel Custody`, `Vesper Liquidity`, `Arbor Clearing`, `Helios Markets`, `Cinder Labs`.
- **Domains & Emails**: `vault.example.com`, `api.example.com`, `desk@example.com`, `custody@example.com`.

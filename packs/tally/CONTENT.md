# CONTENT.md — Voice, Financial Microcopy & Tabular Formatting (v2.2.0)

## 1. Editorial Voice & Tone

**Tally — Corporate Spend** speaks like a sharp corporate controller: calm, concise, numerical, and zero-fluff.

- **Direct & Verifiable**: Lead with the concrete financial outcome (`Auto-block out-of-policy spend before swipe`), never vague hype (`Revolutionize your financial journey`).
- **Two-Tone Clause Discipline**: Put the factual claim in the ink lead clause (`Close books in hours.`) and the operational proof in the muted continuation (`Automated receipts, policy rules, and real-time ERP sync.`).
- **Imperative Action Labels**: Use crisp 2–3 word verb phrases on controls (`Issue card`, `Freeze card`, `Approve spend`, `Export CSV`, `Sync journal`). Avoid generic `Submit` or `Click here`.
- **Neutral Original Entities**: In examples, demos, and documentation, use neutral organizations (`Northstar Labs`, `Kestrel Cloud`, `Vesper Logistics`, `Arbor Bio`, `Helios Freight`, `Cinder Works`) and RFC 2606 domains (`example.com`).

---

## 2. Mandatory Tabular Number & Currency Rules

Every numeric readout in tables, KPI strips, virtual cards, and settings MUST apply `font-mono tabular-nums` (`.tl-tabular`):

| Data Type | Canonical Format | Alignment | Example |
| :--- | :--- | :--- | :--- |
| **Ledger Transaction Amount** | Currency symbol + thousands separator + 2 decimals | Right-aligned | `$12,480.00` |
| **Treasury Balance (KPI)** | Full exact precision or clean `$4.82M` with exact tooltip | Left in KPI card | `$4,820,450.00` |
| **Treasury Yield / APY** | Two decimal places + `APY` suffix | Right / Inline mono | `4.85% APY` |
| **Utilization Ratio** | Rounded integer or one decimal + `%` | Right-aligned | `71.4%` |
| **Card Last-4** | Four bullets + single space + 4 digits | Left / Mono | `•••• 4821` |
| **Transaction / Receipt ID** | Uppercase prefix + year + sequence | Left / Mono | `TXN-2026-904` |
| **Date & Time** | ISO short or `MMM DD, HH:mm` (24h UTC/local) | Left / Mono | `Dec 04, 14:20` |

---

## 3. Microcopy Patterns for States

### Empty States
- **Filtered Ledger Empty**:
  - Title: `No transactions match these filters`
  - Body: `Adjust the policy status, department, or merchant search to review activity.`
  - CTA: `Reset filters`
- **No Virtual Cards Issued**:
  - Title: `No active virtual cards`
  - Body: `Issue a merchant-locked card with a monthly spend cap to track team software and travel.`
  - CTA: `Issue virtual card`

### Error & Policy Block Copy
- **Out-of-Policy Flag**: `Exceeds $500.00 single-meal threshold — controller approval required.`
- **Missing Receipt Reminder**: `Receipt required for charges over $75.00. Forward to receipts@northstar.example.com.`
- **API / Sync Failure**: `Unable to sync 4 journal entries to ERP. No records were modified — retry connection.`

### Confirmation Toast Copy
- `Approved $4,250.00 for Kestrel Cloud (TXN-2026-904).`
- `Card •••• 4821 frozen. New authorizations will decline immediately.`
- `Monthly cap updated to $25,000.00 for Infrastructure.`
- `Copied card reference •••• 4821 to clipboard.`

# Payflow — Voice, Microcopy & Payment Formatting (v2.2.0)

---

## 1. Editorial Monochrome Payments Voice

Payflow speaks with **short, confident, human precision** — monumental poster headlines paired with crisp, jargon-free utility labels underneath.

- **Direct & Energetic**: Write `"Split $148.00 across 4 friends — $37.00 each"` instead of `"Leverage our collaborative multi-party disbursement engine"`.
- **Action-First Capsule Labels**: `Send Now`, `Split Bill`, `Freeze Card`, `Inspect Receipt`, `Calculate Fees`.
- **Transparent Fee Disclosure**: Always surface exact fees (`$0.00 Standard Balance` or `1.5% Instant Card`) directly above the submit capsule before a customer taps send.

---

## 2. Mandatory Currency & Split Formatting

1. **Currency Formatting**: Format every balance, send total, per-person share, and merchant fee via `.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })` inside `.pf-mono` (`tabular-nums`).
2. **Signed Receipt Deltas**: Prefix incoming reimbursements and payouts with `+` (`+$84.00`, emerald `--pf-success`) and outgoing sends/taps with `-` (`-$148.00`, jet `--pf-ink`).
3. **Contact Handles**: Format peer handles cleanly in lowercase mono (`@maya.lin`, `@devon.park`, `@sofia.m`, `@noah.patel`).
4. **Card Suffixes**: Show four bullets + last four digits (`•••• 7742`) alongside clear network status (`Active`, `Frozen`, `Contactless On`).

---

## 3. Canonical Empty, Loading & Error Copy

| State | Headline | Supporting Copy | Primary Action |
| :--- | :--- | :--- | :--- |
| **Empty Wallet Filter** | `No receipts match your filter` | `Try clearing your search query or switching back to All Types to inspect recent activity.` | `Reset Filters` |
| **Invalid Amount** | `Enter an amount above 0.00` | `Specify the payment or total bill amount to calculate each share.` | Focus amount input |
| **No Recipients Picked** | `Select at least one person` | `Pick one or more contacts below to send directly or split the total.` | Focus contact chips |
| **Exceeds Wallet Balance** | `Amount exceeds wallet balance` | `Top up your Payflow balance or lower the send amount to continue.` | `Adjust amount` |
| **Payment Sent** | `Sent $148.00 · Ref PFX-2026-412` | `Added to your Wallet receipt ledger with instant session settlement.` | `View in Wallet` |

# Bankline — Voice, Microcopy & Financial Formatting (v2.2.0)

---

## 1. Institutional Banking Voice

Bankline communicates with **calm clarity, direct accountability, and zero hype**. Customers checking their mortgage escrow or initiating a transfer want exact numbers, clear settlement windows, and unambiguous commitment wording.

- **Clear & Verifiable**: Write `"Transfer $450.00 from Total Checking (•••• 4812) to Premier Savings"` instead of `"Move your cash like magic!"`.
- **Action-Specific Verbs**:
  - **Trust Blue CTAs**: `Sign in`, `Send transfer`, `View statement`, `Lock card`, `Schedule branch visit`.
  - **Forest Green Commit CTAs**: `Open Total Checking`, `Open Premier Savings`, `Apply for Rewards Card`.
- **Transparent Disclosures**: State APY effective dates, minimum balance rules, and monthly fee waivers plainly in `.bk-disclosure` blocks.

---

## 2. Mandatory Financial & Tabular Formatting

1. **Currency Formatting**: Always format currency using `Intl.NumberFormat("en-US", { style: "currency", currency })` or `.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })` — never raw `$18420.5` or ungrouped `$128490`.
2. **Signed Ledger Deltas**: Prefix incoming deposits with `+$` (`+$3,840.00`, forest green `--bk-success`) and outgoing debits with `-$` (`-$1,650.00`, primary ink `--bk-ink`).
3. **Masked Account Numbers**: Default to four bullets + last four digits (`•••• 4812`) with an explicit user-controlled reveal setting (`0041-8892-4812`) for privacy in shared spaces.
4. **Rates & Timestamps**: Show APY to two decimal places (`4.35% APY`) and statement dates in unambiguous short format (`Dec 04, 2026`).

---

## 3. Canonical Empty, Loading & Error Copy

| State | Headline | Supporting Copy | Primary Action |
| :--- | :--- | :--- | :--- |
| **Empty Statements** | `No matching transactions` | `No posted or pending entries match your current account filter and search term.` | `Reset Filters` |
| **Insufficient Funds** | `Transfer exceeds available balance` | `Enter an amount up to the available balance in your selected source account.` | Focus amount input |
| **Daily Limit Exceeded** | `Exceeds $10,000.00 daily limit` | `Split large domestic transfers across business days or request a wire authorization.` | `Adjust amount` |
| **Transfer Posted** | `Transfer scheduled — Ref TRN-2026-8841` | `Available balances have been updated immediately for this preview session.` | `View in Statements` |
| **Clipboard Fallback** | `Copy unavailable in this browser` | `Select the install command text directly and press Ctrl+C / Cmd+C to copy.` | `Dismiss` |

# Neobank — Metal Banking Content & Microcopy Guide (`CONTENT.md`)

## 1. Voice & Tone

Neobank writes like a **calm, authoritative private banking desk**: crisp, transparent, and concise. Avoid hype adjectives, emoji clutter, or vague disclaimers. Lead with concrete figures (interbank exchange rates, settlement rail names, exact fee schedules).

- **Action Labels**: Two to three words in sentence case on sharp pills (`Convert now`, `Freeze card`, `Send transfer`, `Order Metal`).
- **Rate Transparency**: Always display the exact base-to-quote rate (`1 USD = 0.9184 EUR`) alongside the clearing rail (`SEPA Instant`, `SWIFT gpi`) and basis-point spread (`0 bps weekday`).

---

## 2. Tabular Currency & Numerical Formatting Rules

1. **Grouping & Decimals**: Format all monetary figures using `.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })` for USD/EUR/GBP and `0` fractional digits for JPY (`¥1,420,800`). Never render raw ungrouped digits like `$128490.5`.
2. **Tabular Alignment**: Wrap every balance, FX rate, spread, and card last-4 in `.nb-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`) so columns align vertically and live conversions never jitter horizontally.
3. **Signed Deltas**: Prefix credit/yield changes with `+` (`+$1,240.00`, `+4.75% APY`) and debits with `−` (`−€840.00`).
4. **Masked Card Identifiers**: Render masked payment credentials as `•••• •••• •••• 8419` with an explicit `Reveal digits` / `Hide digits` toggle (`aria-pressed`).

---

## 3. Canonical Empty, Loading & Error Microcopy

- **Empty Ledger Search**:
  - Title: `No transfers match your current filters`
  - Body: `Clear the search term or switch currency filter back to All to inspect recent cross-border settlements.`
  - CTA: `Reset filters`
- **Card Frozen Confirmation**:
  - Status: `Metal card •••• 8419 frozen`
  - Detail: `New contactless, online, and ATM authorizations are blocked instantly. Recurring vault transfers remain unaffected.`
- **FX Conversion Error / Insufficient Balance**:
  - Alert: `Conversion exceeds available USD vault balance ($64,200.00). Enter a lower amount or fund your vault first.`
- **Clipboard Fallback**:
  - Notice: `Clipboard access was blocked by the browser. Select the command block manually to copy.`

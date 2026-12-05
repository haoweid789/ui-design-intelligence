# CONTENT.md — Ledger Fintech Voice, Formatting & Sample Data (v2.2.0)

## 1. Editorial Voice & Tone
- **Authoritative & Transparent**: Speak with engineering precision and financial clarity. Explain fees, settlement windows, and API semantics plainly without marketing hype or vague superlatives.
- **Quantifiable Claims Only**: Prefer concrete, verifiable telemetry (`$142,890.00 net volume`, `99.998% API uptime`, `140ms median authorization`, `2.9% + 30¢ domestic card rate`) over generic slogans like *"blazing fast"* or *"game-changing"*.
- **Dual-Tone Display Clauses**: Structure marketing headlines as a crisp primary assertion in `var(--foreground)` followed by a concise clarifying clause in `var(--muted-foreground)` (e.g., *"Financial infrastructure to grow your revenue."* + *"Accept payments, automate billing, and settle globally with one API."*).

## 2. Financial Microcopy & Format Standards
- **Currency & Numerals**: Always format currency with explicit symbols and decimal precision (`$1,130.00`, `$42.00 USD`, `2.9% + 30¢`) inside `.ld-tabular` (`font-mono tabular-nums`).
- **Identifiers & Timestamps**: Use realistic, deterministic prefixes in monospace:
  - Charges: `ch_3Q8x9L2a`
  - Payment Intents: `pi_9M4k2R7v`
  - Invoices: `INV-2026-084`
  - Webhook Events: `payment_intent.succeeded`, `payout.paid`, `charge.dispute.created`
  - Timestamps: ISO-aligned compact dates (`2026-12-04 09:42 UTC`).
- **Actionable Error & Confirmation Copy**:
  - Card declines and webhook failures must state the exact cause and recovery action (e.g., `"Webhook endpoint returned HTTP 504 — verify TLS listener and click Retry."`).
  - Destructive controls (`Revoke live key`, `Issue full refund`) must name the exact object being affected and never rely on bare `"OK"` / `"Submit"` labels.

## 3. Strict Brand-Safety & Sample Entities
- **Approved Sample Entities**: Use original, neutral names such as `Meridian Treasury`, `Northstar`, `Canopy`, `Ledger`, and `Harbor Logistics`.
- **Safe Domains & Endpoints**: Always use RFC 2606 domains (`example.com`, `api.example.com`, `finance@example.com`) and dummy credential placeholders (`EXAMPLE_API_KEY`, `pk_test_example`).
- **Zero Third-Party Trademarks**: Never reference third-party company names, product UIs, customer logos, or borrowed metrics in generated copy, invoices, or SDK examples.

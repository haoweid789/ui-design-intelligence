# CONTENT.md — Cipher Voice, Microcopy & Brand-Safe Fixtures (v2.2.0)

Cipher copywriting speaks engineer-to-engineer: concise, verifiable, code-first, and free of padded marketing superlatives.

---

## 1. Editorial Voice & Microcopy Rules

- **Lead With Mechanism & Proof**: Open hero and feature headlines with concrete developer outcomes (`"Email for developers"`, `"Signed webhooks with sub-40ms dispatch"`) supported by measurable telemetry (`99.98% delivered`, `34ms median latency`, `TLS 1.3 + DKIM verified`) rather than vague buzzwords (`revolutionary`, `game-changing`, `magical`).
- **Verb-Led Action Labels**: Start buttons and commands with exact operational verbs (`Test Send`, `Replay`, `Create API Key`, `Verify DKIM`, `Copy cURL`). Avoid vague `Submit` or `Learn More`.
- **Headline & Prose Budgets**:
  - Hero `Newsreader` H1: 3–6 words (`Email for developers.`).
  - Section `Newsreader` H2: 3–7 words with tight `-0.05em` tracking (`Integrate in five lines.`).
  - Feature cards: 1 concise headline + maximum 2 sentences (18–28 words).

---

## 2. Numeric, HTTP & Identifier Formatting

Every identifier, metric, and code fragment renders in `JetBrains Mono` (`font-mono tabular-nums`):
- **HTTP Statuses**: Always prefix protocol status explicitly (`HTTP 200`, `HTTP 422`, `HTTP 500`).
- **Latencies & Rates**: Use compact unambiguous units (`34ms`, `18ms`, `99.98%`, `1,420 req/s`).
- **Object Identifiers**: Use consistent prefixed IDs: email IDs (`cph_992a`, `cph_9x41k`), webhook event IDs (`wh_evt_91a4f`), masked API keys (`cph_live_99a1...`), and UTC timestamps (`16:21:08 UTC`).

---

## 3. UI State Copy Templates

| UI State | Cipher Copy Pattern |
| :--- | :--- |
| **Empty Stream** | Title: `No webhook deliveries recorded in this window` · Body: `Dispatch a test email or trigger a signed webhook event to inspect live payloads.` · CTA: `Send Test Email` |
| **Validation Error** | `Recipient must be a valid RFC 5322 email address (e.g., dev@example.com).` |
| **API Outage Banner** | `HTTP 503: Telemetry ingestion shard eu-central-1 timed out after 8s.` · Action: `Retry` |
| **Destructive Confirm** | `Revoking mail.example.com immediately halts DKIM signing for 4 active API keys. Type mail.example.com to confirm.` |
| **Clipboard Feedback** | Button toggles `Copy` → `Copied` for `1.6s` (or `Copy failed` on clipboard rejection). |

---

## 4. Brand-Safe Sample Entities & Overflow Hygiene

- **Approved Brand & Team Fixtures**: `Cipher`, `Northstar`, `Meridian`, `cipher-sdk`.
- **Approved RFC 2606 Domains & Addresses**: `api.example.com`, `hooks.example.com`, `mail.example.com`, `team@example.com`, `dev@example.com`, `alex@example.com`.
- **Strict Brand Safety**: Never include third-party trademarks, company names, or borrowed SDK package names anywhere in snippets, fixtures, or docs.
- **Truncation**: Apply `truncate` and `min-w-0` on endpoint URLs, headers, and masked keys so narrow `390px` mobile screens never experience horizontal overflow.

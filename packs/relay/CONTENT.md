# CONTENT.md — Relay — AI Chatbot & Support Voice & Copy (v2.2.0)

Relay copywriting sounds like a calm, empathetic senior support operations lead: warm, clear, falsifiable, and respectful of customers' time.

---

## 1. Editorial Voice & Microcopy Rules

- **Helpful & Concrete Over Hype**: State measurable support outcomes (`"68% median deflection with cited docs"`, `"1m 18s median first response"`, `"184 indexed help articles"`) rather than generic hype (`"magical AI"`, `"revolutionary synergy"`).
- **Action-First Support Verbs**: Label controls with direct agent actions (`Send reply`, `Mark Resolved`, `Re-index`, `Escalate to Tier 2`, `Insert macro`, `Reset filters`) instead of vague `Submit` or `OK`.
- **Conversational Hierarchy**:
  - Hero headline: 5–10 words expressing human + AI teamwork (`"Augment your customer experience. AI built to back your support team."`).
  - Chat bubbles: Scannable 1–3 sentence blocks stating verification, action taken, and expected wait time (`"Sending your recovery link now — check your inbox in 30s."`).
  - Macro chips: Prefix with `+` and clear action text (`+ Send verified 2FA reset link`).

---

## 2. Ticket, SLA & Confidence Formatting

Every quantitative or operational token MUST use `font-mono tabular-nums`:
- **Ticket Identifiers**: Prefix with `#RLY-` (`#RLY-2041`, `#RLY-2088`).
- **SLA Countdowns & Latencies**: Compact units (`1m 42s`, `4m 10s left`, `280 ms`).
- **Confidence & Deflection Ratios**: Explicit percentages (`96%`, `68.4%`, `+6.2%`).
- **Document Counts**: Clear noun pairing (`142 pages`, `184 docs`, `12 unassigned`).

---

## 3. UI State Copy Templates

| UI State | Relay Copy Pattern |
| :--- | :--- |
| **Empty Queue** | Title: `Inbox zero` · Body: `Every assigned conversation is resolved or awaiting customer reply.` · CTA: `Reset filters` |
| **Composer Validation** | `Enter a reply message or choose a verified macro before sending.` |
| **Delivery Error** | `DELIVERY_TIMEOUT (502): Outbound email relay failed for beth@example.com.` · Action: `Retry delivery` |
| **Low-Confidence Source** | `Below 80% grounding threshold — re-index docs.example.com/billing before enabling auto-reply.` |
| **Toast Confirmation** | `Ticket #RLY-2041 marked Resolved · SLA met in 1m 42s.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Workspaces & Contacts**: `Relay`, `Northstar`, `Meridian`, `Alder`, `Beth Chen (beth@example.com)`, `Marcus Vance (marcus@example.com)`, `Jane Patel (jane@example.com)`.
- **Approved Sample URLs**: `https://docs.example.com/help`, `https://docs.example.com/security`, `https://docs.example.com/billing` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party helpdesk or software trademarks anywhere in UI text, seed tickets, or documentation.
- **Mobile Overflow Safety**: Apply `truncate` and `min-w-0` on ticket subjects, grounding URLs, and workspace headers so long strings never trigger horizontal scroll at `390px`.

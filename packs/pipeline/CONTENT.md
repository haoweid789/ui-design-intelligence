# CONTENT.md — Pipeline — Automation Studio (v2.2.0)

## 1. Brand Voice & Tone

Pipeline speaks like a **calm, experienced operations engineer pairing beside you**: direct, concrete, warm without gimmicks, and strictly allergic to vague hype. Every label tells the user what happens next in plain operational verbs (`Trigger`, `Enrich`, `Route`, `Notify`, `Replay`, `Publish`).

- **Concise Action Labels**: Use `2–3` words on primary buttons (`Run Test`, `Publish Flow`, `Save Policies`, `Replay Run`).
- **Concrete Operational Copy**: Prefer *"Routes invoices >= $2,500 to finance-ops"* over *"Supercharge your enterprise synergy"*.
- **Honest Preview Boundaries**: Clearly label preview-only forms or simulated webhook runs (*"Simulated execution — runs locally in browser state"*).

---

## 2. Numerals, Timestamps & Formatting Rules

1. **Tabular Numerals Everywhere**: Wrap every metric, latency reading, task quota, price, and HTTP code in `.pp-mono` (`font-variant-numeric: tabular-nums`).
2. **Locale Grouping**: Always format integers >= 1,000 with `.toLocaleString("en-US")` (`480,200 tasks`, `$2,850`, `1,420 ms` — NEVER `480200` or `$2850`).
3. **Explicit Units**: Always append units with a non-breaking or clean single space (`18 ms`, `99.98%`, `HTTP 429`, `50,000 tasks/mo`).
4. **Canonical Run IDs**: Prefix run identifiers deterministically (`RUN-8421`, `WH-309`) in uppercase monospace.

---

## 3. Microcopy Templates (Empty, Error, Toast)

| State | Headline | Body Copy | Action CTA |
| :--- | :--- | :--- | :--- |
| **Empty Run Search** | `No matching runs found` | `No executions matched your query and status filter.` | `Reset filters` |
| **Bypassed Step Notice** | `Step bypassed` | `This step is toggled off and will be skipped during the next test run.` | `Enable step` |
| **HTTP 429 Auto-Retry** | `Rate limit absorbed` | `Upstream returned HTTP 429. Auto-retry succeeded on attempt 2 after 180 ms.` | `Inspect trace` |
| **Upstream Failure** | `Step 02 failed (HTTP 502)` | `Enrichment endpoint timed out after 3,000 ms. Payload saved to dead-letter queue.` | `Replay step` |
| **Settings Saved Toast** | `Execution policies saved` | `Builder latency badges and History defaults updated for this session.` | `Dismiss` |
| **Clipboard Fallback** | `Clipboard blocked` | `Select the command text manually and press Cmd/Ctrl+C to copy.` | — |

---

## 4. Neutral Sample Entities

Use only clean, brand-safe fictional organizations and RFC 2606 domains:
- Organizations: `Northstar Ops`, `Kestrel Cloud`, `Vesper Billing`, `Arbor Logistics`, `Helios Labs`, `Cinder Retail`, `Loomis Health`.
- Endpoints: `https://hooks.northstar.example.com/v2/invoices`, `ops@northstar.example.com`.

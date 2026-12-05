# Mint — Developer Docs — Content, Voice & Microcopy Guide (`v2.2.0`)

Developer documentation succeeds when an engineer finds the right endpoint, copies a working command, and verifies a response in under 60 seconds. Mint copy is **concise, declarative, verifiable, and zero-fluff**.

---

## 1. Voice & Tone Principles

- **Direct & Action-First**: Lead headings and buttons with exact developer verbs (`Create a webhook`, `Verify HMAC signatures`, `Send Request`, `Rotate secret`) instead of vague marketing slogans.
- **Honest Technical Precision**: State exact defaults, rate limits, byte caps, and error codes (`120 req/min`, `256 KB max payload`, `HTTP 429`) rather than subjective adjectives like *"blazing fast"* or *"seamless"*.
- **Calm Under Failure**: Error callouts explain *what failed*, *why it happened*, and *the exact next command or header to fix it*.
- **Neutral Sample Entities Only**: Use neutral original names (`Northstar`, `Kestrel`, `Arbor`, `Vesper`, `Helios`, `Cinder`) and RFC 2606 domains (`api.northstar.example.com`, `hooks.arbor.example.com`, `dev@vesper.example.com`). Never reference external trademarks or third-party platforms.

---

## 2. Microcopy Patterns

| Surface | Good Mint Copy | Avoid |
| :--- | :--- | :--- |
| **Search Placeholder** | `Search guides, REST endpoints, or SDK commands...` | `Search anything here!` |
| **Primary Playground CTA** | `Send Request` / `Sending...` | `Submit` / `Go` |
| **Copy Confirmation** | `Copy` → `Copied` (reset after `2000ms`) | Icon-only flash with no text confirmation |
| **Required Parameter** | `REQUIRED` + `string · Workspace identifier (ws_...)` | `This field is mandatory please fill it out` |
| **Deprecation Callout** | `Deprecated in v2.4 — migrate to /v2/events by Jun 2027.` | `This old endpoint might stop working someday.` |
| **Empty Search Result** | `No matching guides, schemas, or endpoints.` | `Oops! Nothing found :(` |
| **Rate-Limit Error** | `429 Rate Limit Exceeded — Retry after 18 s (X-RateLimit-Reset).` | `Something went wrong, try again later.` |

---

## 3. Tabular Numerals & Formatting Standards

Every numeric metric, latency, status code, version stamp, and quota MUST apply `.mt-mono` (`font-family: var(--font-mono); font-variant-numeric: tabular-nums;`):

- **HTTP Status**: Always pair numeric code + canonical phrase (`200 OK`, `201 Created`, `401 Unauthorized`, `429 Too Many Requests`).
- **Latency & Duration**: Integer milliseconds with space (`64 ms`, `184 ms`) or two-decimal seconds (`1.24 s`).
- **Uptime & Delivery Rates**: Two decimal places (`99.98%`, `99.99%`).
- **Timestamps**: Strict ISO-8601 UTC (`2026-12-04T08:15:22Z`) inside JSON payloads and logs; short month/day (`Dec 04, 2026`) in changelog timelines.
- **Identifiers**: Prefixed opaque tokens (`ws_kestrel_01`, `whk_01J9M4V8`, `dlv_01J9M8`, `nst_live_9f83a1`) so developers immediately distinguish resource types.

---

## 4. Prose Measure & Scannability Rules

- Cap reading paragraphs at `68ch–74ch` (`mt-prose`).
- Break dense API explanations every 3–4 sentences with a concrete `.mt-code-slab`, a parameter table, or a `<CalloutCard />`.
- Wrap every route segment, header name (`Authorization`, `X-Northstar-Signature`), environment variable (`NORTHSTAR_API_KEY`), and JSON field (`workspace_id`) in `.mt-inline-code`.

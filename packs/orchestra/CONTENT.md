# CONTENT.md — Orchestra Voice, Telemetry Microcopy & Sample Data (v2.2.0)

## 1. Editorial Voice & Tone

- **Calm, Observability-First Engineering Voice**: Speak with quiet precision. Anchor headlines and subtitles in verifiable runtime mechanics (`Inspect every span in under 150 ms`, `Scoped OAuth sandboxes for multi-agent graphs`) rather than hype adjectives (`magical`, `autonomous revolution`, `next-gen`).
- **Monospace Imperatives for Controls**: Buttons, tabs, and nav labels stay terse (1–3 words) and start with concrete verbs (`Run Graph`, `Attach`, `Reconnect stream`, `Export OTLP`, `Append step`, `Dispatch test run`).
- **Sentence Case Narrative + Uppercase Micro Eyebrows**: Use sentence case for headlines, panel titles, and status labels (`Bound Sandbox Connectors`, `Trace stream unavailable`). Reserve ALL CAPS strictly for `10px`–`11px` `JetBrains Mono` eyebrows (`TOOL ACTION REGISTRY`), span-kind badges (`PLAN`, `LLM`, `TOOL`, `EVAL`), and `<kbd>` hints (`ESC`, `⌘K`).

---

## 2. Tabular Figures & Technical Formatting

Every numeric telemetry field MUST render in `oc-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`):
- **Trace & Span IDs**: Lowercase underscore prefixes (`trc_9f4a21c`, `sp_01`–`sp_05`).
- **Latency & Timestamps**: Space before unit (`28 ms`, `142 ms`, `p95 36 ms`, `16:04:11.004`).
- **Token Flow**: Input-to-output arrow (`412 → 84 tok`, `1,180 → 268 tok`).
- **Scope & Auth Labels**: Explicit colon syntax (`read:accounts`, `query:readonly`, `verify:pii`) paired with concrete auth standards (`OAuth 2.1`, `Scoped Key`, `mTLS`).

---

## 3. Canonical Application Microcopy

| State / Surface | Standard Copy Pattern |
| :--- | :--- |
| **Empty Trace Panel** | Title: `No trace spans captured yet` · Body: `Trigger an agent graph run to inspect hierarchical LLM calls, tool latencies, and guardrails.` · CTA: `Dispatch test run` |
| **Stream Error Banner** | Title: `Trace stream unavailable` · Code: `Trace ingestion stream interrupted (HTTP 503).` · CTA: `Reconnect stream` |
| **Command Palette Prompt** | Placeholder: `Search agent graphs, trace IDs, or tool connectors...` · Empty: `No matching graph commands for "{query}".` |
| **Connector Matrix Footer** | `{boundCount} of {total} tools attached to active graph router` · `Scoped sandbox execution enabled` |
| **Live Toast Confirmation** | `Connector Arbor CRM bound to support-triage-router` · Action: `Undo` |

---

## 4. Brand-Safety & Sample Data Hygiene

- Use exclusively neutral, original workspace and service identities (`Orchestra`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Meridian`, `Quarry`) and RFC 2606 domains (`example.com`, `api.northstar.example.com`, `ops@example.com`).
- Never reference third-party AI vendors, SaaS companies, or external stock placeholder URLs in templates, trace payloads, or documentation.

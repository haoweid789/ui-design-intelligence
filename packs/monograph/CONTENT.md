# CONTENT.md — Monograph — Plain-Text DB (v2.2.0)

## 1. Engineering Manual Voice & Tone

Monograph speaks like a senior database reliability engineer writing an RFC or man-page:

- **Direct & Quantified**: State exact lock durations (`0 ms table lock`), row counts (`14,820,400 rows`), replication lag (`0.8 ms`), and SQL dialect behaviors rather than vague marketing adjectives.
- **Sentence Case Everywhere**: Avoid shouted all-caps prose paragraphs. Keep headings, tabs, and descriptions in calm sentence case, reserving uppercase strictly for short machine tokens (`ONLINE`, `DDL`, `SHA`, `ESC`, `QPS`).
- **Plain-Text Scannability**: Use literal monospace conventions (`|`, `*`, `->`, `[ONLINE]`) sparingly as structural landmarks, not gimmicky ASCII clutter.

---

## 2. Numeric & Tabular Formatting Rules

1. Always apply `font-variant-numeric: tabular-nums` (`.mg-mono`) to every numeric table column, metric card, latency reading, and price.
2. Always format numbers `>= 1,000` with explicit locale grouping `.toLocaleString("en-US")` (`48,240 QPS`, `$1,280/mo`, `14,820,400 rows`) — never raw ungrouped digits like `$1280` or `48240`.
3. Include units with a single non-breaking space (`0.8 ms`, `420 GB`, `99.995%`) and keep decimal precision consistent within each column (`0.4 ms`, `0.8 ms`, `1.2 ms`).

---

## 3. Diagnostic Microcopy Patterns

- **Primary Actions (Verb + Concrete Object)**: `Deploy Request`, `Simulate Failover`, `Create Branch`, `Save Settings`, `Copy SQL`.
- **Safe DDL Confirmation**: `ONLINE CHECK PASSED — 0 ms table lock across 3 shards. Safe to merge into main.`
- **Destructive Guardrail Warning**: `LOCK RISK DETECTED — DROP COLUMN requires shadow-table rewrite. Enable non-blocking cutover before deploying.`
- **Empty State**: `No revisions match "billing" under state "Blocked". Reset filters to view all 8 branch revisions.`
- **Clipboard Fallback**: `Clipboard access blocked by browser policy. Select the SQL command above and press Ctrl+C / Cmd+C.`
- **Neutral Naming**: Use original example entities (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 hosts (`db.northstar.example.com`).

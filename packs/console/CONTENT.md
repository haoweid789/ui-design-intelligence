# CONTENT.md — Console Operational Voice, Microcopy & Formatting (v2.2.0)

## 1. Editorial Voice & Utilitarian Tone

- **Direct, Low-Noise Engineering Prose**: Write for staff engineers, SREs, and internal-tools builders who value verifiable throughput over marketing slogans. Anchor headings in concrete capability (`Query production replicas and ship builds from one hairline console`) rather than hype terms (`revolutionary`, `magical`, `supercharged`).
- **Verb-First Pill Actions**: Keep pill CTAs and toolbar controls terse (1–3 words) and unambiguous (`Run Query`, `Deploy Release`, `Trigger Build`, `Re-run Job`, `Format SQL`, `Export CSV`, `Copy JSON`).
- **Sentence Case Structure + Monospace Eyebrows**: Use sentence case for page titles, pane headings, and table labels (`Active SQL Queries`, `Build Pipeline Matrix`, `Job log transcript`). Reserve uppercase strictly for `10px`–`11px` `JetBrains Mono` column headers (`RUNNER POOL`), HTTP verbs (`GET`, `POST`), query tags (`SQL`, `API`), and `<kbd>` hints (`⌘K`, `ESC`, `⌘↵`).

---

## 2. Tabular Figures & Technical Formatting

Every operational metric, identifier, and timing field MUST apply `.cn-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`):
- **Build & Query IDs**: Prefix-scoped build identifiers (`BLD-4812`) and 7-character commit SHAs (`9a4e12f`), snake_case query slugs (`get_active_deployments`, `audit_role_grants`).
- **Execution Latency & Durations**: Explicit units with space (`24 ms`, `118 ms`, `01m 42s`, `00m 38s`).
- **Row Counts & Throughput**: Comma-grouped right-aligned numerals (`1,420 rows`, `98.4%`, `14 / 16 runners`).
- **Connection & Pool Tags**: Colon or dash scoped identifiers (`postgres-prod-ro`, `rest-api-v2`, `linux-arm64-8c`, `us-east-1`).

---

## 3. Canonical Application Microcopy

| Surface / State | Canonical Copy Pattern |
| :--- | :--- |
| **Empty Query Result** | Title: `No query rows returned` · Body: `Execute a SQL or REST query to inspect tabular records, JSON payloads, and execution plans.` · CTA: `Load sample query` |
| **SQL / API Execution Error** | Title: `Query execution failed` · Diagnostic: `ERR_SQL_SYNTAX · relation "billing_ledgers_v1" does not exist (Line 4)` · CTA: `Retry query` |
| **Empty Build Matrix** | Title: `No build jobs match this filter` · Body: `Clear status filters or trigger a fresh pipeline run against the selected branch.` · CTA: `Trigger Build` |
| **Runner Stream Error** | Title: `Build runner pool unreachable` · Diagnostic: `Coordinator heartbeat timed out after 10s (HTTP 503).` · CTA: `Reconnect runners` |
| **Command Palette Prompt** | Placeholder: `Jump to SQL queries, build pipelines, runners, or settings...` · Empty: `No console commands matching "{query}".` |
| **Toast Confirmation** | `Build BLD-4813 queued on linux-arm64-8c (main · 9a4e12f)` · Action: `Inspect log` |

---

## 4. Brand-Safety & Sample Data Hygiene

- Use exclusively original neutral workspace, repository, and service names (`Console`, `Northstar Ops`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Meridian`, `Quarry`) and RFC 2606 domains (`example.com`, `api.northstar.example.com`, `ops@example.com`).
- Never reference third-party vendor names, copyrighted dashboards, or external stock placeholder URLs anywhere in copy, mock query tables, build transcripts, or docs.

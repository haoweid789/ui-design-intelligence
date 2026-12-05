# CONTENT.md — Leafdb Voice, Microcopy & Technical Formatting (v2.2.0)

## 1. Editorial Voice & Developer Precision

- **Calm Architectural Authority**: Address backend engineers, ML infrastructure leads, and database administrators directly. Pair warm, crisp `Instrument Serif` editorial headlines (`Store flexible documents. Query at vector speed.`) with concrete engineering specifics in `Inter` rather than vague buzzwords (`revolutionary`, `magical`, `next-gen`).
- **Verb-First Pill Actions**: Keep primary and secondary pill labels concise (1–3 words) and exact (`Run Pipeline`, `Deploy Shard`, `Add Stage`, `Rebalance Shards`, `Step Down Primary`, `Create Index`, `Copy JSON`).
- **Sentence Case Structure + Monospace Operators**: Use sentence case for studio titles, cards, and explanations (`Aggregation pipeline builder`, `Cluster shard topology`, `Node telemetry inspector`). Reserve uppercase strictly for `10px`–`11px` `JetBrains Mono` column eyebrows (`REPLICA SET`), stage tags (`VECTOR`, `STRICT JSON`), and `<kbd>` hints (`⌘K`, `ESC`, `⌘↵`).

---

## 2. Tabular Numerals & Database Formatting

Every database metric, identifier, and latency figure MUST apply `.lf-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`):
- **Namespaces & Collections**: Dot-delimited lowercase paths (`northstar_prod.catalog_vectors`, `northstar_prod.orders_ledger`, `kestrel_ops.audit_sessions`).
- **Aggregation Operators**: Prefixed with `$` inside crisp chips (`$vectorSearch`, `$match`, `$group`, `$project`, `$sort`, `$lookup`, `$limit`).
- **Latency & Throughput**: Explicit units separated by a space (`4.2 ms`, `18.6 ms`, `18,420 ops/s`, `99.4% recall`).
- **Storage & Shard Identifiers**: Right-aligned capacity and hyphenated regional IDs (`shard-us-01`, `shard-eu-02`, `64.2 / 128 GB`, `3-node RS`).

---

## 3. Canonical Application Microcopy

| Surface / State | Canonical Copy Pattern |
| :--- | :--- |
| **Empty Pipeline Result** | Title: `No documents matched pipeline` · Body: `Adjust your $match filter or $vectorSearch score threshold to inspect matching JSON documents.` · CTA: `Load sample pipeline` |
| **Pipeline Syntax / Execution Error** | Title: `Pipeline stage validation failed` · Diagnostic: `ERR_PIPELINE_STAGE · $vectorSearch requires numCandidates >= limit (Stage 1)` · CTA: `Retry pipeline` |
| **Empty Shard Topology Filter** | Title: `No shards match current filter` · Body: `Clear status chips or search terms to view all active replica sets across regions.` · CTA: `Reset filters` |
| **Replica Telemetry Error** | Title: `Cluster heartbeat unavailable` · Diagnostic: `Primary election probe timed out after 8s on shard-eu-02 (HTTP 503).` · CTA: `Reconnect cluster` |
| **Command Palette Prompt** | Placeholder: `Jump to collections, aggregation stages, shards, vector indexes, or settings...` · Empty: `No Leafdb actions matching "{query}".` |
| **Toast Confirmation** | `Shard rebalance scheduled across 3 replica sets (northstar-prod · Dedicated M40)` · Action: `Inspect topology` |

---

## 4. Brand-Safety & Sample Data Hygiene

- Use exclusively original neutral organization, cluster, and collection names (`Leafdb`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`, `db.northstar.example.com`, `dba@example.com`).
- Never reference third-party database vendors, cloud providers, copyrighted product names, or external stock placeholder URLs anywhere in copy, sample JSON documents, or docs.

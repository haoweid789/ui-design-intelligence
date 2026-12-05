# CONTENT.md — Searchly Voice, Microcopy & Telemetry Formatting (v2.2.0)

## 1. Editorial Voice & Tone

Searchly speaks like a **systems-minded search architect**: concise, empirical, and grounded in measurable milliseconds, recall quality, and index precision.

- **Direct & Quantified**: Lead with observable behavior (`"Sub-10ms hybrid search across 18 edge regions"`) rather than vague marketing fluff (`"Unlock next-generation magical discovery"`).
- **Action-First Controls**: Keep button labels sharp and verb-led (`Apply to Index`, `Reindex Snapshot`, `Rotate API Key`, `Reset query & facets`, `Start Free Cluster`).
- **Neutral Original Examples**: Use original sample workspaces and catalogs (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`api.example.com`, `ops@example.com`). Never reference third-party vendor names or borrowed customer stories.

---

## 2. Tabular Figures & Metric Formatting Rules

Every numerical readout across Searchly MUST render in `.sr-mono` (`JetBrains Mono` with `font-variant-numeric: tabular-nums`) so digits never jitter horizontally during live typing or telemetry polling:

| Data Type | Canonical Format | Good Example | Avoid |
| :--- | :--- | :--- | :--- |
| **Edge Latency** | One decimal + space + `ms` | `4.1 ms`, `2.7 ms`, `8.9 ms` | `4.1234ms`, `~4 milliseconds` |
| **Relevance Score** | Fixed 3 decimals (`0.000–1.000`) | `0.962`, `0.884` | `96.2341%`, `0.9` |
| **Throughput (QPS)** | Thousands separator + `req/s` or `QPS` | `18,420 req/s`, `4.2M ops` | `18420`, `eighteen thousand` |
| **Percentages & Deltas** | Signed 1–2 decimals | `+14.8%`, `-1.2 ms`, `0.42%` | `up 15 percent` |
| **Index Names & Keys** | Lowercase snake_case / masked prefix | `northstar_catalog_prod`, `sr_pub_9f82…a41c` | `My Prod Index!!` |

---

## 3. Microcopy Patterns for Core States

### Empty Search / Zero-Hit State
- **Heading**: `No matching hits in {indexName}`
- **Helper**: `Try relaxing facet filters, switching to Hybrid AI mode, or clearing the active query string.`
- **Primary Action**: `Reset query & facets`

### Query Timeout / API Error Banner
- **Title**: `Search query failed`
- **Monospace Diagnostic**: `ERR_CLUSTER_TIMEOUT · Edge node eu-central-2 exceeded 120ms budget while resolving vector shard.`
- **Recovery Action**: `Retry query`

### Reindexing / Saving Confirmation Toast
- **Success**: `Formula deployed to northstar_catalog_prod · 4.1 ms p95 active`
- **Warning**: `Index snapshot queued · 142,000 records syncing across 3 edge clusters`
- **Destructive Confirm**: `Type DELETE northstar_catalog_prod to purge index records permanently.`

### Search-Pill Placeholders
- **Header Global Command**: `Search or Ask AI`
- **Playground Input**: `Query catalog records, vector endpoints, typo-tolerant terms...`
- **API Key Filter**: `Filter keys by prefix, scope, or index...`

# CONTENT.md — Monolith Stark Cloud Voice, Microcopy & Sample Data (v2.2.0)

## 1. Editorial Voice & Engineering Tone
- **Direct & Architectural**: Write like a principal infrastructure engineer documenting a production control plane. Lead with verifiable telemetry (`18s build`, `14 ms p95 edge latency`, `99.98% cache hit rate`, `0ms cold start`) rather than marketing buzzwords (`"revolutionary"`, `"blazingly fast"`, `"magic"`).
- **Action-Oriented Controls**: Use concise imperative verbs on buttons and command palette actions (`Deploy now`, `Trigger production deploy`, `Stream build logs`, `Copy logs`, `Rotate secret`, `Instant rollback`).
- **Actionable Errors**: State the exact fault, file/step reference, and recovery action in one crisp line (`Type error in src/app/page.tsx:42 — inspect build log or trigger redeploy`).

## 2. Operational Formatting Rules
- **Identifiers & Telemetry**: Apply `font-mono tabular-nums` to commit SHAs (`9f42a1b`), deployment IDs (`dpl_9f42a1b`), edge regions (`iad1`, `fra1`, `hnd1`, `sfo1`), build durations (`18s`, `1m 12s`), log timestamps (`16:04:12.084`), and environment keys (`EDGE_SIGNING_KEY`).
- **Status Labels**: Keep status taxonomy consistent across pills, tables, filters, and log headers: `Ready`, `Building`, `Error` (never mix synonyms like `"Success"` / `"Running"` / `"Crashed"` on the same screen).
- **Masked Secrets**: Represent masked tokens cleanly with fixed-width bullets and visible suffix only (`sk_live_••••••••••••9f2a`).

## 3. Brand-Safe Sample Entities & Domains
Always use neutral sample organizations, projects, partner marks, and RFC 2606 domains (`example.com`) across demos, templates, and documentation:

| Entity Type | Approved Sample Values |
| :--- | :--- |
| **Teams / Workspaces** | `northstar-labs`, `meridian-cloud`, `canopy-infra`, `solstice-systems`, `forge-runtime` |
| **Projects** | `edge-console`, `api-gateway`, `telemetry-worker`, `docs-portal`, `billing-hooks` |
| **Domains & Emails** | `edge.example.com`, `api.example.com`, `ops@example.com`, `dev@example.com` |
| **Partner Wordmarks** | `Northstar`, `Canopy`, `Meridian`, `Solstice`, `Forge` |

Never include third-party company names, trademarks, copyrighted product copy, or borrowed customer metrics.

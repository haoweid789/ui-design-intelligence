# CONTENT.md — Canopy Forest Technical Voice & Sample Fixtures (v2.2.0)

Canopy copywriting mirrors senior systems engineering documentation: precise, falsifiable, concise, and free of inflated marketing adjectives.

---

## 1. Editorial Voice & Microcopy Rules

- **Evidence Over Hype**: Lead with concrete architectural telemetry (`18 ms p95 query`, `49,270 AST nodes indexed`, `0 unresolved imports`) rather than vague claims (`revolutionary`, `seamless`, `blazing-fast`, `next-gen`).
- **Action-First Labels**: Button and command labels begin with exact verbs (`Index repository`, `Inspect blast radius`, `Rotate MCP token`, `Export DTCG JSON`). Avoid generic `Submit` or `Click here`.
- **Scannable Hierarchy**:
  - Eyebrow chips: 2–3 words in `Geist Mono` (`Graph Indexer`, `Blast Radius`, `Audit Trail`).
  - Section headings: 1–2 concise lines suitable for `<TypewriterHeading>` (`Trace every caller`, `before merge.`).
  - Lead paragraphs: Maximum 2 sentences (~22–34 words) explaining mechanism and outcome.

---

## 2. Numeric, Time & Identifier Formatting

Every quantitative string uses `font-mono tabular-nums`:
- **Latencies**: Include unit with non-breaking space (`18 ms`, `142 ms p95`, `0.8 s`).
- **Counts & Deltas**: Always group thousands (`49,270 nodes`, `1,482 symbols`) and explicitly prefix signed deltas (`+12.4%`, `-4.2 ms`).
- **Timestamps & Revisions**: Use ISO-8601 UTC (`2026-12-04 13:05 UTC`) or compact relative strings (`4m ago`) paired with 7-char commit hashes (`a84f2c1`).
- **Paths & Symbols**: Render inline file/line references inside sharp code chips (`src/graph/resolver.ts:142`).

---

## 3. UI State Copy Templates

| UI State | Canopy Copy Pattern |
| :--- | :--- |
| **Empty Workspace** | Title: `No repositories indexed` · Body: `Connect a Git repository to generate an AST dependency graph and symbol index.` · CTA: `Index first repository` |
| **Validation Error** | `Repository slug must match owner/name using lowercase letters, digits, or hyphens.` |
| **Sync / Network Error** | `INDEX_TIMEOUT (504): Worker shard eu-west-2 did not respond within 10 s.` · Action: `Retry scan` |
| **Destructive Confirm** | `Deleting northstar/core-graph permanently removes 49,270 indexed symbols and 12 webhook tokens. Type northstar/core-graph to confirm.` |
| **Copy Confirmation** | Inline toggle from `Copy` → `Copied` for `1.8s` + toast `Token copied to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Workspaces & Teams**: `Canopy`, `Northstar`, `Meridian`, `Alder`, `Boreal`, `Helios`.
- **Approved Sample Repositories & Domains**: `northstar/core-graph`, `meridian/index-worker`, `alder/policy-engine`, `ops@example.com`, `console.example.com` (RFC 2606 domains only).
- **Strict Brand Safety**: Never include third-party company names, trademarks, or borrowed benchmark tables anywhere in UI copy, docs, or seed data.
- **Overflow & Truncation**: Apply `truncate` / `min-w-0` to breadcrumbs, repository slugs, and token strings so long identifiers never force horizontal page scroll on `390px` viewports.

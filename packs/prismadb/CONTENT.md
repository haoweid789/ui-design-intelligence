# CONTENT.md — Prismadb Voice, Microcopy & Tabular Formatting (v2.2.0)

## 1. Editorial Voice & Developer Tone

Prismadb speaks like a calm, exact TypeScript database engineer—crisp, transparent, and concrete. Copy earns trust by showing real types, SQL plans, lock guarantees, and latencies rather than hype.

- **Direct & Concrete**: Write *"Generate strict TypeScript clients from `schema.pmdb`"* instead of *"Supercharge your revolutionary database workflow."*
- **Action-First Pill Labels**: Limit primary pill labels to 2–3 strong words (`Deploy Migration`, `Run Query`, `Generate Client`, `Copy schema.pmdb`, `Start Free`).
- **Show Mechanics Over Adjectives**: Replace vague promises (*"blazingly fast"*) with verifiable figures (*"3.4 ms p50 pooled read · 98.4% edge hit ratio"*).
- **Neutral Original Fixtures**: Use original organizations (`Northstar Ledger`, `Kestrel Labs`, `Vesper Data`, `Arbor Systems`, `Helios Cloud`, `Cinder Ops`), neutral emails (`ops@example.com`, `schema@example.com`), and RFC 2606 domains (`example.com`).

---

## 2. Tabular Figures & Code Formatting Conventions

Always wrap numerical metrics, schema tokens, and query outputs in `.pm-mono` (`JetBrains Mono`, `font-variant-numeric: tabular-nums`):

| Data Type | Canonical Format | Anti-Pattern to Avoid |
| :--- | :--- | :--- |
| **Query Latency** | `3.4 ms`, `184 ms`, `0.4 ms` (single space before unit) | `3.4ms`, `~3ms`, proportional digits |
| **Pool Utilization** | `42/100 pooled`, `98.4% hit` | `42 of 100 connections active right now` |
| **Row Counts** | `14,280 rows`, `612,400 rows`, `1.84M rows` | `14280`, `approx 1.8 million` |
| **Migration IDs** | `20261204_add_billing_ledger` | `Migration #4 (Final)` |
| **Schema Declarations** | `schema.pmdb`, `prismadb.config.ts`, `db.workspace.findMany()` | Third-party schema extensions or filenames |
| **Error Codes** | `PMDB_P2025 · Foreign key constraint on Invoice.workspaceId` | `Something went wrong! Try again.` |

---

## 3. Microcopy Standards for 4 Application States

### Loading States
- Pair `.pm-skeleton` placeholders with terse live descriptions (`Introspecting PostgreSQL schema...`, `Planning migration SQL...`, `Executing pooled query...`).
- Never leave an empty spinner without context of what is loading.

### Empty States
- State what is absent in one plain line, explain how to populate it in one sentence, and offer a single primary `.pm-btn-pill` action:
  - **No Models**: *"No schema models defined yet."* / *"Declare your first model in `schema.pmdb` or scaffold the starter billing graph."* → `Scaffold Starter Schema`
  - **Empty Search**: *"No schema models or ORM actions match your query."* → `Reset search`
  - **No Pending Migrations**: *"Database schema is in sync with `main`."* / *"All 19 migrations have been verified with zero drift."*

### Error States
- Always display: (1) Monospace diagnostic code (`PMDB_P2002`, `PMDB_LOCK_TIMEOUT`), (2) Affected model/column (`Organization.slug`), and (3) Concrete next step (`Add a unique constraint check or run rollback`):
  - **Example**: *"PMDB_P2002 · Unique constraint failed on `Organization.slug`. Another workspace already owns `"kestrel"`. Choose a distinct slug and re-run."* → `Retry Migration`

### Confirmation & Toast Messages
- **Copy Feedback**: `"Copied model"` / `"Copied SQL"` inside the button label plus polite `aria-live="polite"` announcement for `1.8s`.
- **Migration Deployed**: `"Applied 20261204_add_billing_ledger in 184 ms · 2 models updated."`
- **Settings Saved**: `"Pool cap updated to 150 connections on main."`

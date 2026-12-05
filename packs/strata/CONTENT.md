# CONTENT.md — Strata — Database Studio Voice & SQL Microcopy (v2.2.0)

Strata copywriting reads like concise Postgres systems documentation: concrete, technically grounded, verifiable, and free of inflated marketing buzzwords.

---

## 1. Editorial Voice & Action Labels

- **Database-Native Clarity**: Lead with real Postgres capabilities and measurable studio guarantees (`"Build in a weekend. Scale to millions."`, `"Instant Postgres branching & pgvector"`, `"Row Level Security compiled to native DDL"`) rather than vague superlatives (`revolutionary`, `magical`, `next-gen`).
- **Verb-First Studio Controls**: Name buttons after exact database operations (`Run SQL`, `Copy SQL`, `Create branch`, `Enable RLS`, `Inspect EXPLAIN`, `Rotate JWT secret`). Avoid generic `Submit` or `Click here`.
- **Compact Information Density**:
  - Announcement strips: 1 concise line inside `.st-dot-banner` (`"Postgres 16.4 with pgvector 0.7 now live across all regions"`).
  - Bento module headings: 2–4 words (`Postgres Database`, `Row Level Security`, `Edge Functions`, `Realtime WAL`).
  - Helper captions: 1 short sentence stating exact side effect or constraint.

---

## 2. Numeric, SQL & Identifier Formatting

Every quantitative or schema-bound value uses `font-mono tabular-nums`:
- **Schema & Table Names**: Always schema-qualify (`public.projects`, `public.users`, `public.api_keys`, `auth.users`).
- **Execution Latencies & Lag**: Include units (`11.4 ms`, `0.4 ms WAL lag`, `99.82% cache hit`).
- **Counts & Storage**: Group thousands and include explicit units (`14,280 rows`, `4.2 GB / 8 GB`, `184 / 500 connections`).
- **Timestamps**: Use ISO-8601 UTC (`2026-12-04 13:15 UTC`) or compact relative markers (`2m ago`).

---

## 3. UI State Copy Templates

| UI State | Strata Copy Pattern |
| :--- | :--- |
| **Empty Query Result** | Title: `No rows match query` · Body: `The SELECT statement executed in 8.6 ms and returned 0 rows from public.projects.` · CTA: `Reset SQL` |
| **Validation Error** | `Table identifier must use lowercase snake_case starting with a letter (e.g., billing_events).` |
| **SQL Execution Error** | `ERROR 42601: syntax error at or near "FORM" on line 1, column 22.` · Action: `Retry` |
| **Destructive Drop Confirm** | `Deleting branch prod-postgres-01 permanently drops 14 tables and revokes 6 API keys. Type prod-postgres-01 to confirm.` |
| **DDL Copy Confirmation** | Button toggles `Copy SQL` → `Copied` for `1.8s` + toast `CREATE POLICY statement copied to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Names & Clusters**: `Strata`, `Northstar`, `Meridian`, `prod-postgres-01`, `staging-branch-09`, `analytics-replica`.
- **Approved Sample Emails & Domains**: `elena@example.com`, `aria@example.com`, `leo@example.com`, `mira@example.com`, `db.example.com` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party trademarks, cloud vendor names, or borrowed customer logos anywhere in UI copy, SQL fixtures, or documentation.
- **Mobile Truncation**: Apply `truncate` and `min-w-0` to connection URIs, table slugs, and policy names so long Postgres strings never force horizontal overflow at `390px`.

# CONTENT.md — Glacier Enterprise Voice, Microcopy & Telemetry Formatting (v2.2.0)

## 1. Editorial Voice & Enterprise Clarity

- **Confident, Metric-Backed Enterprise Prose**: Address data platform architects, analytics engineers, and FinOps leads with concrete architectural proof (`Separate elastic compute from columnar storage across every region`) rather than inflated buzzwords (`magical`, `disruptive`, `next-gen`).
- **Two-Tone Display Splits**: Structure marketing hero and section headers as crisp two-part statements where line 1 frames the challenge (`UNIFY ENTERPRISE DATA.`) in deep slate ink and line 2 delivers the decisive promise (`SCALE COMPUTE INSTANTLY.`) in sky blue.
- **Uppercase Pill Triggers + Sentence-Case Workspace Copy**: Keep marketing pill buttons concise and decisive (`START FREE TRIAL`, `EXPLORE PRICING`, `CONTACT SALES`); keep in-app workspace controls terse and verb-first (`Run SQL`, `Resume`, `Suspend`, `Scale Up`, `New Worksheet`, `Export CSV`).

---

## 2. Tabular Figures & Warehouse Formatting

Every compute credit, storage volume, query duration, and cost rate MUST apply `.gl-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`):
- **Virtual Warehouses & Sizes**: Uppercase snake-case identifiers (`ANALYTICS_WH`, `INGEST_STREAM_WH`, `BI_REPORTING_WH`) paired with canonical T-shirt sizes (`X-SMALL`, `SMALL`, `MEDIUM`, `LARGE`, `X-LARGE`).
- **Compute Credit Telemetry**: Explicit unit suffix (`4.0 cr/hr`, `1,482.5 cr`, `84% of 2,000 cr cap`).
- **Storage & Bytes Scanned**: Exact unit spacing (`$23.00 / TB`, `18.4 TB`, `420.6 MB scanned`, `94.8% pruned`).
- **Query Timings & Regions**: Space-separated units (`184 ms`, `1.42 s`, `60s auto-suspend`, `us-east-1`, `eu-west-1`).

---

## 3. Canonical Application Microcopy

| Surface / State | Canonical Copy Pattern |
| :--- | :--- |
| **Empty Warehouse Filter** | Title: `No virtual warehouses match this filter` · Body: `Clear active state filters or provision a new elastic compute cluster in this region.` · CTA: `Reset filters` |
| **Empty SQL Worksheet Result** | Title: `Query returned 0 rows` · Body: `Adjust your predicate window or run a verified sample analytics query against ANALYTICS_DB.` · CTA: `Load sample SQL` |
| **SQL Compilation Error** | Title: `SQL execution failed` · Diagnostic: `ERR_SQL_COMPILATION · Object 'ANALYTICS_DB.MARTS.FACT_CREDITS_V1' does not exist (Line 5)` · CTA: `Retry worksheet` |
| **Credit Monitor Alert** | Title: `Warehouse credit cap warning` · Diagnostic: `ERR_CREDIT_THRESHOLD · TRANSFORM_WH reached 92% of its 2,400 cr monthly monitor.` · CTA: `Inspect monitor` |
| **Command Palette Prompt** | Placeholder: `Jump to virtual warehouses, SQL worksheets, schemas, or credit monitors...` · Empty: `No data cloud actions matching "{query}".` |
| **Toast Confirmation** | `Warehouse ANALYTICS_WH scaled to LARGE (8.0 cr/hr · us-east-1)` · Action: `View cost` |

---

## 4. Brand-Safety & Sample Data Hygiene

- Use exclusively original neutral enterprise, database, and schema names (`Glacier`, `Northstar Cloud`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`, `data.northstar.example.com`, `finops@example.com`).
- Never reference third-party warehouse vendors, copyrighted dashboards, or external stock placeholder URLs anywhere in copy, mock SQL queries, schemas, or documentation.

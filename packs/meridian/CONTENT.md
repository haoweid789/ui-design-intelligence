# CONTENT.md — Meridian — Enterprise Ops Voice, Microcopy & Telemetry Copy Spec (v2.2.0)

Meridian speaks like a **principal operations engineer writing an incident briefing**: declarative, unambiguous, numeric, and devoid of marketing hype or conversational filler.

---

## 1. Editorial Voice & Tone Principles

1. **Declarative, Not Promotional**: State what the system measures, isolates, or executes.
   - *Good*: `"Isolate supply-chain latency across 480 nodes in under 15 ms."`
   - *Avoid*: `"Supercharge your amazing enterprise workflows with magical AI insights!"`
2. **Evidence Before Adjectives**: Anchor claims with verifiable metrics, SLA tolerances, or operational states.
   - *Good*: `"p99 query scan: 14.2 ms across 4.8M rows."`
   - *Avoid*: `"Blazing-fast enterprise performance at scale."`
3. **Zero Conversational Apology**: In error and empty states, name the exact condition, code, and recovery action—never write `"Oops! Something went wrong :("`.

---

## 2. Microcopy & Label Conventions

- **Decimal Section Eyebrows**: Format as `/0.1 CATEGORY LABEL` (`IBM Plex Mono`, `11px`, uppercase, `+0.12em` tracking). Keep to 2–3 words maximum (`/0.1 LIVE TELEMETRY`, `/0.2 SUPPLY ONTOLOGY`, `/0.3 INCIDENT QUEUE`).
- **Action Buttons**: Verb + concrete noun (`Deploy Node`, `Acknowledge`, `Escalate SEV-1`, `Run OLAP Scan`, `Reset Filters`, `Copy Trace ID`). Never use vague labels (`Submit`, `Click Here`, `OK`).
- **Status Labels**: Fixed uppercase operational taxonomy (`SEV-1`, `SEV-2`, `SEV-3`, `NOMINAL`, `DEGRADED`, `OFFLINE`). Never invent informal aliases (`Broken`, `All Good`, `Meh`).
- **Confirmation Toasts**: Concise past-tense confirmation with scope (`"INC-4821 acknowledged · SLA timer paused"`, `"Trace ID copied to clipboard"`, `"Console density set to Compact NOC"`).

---

## 3. Tabular Numeric Formatting Rules (`tabular-nums`)

All telemetry metrics render in `IBM Plex Mono` with `font-variant-numeric: tabular-nums`:

| Metric Type | Format Pattern | Example |
| :--- | :--- | :--- |
| **Latency** | Value + space + unit (`ms` / `s`), 1 decimal under 100 | `14.2 ms`, `248 ms`, `1.84 s` |
| **Throughput** | Compact SI suffix (`K/s`, `M/s`, `G/s`) | `1.42M/s`, `84.6K/s` |
| **Availability / SLA** | Fixed 3 decimals for high-availability targets | `99.994%`, `99.910%` |
| **Signed Delta** | Explicit `+` or `-` prefix, no spaces | `+12.4%`, `-3.8 ms` |
| **Incident / Trace IDs** | Prefix + hyphen + 4-digit zero-padded integer | `INC-4821`, `TRC-0914`, `NODE-042` |
| **UTC Timestamps** | ISO-8601 time with explicit `Z` suffix | `14:22:08Z`, `2026-12-04T14:22Z` |

---

## 4. Empty, Error & Confirmation Copy Patterns

| State | Pattern | Concrete Example |
| :--- | :--- | :--- |
| **Filtered Empty Table** | State active filter + provide single reset CTA | `"No incidents match query \"eu-north\" under SEV-1 filter."` → `[Reset Incident Filters]` |
| **Uninitialized Graph** | State missing source + command/action to connect | `"No ontology nodes indexed for this cluster. Bind an ingestion stream to map dependencies."` |
| **Query / Network Error** | Error code + failing subsystem + `Retry` button | `"ERR_OLAP_TIMEOUT (504) — Cluster kestrel-us-east-01 did not respond within 10s."` → `[Retry Query]` |
| **Destructive Confirmation** | Name exact target ID and irreversible effect | `"Drain node NODE-042 (Arbor Relay)? Active ingest queues will fail over to Helios-02."` → `[Cancel]` `[Drain Node]` |
| **Form Validation** | Pinpoint missing/invalid constraint directly under input | `"Threshold must be between 10 ms and 30,000 ms."` |

---

## 5. Synthetic Fixture Naming Standard

Always use neutral, brand-safe entities in documentation, templates, and demo data:
- **Organizations / Clusters**: `Northstar Logistics`, `Kestrel Grid`, `Vesper Telemetry`, `Arbor Foundry`, `Helios Freight`, `Cinder Ops`
- **Regions & Nodes**: `us-east-01`, `eu-central-02`, `ap-south-01`, `kestrel-ingest-04`, `vesper-olap-09`, `arbor-relay-02`
- **Domains & Emails**: `ops.example.com`, `status.example.com`, `noc@example.com`, `hooks.example.com`

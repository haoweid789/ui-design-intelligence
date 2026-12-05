# CONTENT.md — Edgehost Voice, Cloud Telemetry Copy & Microcopy Guide (v2.2.0)

Edgehost writes like a calm principal infrastructure engineer: direct, verifiable, and free of empty hype. Every label names a concrete artifact (`deploy-48a9c1`, `iad1`, `Edge Function`, `Production`), every metric carries an explicit unit (`ms`, `s`, `%`, `PoPs`, `KB`), and every failure explains what failed and how to recover.

---

## 1. Editorial Voice & Tone Principles

| Attribute | Write This | Avoid This |
| :--- | :--- | :--- |
| **Direct & Concrete** | *"Deploy atomic previews to 38 edge regions in 14 seconds."* | *"Revolutionize your next-gen cloud experience effortlessly."* |
| **Action-First Pills** | `Deploy to Edge`, `Promote to Prod`, `Invoke Route`, `Copy Preview URL` | `Click Here`, `Submit`, `Go!`, `Do It Now` |
| **Honest Telemetry** | `P95 Cold Start: 11ms · Cache Hit: 98.4%` | `Blazingly fast performance!` |
| **Neutral Brand-Safe Samples** | `Northstar Storefront`, `Kestrel API`, `Vesper Docs`, `Arbor Checkout`, `edge.example.com` | Any third-party cloud, repository host, or SaaS trademark |

---

## 2. Numeric, URL & Telemetry Formatting (`tabular-nums`)

Always render machine telemetry in `JetBrains Mono` with `tabular-nums`:
- **Atomic Preview URLs**: `https://deploy-<6-char-id>--<project>.edge.example.com` (truncate cleanly with `truncate` + full `title` tooltip on narrow viewports).
- **Commit SHAs**: Lowercase 7-character hex (`8f2e41b`, `c19d04a`), never truncated inconsistently.
- **Edge PoP Codes**: Lowercase 3-letter airport code + cluster index (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`).
- **Build Durations**: One decimal second under one minute (`14.2s`, `8.7s`), minute-second above (`1m 12s`).
- **Edge Latencies**: Whole milliseconds (`11ms`, `24ms`) with explicit percentile qualifier (`P50`, `P95`, `P99`).
- **Throughput & Ratios**: Comma-grouped integers (`1,420 req/s`) and one-decimal percentages (`98.4%`).

---

## 3. Standard Empty, Loading & Error Microcopy

| State | Heading | Body Copy | Primary Action |
| :--- | :--- | :--- | :--- |
| **Empty Deploy Filter** | `No deployments match this filter` | `Try clearing your branch query or switching back to All environments.` | `Reset Filters` |
| **First Project Empty** | `Ready for your first atomic deploy` | `Connect a Git repository or trigger a manual snapshot to publish an immutable preview URL.` | `Trigger Atomic Deploy` |
| **Build In Progress** | `Deploying atomic snapshot` | `Compiling edge bundle and propagating static assets across 38 edge PoPs.` | `View Build Logs` |
| **Build Error Banner** | `Deployment failed in Compile Edge Bundle` | `Exit code 1: unresolved module import in edge/geo-route.ts (line 18). Production remains pinned to deploy-48a9c1.` | `Retry Build` |
| **Clipboard Fallback** | `Preview URL ready to copy` | `Browser clipboard access was blocked. Copy the highlighted URL manually from the field below.` | `Select URL` |
| **Rollback Confirmation** | `Rollback production to deploy-47c0b2?` | `Traffic across all 38 edge PoPs will switch atomically in under 500ms without rebuilding.` | `Confirm Instant Rollback` |

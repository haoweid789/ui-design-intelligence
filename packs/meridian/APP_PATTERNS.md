# APP_PATTERNS.md — Meridian — Enterprise Ops Screen Blueprints (v2.2.0)

Every route in a Meridian application follows one unified operational workflow — exemplified below by **Northstar Operations** (`ops.example.com`), a global supply-chain ontology, OLAP telemetry, and incident command console. All 11 blueprints use semantic CSS variables (`var(--...)`), `2px` sharp geometry, `IBM Plex Mono` decimal eyebrows, and `@phosphor-icons/react`.

---

## 1. Landing & Platform Briefing (`/`)

- **Top Navigation**: Sticky `56px` bar (`bg-[var(--mr-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]`). Left: geometric Meridian crosshair mark + `MERIDIAN` wordmark (`font-mono text-xs tracking-[0.14em]`). Center: `Platform`, `Ontology`, `Telemetry`, `Security`, `Docs`. Right: `Sign In` ghost button + Signal Amber `Deploy Console` CTA (`.mr-btn-primary`).
- **Hero Stage (Split Briefing + Live DOM Topology)**: `.mr-telemetry-grid` ground (`#0b0d10`), `/0.1 SOVEREIGN TELEMETRY` uppercase `IBM Plex Mono` eyebrow, `64px` `Inter` (`-0.04em` tracking) headline, concise sub-copy, Signal Amber CTA + hairline secondary CTA on the left; live DOM-first `<OntologyGraphPanel>` on the right (`01 INGEST PIPELINES`, `02 OLAP & RELAY CORE`, `03 REGIONAL FLEETS` with dedicated gutter flow conduits, interactive HTML node cards displaying status LED, cluster tag, `>= 12.5px` title, mono `NODE-XXXX` ID, live `p99 ms` + throughput micro-bar, and explicit `UPSTREAM` / `DOWNSTREAM` relation badges—ZERO tiny `<svg><rect><text>` boxes). Anchor the bottom of the Hero stage with a dense hairline-divided tactical telemetry strip (`selected node + coordinates + P99 + THROUGHPUT + BLAST RADIUS + Trace Node →`).
- **Unified 4-Cell Hairline Metric Rail**: Single cohesive `var(--surface)` container (`border border-[var(--border)] rounded-[var(--radius)]`) divided into 4 flush hairline cells (no disconnected floating boxes), displaying Signal Amber / semantic `28px` `IBM Plex Mono` `tabular-nums` benchmarks (`1.42M/s` ingest, `14.2 ms` p99 OLAP scan, `99.994%` fleet availability, active anomaly count), inline semantic deltas, and `<Sparkline>` trends—collapsing cleanly to `2×2` on tablet/drawer and `1-col` on mobile.
- **Indexed Capabilities List (`/0.2`–`/0.4`)**: Full-width rows separated by `1px solid var(--border)` with a `6px` status dot, uppercase domain tag, capability statement, and right-aligned decimal index (`/0.2`, `/0.3`, `/0.4`).
- **Split Polarity Closing Band**: Zero-gap 50/50 split (`rounded-none`) pairing dark surface (`#13171d` — `"Explore Architecture Docs →"`) beside Signal Amber (`#f5b700` with `#0b0d10` ink — `"Launch Operations Node →"`).

---

## 2. Operations Shell & Workspace (`/console`)

- **Template**: `templates/OperationsShell.tsx`.
- **Anatomy**:
  - Universal `<a href="#main-content">Skip to content</a>` as the first focusable DOM node.
  - Collapsible `240px` desktop sidebar (`bg-[var(--surface)] border-r border-[var(--border)]`) housing cluster selector (`Kestrel-US-East-01`), decimal nav sections (`/0.1 MONITOR`, `/0.2 TOPOLOGY`, `/0.3 CONTROL`), active left-edge `2px` Signal Amber rail (`aria-current="page"`), and live ingest heartbeat card at bottom.
  - Mobile drawer (`< 1024px`) using `.mr-drawer-slide`, `role="dialog" aria-modal="true"`, Tab focus trap, nested `Escape` dismissal, body scroll lock, and focus restoration to the toggle button.
  - Sticky `56px` topbar carrying monospace breadcrumb (`kestrel-east / telemetry / overview`), `⌘K` `<CommandPalette>` trigger button, theme polarity toggle (`Dark`/`Light`), and primary `Create Incident` action.
- **Overview Workspace Grid**: Unified 4-cell hairline KPI metric rail (each cell embedding `<Sparkline>` and inline semantic delta) above a 12-column split pairing the DOM-first 3-tier `<OntologyGraphPanel>` (7–8 cols, with cluster filters, `Isolate Cluster`, density zoom `-`/`Reset`/`+`, Arrow-key focus cycling, dedicated gutter flow indicators, and upstream ice-blue / downstream amber-crimson blast-radius highlighting) beside the live node telemetry inspector or incident feed summary (4–5 cols).

---

## 3. List, Activity & Incident Triage Queue (`/console/incidents`)

- **Template**: `templates/TelemetryIncidentTable.tsx`.
- **Controls Bar**: Monospace search input (`Filter by INC-ID, service, or region...`), severity segment filter buttons (`ALL`, `SEV-1`, `SEV-2`, `SEV-3`, `NOMINAL`) with `aria-pressed`, sort dropdown (`Severity`, `Latency p99`, `Newest`), and active count readout (`tabular-nums`).
- **Data Table**: Crisp `1px solid var(--border)` horizontal dividers, sticky `IBM Plex Mono` `11px` uppercase column headers (`INCIDENT`, `SEVERITY`, `NODE / CLUSTER`, `P99 LATENCY`, `OWNER`, `STATE`, `ACTIONS`).
- **Row Interactions**: Clicking a row expands an inline `.mr-accordion-body` trace drawer displaying root-cause SQL snippet, copyable trace hash (`Copy` confirms `"Copied"` for `1.8s`), and direct `Acknowledge` / `Resolve` state transitions.
- **Filter Reset**: When search + severity yield zero rows, render a bordered empty panel with a working `"Reset Incident Filters"` button.

---

## 4. Incident & Ontology Detail View (`/console/incidents/[id]`)

- **Header**: Monospace breadcrumb (`Incidents / INC-4821`), `<StatusBadge severity="sev1" pulse />`, incident title, copyable runbook ID, and action bar (`Acknowledge`, `Escalate`, `Export Audit JSON`).
- **Two-Column Split (8/4)**:
  - **Left (8 cols)**: Live `<Sparkline>` latency trace over a 60-minute window, impacted subgraph rendered via `<OntologyGraphPanel>`, and chronological event timeline with `IBM Plex Mono` UTC timestamps (`14:22:08.412Z`).
  - **Right (4 cols)**: Sticky metadata table (`Cluster`, `Region`, `Ingest Lag`, `Blast Radius`, `On-Call Operator`, `SLA Countdown`) framed in `.mr-panel` with `tabular-nums`.

---

## 5. Console Settings Propagating to Target Screens (`/console/settings`)

- **Sections**:
  1. **Display Polarity**: `Dark Carbon (#0b0d10)` vs. `Daylight Field (#f4f6f8)` toggle that writes `data-theme` on root so every console view updates immediately.
  2. **Table Density**: `Standard (44px)` vs. `Compact NOC (34px)` toggle propagating directly to `<TelemetryIncidentTable>` row padding.
  3. **Alert Threshold & Polling Cadence**: Latency alarm threshold (`150 ms` / `250 ms` / `500 ms`) and telemetry refresh interval (`5s` / `15s` / `Paused`) affecting live KPI badges and ambient scan pause state.
  4. **Escalation Webhooks**: Verified HTTPS endpoints (`https://hooks.example.com/noc`) with inline validation and secret masking.
- **Persistence Feedback**: Clicking `Save Console Settings` commits changes, updates target screens live, and displays a `role="status"` toast (`"Console preferences applied across 4 active modules"`).

---

## 6. Documentation, OLAP SQL Reference & API Spec (`/docs`)

- **Layout**: Three-column shell: left sticky doc tree (`240px`), center technical guide (`max-w-[72ch]`), right `"On This Page"` anchor index (`200px`).
- **OLAP Query Blocks**: `bg-[var(--app-bg)] border border-[var(--border)] rounded-[var(--radius)]` containing top header strip (`OLAP SQL · kestrel_telemetry`, copy button) and monospaced query body with `1.55` line height and horizontal scroll on narrow screens.
- **API Parameter Tables**: Monospaced parameter name (`--highlight`), required badge (`REQUIRED` in `--mr-amber-wash`), type, and concise description.

---

## 7. Enterprise Tier & Deployment Pricing (`/pricing`)

- **Grid**: 3 hairline-bordered sharp columns (`grid-cols-1 lg:grid-cols-3 gap-4`):
  - **Core Cluster** (`var(--surface)`): Single-region telemetry ingest, 30-day hot OLAP retention, 5 operators.
  - **Command Fleet — Featured** (`var(--surface)` with `.mr-corner-ticks` and `1px solid var(--primary)` top bar + Signal Amber CTA): Multi-region ontology graph, sub-20ms OLAP queries, automated SEV-1 runbooks.
  - **Sovereign Air-Gapped** (`var(--surface)`): On-premise deployment, FIPS-compliant encryption, dedicated SLA engineering.
- **Billing Toggle**: `Annual Commit (-20%)` / `Monthly` segmented switch with `aria-pressed` and live `tabular-nums` price recalculation.

---

## 8. Authentication, SSO & Hardware MFA (`/login`)

- **Split Composition**: Centered `420px` sharp `.mr-panel` framed over `.mr-telemetry-grid` ground (no distracting illustrations).
- **Header**: `/0.1 OPERATOR ACCESS` eyebrow, `"Authenticate to Meridian Console"`, active cluster badge (`kestrel-us-east-01`).
- **Fields**: Work email (`operator@example.com`), SAML/OIDC SSO button (`Continue with Enterprise SSO` with crisp multi-path SVG key mark), and hardware passkey / 6-digit TOTP verification step.
- **Validation**: Inline `var(--destructive)` field messages tied via `aria-describedby` + `aria-invalid="true"`.

---

## 9. Create / Edit Rule & Runbook Form (`/console/rules/new`)

- **Form Structure**: Grouped into numbered bands (`/0.1 SIGNAL DEFINITION`, `/0.2 THRESHOLD EXPRESSION`, `/0.3 ESCALATION TARGET`).
- **Controls**: Sharp `2px` text inputs (`h-10 bg-[var(--app-bg)] border border-[var(--input)] focus:border-[var(--focus-ring)]`), monospaced SQL condition editor, severity selector (`SEV-1` / `SEV-2` / `SEV-3`), and live dry-run preview showing matched nodes from the past 24 hours.
- **Submit Bar**: Sticky bottom action strip with `Cancel` (`.mr-btn-secondary`), `Validate Expression`, and `Activate Rule` (`.mr-btn-primary`).

---

## 10. Empty, Loading, Error & Toast States (Mandatory Across All Routes)

- **Loading State**: `.mr-skeleton` blocks matching exact KPI rail cell height, DOM topology tier bounds, and table row widths to prevent CLS (`CLS < 0.02`).
- **Empty State**: Bordered `.mr-telemetry-grid` container (`p-8 text-center`) with `@phosphor-icons/react` icon (`Funnel` or `Compass`), concise monospaced reason (`"No incidents match filter SEV-1 + region=eu-west"`), and a single primary reset button.
- **Error Banner**: `border border-[var(--mr-crimson-border)] bg-[var(--mr-crimson-wash)] rounded-[var(--radius)] p-4` pairing `Warning` icon, concise error code (`ERR_OLAP_TIMEOUT · 504`), plain-English remediation, and an interactive `Retry Query` button.
- **Toast Notification**: Fixed bottom-right (`bottom-4 right-4 z-50`), `.mr-panel-snap`, `role="status" aria-live="polite"`, `border-l-2 border-[var(--primary)]`, auto-dismissible with manual `X` close button.

---

## 11. Operational Footer

- **Surface**: Flush top `1px solid var(--border)` rule on `var(--app-bg)`.
- **Columns**: 4 link columns (`Platform`, `Telemetry`, `Security & Compliance`, `Resources`) set in `IBM Plex Mono` `11px` uppercase column titles and `13px` `Inter` links.
- **System Stamp Row**: Bottom bar displays Meridian geometric mark, live status indicator (`All 14 regions nominal` with `<StatusBadge severity="nominal" />`), build version stamp (`REV 2.2.0`), and copyright for `ops.example.com`.

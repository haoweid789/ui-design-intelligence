# APP_PATTERNS.md — Monograph — Plain-Text DB (v2.2.0)

Monograph organizes an entire serverless database console and plain-text manual around a single coherent sample workflow: **branching a production SQL schema (`main` -> `feat/billing-index`), validating non-blocking DDL safety, inspecting primary/replica cluster health, and deploying zero-downtime revisions**.

---

## §1. Landing Page (Plain-Text Manual + Flagship Hero Card)

- **Top Announcement Strip**: Optional `36px` yellow release band (`#facc15` with `#111111` ink) announcing sharded engine releases with one inverted `#111111` action run.
- **Piped Top Navigation**: Single-row monospace bar with wordmark left, `|`-separated section links (`Home`, `Branches`, `Revisions`, `Pricing`, `Settings`, `Docs`), `⌘K` manual search trigger, theme switch, and ONE burnt-orange primary CTA. Collapses cleanly into a 2-row bar below `1160px` container width and a mobile toggle below `640px`.
- **Flagship Hero Workbench Card**:
  - Left column: `2px` burnt-orange left-barred page title, plain-text value statement, interactive Manual Table of Contents (`01 Cluster Topology`, `02 Schema Branching`, `03 Lock Safety`, `04 Sizing`), and paired `Inspect Branches` + `Read CLI Manual` CTAs.
  - Right column: Bordered `1px solid var(--mg-rule)` **ASCII Cluster Topology Box** displaying `[QUERY-ROUTER]` -> `[PRIMARY]` + `[REPLICA-1]` + `[REPLICA-2]` with clickable node inspection, live QPS/lag strip (`tabular-nums`), and **Simulate Failover** control.
- **Dotted Section Rhythm**: Three numbered workflow steps separated by `.mg-dotted-rule`, specification comparison matrix, FAQ disclosures, and dashed footer.

## §2. Workspace (`Branches` — Schema Diff & Deploy Request)

- **Branch Switcher Strip**: Active comparison pair (`main` <- `feat/billing-index`, `feat/invoice-partition`, `feat/audit-retention`) styled as joined `0px` tab cells with active inverted `#111111` fill.
- **Zero-Downtime Lock Verifier**: Real-time automated linter badges (`ONLINE DDL · 0ms table lock`, `SAFE INDEX ADD`, `REPLICA DRIFT 0.4ms`) plus explicit warning highlight for destructive `DROP COLUMN` drafts.
- **Interactive Line-Numbered DDL Diff**: `+` green additions and `-` crimson removals inside a bordered `--mg-panel-inset` buffer with toggleable ASCII box borders, copy-SQL button with clipboard confirmation, and interactive **Deploy Request** button transitioning state from `Open` -> `Validating` -> `Merged`.

## §3. Activity / List (`Revisions` — Branch Revision Ledger)

- **Controls**: Live keyword search input filtering by revision ID (`REV-412`), branch slug, table name, or author; custom keyboard Select dropdown filtering by state (`All States`, `Merged`, `Open`, `Validating`, `Blocked`) with capture-phase `Escape`.
- **Specification Table**: Crisp `1px` bordered rows showing Revision ID, Branch, Statement Summary, Lock Duration (`0 ms`), State Badge, and Timestamp.
- **Empty & Reset State**: Clear empty box with `Reset Filters` button whenever search + dropdown returns 0 revisions.

## §4. Detail Drawer / Inspector (DDL Statement & Execution Plan)

- Selecting any revision row opens a bordered side or inline DDL inspector displaying full SQL migration script, checksum SHA, primary/replica cutover timing, affected table row estimates (`14,820,400 rows`), and a deep link back to open that branch inside `Branches`.
- Pressing `Escape` closes the inspector and returns focus to the triggering row.

## §5. Settings (Live Preview Propagation)

- Grouped by target screen with draft state, **Save Settings** confirmation banner, and **Reset Defaults** action:
  - **Display & Borders**: Toggle `Show ASCII box borders` (updates `Home` topology frame and `Branches` diff headers immediately).
  - **Typography Measure**: Switch `Monospace size` (`14px Compact` vs `15px Standard`) updating manual prose and tables across all screens.
  - **Theme Mode**: Toggle `Light Manual (#ffffff)` vs `Dark Terminal (#101010)` updating CSS custom properties live.
  - **Revisions Default**: Choose default `Revisions` state filter (`All States`, `Open`, `Merged`, `Blocked`).
- Explicitly notes that preferences persist locally for the current console session without transmitting data externally.

## §6. Docs & CLI Quickstart

- Structured manual reference showing `monograph` CLI commands (`monograph branch create`, `monograph deploy-request create`, `monograph shell`), copy buttons with verified clipboard error handling, token matrix, template inventory, and links back to the install target.

## §7. Pricing & Cluster Calculator

- Interactive single-frame estimator with region Select (`us-east-1`, `eu-central-1`, `ap-south-1`), cluster size tiers (`MG-10`, `MG-40`, `MG-160`), storage slider (`10 GB` to `2,000 GB`), and a `.mg-box-double` total bar displaying live formatted monthly cost (`.toLocaleString("en-US")`) in `--success` green.

## §8. Auth (Simulated Operator Sign-In)

- Minimalist `0px` single-column credential frame with `Work email`, `Personal access token / Passkey`, inline field validation, explicit error summary alert, and clear notice when running in local demo mode.

## §9. Create / Edit Form (New Schema Branch)

- Inline form allowing engineers to create a new schema branch from `main` (Branch name slug validation `^[a-z0-9/_-]+$`, Region select, Seed fixture toggle), inserting the created branch immediately into the `Branches` workspace and `Revisions` ledger.

## §10. Empty, Loading, Error & Toast States

- **Loading**: Monospace progress cursor (`[====      ] checking table locks...`) with static fallback under reduced motion.
- **Empty**: `1px` dashed frame explaining active filter criteria and offering a single `Clear filters` button.
- **Error**: Crisp `1px` crimson left-bar banner with actionable retry button and SQL error code (`ERR_LOCK_TIMEOUT`).
- **Toast**: Bottom-right `0px` sharp status notification (`role="status" aria-live="polite"`) confirming deploys, copies, and saved settings.

## §11. Footer

- `.mg-box-dashed` container split into 4 manual columns (`Manual`, `Console`, `Specifications`, `Resources`) with underlined bold headings, version marker (`v2.2.0`), piped bottom utility row, and `Back to top` anchor.

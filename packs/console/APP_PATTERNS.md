# APP_PATTERNS.md — Console Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every surface of an internal-tools platform or CI/CD automation server—from developer landing bands to live SQL/API query builders, build job matrices, settings screens that propagate mutations across views, technical documentation, pricing calculators, authentication, create/edit forms, and operational feedback states—MUST follow these **11 Console blueprints** bound strictly to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--cn-gutter)`, `var(--cn-chrome)`, `var(--cn-code-bg)`, `var(--popover)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--success)`, `var(--warning)`, `var(--destructive)`, `var(--border)`, `var(--input)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing Page (`/` — Warm Bone & Charcoal Operational Showcase)

- **Top Navigation (`56px` sticky charcoal chrome)**: `.cn-chrome` (`bg-[var(--cn-chrome)] text-[var(--cn-chrome-ink)] border-b border-[var(--cn-chrome-border)]`) holding the Console `TerminalWindow` emblem left, 4 terse nav links (`Platform`, `Queries`, `Pipelines`, `Docs`, `Pricing`), and right pill actions (`Sign in` quiet text control + `Launch Console` `.cn-btn-primary` decisive blue pill).
- **Hero Stage (`bg-[var(--background)] py-16 lg:py-22 border-b border-[var(--border)]`)**:
  - Eyebrow: `cn-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]` (`INTERNAL OPS & CI WORKBENCH · V2.2`).
  - Headline: `cn-display text-[clamp(36px,4.6vw,64px)]` calm weight-300 `Inter` (`Build internal tools and ship pipelines in one console`).
  - Subtitle: `text-[17px] leading-[1.55] text-[var(--cn-ink-secondary)] max-w-2xl`.
  - Dual Pill CTAs: `.cn-btn-primary px-5 py-2.5 text-[13px]` (`Open workspace`) + `.cn-btn-outline px-5 py-2.5 text-[13px]` (`Inspect SQL runner`).
  - Hero Showcase Anchor: Full-width `.cn-pane` hairline-framed live workbench embedding a **DOM-first 3-Column Data Bus & Query Binding Canvas** (`01 · DATASOURCES` clickable cards -> dark-charcoal `02 · QUERY ENGINE` SQL Planner live hub -> `03 · BOUND SURFACES` clickable cards, connected strictly via orthogonal hairlines inside dedicated column gutters) directly above `<QueryBuilderPanel />` and a hairline metrics strip.
- **Hairline Capability & Matrix Bands**: Below-the-fold sections divide cleanly with `1px solid var(--border)` rules and wrap in `<ScrollReveal delayMs={0..180}>` showcasing `<BuildPipelineMatrix />`, RBAC controls, and operational audit feeds.

---

## 2. Internal Ops Workbench Shell (`templates/InternalOpsShell.tsx`)

- **Shell Architecture**: Mount `<InternalOpsShell />` (`min-h-screen flex flex-col bg-[var(--background)]`) with first-focusable `<a href="#main-content">Skip to content</a>`, `48px` sticky warm charcoal `.cn-chrome` header, `232px` collapsible left rail (`bg-[var(--app-bg)] border-r border-[var(--border)]`), independently scrollable `<main id="main-content">`, and optional `320px` pure-white right inspector drawer (`cn-drawer-open`).
- **Mobile Drawer Behavior**: Below `1024px`, the left rail collapses horizontally into an accessible slide-over drawer (`role="dialog" aria-modal="true"`) with `Escape` and backdrop dismissal restoring focus cleanly to the opening menu trigger.
- **KPI Telemetry Strip**: 4-column hairline `.cn-pane` grid (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3`) rendering `Query p95`, `Build Pass Rate`, `Active Runners`, and `Deploys / 24h` in `cn-mono text-[26px] tabular-nums` paired with `<Sparkline series={1..4} />`.
- **Command Palette (`⌘K`)**: Wire global `Cmd/Ctrl+K` and topbar search pill to `<CommandPalette />` (`.cn-drawer-open`, `ArrowUp`/`ArrowDown`, `Enter`, nested `Escape` clearing filter text before closing).

---

## 3. List & Build Activity Queue (`/pipelines` — `templates/BuildPipelineMatrix.tsx`)

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cn-gutter)] px-4 py-2.5` with status filter pills (`All`, `Passed`, `Running`, `Queued`, `Failed`), search filter (`Filter pipeline, commit, or runner...`), and single decisive blue `Trigger Build` pill.
- **Hairline Build Rows**: `.cn-pane overflow-x-auto` rendering compact `44px` `.cn-row-interactive` rows displaying:
  - Build ID & commit hash (`BLD-4812 · 9a4e12f`, `cn-mono text-xs text-[var(--accent)]`),
  - Branch & workflow name (`release/v4.18 · core-billing-api`),
  - Four-stage step matrix (`Lint`, `Unit`, `Build`, `Deploy`) with distinct status glyphs,
  - Runner pool (`linux-arm64-8c`), duration (`01m 42s`, `tabular-nums`), and `<StatusBadge compact />`.
- **Pagination Bar**: `border-t border-[var(--border)] bg-[var(--cn-gutter)] px-4 py-2 cn-mono text-[11px] tabular-nums` with `Prev` / `Next` `.cn-btn-outline` controls.

---

## 4. Query Workbench & Job Log Detail (`/queries/[id]` & `/pipelines/[id]`)

- **DOM-First 3-Column Data Bus & Query Binding Canvas (`templates/QueryBuilderPanel.tsx`)**: Frame the active query pipeline on a `var(--cn-gutter)` architectural hairline grid with a 5-track CSS grid (`minmax(0, 1.08fr) 34px minmax(196px, 0.94fr) 34px minmax(0, 1.08fr)`):
  - **Left Column (`01 · DATASOURCES`)**: 3 clickable HTML/DOM `<button>` cards (`postgres-prod-ro SQL`, `rest-api-v2 API`, `iam.operator_grants RO`) with `>= 12.5px` semibold mono titles, `>= 11px` latency/throughput telemetry, semantic status LED, inline load micro-bar, and active decisive-blue outline synced with the active query preset.
  - **Center Column (`02 · QUERY ENGINE`)**: Crisp dark-charcoal live execution hub (`var(--cn-chrome)`, `var(--cn-chrome-ink)`, `var(--cn-chrome-blue)`, `var(--cn-chrome-emerald)`) showing engine mode (`SQL Planner` / `REST Gateway`), active preset name, bound row count, execution time (`24 ms`), and `.cn-query-pulse` progress rail.
  - **Right Column (`03 · BOUND SURFACES`)**: 3 clickable HTML/DOM `<button>` cards (`table_deployments TABLE`, `row_inspector CRUD`, `ci_job_ledger TRACE`) highlighting the bound table and syncing with `Results` / `JSON` / `Explain Plan` inspection views.
  - **Gutter-Isolated Connectors & Responsive Collapse**: Render orthogonal `<svg><path vectorEffect="non-scaling-stroke">` bus tracks (`cn-bus-flow` / `cn-bus-flow-secondary`) strictly inside the `34px` left/right gutters—NEVER `<svg><rect><text>` node boxes and NEVER crossing text. Collapse cleanly to a single-column vertical pipeline with inline vertical connectors at `<= 820px` and `<= 520px` (`0px` horizontal overflow).
- **SQL / API Workbench (`templates/QueryBuilderPanel.tsx`)**: Switch between saved SQL and REST queries, edit query bodies inside the warm charcoal `var(--cn-code-bg)` editor with line-number gutter, press `Cmd/Ctrl+Enter` or click `Run Query` (activating `.cn-query-pulse`), and inspect results across `Results`, `JSON`, and `Explain Plan` tabs with `.cn-row-snap` selection bars.
- **Job Log Inspector Drawer**: Selecting any row inside `<BuildPipelineMatrix />` slides open `.cn-drawer-open` showing commit metadata, runner pool specs, scrollable monospace console transcripts in `var(--cn-code-bg)`, and an interactive `Re-run Job` utilitarian pill action.

---

## 5. Workspace Settings Affecting Target Screens (`/settings`)

- **Two-Column Settings Layout**: Left sticky category nav (`w-48 shrink-0`: `Workspace`, `Datasources`, `Runner Pools`, `Access & RBAC`, `Audit Export`) paired with stacked `.cn-pane p-5` sections.
- **Observable Cross-Screen Persistence**: Saving settings MUST visibly affect target workspace screens:
  - Changing **Workspace Name** or **Default Environment (`production` / `staging`)** updates `<InternalOpsShell />` charcoal topbar and environment toggle live.
  - Adjusting **Query Timeout Threshold (`ms`)** updates slow-query warning badges inside `<QueryBuilderPanel />`.
  - Toggling **Read-Only Production Guard** locks mutating SQL verbs (`DELETE`/`DROP`) and switches the datasource badge in `<QueryBuilderPanel />` to `read-only`.
  - Switching **Theme Polarity (`Light` / `Dark`)** updates `data-theme` across every pane, code well, matrix row, and sparkline instantaneously.
- **Danger Zone**: `rounded-[var(--radius)] border p-4` tinted with `var(--cn-crimson-wash)` and `var(--cn-crimson-border)`, requiring exact workspace slug entry before unlocking the destructive pill (`bg-[var(--destructive)] text-[var(--destructive-foreground)] rounded-full`).

---

## 6. Developer & Internal Docs Portal (`/docs`)

- **Three-Column Docs Grid**: Sticky `224px` left guide rail (`Quickstart`, `SQL Connectors`, `CI Pipeline YAML`, `RBAC Policies`, `Audit Webhooks`), centered `max-w-[740px]` prose sheet (`bg-[var(--surface)] border-x border-[var(--border)] px-8 py-8`), and `196px` right `"On this page"` anchor list (`aria-current="location"`).
- **Code & Schema Blocks**: `rounded-[var(--radius)] border border-[var(--cn-code-border)] bg-[var(--cn-code-bg)] text-[var(--cn-code-foreground)]` with language switcher (`SQL`, `REST`, `YAML`, `CLI`) and live-region `"Copied"` button confirmation (`1.8s`).

---

## 7. Pricing & Runner Concurrency Calculator (`/pricing`)

- **Hairline Tier Matrix**: 3-column `.cn-pane` comparison (`Team $0`, `Operations $39/builder`, `Enterprise Custom`) framed by `1px solid var(--border)` rules, annual/monthly `role="switch"` toggle (`tabular-nums`), emerald `CheckCircle` feature bullets, and single primary pill CTAs (`.cn-btn-primary` on recommended tier, `.cn-btn-pill` / `.cn-btn-outline` on adjacent tiers).
- **Concurrency & Query Estimator**: `.cn-pane p-5` containing builder seat stepper (`-`/`+` around `cn-mono tabular-nums` count), concurrent CI runner slider (`accent-[var(--primary)]`), and live monthly summary strip (`bg-[var(--cn-gutter)] border border-[var(--border)]`).

---

## 8. Authentication & Enterprise SSO Flows (`/login`, `/sso`)

- **Centered Operational Stage**: `min-h-screen flex items-center justify-center bg-[var(--background)] px-4`.
- **Auth Sheet (`max-w-[400px] w-full cn-pane p-6 space-y-5`)**:
  - Top charcoal badge plate (`h-8 w-8 rounded-[var(--radius)] bg-[var(--cn-chrome)] text-[var(--cn-chrome-ink)]`) with `TerminalWindow` glyph and weight-400 `Inter` title (`Sign in to Northstar Ops`).
  - SAML SSO & Hardware Passkey pills (`.cn-btn-outline w-full py-2.5 text-[13px]`) with `@phosphor-icons/react` (`ShieldCheck`, `Key`) — zero single-letter placeholder marks.
  - Hairline divider (`or continue with work email`) + `4px`-radius email/password fields + full-width `.cn-btn-primary` submit pill.

---

## 9. Create / Edit Datasource & Pipeline Form (`/resources/new`)

- **Two-Column Editor Layout**: Left configuration pane (`Resource Name`, `Connector Type`, `Host / Endpoint`, `Connection Pool Cap`, `Read-Only Enforcement` toggle, `Allowed Roles`) and right live connection YAML preview inside `var(--cn-code-bg)`.
- **Field & Validation Contract**:
  - Label: `block mb-1.5 cn-mono text-[11px] uppercase tracking-[0.06em] text-[var(--foreground)]`.
  - Input / Select / Textarea: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-[13px] text-[var(--foreground)] placeholder:text-[var(--cn-faint)] outline-none focus:border-[var(--accent)]`.
  - Error State: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby` + `cn-mono text-[11px] text-[var(--cn-crimson-ink)]` inline diagnostic.

---

## 10. Loading Skeletons, Empty States, Errors & Toasts

- **Loading**: Match final query table and build matrix row geometry with `.cn-skeleton` bars inside `.cn-pane` (pausing automatically under `[data-offscreen="true"]`).
- **Empty**: Centered `Database` or `GitBranch` icon (`32×32`, `opacity-60`), clear heading (`No query rows returned`), concise operational hint, and one `.cn-btn-primary` recovery pill (`Load sample query` / `Trigger Build`).
- **Error**: `role="alert"` diagnostic callout tinted with `var(--cn-crimson-wash)` and `var(--cn-crimson-border)`, monospace error code (`ERR_SQL_SYNTAX · Line 4` / `HTTP 503`), and single `.cn-btn-outline` retry pill.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[360px] w-full` (`role="status" aria-live="polite"`) hosting `.cn-drawer-open` panes with semantic dot, crisp message, optional `Undo` pill, and `X` close trigger.

---

## 11. Ruled Operational Footer

- **Layout**: `border-t border-[var(--border)] bg-[var(--cn-chrome)] text-[var(--cn-chrome-ink)] py-14` inside `max-w-[1220px] mx-auto px-5 lg:px-8`.
- **Ruled Grid**: 4 vertical-hairline columns (`Platform`, `Connectors`, `Pipelines`, `Security`) separated by `border-[var(--cn-chrome-border)]`, paired with a changelog dispatch input + `.cn-btn-primary` `Subscribe` pill, `<StatusBadge status="passed" label="All Runners Healthy" compact />`, and bottom legal bar citing `example.com`.

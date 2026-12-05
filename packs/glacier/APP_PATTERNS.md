# APP_PATTERNS.md — Glacier Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every surface of an enterprise cloud data warehouse—from alternating white and cool ice-grey marketing bands to live virtual warehouse compute monitors, SQL analytics worksheets, credit governance settings that propagate mutations across target screens, SQL documentation, credit/TB pricing matrices, authentication, create/edit forms, and operational feedback states—MUST follow these **11 Glacier blueprints** bound strictly to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--app-bg)`, `var(--card)`, `var(--gl-gutter)`, `var(--gl-navy)`, `var(--gl-code-bg)`, `var(--popover)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--gl-sky-ink)`, `var(--highlight)`, `var(--success)`, `var(--warning)`, `var(--destructive)`, `var(--border)`, `var(--input)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing Page (`/` — Pure White & Ice-Grey Enterprise Showcase)

- **Sticky Enterprise Navigation (`68px`)**: `bg-[var(--background)] border-b border-[var(--input)]` holding the Glacier `Database` brand mark left, 4 clean links (`Platform`, `Warehouses`, `Docs`, `Pricing`), and right pill CTAs (`Sign in` quiet text + `Contact Sales` `.gl-btn-outline` + `Start Free Trial` `.gl-btn-primary gl-pill-lift` uppercase sky-blue pill).
- **Two-Tone Geometric Hero (`bg-[var(--background)] py-16 lg:py-24`)**:
  - Announcement Chip: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[13px]` (`NEW · Multi-cluster Auto-Suspend v2.2`).
  - Two-Tone Headline: `gl-display text-[clamp(40px,5.4vw,72px)] font-bold tracking-[-0.03em] leading-[0.94]` — Line 1 (`UNIFY ENTERPRISE DATA.`) in `var(--foreground)` + Line 2 (`SCALE COMPUTE INSTANTLY.`) in `var(--primary)`.
  - Lead Copy: `text-[17px] leading-[1.55] text-[var(--gl-ink-secondary)] max-w-2xl`.
  - Dual Uppercase Pill CTAs: `.gl-btn-primary gl-pill-lift px-6 py-3.5` (`START FREE TRIAL`) + `.gl-btn-outline gl-pill-lift px-6 py-3.5` (`EXPLORE ARCHITECTURE`).
  - Hero Anchor: Elevated `.gl-card` embedding `<WarehouseCostTable />` or `<SqlQueryWorkbench />` directly over a subtle orthogonal blueprint grid.
- **Alternating Chapter Rhythm**: Alternate `#ffffff` pure-white bands and `#f2f6fa` `.gl-band-ice` chapters wrapped in `<ScrollReveal delayMs={0..150}>` covering 3-column capability cards, arctic navy feature ribbon (`var(--gl-navy)`), benchmark metric cards (`94.8%`, `14.2 TB/min`, `$23.00 / TB`), and a closing sky-blue CTA straddling the `#071828` footer.

---

## 2. Data Cloud Workspace Shell (`templates/DataCloudShell.tsx`)

- **Shell Architecture**: Mount `<DataCloudShell />` (`min-h-screen flex flex-col bg-[var(--background)]`) with first-focusable `<a href="#main-content">Skip to content</a>`, `52px` sticky top navigation bar (`Northstar Cloud`), active role selector (`ACCOUNTADMIN` / `ANALYST`), region toggle (`us-east-1` / `eu-west-1`), `244px` collapsible cool ice-grey left rail (`bg-[var(--app-bg)] border-r border-[var(--border)]`), independently scrollable `<main id="main-content">`, and optional `320px` elevated right inspector panel.
- **Mobile Drawer Behavior**: Below `1024px`, the left rail collapses horizontally into an accessible slide-over drawer (`role="dialog" aria-modal="true"`) with `Escape` and backdrop dismissal restoring focus cleanly to the opening menu trigger.
- **KPI Telemetry Strip**: 4-column `.gl-card` grid (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5`) displaying `Credits / 24h`, `Active Storage`, `Median Query Time`, and `Result Cache Hit` in `gl-mono text-[26px] tabular-nums` paired with `<Sparkline series={1..4} />`.
- **Command Palette (`⌘K`)**: Connect global `Cmd/Ctrl+K` and topbar Jump pill to `<CommandPalette />` (`ArrowUp`/`ArrowDown`, `Enter`, nested `Escape` clearing filter text before closing).

---

## 3. Warehouse Fleet & Compute Activity Queue (`/warehouses` — `templates/WarehouseCostTable.tsx`)

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--gl-surface-raised)] px-4 py-3` with status filter pills (`All`, `Running`, `Suspended`, `Scaling`, `Budget Alert`), search box (`Filter warehouse, size, or owner...`), and single decisive sky-blue `Create Warehouse` pill.
- **Compute Cost Table**: `.gl-card overflow-x-auto` rendering crisp `48px` interactive rows showing:
  - Warehouse identifier & size tag (`ANALYTICS_WH · MEDIUM`, `gl-mono text-xs text-[var(--gl-sky-ink)]`),
  - Cluster status via `<StatusBadge compact />`,
  - Live `.gl-meter-fill` credit budget utilization bar (`tabular-nums` percentage + color shift at `>= 80%` warning / `>= 95%` critical),
  - Right-aligned `Credits / hr` (`4.0 cr/hr`), `MTD Credits` (`1,482.5 cr`), `Storage TB` (`18.4 TB`), and `Auto-Suspend` (`60s`),
  - Inline `Resume` / `Suspend` and `Scale Up` operational pill controls.
- **Row Inspector Drawer**: Selecting a row displays a `.gl-row-fade` bottom or side detail sheet with active query queue depth, partition cache hit rate, auto-resume trigger history, and cost guard status.

---

## 4. SQL Analytics Worksheet & Query Profile Detail (`/worksheets/[id]` — `templates/SqlQueryWorkbench.tsx`)

- **Multi-Tab SQL Workbench**: Switch between saved SQL worksheets (`daily_credit_burn.sql`, `partition_pruning_audit.sql`, `table_storage_health.sql`) with `.gl-tab-snap` active bar indicators, inspect bound warehouse (`COMPUTE_WH · MEDIUM`) and schema context (`ANALYTICS_DB.MARTS`), edit SQL inside the arctic navy `var(--gl-code-bg)` editor with line numbers, and execute via `Run SQL` or `Cmd/Ctrl+Enter`.
- **Output Inspector**: Switch between `Results` (right-aligned `tabular-nums` grid), `Query Profile` (stage breakdown: partition pruning, table scan, hash aggregation, result cache hit), and `JSON` inspection tabs (`role="tablist"`), with live-region `"Copied"` feedback (`1.8s`).

---

## 5. Governance Settings Affecting Target Screens (`/settings`)

- **Two-Column Settings Layout**: Left sticky category rail (`w-48 shrink-0`: `Account`, `Resource Monitors`, `Auto-Suspend Defaults`, `Roles & Grants`, `Network Policies`) paired with stacked `.gl-card p-5` sections.
- **Observable Cross-Screen Persistence**: Saving settings MUST visibly affect target data-cloud screens:
  - Changing **Account Name**, **Active Role (`ACCOUNTADMIN` / `ANALYST`)**, or **Cloud Region (`us-east-1` / `eu-west-1`)** updates `<DataCloudShell />` header controls immediately.
  - Adjusting **Credit Warning Threshold (`%`)** updates warning highlights and badge states on warehouse `.gl-meter-fill` bars inside `<WarehouseCostTable />`.
  - Updating **Default Auto-Suspend Timeout (`seconds`)** updates newly resumed or provisioned warehouse metadata and toolbar badges.
  - Switching **Theme Polarity (`Light` / `Dark`)** updates `data-theme` instantaneously across every card, SQL well, compute meter, and sparkline.
- **Danger Zone**: `rounded-[var(--radius)] border p-4` tinted with `var(--gl-crimson-wash)` and `var(--gl-crimson-border)`, requiring exact account identifier entry before unlocking the destructive pill (`bg-[var(--destructive)] text-[var(--destructive-foreground)] rounded-full`).

---

## 6. SQL & Warehouse Reference Docs (`/docs`)

- **Three-Column Docs Layout**: Sticky `228px` left guide rail (`Quickstart`, `Virtual Warehouses`, `Credit Monitors`, `Time Travel & Clones`, `SQL Reference`), centered `max-w-[760px]` prose sheet (`bg-[var(--card)] border-x border-[var(--border)] px-8 py-8`), and `196px` right `"On this page"` anchor rail (`aria-current="location"`).
- **SQL & CLI Snippets**: `rounded-[var(--radius)] border border-[var(--gl-code-border)] bg-[var(--gl-code-bg)] text-[var(--gl-code-foreground)]` with dialect switcher (`SQL`, `CLI`, `Python`, `REST`) and live-region `"Copied"` button confirmation (`1.8s`).

---

## 7. Pricing, Editions & Storage Rate Matrix (`/pricing`)

- **Four-Column Edition Matrix**: Joined hairline comparison (`Standard $2.00/cr`, `Enterprise $3.00/cr` highlighted with sky-blue top badge `MOST POPULAR` and `.gl-btn-primary`, `Business Critical $4.00/cr`, `Dedicated Vault Custom`), paired with a cloud region selector (`us-east-1`, `eu-west-1`, `ap-northeast-1`) that recalculates displayed credit rates dynamically in `tabular-nums`.
- **Storage Rate Card**: Dedicated `.gl-card p-6` highlighting `$23.00` in `gl-display text-[56px] font-bold text-[var(--primary)]` (`per TB / month on-demand`) beside a slider-driven monthly compute + storage estimator (`accent-[var(--primary)]`).

---

## 8. Authentication & Enterprise SSO Flows (`/login`, `/sso`)

- **Centered Data Cloud Stage**: `min-h-screen flex items-center justify-center bg-[var(--surface)] px-4`.
- **Auth Card (`max-w-[420px] w-full gl-card p-7 space-y-5`)**:
  - Top sky-blue emblem tile (`h-9 w-9 rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]`) with `Database` icon and `Space Grotesk` heading (`Sign in to Northstar Cloud`).
  - Account locator field (`org-account.us-east-1.example.com`) + SAML SSO & Key-Pair Auth pills (`.gl-btn-outline w-full py-2.5`) using `@phosphor-icons/react` (`ShieldCheck`, `Key`) — zero single-letter placeholder badges.
  - Hairline divider (`or continue with credentials`) + `8px`-radius username/password inputs + full-width `.gl-btn-primary gl-pill-lift` submit pill.

---

## 9. Create / Edit Virtual Warehouse Form (`/warehouses/new`)

- **Two-Column Provisioning Editor**: Left form card (`Warehouse Name`, `T-Shirt Size`, `Min / Max Cluster Count`, `Auto-Suspend Seconds`, `Auto-Resume` toggle, `Credit Monitor Cap`) and right live `CREATE WAREHOUSE` DDL preview inside `var(--gl-code-bg)` updating in real time.
- **Field & Validation Contract**:
  - Label: `block mb-1.5 gl-mono text-[11px] uppercase tracking-[0.06em] text-[var(--foreground)]`.
  - Input / Select / Textarea: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3.5 py-2.5 text-[14px] text-[var(--foreground)] placeholder:text-[var(--gl-faint)] outline-none focus:border-[var(--primary)]`.
  - Error State: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby` + `gl-mono text-[11px] text-[var(--gl-crimson-ink)]` inline diagnostic.

---

## 10. Loading Skeletons, Empty States, Errors & Toasts

- **Loading**: Match final table and credit meter layout with `.gl-skeleton` bars inside `.gl-card` (automatically pausing under `[data-offscreen="true"]`).
- **Empty**: Centered `HardDrives` or `FileSql` icon (`32×32`, `opacity-60`), crisp heading (`No virtual warehouses match this filter`), concise hint, and one `.gl-btn-primary gl-pill-lift` recovery pill (`Reset filters` / `Create Warehouse`).
- **Error**: `role="alert"` diagnostic callout tinted with `var(--gl-crimson-wash)` and `var(--gl-crimson-border)`, monospace SQL or credit error code (`ERR_CREDIT_CAP_REACHED · ANALYTICS_WH` / `ERR_SQL_COMPILATION · Line 5`), and single `.gl-btn-outline` retry pill.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[370px] w-full` (`role="status" aria-live="polite"`) hosting `.gl-card gl-row-fade` notifications with semantic icon, crisp status summary, optional `Inspect` pill, and `X` dismiss button.

---

## 11. Arctic Navy Enterprise Footer

- **Closing CTA Straddle**: Sky-blue `rounded-[var(--radius-lg)] bg-[var(--primary)]` banner (`WHERE DATA SCALES EFFORTLESSLY`) overlapping the top seam between the final `#ffffff` content band and the `#071828` footer, paired with high-contrast white (`#ffffff` bg / `#0369a1` ink) and outlined white pill buttons.
- **Arctic Navy Footer Grid**: `bg-[var(--gl-navy)] text-[var(--gl-navy-ink)] py-16` inside `max-w-[1240px] mx-auto px-5 lg:px-8` featuring 4 structured columns (`Platform`, `Workloads`, `Resources`, `Trust & Compliance`), an elevated `var(--gl-navy-surface)` newsletter dispatch card, `<StatusBadge status="running" label="All Regions Operational" compact />`, and legal line citing `example.com`.

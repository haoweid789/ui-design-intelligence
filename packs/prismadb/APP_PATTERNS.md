# APP_PATTERNS.md — Prismadb Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every route of a TypeScript ORM platform, schema studio, migration console, or connection accelerator—from framed drafting-grain landing pages to entity-relation graphs, type-safe query editors, settings screens whose mutations visibly update target views, SDK docs, pricing tables, auth flows, resource editors, feedback states, and ruled footers—MUST adhere to these **11 Prismadb blueprints** bound exclusively to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--popover)`, `var(--pm-code-bg)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--pm-pill)`, `var(--primary)`, `var(--highlight)`, `var(--success)`, `var(--warning)`, `var(--destructive)`, `var(--border)`, `var(--input)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing Page (`/` — Framed Drafting-Grain ORM Showcase)

- **Floating Pill Navigation (`56px`)**: Transitions on scroll into a centered `max-w-[1040px]` frosted pill (`rounded-full border border-[var(--border)]`, `var(--pm-topbar-bg)` with backdrop blur, `--pm-shadow-floating`) containing the teal `Database` emblem + `Prismadb` wordmark left, 5 concise links (`ORM`, `Migrations`, `Accelerator`, `Pricing`, `Docs`), and right pill controls (`Log in` quiet text button + `Get Started` `.pm-btn-pill`).
- **Hero Frame (`rounded-[var(--radius-band)] border border-[var(--border)] pm-drafting-grain px-6 py-16 lg:py-22`)**:
  - Eyebrow dot: `8px` teal/indigo dot + `pm-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` (`TYPE-SAFE DATA LAYER · V2.2`).
  - Centered Display Headline: `pm-display text-[38px] sm:text-[52px] lg:text-[62px] max-w-4xl mx-auto text-center` (`Ship your TypeScript data layer from schema to edge`).
  - Three-Check Summary Row: Three inline checks with teal (`--primary`), indigo (`--highlight`), and emerald (`--success`) `CheckCircle` glyphs (`Zero-config migrations`, `End-to-end strict types`, `Sub-5ms pooled reads`).
  - Dual Pill CTAs: `.pm-btn-pill h-12 px-6 text-[15px]` (`Start building free`) + `.pm-btn-outline h-12 px-6 text-[15px]` (`Inspect live studio`).
  - Interactive Product Anchor: Directly below the CTAs, embed `<SchemaRelationDiagram />` and `<TypedQueryEditor />` inside `<ScrollReveal />` so developers experience live schema graphs and generated SQL immediately.
- **Three-Step & Layer Stack Bands**: Generous `96px`–`128px` spacing between open `#f9fafb` sections and framed `.pm-drafting-grain` bands showcasing numbered step cards (`01 Define`, `02 Migrate`, `03 Accelerate`) and dual-tone ORM (`--pm-surface-mist`) + Accelerator (`--pm-surface-indigo`) architecture cards.

---

## 2. ORM Studio Workspace Shell (`templates/OrmStudioShell.tsx`)

- **Shell Layout**: Mount `<OrmStudioShell />` (`min-h-screen flex flex-col bg-[var(--background)]`) with first-focusable `<a href="#main-content">Skip to studio workspace</a>`, `56px` sticky frosted top header (`Northstar Ledger / schema.pmdb`, `main`/`preview` branch switcher, `⌘K` search pill, near-black `Deploy Migration` pill), `240px` collapsible left rail (`bg-[var(--surface)] border-r border-[var(--border)]`), independently scrollable `.pm-drafting-grain` `<main id="main-content">`, and optional `320px` right schema inspector.
- **Mobile Drawer Discipline**: Below `1024px`, the entire left rail collapses horizontally into a slide-over dialog (`role="dialog" aria-modal="true"`) with backdrop and `Escape` dismissal restoring focus to the header menu button while preserving the active model or query tab.
- **KPI Telemetry Strip**: 4-up `.pm-card` strip (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5`) displaying `Query p50 (3.4 ms)`, `Pool Hit Rate (98.4%)`, `Active Connections (42/100)`, and `Applied Migrations (19)` in `pm-mono text-[24px] font-semibold tabular-nums` paired with `<Sparkline series={1..4} />`.
- **Global Command Palette (`⌘K`)**: Wire `Cmd/Ctrl+K` and header Search button to `<CommandPalette />` (`.pm-card-settle`, `ArrowUp`/`ArrowDown`/`Enter`, nested `Escape` clearing search text before closing).

---

## 3. List & Migration Activity Feed (`/migrations`)

- **Toolbar Strip**: `flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--pm-surface-subtle)] px-4 py-3` containing status pills (`All`, `Synced`, `Migrating`, `Drifted`, `Failed`), branch filter (`main` / `preview/billing-v3`), search input (`Filter migration ID or table...`), and a single `.pm-btn-pill` `Generate Migration` action.
- **Stacked Migration Rows**: `.pm-card overflow-x-auto` rendering `48px` interactive rows with:
  - Migration ID (`20261204_add_billing_ledger`, `pm-mono text-[12px] text-[var(--primary)]`),
  - Target models affected (`Invoice`, `AuditEvent` chips in `--pm-surface-indigo`),
  - Advisory lock check (`Zero-lock verified`, `CheckCircle`),
  - Execution duration (`184 ms`, `tabular-nums`), author (`ops@example.com`), and `<StatusBadge compact />`.
- **Pagination Bar**: `border-t border-[var(--border)] bg-[var(--pm-surface-subtle)] px-4 py-2.5 pm-mono text-[11px]` with `Prev` / `Next` `.pm-btn-outline` pills.

---

## 4. Schema Graph & Query Detail Views (`/models/[id]` & `/queries/[id]`)

- **Entity-Relation Canvas (`templates/SchemaRelationDiagram.tsx`)**: Render a DOM-first **Active Relation Graph Bar** directly above the linked DOM model cards—never a duplicate `<svg><rect><text>` pill strip or curves crossing labels. Display clickable typed foreign-key relation chips (`Source [1:N] → Target · fkField`) with cardinality badges and live join/referential-action telemetry (`Source.id → Target.fkField · ON DELETE ...`). Clicking any relation chip OR model card highlights both source (`PK SOURCE`) and target (`FK TARGET`)—or selected (`SELECTED`) and upstream/downstream (`UPSTREAM` / `DOWNSTREAM`)—DOM model cards AND illuminates the exact primary-key (emerald `PK` badge) and foreign-key (indigo `FK → Model` directional badge) field rows inside those cards. Each DOM model card includes a semantic status LED, inline `>= 11px` tabular-nums latency & micro-bar telemetry, cardinality filter pills (`All`, `1:N`, `1:1`, `Indexed` or `Audit`), and one-click `schema.pmdb` declaration copy with `aria-live="polite"` feedback.
- **Type-Safe Query Studio (`templates/TypedQueryEditor.tsx`)**: Switch presets (`findMany`, `aggregate`, `$transaction`), edit TypeScript inside the `#0c1017` code well, trigger execution via `Cmd/Ctrl+Enter` or `Run Query`, and inspect `.pm-step-fade` results across `Typed Output`, `Generated SQL`, and `Explain Plan` tabs.

---

## 5. Studio Settings Affecting Target Screens (`/settings`)

- **Two-Column Settings Layout**: Sticky `208px` category nav (`Project & Branch`, `Connection Pool`, `Migration Guard`, `Edge Cache TTL`, `Danger Zone`) beside stacked `.pm-card p-6` configuration cards.
- **Observable Cross-Screen Persistence**: Saving settings MUST visibly affect target studio screens:
  - Updating **Project Name** or **Default Branch (`main` / `preview/billing-v3`)** immediately updates `<OrmStudioShell />`'s top breadcrumb and branch toggle.
  - Changing **Read-Only Production Guard** updates the `Type-Checked` / `Read-Only` badge and mutation lock inside `<TypedQueryEditor />`.
  - Updating **Pool Connection Cap (`50` / `100` / `250`)** updates the connection pool ratio readout in the studio header and telemetry cards.
  - Switching **Theme Polarity (`Light` / `Dark`)** updates `data-theme` cleanly across every card, drafting grain, active relation graph bar, PK/FK field highlights, code well, and sparkline.
- **Danger Zone**: `rounded-[var(--radius)] border p-4` styled with `var(--pm-crimson-wash)` and `var(--pm-crimson-border)`, requiring exact project slug entry before enabling the destructive pill (`bg-[var(--destructive)] text-[var(--destructive-foreground)] rounded-full`).

---

## 6. SDK & CLI Documentation Portal (`/docs`)

- **Three-Column Docs Layout**: Sticky `232px` left guide sidebar (`Quickstart`, `Schema Modeling`, `Typed Queries`, `Migration Workflows`, `Connection Pooler`), centered `max-w-[740px]` white prose card (`bg-[var(--surface)] border-x border-[var(--border)] px-8 py-8`), and `196px` right `"On this page"` outline (`aria-current="location"`).
- **Interactive Code Tabs**: `.pm-code-well` blocks switching cleanly between `schema.pmdb`, `TypeScript`, `SQL`, and `CLI` (`npx prismadb migrate deploy`) with `aria-live="polite"` `"Copied"` feedback (`1.8s`).

---

## 7. Pricing & Workload Comparison (`/pricing`)

- **Scenario Tabs + 4-Tier Matrix**: Above the comparison grid, offer scenario tabs (`Side Project ~5K MAU`, `Growing SaaS ~50K MAU`, `Enterprise Scale`) above `rounded-[var(--radius-lg)]` `.pm-card` tier headers (`Hobby $0`, `Starter $29`, `Pro $99`, `Enterprise Custom`) with `Space Grotesk` `48px` `tabular-nums` prices, `Most Popular` teal-dot badge, grouped table rows (`bg-[var(--pm-surface-row)]`), and `.pm-btn-pill` on the featured tier flanked by `.pm-btn-outline` buttons.
- **Pool & Query Estimator**: Interactive `.pm-card p-5` with monthly query slider (`accent-[var(--primary)]`), active branch stepper (`-`/`+`), and live monthly estimate summary in `pm-mono tabular-nums`.

---

## 8. Authentication & Developer SSO (`/login`, `/signup`)

- **Centered Drafting Stage**: `min-h-screen flex items-center justify-center pm-drafting-grain px-4`.
- **Auth Card (`max-w-[416px] w-full pm-card p-7 space-y-5`)**:
  - Top teal `Database` mark (`h-9 w-9 rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]`) and `Space Grotesk` `500` heading (`Sign in to Prismadb Studio`).
  - Enterprise SSO & Hardware Passkey outline pills (`.pm-btn-outline w-full py-2.5 text-[13.5px]`) pairing `@phosphor-icons/react` (`ShieldCheck`, `Key`) — zero single-letter placeholder icons.
  - Hairline divider (`or continue with work email`) + `8px`-radius email/password fields + full-width `.pm-btn-pill py-2.5` submit button.

---

## 9. Create / Edit Schema Model & Pool Form (`/models/new`)

- **Split Form + Live Schema Preview**: Left `.pm-card p-6` editor (`Model Name`, `Primary Key Strategy: cuid() / uuid()`, `Field List` with type selector and `@unique`/`index` toggles, `Relation Target Model`, `Delete Cascade Policy`) paired with a right live `.pm-code-well` generating valid `schema.pmdb` syntax as inputs change.
- **Field & Validation Contract**:
  - Label: `block mb-1.5 text-[13px] font-semibold text-[var(--foreground)]`.
  - Field: `w-full rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-[13.5px] text-[var(--foreground)] placeholder:text-[var(--pm-faint)] focus:border-[var(--primary)] focus:outline-none`.
  - Error State: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby` + `pm-mono text-[11px] text-[var(--destructive)]` error explanation.

---

## 10. Loading Skeletons, Empty States, Error Banners & Toasts

- **Loading**: Mirror final schema card and query table geometry with `.pm-skeleton` bars inside `.pm-card` (auto-pausing under `[data-offscreen="true"]`).
- **Empty**: Dashed `.pm-card` (`border-dashed`) with centered `Database` or `TreeStructure` icon (`32×32`, `opacity-60`), clear heading (`No schema models defined yet`), concise guidance, and one `.pm-btn-pill` action (`Generate starter schema`).
- **Error**: `role="alert"` diagnostic card tinted with `var(--pm-crimson-wash)` and `var(--pm-crimson-border)`, monospace error code (`PMDB_P2025 · Foreign key constraint`), human-readable fix guidance, and `.pm-btn-outline` `Retry` pill.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[360px] w-full` (`role="status" aria-live="polite"`) hosting `.pm-card-settle` floating cards with semantic status icon, crisp message, optional `Undo` pill, and `X` close trigger.

---

## 11. Structured Studio Footer

- **Layout**: `border-t border-[var(--border)] bg-[var(--surface)] py-14` inside `max-w-[1280px] mx-auto px-5 lg:px-8`.
- **Columns & Status**: Left column with `Prismadb` mark, developer newsletter email field + `.pm-btn-pill` `Subscribe` button, and `<StatusBadge status="synced" label="All Edge Poolers Operational" compact />`; four concise link columns (`Data Layer`, `Migrations`, `Resources`, `Company`) with `Space Grotesk 500` `14px` column headings and `Inter 14px` muted links; bottom legal bar citing `example.com`.

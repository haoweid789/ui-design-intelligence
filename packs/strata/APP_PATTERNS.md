# APP_PATTERNS.md — Strata — Database Studio Application Patterns (v2.2.0)

**Purpose:** Strata spans both developer landing stages and dense Postgres-first cloud database studios. Use these **11 production blueprints** to assemble shells, `⌘K` palettes, telemetry strips, query tables, forms, modals, auth screens, settings consoles, interactive SQL/RLS workspaces, empty/loading/error states, and toasts. Every class below uses 100% semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--border)`, `var(--destructive)`) so Light (`#fcfcfc`) and Obsidian Dark (`#121212`) modes stay seamlessly synchronized.

---

## 1. Studio AppShell + Focus-Trapped Mobile Drawer (`templates/DatabaseStudioShell.tsx`)

- **Universal Skip Link**: First focusable child (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`).
- **Outer Shell**: `min-h-screen flex flex-col bg-[var(--app-bg)] text-[var(--foreground)]`.
- **Sticky Frosted Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6`.
  - Brand mark in `font-display text-sm font-semibold tracking-tight text-[var(--foreground)]`.
  - Desktop nav tabs carry `aria-current="page"` on active studio sections (`bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold`), switching cleanly between `SQL Studio`, `Schema`, `RLS Policies`, `Edge Functions`, `Logs`, and `Settings`.
  - Right command trigger (`border-[var(--border)] bg-[var(--card)] font-mono text-[11px]`) displaying `<kbd>⌘K</kbd>`.
- **Accessible Mobile Drawer (`< 640px`)**: Mounts over `bg-[var(--backdrop)] backdrop-blur-xs`, sets `role="dialog" aria-modal="true" aria-label="Mobile studio navigation"`, locks `document.body.style.overflow`, traps `Tab` / `Shift+Tab`, closes on `Escape` or backdrop click, and restores focus to the menu button on close.

---

## 2. Command Palette (`⌘K` / `Ctrl+K` — `templates/CommandPalette.tsx`)

- **Global Shortcut**: Bind `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at shell root to toggle `<CommandPalette open={...} onClose={...} actions={...} />`.
- **Backdrop & Panel**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs` housing `w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--st-inset-hairline)]`.
- **Keyboard Traversal**: Auto-focuses search input on open; `ArrowDown` / `ArrowUp` move selection (`bg-[var(--accent-wash)]`); `Enter` executes active SQL/navigation action (`Open public.projects`, `Generate RLS Policy`, `Switch to staging-branch-09`, `Toggle Theme`); `Escape` closes only the palette (`stopPropagation()`) and restores prior focus.

---

## 3. KPI & Telemetry Metric Strip (`StudioMetricCard` + `Sparkline.tsx`)

Compose from `templates/StatusBadge.tsx` and `templates/Sparkline.tsx`:
- **Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- **Card Frame**: `.st-bento-card p-5` (`bg-[var(--card)]`, `border-[var(--border)]`, `var(--st-inset-hairline)`, `rounded-[var(--radius-card)]`).
- **Metric Typography**:
  - Label: `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]` (e.g., `ACTIVE CONNECTIONS`, `P95 QUERY LATENCY`, `CACHE HIT RATIO`, `WAL REPLICATION`).
  - Value: `font-mono text-2xl font-semibold tabular-nums tracking-tight text-[var(--foreground)]` (e.g., `184 / 500`, `11.4 ms`, `99.82%`, `0.4 ms`).
  - Delta Pill: `rounded-[var(--radius-sm)] bg-[var(--accent-wash)] text-[var(--primary)]` (or `--destructive-wash` / `--warning-wash`).
  - Embedded `<Sparkline data={series} height={36} />` positioned below the subtext with `mt-3`.

---

## 4. Filterable Data Table & Pagination

- **Outer Frame**: `overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--st-inset-hairline)]`.
- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`:
  - Status / Role Filter Pills (`All`, `Healthy`, `Replica Lag`, `Error`) using `rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px]` (`bg-[var(--primary)] text-[var(--primary-foreground)]` when active).
  - Search Input: `h-8 rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--card)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)] focus:border-[var(--ring)] focus:outline-none`.
- **Semantic Table**:
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase text-[var(--muted-foreground)]` with explicit `scope="col"` on every `<th>`.
  - `<tbody>`: `divide-y divide-[var(--border)] bg-[var(--card)]`, rows use `hover:bg-[var(--surface)] transition-colors`.
  - Numeric/Timing Cells: `font-mono text-xs tabular-nums text-right text-[var(--foreground)]`.
  - Status Column: `<StatusBadge tone="success" | "warning" | "error" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` hairline buttons (`Showing 1–25 of 142 queries`).

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Field Label**: `block font-mono text-xs font-medium text-[var(--foreground)] mb-1.5`.
- **Input / Select / SQL Textarea**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none`.
- **Inline Validation Error**: Apply `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`, paired with `<p role="alert" className="mt-1 font-mono text-[11px] text-[var(--destructive)]">`.
- **Toggle Switch (`role="switch" aria-checked={enabled}`)**: `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--primary)]` when active, `bg-[var(--surface)] border border-[var(--border)]` when off) with `h-4 w-4 rounded-full bg-[var(--card)] transition-transform`.
- **Connection String / API Key Copy Row**: `flex items-center justify-between gap-2 rounded-[var(--radius)] border border-[var(--st-code-border)] bg-[var(--st-code-bg)] px-3.5 py-2.5 font-mono text-xs text-[var(--st-code-fg)]` with an inline copy button (`text-[var(--st-code-accent)]`) toggling `Copy` → `Copied` for `1.8s` (`aria-live="polite"`).

---

## 6. Modals & Slide-Over Detail Drawers

- **Modal Dialog (e.g., Create Branch, Add Column, Confirm Drop)**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Panel: `relative w-full max-w-md rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--st-inset-hairline)]`.
  - Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, closes on `Escape`, close `X` icon button, and backdrop click, and restores focus to the opener. When nested above a drawer, `Escape` closes only the topmost layer first.
- **Slide-Over Row / Query Plan Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--st-shadow-card)]`.
  - Sections: Sticky header (`h-14 border-b border-[var(--border)] bg-[var(--surface)] px-5 flex items-center justify-between`), independently scrollable body (`flex-1 overflow-y-auto p-5`), and sticky footer (`border-t border-[var(--border)] bg-[var(--surface)] p-4 flex justify-end gap-2`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Two-Column Studio Auth (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Studio Architecture Panel**: Obsidian `--st-code-bg` surface overlaid with `.st-dot-banner`, Strata workspace wordmark, `Manrope` headline (`"Postgres branching, instant APIs, and Row Level Security."`), and a compact DDL snippet card (`CREATE POLICY "projects_select_authenticated" ...`).
  - **Right Form Panel**: Centered `max-w-sm w-full st-bento-card p-7 space-y-5`:
    - OAuth / SSO provider buttons (`Continue with Repository SSO`, `Continue with Passkey`) styled `w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] py-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent-border)] transition-colors cursor-pointer` with crisp multi-path `<svg>` logos—never single letters.
    - Hairline divider (`border-t border-[var(--border)]`).
    - Work email (`elena@example.com`) + password or magic-link submit CTA (`st-btn-primary w-full py-2.5 text-xs font-semibold`).

---

## 8. Settings, Cluster Config & Danger Zone Console

- **2-Column Layout**: Sticky vertical settings nav (`w-52 shrink-0`, active item `bg-[var(--accent-wash)] text-[var(--primary)] font-semibold border border-[var(--accent-border)] rounded-[var(--radius-sm)]`) paired with stacked `.st-bento-card p-6` cards (`General`, `Postgres Branching`, `Connection Pooling`, `API Keys & JWT`, `Billing & Usage`).
- **Live Propagation Contract**: Saving cluster settings (project slug `prod-postgres-01`, default region `us-east-1`, PgBouncer pool size, or Light/Dark theme mode) MUST immediately update the `<DatabaseStudioShell />` header, breadcrumbs, connection string, and telemetry cards—never render non-functional mock forms.
- **Danger Zone Card**: `rounded-[var(--radius-card)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6 space-y-3` requiring typed project confirmation (`Type "prod-postgres-01" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` delete button.

---

## 9. Domain-Signature Interactive Workspace (SQL Studio + RLS Policy Console)

Strata's signature workspace pairs live SQL execution with declarative Postgres Row Level Security authoring:
- **Split Studio Stage (`grid grid-cols-1 xl:grid-cols-12 gap-5`)**:
  - **Primary Column (`xl:col-span-7`)**: Mount `<SqlSchemaExplorer />` (`templates/SqlSchemaExplorer.tsx`) for switching Postgres tables (`public.users`, `public.projects`, `public.api_keys`), toggling **Rows ↔ Schema**, editing SQL, and running queries with `.st-query-sweep` execution feedback.
  - **Companion Security Column (`xl:col-span-5`)**: Mount `<RlsPolicyMatrix tableName="public.projects" />` (`templates/RlsPolicyMatrix.tsx`) to toggle target roles (`authenticated`, `anon`, `service_role`), CRUD operations (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), and ownership predicate (`auth.uid() = owner_id`) with instant copyable Postgres DDL.
- **Dot-Grid Status Header**: Top strip with `.st-dot-banner`, live `.st-emerald-pulse` indicator (`prod-postgres-01 · Postgres 16.4 · us-east-1`), and branch switcher pill.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Inside `.st-bento-card p-4` (`aria-busy="true"`), render `.st-skeleton-shimmer rounded-[var(--radius-sm)]` blocks matching exact table row heights (`h-8`) and KPI metric footprints—never spinning circles alone or oversized rounded pills.
- **Empty State**: `.st-bento-card p-10 text-center flex flex-col items-center gap-3`:
  - `48×48` icon badge (`rounded-[var(--radius)] border border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--primary)]` with `@phosphor-icons/react` `Database`).
  - Clear heading (`"No rows match query"` or `"No tables in public schema"`) + concise next step + `.st-btn-primary` CTA (`Reset SQL` or `Create first table`).
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` displaying concrete Postgres error code (`ERROR 42601: syntax error at or near "FORM"`), explanation, and a hairline `Retry` button (`bg-[var(--card)] border-[var(--border)]`).

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--radius)] border border-[var(--st-code-border)] bg-[var(--st-code-bg)] px-4 py-3 font-mono text-xs text-[var(--st-code-fg)] shadow-[var(--st-shadow-card)] flex items-center gap-2.5`.
- **Semantic Beacon Dot**: `h-2 w-2 rounded-full` bound to `var(--highlight)` (success), `var(--warning)` (warning), or `var(--destructive)` (error).
- **Lifecycle**: Auto-dismisses after `2.8s` (pauses timer on hover/focus) with an accessible `X` close button (`aria-label="Dismiss notification"`).

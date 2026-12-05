# APP_PATTERNS.md — Monolith Full-Stack Cloud Console Blueprints (v2.2.0)

**Purpose:** Marketing pages are only the entry point of a cloud platform. When building deployment consoles, multi-route SaaS dashboards, auth screens, masked environment vaults, or settings panels, apply these **11 Monolith Stark Cloud blueprints** using semantic CSS custom properties so Light (`#fafafa`) and Dark (`#000000`) modes stay razor-sharp across every view.

---

## 1. AppShell + Mobile Drawer (`DeploymentShell.tsx`)

Use drop-in `templates/DeploymentShell.tsx` for project-scoped consoles, or extend with a responsive drawer for multi-workspace suites:
- **Outer Shell**: `min-h-screen bg-[var(--background)] text-[var(--foreground)]`
- **Skip Link (Mandatory First Focus Target)**: `sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]`
- **Top Breadcrumb Bar (`h-14 border-b border-[var(--border)] bg-[var(--card)]`)**:
  - Left: Pure geometric triangle SVG (`M12 2L2 20h20L12 2z`) -> `Monolith` -> `/` -> team (`northstar-labs`) -> `/` -> project (`edge-console`, `font-mono`) + plan pill (`rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px]`).
  - Right: `⌘K` Command Palette trigger button (`rounded-[6px] border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)]`), theme switcher, and primary `Deploy` CTA.
- **Secondary Tab Rail (`border-b border-[var(--border)]`)**: `Overview`, `Deployments`, `Logs`, `Environment Variables`, `Domains`, `Settings`. Active item carries `aria-current="page"` and `border-b-2 border-[var(--foreground)] font-medium text-[var(--foreground)]`.
- **Mobile Navigation Drawer (`lg:hidden`)**: Opens from a top-left menu toggle over `bg-[var(--overlay-bg)] backdrop-blur-[2px]`, implements `role="dialog"`, `aria-modal="true"`, `Tab` focus trap, `Escape` dismissal, and focus restoration to the toggle button.

---

## 2. Command Palette (`⌘K` / `Ctrl+K` — `CommandPalette.tsx`)

Use drop-in `templates/CommandPalette.tsx`:
- **Global Trigger**: `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` toggles open/closed.
- **Backdrop**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--overlay-bg)] p-4 pt-[14vh] backdrop-blur-[2px]`.
- **Dialog Surface**: `mo-hairline-lift w-full max-w-lg overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--shadow-modal)]`.
- **Search Input**: `h-12 border-b border-[var(--border)] px-3.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none`.
- **Grouped Results (`Deployments`, `Projects`, `Actions`)**: Active row highlights via `bg-[var(--surface-subtle)] text-[var(--foreground)]`, shows live status dot (`--chart-3`, `--chart-4` with `mo-dot-building`, or `--destructive`), tabular metadata (`9f42a1b · iad1 · 18s`), and `<kbd>` shortcut hints.
- **Keyboard Parity**: `ArrowDown` / `ArrowUp` cycle selection, `Enter` executes, `Escape` or backdrop click closes and restores previous focus.

---

## 3. KPI & Telemetry Metric Strip (`Sparkline.tsx`)

- **Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4` (or connected hairline band `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] rounded-[8px] border border-[var(--border)] bg-[var(--card)]`).
- **Card Anatomy**:
  - Metric label: `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]` (e.g., `EDGE P95 LATENCY`, `BUILD DURATION`, `CACHE HIT RATE`, `ERROR RATE`).
  - Metric figure: `font-mono text-2xl sm:text-[30px] font-medium tabular-nums tracking-[-0.04em] text-[var(--foreground)]` (e.g., `24 ms`, `18.4 s`, `99.94%`, `0.02%`).
  - Inline `<Sparkline data={[...]} label="..." height={32} />` using `var(--chart-2)` (`#0070f3` light / `#3291ff` dark) plus sr-only data table fallback.
  - Delta indicator: `font-mono text-[11px] tabular-nums` in `text-[var(--success-foreground)]` (improvement) or `text-[var(--destructive)]` (regression).

---

## 4. Filterable Data Table & Pagination

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3`.
  - Status filter pills (`All`, `Ready`, `Building`, `Error`): `rounded-[6px] px-2.5 py-1 font-mono text-[11px]` (`bg-[var(--primary)] text-[var(--primary-foreground)]` active vs `text-[var(--muted-foreground)] hover:bg-[var(--surface-subtle)]`).
  - Search input: `h-8 rounded-[6px] border border-[var(--border)] bg-[var(--background)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Table Frame**: `overflow-x-auto rounded-[8px] border border-[var(--border)] bg-[var(--card)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface-subtle)] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - `<tbody>`: rows use `border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--surface-subtle)] transition-colors`.
  - Operational columns: `<DeployStatusPill />`, deployment hostname (`edge-console-git-main.example.com`), commit SHA (`9f42a1b`), edge region (`iad1`), build time (`18s`), and relative age (`2m ago`) — all identifiers in `font-mono tabular-nums`.
- **Pagination Bar**: `flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` `rounded-[6px] border border-[var(--border)]` controls.

---

## 5. Forms, Inputs, Toggles, Validation & Masked Environment Vault

- **Field Label**: `mb-1.5 block font-mono text-xs font-medium text-[var(--foreground)]`.
- **Text / Select / Textarea**: `h-9 w-full rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Inline Validation Error**:
  - Input state: `border-[var(--destructive)] bg-[var(--status-error-bg)]` + `aria-invalid="true"` + `aria-describedby`.
  - Error text directly below field: `mt-1 font-mono text-[11px] text-[var(--destructive)]` (e.g., `Key must match ^[A-Z0-9_]+$ with no spaces.`).
- **Checkbox & Toggle Switch**:
  - Checkbox: `h-4 w-4 rounded-[4px] border border-[var(--border-strong)] accent-[var(--accent)]`.
  - Toggle switch: `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--primary)]` on / `bg-[var(--border-strong)]` off) with `h-4 w-4 rounded-full bg-[var(--card)]` thumb.
- **Masked Environment Variable Vault**:
  - Never print secret values in plaintext on mount. Render `sk_live_••••••••••••9f2a` in `font-mono tabular-nums`.
  - Provide `Eye` / `EyeSlash` reveal toggle (`aria-pressed`) + `Copy` button showing `"Copied"` (`aria-live="polite"`) for `1.8s` + target scope chips (`Production`, `Preview`, `Development`).

---

## 6. Modals & Slide-Over Drawers

- **Action Modal (e.g., Trigger Manual Deploy / Rotate Secret)**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay-bg)] p-4 backdrop-blur-[2px]`.
  - Panel: `mo-hairline-lift w-full max-w-md rounded-[8px] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--shadow-modal)]`.
  - Must implement `role="dialog"`, `aria-modal="true"`, `Escape` close (stopping propagation when nested), backdrop click close, and focus restoration.
- **Slide-Over Deployment Inspector Drawer**:
  - `fixed inset-y-0 right-0 z-40 flex w-full max-w-xl flex-col border-l border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-modal)]`.
  - Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`) with `<DeployStatusPill />` + scrollable body embedding `<BuildLogStream />` + sticky footer (`Promote to Production`, `Instant Rollback`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/sso`)

- **Centered Monochrome Auth Card** (over `bg-[var(--background)]` with optional subtle `.mo-blueprint-grid` backdrop):
  - Card: `mx-auto w-full max-w-sm rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--shadow-card)]`.
  - Header: Geometric triangle SVG mark (`h-6 w-6`) + `Log in to Monolith` (`text-xl font-medium tracking-[-0.025em] text-[var(--foreground)]`).
  - Stacked SSO / OAuth buttons (`h-9 w-full rounded-[6px] border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--surface-subtle)]`): `Continue with Git OAuth`, `Continue with Passkey`, `Continue with SAML SSO` — always paired with crisp `@phosphor-icons/react` or verified multi-path SVG marks, never raw text letters.
  - Hairline `or` divider (`border-t border-[var(--border)]`) -> Work Email input (`you@example.com`) -> full-width `bg-[var(--primary)] text-[var(--primary-foreground)]` submit button (`Continue with Email`).

---

## 8. Settings & Danger Zone

- **Two-Column Layout**: Sticky left section menu (`w-48 shrink-0`, active link `font-medium text-[var(--foreground)] bg-[var(--surface-subtle)] rounded-[6px]`) + right stacked `rounded-[8px] border border-[var(--border)] bg-[var(--card)]` cards (`General`, `Build & Output Settings`, `Custom Domains`, `Environment Variables`, `Tokens`).
- **Save Footer**: Each settings card has a crisp footer bar (`border-t border-[var(--border)] bg-[var(--surface-subtle)] px-5 py-3 flex items-center justify-between`) showing inline hint text and a `Save` button that immediately updates target state.
- **Danger Zone Card**: `rounded-[8px] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-5` with explicit project-slug typed confirmation input (`northstar-labs/edge-console`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` delete button.

---

## 9. Domain-Signature Interactive Workspace (Streaming Build Console & Edge Matrix)

- **Split Operational Inspector**:
  - Top summary bar displaying active branch (`main`), commit SHA (`9f42a1b`), `<DeployStatusPill status="building" />`, elapsed timer (`tabular-nums`), and `Redeploy` / `Cancel Build` controls.
  - Primary pane: Drop-in `<BuildLogStream deploymentId="dpl_9f42a1b" logs={...} />` with phase filter chips (`All`, `Install`, `Compile`, `Edge Bundle`, `Errors`), search filter, and live `moLogLineIn` line arrivals.
  - Side telemetry rail: 1px hairline-divided Edge Region Health list (`iad1 · 14 ms`, `fra1 · 21 ms`, `hnd1 · 32 ms`, `sfo1 · 18 ms`) with `<Sparkline />` latency trends and cache hit rate bars.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Use `.mo-skeleton` bars (`rounded-[6px]`) inside `border border-[var(--border)] bg-[var(--card)]` rows matching the exact height and column proportions of final deployment rows (never circular blobs or spinner-only screens).
- **Empty State**: Centered `rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center`:
  - `48x48` crisp `@phosphor-icons/react` icon (`TerminalWindow`) inside a `rounded-[8px] border border-[var(--border)] bg-[var(--surface-subtle)]` box.
  - Title (`No deployments yet`), inline CLI quickstart snippet (`npx monolith deploy --prod` with Copy button), and primary `Import Git Repository` button.
- **Error Banner**: `rounded-[8px] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-4 flex flex-wrap items-center justify-between gap-3` showing the exact failing step (`Type error in src/app/page.tsx:42`) in `font-mono text-xs text-[var(--destructive)]` and a single-click `Retry Build` outline button.

---

## 11. Toast Notification System

- **Position & Frame**: Fixed bottom-right (`fixed bottom-5 right-5 z-50`), `mo-hairline-lift flex items-center gap-2.5 rounded-[8px] border border-[var(--border)] bg-[var(--popover)] px-4 py-3 font-mono text-xs text-[var(--popover-foreground)] shadow-[var(--shadow-modal)]`.
- **Semantic Dot**: `h-2 w-2 rounded-full` mapped to `var(--chart-3)` (Ready / Saved), `var(--chart-4)` (Building / Warning), or `var(--destructive)` (Failed).
- **Behavior**: Announces via `role="status"` / `aria-live="polite"`, auto-dismisses after `3000ms` (pausing on hover/focus), and provides an accessible close `X` button.

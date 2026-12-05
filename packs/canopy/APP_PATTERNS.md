# APP_PATTERNS.md — Canopy Full-Stack App UI Specification (v2.2.0)

**Purpose:** Marketing pages are only one facet of a developer platform. When building code-intelligence consoles, telemetry dashboards, multi-tenant SaaS workspaces, auth flows, settings panels, or CRUD tables, apply these **11 Forest Technical blueprints**. Every class below is bound strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work identically out of the box.

---

## 1. AppShell (Collapsible Sidebar + Mobile Drawer + Frosted Topbar)

Use drop-in `templates/AppShell.tsx` or match its exact anatomy:
- **Skip Link**: First focusable element inside the root container (`<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`).
- **Outer Shell**: `min-h-screen flex bg-[var(--app-bg)] text-[var(--foreground)]`.
- **Desktop Sidebar (`w-60 shrink-0`)**:
  - Container: `hidden lg:block w-60 shrink-0 border-r border-dashed border-[var(--border)] bg-[var(--card)]`.
  - Top Brand Strip: `flex h-14 items-center justify-between border-b border-dashed border-[var(--border)] px-4`.
  - Section Label: `px-3 pt-4 pb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]`.
  - Nav Item (default): `flex w-full items-center gap-2.5 px-3 py-2 text-[13px] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] transition-colors cursor-pointer`.
  - Nav Item (active, `aria-current="page"`): `flex w-full items-center gap-2.5 px-3 py-2 text-[13px] font-medium bg-[var(--accent-wash)] text-[var(--foreground)] border-l-2 border-[var(--accent)]`.
  - Bottom Workspace Card: `m-3 dashed-box bg-[var(--surface)] p-3 font-mono text-[11px]` with workspace name and live emerald status dot (`h-1.5 w-1.5 rounded-full bg-[var(--accent)]`).
- **Accessible Mobile Drawer**: Triggered from the topbar menu button (`lg:hidden`), overlays `bg-[var(--backdrop)] backdrop-blur-xs`, sets `role="dialog" aria-modal="true"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the menu button on close.
- **Sticky Frosted Topbar**: `sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-dashed border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md lg:px-6`.
  - Left: Mobile menu button + monospace breadcrumb (`northstar / repositories / core-graph`).
  - Right: `⌘K` command trigger (`dashed-box bg-[var(--surface)]`) + primary `bg-[var(--primary)] text-[var(--primary-foreground)]` CTA.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)

- **Keyboard Trigger**: Global `keydown` listener binding `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` (ignoring events when focus is inside an editable textarea unless explicitly requested).
- **Overlay Backdrop**: `fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-[var(--backdrop)] backdrop-blur-sm p-4`.
- **Dialog Frame**: `w-full max-w-lg bg-[var(--popover)] text-[var(--popover-foreground)] corner-brackets-green border border-[var(--border)] shadow-2xl overflow-hidden` (`role="dialog" aria-modal="true" aria-label="Command palette"`).
- **Search Input**: `w-full h-12 px-4 border-b border-dashed border-[var(--border)] bg-transparent font-mono text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none`.
- **Grouped Results**: Sections for `Navigation`, `Repositories`, `Symbols`, and `Quick Actions`. ArrowUp / ArrowDown cycles `activeIndex`; active row uses `bg-[var(--accent-wash)] text-[var(--foreground)] border-l-2 border-[var(--accent)]`; Enter executes and closes; Escape closes and returns focus to the triggering element.

---

## 3. KPI & Telemetry Metric Strip

Compose with `MetricCard` from `templates/StatusBadge.tsx` and `Sparkline` from `templates/Sparkline.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Default Card**: `bg-[var(--card)] dashed-box p-5`.
- **Featured Primary Metric**: `bg-[var(--surface)] corner-brackets-green border border-[var(--border)] p-5`.
- **Typography & Deltas**:
  - Label: `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]`.
  - Value: `font-mono text-[28px] font-medium tabular-nums tracking-tight text-[var(--foreground)]`.
  - Positive Delta: `rounded-[var(--radius)] bg-[var(--accent-wash)] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--accent)]`.
  - Negative Delta: `rounded-[var(--radius)] bg-[var(--destructive-wash)] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--destructive)]`.
  - Embedded `<Sparkline data={series} height={32} />` placed below the primary value with `mt-3` spacing.

---

## 4. Filterable Data Table & Pagination

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[var(--border)] bg-[var(--card)] px-4 py-3`.
  - Filter Tabs: `rounded-[var(--radius)] px-2.5 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer` — active uses `bg-[var(--primary)] text-[var(--primary-foreground)]`; inactive uses `text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]`.
  - Search Field: `h-8 dashed-box bg-[var(--surface)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-solid focus:border-[var(--accent)] focus:outline-none`.
- **Table Anatomy**:
  - Wrapper: `bg-[var(--card)] dashed-box overflow-x-auto`.
  - `<thead>`: `border-b border-dashed border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `border-b border-dashed border-[var(--border)] last:border-b-0 hover:bg-[var(--accent-wash)]/40 transition-colors`.
  - Numeric / ID / Timestamp Cells: `font-mono text-xs tabular-nums text-right text-[var(--foreground)]`.
  - Status Column: `<StatusBadge tone="proved" | "triaged" | "blast" | "syncing" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t border-dashed border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--muted-foreground)]` with `Prev` / `Next` `.dashed-box` buttons and `tabular-nums` page counters (`Showing 1–20 of 148`).

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Text / Email / Select / Textarea**:
  `w-full rounded-[var(--radius)] border border-dashed border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-solid focus:border-[var(--accent)] focus:outline-none`
- **Field Label**: `block font-mono text-xs font-medium text-[var(--foreground)] mb-1.5`.
- **Helper Copy**: `mt-1 text-xs text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Input modifier: `border-solid border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`.
  - Error text: `mt-1 font-mono text-[11px] text-[var(--destructive)]` (`role="alert"`).
- **Checkbox**: `h-4 w-4 rounded-[var(--radius)] border border-[var(--input)] accent-[var(--accent)]`.
- **Sharp Toggle Switch**: Rectangular track `h-5 w-9 rounded-[var(--radius)] p-0.5 transition-colors` (`bg-[var(--accent)]` when checked, `bg-[var(--muted)] border border-[var(--border)]` when unchecked) with crisp square thumb (`h-4 w-4 rounded-[1px] bg-[var(--card)]`) and `role="switch" aria-checked={enabled}`.
- **Secret / API Key Copy Row**: `flex items-center justify-between border border-[var(--border)] bg-[#062314] px-3 py-2 font-mono text-xs text-[#f0fdf4]` with copy button (`text-[#4dea9c]`) toggling `"Copy"` → `"Copied"` for `1.8s` via `aria-live="polite"`.

---

## 6. Modals & Slide-Over Detail Drawers

- **Modal Dialog**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-sm p-4`.
  - Panel: `relative w-full max-w-md bg-[var(--popover)] text-[var(--popover-foreground)] p-6 corner-brackets-green border border-[var(--border)] shadow-2xl`.
  - Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, closes on `Escape`, close `X` icon button, and backdrop click, and restores focus to the trigger control. When nested over a drawer or popover, `Escape` closes only the topmost layer first.
- **Slide-Over Detail Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-[var(--card)] text-[var(--card-foreground)] border-l border-dashed border-[var(--border)] shadow-2xl flex flex-col`.
  - Layout: Sticky header (`h-14 border-b border-dashed border-[var(--border)] px-6 flex items-center justify-between`), independently scrollable body (`flex-1 overflow-y-auto p-6`), and sticky action footer (`border-t border-dashed border-[var(--border)] p-4`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Atmospheric Brand Panel**: Relative `#062314` container layered with `.hero-bg-layer` and `.hero-grain-fallback`, showing original workspace emblem (`Canopy`), stacked `.hero-line` headline, and a concise `.dashed-box` live telemetry card (`"18 ms p95 query · 99.94% symbols indexed"`).
  - **Right Form Panel**: Centered `max-w-sm w-full` form inside `.corner-brackets-ink border border-[var(--border)] bg-[var(--card)] p-7`:
    - Eyebrow chip (`Cloud Console` / `Create Workspace`)
    - SSO / Identity Provider buttons: `dashed-box w-full py-2.5 flex items-center justify-center gap-2 bg-[var(--surface)] text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer` (`Continue with Repository SSO`, `Sign in with Passkey`) rendered with crisp multi-path SVG marks—never single text letters.
    - Dashed `or` divider (`border-t border-dashed border-[var(--border)]`).
    - Work email (`name@example.com`) + password or magic-link submit button (`w-full rounded-[var(--radius)] bg-[var(--primary)] py-2.5 text-sm font-medium text-[var(--primary-foreground)]`).

---

## 8. Settings, Team & Danger Zone Console

- **2-Column Layout**: Sticky vertical section navigation (`w-52 shrink-0`, active section `bg-[var(--accent-wash)] border-l-2 border-[var(--accent)] font-medium`) paired with stacked `.dashed-box bg-[var(--card)] p-6` configuration cards (`General`, `Connected Repositories`, `API & MCP Tokens`, `Retention & Plan`).
- **State Propagation Rule**: Saving a preference (workspace display name, default index cadence, theme mode, or alert threshold) MUST immediately reflect across the AppShell sidebar card, breadcrumbs, and target dashboard screens—never act as a dead form.
- **Danger Zone Card**: `border border-dashed border-[var(--destructive)] bg-[var(--destructive-wash)] p-6` with explicit typed confirmation input (`Type "northstar/core-graph" to confirm`) gating a `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (Code Graph Explorer & Ask Drawer)

Canopy's signature workspace combines live topological inspection with grounded code citations:
- **Split Graph Canvas**: Place `<NodeGraph />` (`templates/NodeGraph.tsx`) in the primary column (`lg:col-span-8`) paired with a dashed symbol inspector panel (`lg:col-span-4 dashed-box bg-[var(--card)] p-4`) displaying incoming/outgoing call edges, blast-radius `<StatusBadge />`, and latency `<Sparkline />`.
- **Floating Ask / Citation Bar**: Bottom-center floating dock (`max-w-[360px] dashed-box bg-[var(--topbar-bg)] backdrop-blur-xl`), hidden at hero top (`scrollY <= 420`) on landing pages and immediately available in console views. Submitting a query opens an inline `.corner-brackets-green bg-[var(--card)]` citation card referencing exact file and line paths (`font-mono text-[11px] text-[var(--accent)]`, e.g., `src/graph/resolver.ts:142`).

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Never render round pulsing pill skeletons. Match the final table or card layout with sharp `rounded-[var(--radius)]` `.skeleton-shimmer` rectangles inside `.dashed-box bg-[var(--card)]` containers (`aria-busy="true"`).
- **Empty State**: `dashed-box bg-[var(--card)] p-10 text-center flex flex-col items-center`:
  - `48×48` dashed wireframe icon container (`dashed-box bg-[var(--surface)] text-[var(--accent)]`)
  - Concise monospace heading (`font-mono text-sm font-medium text-[var(--foreground)]`)
  - Single-sentence technical next step + solid `bg-[var(--primary)] text-[var(--primary-foreground)]` CTA (`Index your first repository`).
- **Error Banner**: `border border-dashed border-[var(--destructive)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` (`role="alert"`) displaying a concrete error code, human explanation, and a `.dashed-box bg-[var(--card)]` `Retry` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` wrapped in `<div role="status" aria-live="polite">`.
- **Toast Frame**: `bg-[#062314] text-[#f0fdf4] border border-[var(--border)] px-4 py-3 font-mono text-xs shadow-xl flex items-center gap-2.5`.
- **Semantic Status Dot**: `h-2 w-2 rounded-full` tinted `#4dea9c` (success), `#fbbf24` (warning), or `#f87171` (error).
- **Lifecycle**: Auto-dismisses after `2.8s` (pausing timer on hover/focus) and includes an accessible `×` dismiss button (`aria-label="Dismiss notification"`).

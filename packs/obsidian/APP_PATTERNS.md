# APP_PATTERNS.md — Obsidian Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Landing pages represent a fraction of a real software product. Every application surface—three-pane triage workspaces, `⌘K` search overlays, metric strips, filterable queues, forms, detail drawers, authentication screens, billing settings, and system feedback states—MUST follow these **11 Obsidian blueprints** built exclusively on semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--secondary)`, `var(--muted)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--input)`, `var(--accent)`, `var(--primary)`, `var(--destructive)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. AppShell + Collapsible Sidebar + Mobile Drawer (`templates/WorkspaceShell.tsx`)

Use drop-in `templates/WorkspaceShell.tsx` or replicate this exact structural skeleton:
- **Outer Shell**: `min-h-screen flex bg-[var(--background)] text-[var(--foreground)] font-sans`.
- **Skip Link (First Focusable Node)**: `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[5px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]">Skip to content</a>`.
- **Left Navigation Rail (`w-[232px] shrink-0`)**:
  - Desktop: `hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3`.
  - Mobile Drawer (`< 1024px`): Renders with `role="dialog" aria-modal="true" aria-label="Workspace navigation"` over a `bg-black/60` backdrop, closes on `Escape` or backdrop click, and restores focus to the mobile menu toggle button.
  - Top Workspace Header: `20×20` `rounded-[4px] bg-[var(--accent)] text-[var(--accent-foreground)]` emblem (`Cube` from `@phosphor-icons/react`) + workspace title (`Northstar Core`) + `Search` button triggering `⌘K`.
  - Nav Items: Active row uses `aria-current="page"` with `bg-[var(--muted)] text-[var(--foreground)] font-medium`; default row uses `text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]`; counts use `font-mono text-[11px] tabular-nums`.
- **Center Context Header (`h-11`)**: `flex h-11 items-center justify-between border-b border-[var(--border)] px-4`, housing breadcrumb/view title on the left and the **single** `bg-[var(--accent)] text-[var(--accent-foreground)]` `New issue` CTA on the right.

---

## 2. `⌘K` Command Palette (`templates/CommandPalette.tsx`)

- **Global Trigger**: Bind `window.addEventListener("keydown", ...)` to `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` (ignoring calls inside editable inputs only when plain keys like `C`, `J`, `K` are pressed).
- **Scrim & Dialog**: `fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[14vh] px-4 backdrop-blur-xs` hosting `.ob-cmdk-pop w-full max-w-[540px] rounded-[8px] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-2xl`.
- **Input Header**: `MagnifyingGlass` icon + auto-focused borderless search input + `ESC` `<kbd>` chip (`bg-[var(--muted)]`).
- **Keyboard Selection**: `ArrowDown`/`ArrowUp` cycles `role="option"` items (`aria-selected="true"` highlighted with `bg-[var(--accent)]/20 text-[var(--foreground)]`), `Enter` executes `onSelect`, and `Escape` closes and restores focus to the previously active element.

---

## 3. KPI & Telemetry Metric Strip

Use a 4-column hairline metric bar paired with `templates/Sparkline.tsx`:
- **Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Card**: `ob-panel rounded-[8px] p-4 flex flex-col justify-between gap-3`.
- **Top Label Row**: `flex items-center justify-between` with `font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` and delta pill:
  - Healthy delta: `rounded-[4px] bg-[var(--chart-3)]/15 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--chart-3)]` (`+12.4%`).
  - Regression delta: `rounded-[4px] bg-[var(--destructive)]/15 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[var(--destructive)]` (`+18 ms`).
- **Primary Metric**: `font-mono text-[26px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` (`94.2%`, `14 ms`, `128`).
- **Embedded Sparkline**: `<Sparkline data={velocityPoints} label="Cycle 24 completion velocity" height={34} />` consuming `var(--chart-1)`.

---

## 4. Filterable Data Table, Triage Queue & Pagination

- **Toolbar**: `flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2`:
  - Filter Pills (`All`, `In Progress`, `Urgent`, `Done`): Active chip `rounded-[5px] bg-[var(--muted)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]`; inactive `text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Inline Search: `h-8 rounded-[5px] border border-[var(--input)] bg-[var(--secondary)] pl-8 pr-3 text-xs text-[var(--foreground)]`.
- **Queue / Table Rows**:
  - Container: `ob-panel overflow-x-auto rounded-[8px]`.
  - Row (`40px` height): `ob-row-hover flex h-10 items-center justify-between gap-3 border-b border-[var(--border)] px-3 text-[13px] last:border-b-0`.
  - Keyboard Selection (`J`/`K`): Focused row applies `bg-[var(--muted)]` with left `2px` `var(--accent)` indicator; `Enter` opens the detail slide-over drawer.
  - Columns: Monospace issue ID (`NOR-412`, `font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]`), `<IssueBadge status="..." />`, truncated single-line title (`truncate font-medium`), assignee chip, and `tabular-nums` timestamp.
- **Pagination Bar**: `flex items-center justify-between border-t border-[var(--border)] px-3 py-2 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` hairline buttons (`rounded-[5px] border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-1 disabled:opacity-50`).

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Label**: `block mb-1.5 text-xs font-medium text-[var(--foreground)]`.
- **Text / Email / Select / Textarea**: `w-full rounded-[6px] border border-[var(--input)] bg-[var(--secondary)] px-3 py-2 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--accent)]`.
- **Helper Text**: `mt-1 text-[11px] text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Input state: `border-[var(--destructive)] bg-[var(--destructive)]/5` with `aria-invalid="true"` and `aria-describedby`.
  - Error line: `mt-1 font-mono text-[11px] text-[var(--destructive)]`.
- **Checkbox**: `h-4 w-4 rounded-[4px] border border-[var(--input)] accent-[var(--accent)]`.
- **Pill Toggle Switch**: Match `templates/PricingColumns.tsx` (`role="switch" aria-checked={enabled}`, track `h-4 w-7 rounded-full`, `bg-[var(--accent)]` active vs `bg-[var(--muted)]` off, thumb `h-3 w-3 rounded-full bg-[var(--accent-foreground)]`).
- **API Token Copy Row**: `flex items-center justify-between gap-2 rounded-[6px] border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-xs text-[var(--foreground)]` with a copy button displaying `"Copied"` confirmation for `1.8s`.

---

## 6. Modals & Slide-Over Detail Drawers

- **Action Modal (`Create Issue` / Confirm Dialog)**:
  - Scrim: `fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4`.
  - Panel: `ob-cmdk-pop ob-panel-elevated relative w-full max-w-md rounded-[8px] p-5 text-[var(--popover-foreground)]`.
  - Close contract: Closes on `Escape`, close icon button (`X`), and backdrop click; restores focus to trigger.
- **Right Slide-Over Issue Inspector**:
  - `fixed inset-y-0 right-0 z-40 flex w-full max-w-[420px] flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl`.
  - Sticky `44px` header (`NOR-412` + copy link + close `X`), scrollable metadata property list (Status `<IssueBadge />`, Priority, Assignee, Cycle, Labels) and markdown description body, plus sticky bottom action bar.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Stage Layout**: Full-viewport `min-h-screen flex items-center justify-center bg-[var(--background)] ob-stage-glow px-4 text-[var(--foreground)]`.
- **Auth Card (`max-w-[380px] w-full`)**: `ob-panel ob-beam rounded-[8px] p-6 space-y-5`:
  - Top geometric workspace emblem (`Cube` inside `var(--accent)` `28×28` badge) + `font-[510] tracking-[-0.02em] text-lg` heading (`Sign in to Northstar Core`).
  - Identity provider buttons (`Continue with SSO`, `Continue with Passkey`): `w-full rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)] flex items-center justify-center gap-2` using crisp multi-path SVG marks or `@phosphor-icons/react` (`Key`, `ShieldCheck`).
  - Hairline divider (`border-t border-[var(--border)]`) labeled `or continue with work email`.
  - Email + magic-link/password fields using §5 recipes and a single primary CTA (`bg-[var(--primary)] text-[var(--primary-foreground)] rounded-full py-2 text-xs font-medium w-full`).

---

## 8. Settings, Workspace Preferences & Danger Zone

- **Two-Column Settings Grid**:
  - Left vertical sub-nav (`w-48 shrink-0 space-y-0.5`): `General`, `Members`, `Cycles & Triage`, `API Keys`, `Plans & Billing` (active link `bg-[var(--muted)] text-[var(--foreground)] font-medium`).
  - Right content column (`flex-1 space-y-6`): Stacked `ob-panel rounded-[8px] p-6` sections with `Save changes` feedback that persists visibly into workspace state (such as updating the workspace title or toggling Light/Dark theme).
  - Billing section mounts `<PricingColumns />` inside a clean hairline band without redundant card wrappers.
- **Danger Zone Card**: `rounded-[8px] border border-[var(--destructive)]/40 bg-[var(--destructive)]/5 p-5 space-y-3` requiring the user to type the workspace slug (`northstar-core`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` confirmation button.

---

## 9. Domain-Signature Interactive Workspace & Marketing Archetypes

Combine Obsidian's signature templates into one cohesive workflow:
- **Embedded 3-Pane Triage Console**: Pair `<WorkspaceShell />` with the §3 KPI metric strip (`<Sparkline />`), §4 keyboard-navigable triage queue (`<IssueBadge />`), right-hand inspector drawer, and global `<CommandPalette />` (`⌘K`).
- **Four-Column Hairline Pricing (`templates/PricingColumns.tsx`)**: Unboxed 4-column `divide-x` rail (`Free`, `Team`, `Scale`, `Enterprise`) with interactive `Billed yearly` `#5e6ad2` switch and `tabular-nums` prices.
- **Editorial Case-Study Grid (`templates/CustomerEditorialGrid.tsx`)**: Category filter tabs (`Featured`, `SaaS`, `AI`, `Fintech`, `Enterprise`) over `16:9` token-driven editorial stage cards with `.ob-arrow-cta` chevron motion.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Stack `40px`-tall rows inside an `ob-panel rounded-[8px] divide-y divide-[var(--border)]`, each containing sharp `rounded-[4px]` `.ob-skeleton` blocks matching issue ID, badge, title, and timestamp widths.
- **Empty State**: `ob-panel rounded-[8px] px-6 py-12 text-center flex flex-col items-center gap-3`:
  - Faint `36×36` `Layers` icon (`text-[var(--muted-foreground)] opacity-60`)
  - Title: `text-sm font-medium text-[var(--foreground)]` (`Inbox zero achieved`)
  - Subtitle: `text-xs text-[var(--muted-foreground)]` (`All assigned cycle issues have been triaged.`)
  - Action: `ob-cta-primary rounded-[5px] px-3 py-1.5 text-xs` (`Create issue` + `C` keycap).
- **Error Banner**: `rounded-[8px] border border-[var(--destructive)]/35 bg-[var(--destructive)]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3` with concise error telemetry (`Sync connection interrupted (HTTP 503)`) and a single `Retry sync` button (`border border-[var(--destructive)]/40 rounded-[5px] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]`).

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-[360px] w-full` (`role="status" aria-live="polite"`).
- **Toast Surface**: `ob-cmdk-pop ob-panel-elevated flex items-center justify-between gap-3 rounded-[8px] px-3.5 py-2.5 text-xs text-[var(--popover-foreground)]`.
- **Leading Status Dot**: `h-2 w-2 shrink-0 rounded-full` mapped to `bg-[var(--chart-3)]` (success), `bg-[var(--chart-4)]` (warning), or `bg-[var(--destructive)]` (error).
- **Inline Action & Dismissal**: Optional `Revert` / `Undo` link styled in `text-[var(--ob-highlight)] hover:underline font-medium`, auto-dismissing after `2.8s` (paused on hover/focus) with a keyboard-accessible close `X` button.

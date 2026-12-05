# APP_PATTERNS.md — Folio — Block Workspace Full-Stack Blueprints (v2.2.0)

**Purpose:** Marketing pages are only the entry point of a collaborative knowledge platform. When building block document studios, relational project databases, teamspace wikis, command search palettes, auth flows, or workspace settings consoles, implement these **11 production Folio blueprints**. Every class below binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--border)`, `var(--fl-tint-*)`) so Light and Dark modes work identically with zero hardcoded hexes.

---

## 1. AppShell + Collapsible Sidebar + Mobile Drawer (`templates/BlockWorkspaceShell.tsx`)

Use drop-in `templates/BlockWorkspaceShell.tsx` or match its exact semantic structure:
- **Universal Skip Link**: First focusable DOM node (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]">Skip to content</a>`).
- **Outer Shell**: `min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col`.
- **Sticky Frosted Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Left: Mobile menu button (`sm:hidden`) + workspace brand (`Northstar Wiki`) with `truncate min-w-0`.
  - Center: Horizontal nav tabs with `aria-current="page"` on the active item (`bg-[var(--accent)] text-[var(--accent-foreground)]`) and optional `font-mono text-[10px] tabular-nums` item counts.
  - Right: `⌘K` search button (`border border-[var(--border)] bg-[var(--background)]`) with `<kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--surface)] px-1 text-[10px]">⌘K</kbd>`.
- **Collapsible Desktop Teamspace Sidebar (`w-60 shrink-0`)**:
  - Container: `hidden lg:flex w-60 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-all duration-[var(--duration-base)] ease-[var(--ease-drawer)]`.
  - Page Tree Row: `flex w-full items-center gap-2 rounded-[var(--radius)] px-2.5 py-1.5 text-xs text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer`; active page uses `bg-[var(--accent-wash)] font-medium text-[var(--foreground)]`.
  - Collapse Behavior: Collapses the entire sidebar rail horizontally into a slim expand trigger while keeping the current active page mounted without losing unsaved edits.
- **Accessible Mobile Drawer**: Uses `role="dialog" aria-modal="true" aria-label="Mobile workspace navigation"`, renders over `bg-[var(--backdrop)]`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the menu toggle button.

---

## 2. `⌘K` Command Palette (`templates/CommandPalette.tsx`)

- **Global Keyboard Trigger**: Listen for `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell root to open `<CommandPalette />`.
- **Backdrop**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24`.
- **Dialog Frame**: `fl-pop-in w-full max-w-md overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--fl-shadow-popover)]` (`role="dialog" aria-modal="true" aria-label="Command palette"`).
- **Search Input & Keyboard Navigation**: Auto-focused input (`aria-label="Type a command or search"`) filters pages, database views, and quick commands live; `ArrowDown` / `ArrowUp` cycle `activeIndex` highlighting `bg-[var(--accent-wash)]`; `Enter` executes and closes; `Escape` stops propagation and closes only the palette.

---

## 3. KPI & Workspace Telemetry Metric Strip

Pair workspace metric cards with `templates/Sparkline.tsx` and `templates/StatusBadge.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Card Frame**: `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5 shadow-[var(--fl-shadow-card)]`.
- **Anatomy**:
  - Label: `font-mono text-[10.5px] uppercase tracking-[0.04em] text-[var(--muted-foreground)]`.
  - Primary Value: `mt-1.5 font-mono text-2xl font-semibold tabular-nums tracking-[-0.02em] text-[var(--foreground)]`.
  - Trend Pill: `<StatusBadge tone="success" label="+18% this week" />` or contextual `--fl-tint-blue` pill.
  - Velocity Curve: Embedded `<Sparkline data={series} label="Pages edited over 14 days" height={32} />` (`mt-3`).

---

## 4. Filterable Data Table, Kanban Board & Pagination (`templates/DatabaseRollupView.tsx`)

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3` containing the segmented `Table | Board` switcher (`aria-pressed`), status filter pills (`All`, `In Progress`, `Blocked`, `Done`), and inline `+ New` creation form.
- **Table Surface**: Wrapped in `.overflow-x-auto` (`0px` page horizontal overflow at `390px`), `border-collapse`, hairline `divide-y divide-[var(--border)]`, hover row wash `hover:bg-[var(--surface)]`, clickable pastel status cycle pills (`--fl-tint-green`, `--fl-tint-blue`, `--fl-tint-pink`), monospace `--fl-tint-amber` category tags, and right-aligned `font-mono tabular-nums` points.
- **Board Surface**: `grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-[var(--app-bg)]` with `rounded-[8px] border border-[var(--border)] bg-[var(--background)]` status columns and clickable `bg-[var(--card)]` cards sharing live state with Table view.
- **Rollup & Pagination Footer**: Persistent footer bar (`border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums`) showing live `COUNT: N pages`, `SUM POINTS: M`, and `Prev` / `Next` controls for paginated datasets (`Showing 1–25 of 142`).

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Text / Email / Select / Textarea**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Field Label**: `block text-xs font-medium text-[var(--foreground)] mb-1.5`.
- **Helper Text**: `mt-1 text-[11px] text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Control modifier: `border-[var(--destructive)] bg-[var(--destructive-wash)]` paired with `aria-invalid="true"` and `aria-describedby`.
  - Alert line: `mt-1 font-mono text-[11px] text-[var(--destructive)]` (`role="alert"`).
- **Checklist / Checkbox Control**: `role="checkbox" aria-checked={checked}` with Phosphor `CheckSquare` (`weight="fill"`, `text-[var(--accent)]`) vs `Square` (`text-[var(--muted-foreground)]`).
- **Workspace Toggle Switch**: `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--accent)]` checked vs `bg-[var(--muted)] border border-[var(--border)]` unchecked) with `h-4 w-4 rounded-full bg-[var(--background)]` thumb and `role="switch" aria-checked={enabled}`.

---

## 6. Modals & Slide-Over Page Peek Drawers

- **Confirmation / Property Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Panel: `fl-pop-in w-full max-w-md rounded-[12px] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--fl-shadow-popover)]` (`role="dialog" aria-modal="true" aria-labelledby`).
- **Slide-Over Page Peek Drawer** (for inspecting a database row without leaving the table/board):
  - Container: `fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] shadow-[var(--fl-shadow-popover)]`.
  - Regions: Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between` with breadcrumb + `Open full page` + close `X`), independently scrollable block body (`flex-1 overflow-y-auto p-6`), and sticky action bar (`border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3`).
- **Nested Escape Contract**: When a slash menu or confirmation dialog opens inside a Page Peek drawer, pressing `Escape` closes only the topmost overlay while preserving the underlying drawer.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Editorial Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Warm Studio Panel**: `hidden lg:flex flex-col justify-between border-r border-[var(--border)] bg-[var(--app-bg)] p-10` featuring the Folio workspace emblem (`Northstar Wiki`), a calm editorial headline (`"A shared brain for your team and agents."`), and a compact preview card of synced spec callouts (`--fl-tint-blue` / `--fl-tint-amber`) with verified local illustration (`/generated/folio-feature-blocks.webp`).
  - **Right Auth Card**: Centered `w-full max-w-sm rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--fl-shadow-card)]`:
    - OAuth / SSO / Passkey buttons (`w-full flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface)] cursor-pointer`) using crisp multi-path inline `<svg>` marks—never single text letters.
    - Hairline `or` divider (`border-t border-[var(--border)]`).
    - Work email (`alex@example.com`) + password or magic-link form with inline `--destructive` validation and primary `bg-[var(--accent)] text-[var(--accent-foreground)]` submit button.

---

## 8. Workspace Settings, Members & Danger Zone

- **2-Column Layout**: Sticky section rail (`w-52 shrink-0`, active section `bg-[var(--accent-wash)] text-[var(--foreground)] font-medium rounded-[var(--radius)]`) alongside stacked `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--fl-shadow-card)]` cards (`Workspace Profile`, `Appearance & Typography`, `Members & Permissions`, `API & Sync Tokens`).
- **Observable State Propagation Rule**: Saving Workspace Name, Default Reading Width (`68ch` vs Full Width), Default Database View (`Table` vs `Board`), or Theme Mode (`Light` vs `Dark`) MUST immediately update the live `<BlockWorkspaceShell />` header, editor canvas, and database screens—never render a no-op form.
- **Danger Zone Card**: `rounded-[12px] border border-[var(--fl-tint-pink-border)] bg-[var(--fl-tint-pink)] p-6` requiring an explicit typed workspace slug confirmation (`Type "northstar-wiki" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` archive/delete button.

---

## 9. Domain-Signature Interactive Workspace (Slash Editor + Linked Rollup Split)

Folio's signature workspace unites narrative prose blocks with live relational rollups on a single calm canvas:
- **Canvas Composition**: Stack `<BlockSlashEditor />` (`templates/BlockSlashEditor.tsx`, constrained to `max-w-[68ch]` or responsive 12-column split) directly above or beside `<DatabaseRollupView />` (`templates/DatabaseRollupView.tsx`).
- **Interactive Capabilities**:
  - Typing `/` or clicking `/ Insert Block` pops open the spring-animated block palette (`Callout`, `To-do`, `Code`).
  - Checking off to-do rows updates the header's `tabular-nums` completion counter (`2/3 done`) in real time.
  - Switching the linked database between `Table` and `Board`, cycling row statuses, or adding a new item updates the rollup footer (`COUNT` / `SUM POINTS`) immediately without page reload.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Render calm `.fl-skeleton` bars (`rounded-[var(--radius)] h-9` for database rows, `h-4` for prose lines) inside a `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-5` frame with `aria-busy="true"`. Pause `.fl-skeleton` automatically when offscreen via `data-offscreen="true"`.
- **Empty State**: `rounded-[12px] border border-dashed border-[var(--border)] bg-[var(--app-bg)] p-10 text-center flex flex-col items-center`:
  - `44×44` icon well (`rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--accent)] flex items-center justify-center`) containing a Phosphor icon (`FileText` or `Table`)
  - Concise heading (`text-sm font-semibold text-[var(--foreground)]`) + 1-sentence guidance (`text-xs text-[var(--muted-foreground)]`)
  - Primary CTA (`bg-[var(--accent)] text-[var(--accent-foreground)] rounded-[var(--radius)] px-3.5 py-2 text-xs font-medium`, e.g., `Create first page`)
- **Error Banner**: `rounded-[8px] border border-[var(--fl-tint-pink-border)] bg-[var(--fl-tint-pink)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--fl-tint-pink-ink)]` (`role="alert"`) paired with a `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 font-medium text-[var(--foreground)]` `Retry Sync` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` wrapped in `<div role="status" aria-live="polite">`.
- **Toast Frame**: `fl-pop-in flex items-center gap-2.5 rounded-[8px] border border-[var(--border)] bg-[var(--popover)] px-4 py-2.5 text-xs text-[var(--popover-foreground)] shadow-[var(--fl-shadow-popover)]`.
- **Semantic Icon**: Phosphor `CheckCircle` (`text-[var(--fl-tint-green-ink)]`), `Clock` (`text-[var(--fl-tint-amber-ink)]`), or `Warning` (`text-[var(--fl-tint-pink-ink)]`) with `weight="fill"` and `aria-hidden="true"`.
- **Lifecycle**: Auto-dismisses after `3.0s` (pausing countdown on hover/focus) with an explicit `X` dismiss button (`aria-label="Dismiss notification"`) and optional inline `Undo` action for block deletions.

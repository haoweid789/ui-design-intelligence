# APP_PATTERNS.md — Career — Tasks & Hiring Full-Stack Blueprints (v2.2.0)

**Purpose:** Organize every screen of a personal productivity and AI career/hiring platform around one cohesive sample workflow: planning daily sprint tasks, evaluating high-fit role matches, logging interview prep, and updating workspace thresholds. Bind every class strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--highlight)`, `var(--cr-pill-ink)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work identically out of the box.

---

## 1. Editorial Productivity & Career Landing Page (`/`)

- **Top Navigation Bar**: Sticky `h-14` header on `var(--topbar-bg)` with `border-b border-[var(--border)]`, brand mark (`Career` / `Northstar`), 4 calm links (`Tasks`, `Hiring Matches`, `Pricing`, `Guides`), quiet `"Sign In"` control, and a compact charcoal `.cr-btn-pill` `"Start Free"` pill on the right.
- **Warm Paper Hero**: Centered or split `max-w-[1160px]` composition on `bg-[var(--background)]` (`#faf8f5`):
  - Eyebrow pill: `<StatusBadge tone="match" label="94% Avg Role Fit · Calm Daily Focus" />`
  - Headline (`52px` desktop, `-0.025em`): `"Clear your list. Land the right role."`
  - Dual action row: `.cr-btn-tactile` terracotta CTA (`"Start Your Workspace"`) beside a crisp `.cr-btn-pill` secondary button (`"Explore Live Board"`).
  - Floating pure-white product preview frame (`rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--cr-shadow-lift)]`) pairing `<PriorityTaskList />` and `<MatchScoreCard />`.
- **Dark Pipeline Strip**: Full-width contrast section on `bg-[var(--cr-band-dark)] text-[var(--cr-band-dark-ink)]` displaying verified hiring milestones (`"128k+ roles matched"`, `"4.8M tasks completed"`, `"2.6x faster interview prep"`) accented in `text-[var(--cr-band-dark-mint)]`.
- **Alternating Feature Rows & Closing Peach Band**: Two-column copy + floating white card rows wrapped in `<ScrollReveal />`, closing on `bg-[var(--cr-peach-band)] border-t border-[var(--border)]` with a tactile coral CTA.

---

## 2. Primary Productivity & Hiring Workspace (`/workspace` — `templates/TaskBoardShell.tsx`)

- **Universal Skip Link**: First focusable node:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`
- **Two-Pane Independently Scrollable Shell**:
  - **Left Rail (`w-64`, collapsible horizontally to `0px` on desktop; defaults closed on mobile)**: `bg-[var(--app-bg)] border-r border-[var(--border)]` housing Quick Add button (`.cr-btn-tactile`), primary views (`Today`, `Upcoming`, `Hiring Tracker`, `Interviews`, `Saved Roles`) with `aria-current="page"` and tabular counters, plus project folders (`Portfolio Refresh`, `System Design Prep`, `Offer Review`).
  - **Main Content Pane (`id="main-content"`)**: Top greeting bar (`"Today · Thu, Dec 4"`), `⌘K` launcher pill opening `<CommandPalette />`, 4-up velocity KPI strip with `<Sparkline />`, and a 2-column grid combining `<PriorityTaskList />` (`1.15fr`) with top `<MatchScoreCard />` recommendations (`0.85fr`).
- **Accessible Mobile Drawer**: Below `md:`, opening navigation renders `role="dialog" aria-modal="true" aria-label="Workspace navigation"` with nested `Escape` dismissal (`e.stopPropagation()`) and focus restoration to the toggle button.

---

## 3. List & Activity Feed (`/activity`, `/pipeline`)

For tracking all applications, weekly task history, and recruiter updates:
- **Sticky Filter Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--secondary)] px-4 py-3` containing search input (`rounded-full border border-[var(--border)] bg-[var(--card)]`), stage pills (`All`, `Applied`, `Screen`, `Onsite`, `Offer`) with `.cr-filter-pill` transitions, and minimum match-score dropdown (`Any Fit`, `80%+`, `90%+`).
- **Tabular Pipeline Table**:
  - Frame: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--cr-shadow-card)]`.
  - Columns: Role & Company (`Northstar Systems`, `Kestrel Labs`, `Vesper Health`), Fit Score (`font-mono cr-tabular text-[var(--cr-highlight-ink)]`), Compensation Band (`$170k–$195k`), Stage (`<StatusBadge />`), Next Task (`"Send architecture brief"`), Updated (`"2h ago"`).
- **Activity Stream**: Hairline-divided timeline entries pairing timestamp (`font-mono text-[11px]`), action verb (`"Completed P1 task"` / `"Advanced to Final Loop"`), and inline `.cr-mark` note excerpts.

---

## 4. Role & Task Detail View (`/roles/[id]`, `/tasks/[id]`)

- **Split Reading Sheet & Prep Sidebar**: `grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-6`:
  - **Left Reading Sheet (`bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6 space-y-5`)**: Breadcrumb link back to Pipeline, Role H1, organization metadata (`Arbor Robotics · Hybrid · Seattle`), `<StatusBadge tone="match" label="94% Strong Fit" />`, highlighted requirements annotated with `<mark className="cr-mark">...</mark>`, and embedded interview checklist (`<PriorityTaskList />` scoped to this requisition).
  - **Right Action & Fit Column**: Compact `<MatchScoreCard />` breakdown (Matched skills vs. Growth topics), compensation telemetry card (`Base`, `Equity`, `Bonus` in `font-mono cr-tabular`), interviewer schedule card, and sticky `.cr-btn-pill` `"Advance Stage"` action.

---

## 5. Workspace Settings Affecting Target Screens (`/settings`)

- **2-Column Preferences Console**: Left settings rail (`Profile`, `Daily Capacity`, `Match Threshold`, `Notifications`, `Danger Zone`) with `border-l-2 border-[var(--primary)] bg-[var(--cr-accent-wash)]` active indicator paired with white preference cards (`bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] p-6`).
- **Observable Cross-Screen State Propagation**:
  - Updating **Daily Focus Cap** (`5` → `8` tasks) immediately updates the Today progress ring and header counter in `TaskBoardShell` and `PriorityTaskList`.
  - Updating **Minimum Match Score Threshold** (`80%` → `90%`) immediately filters visible `MatchScoreCard` recommendations and updates the badge indicator in the Hiring Tracker header.
  - Switching **Color Theme** (`Light` ↔ `Dark`) toggles `[data-theme]` across every card, chart, and dialog instantaneously.
- **Danger Zone**: `rounded-[var(--radius)] border border-[var(--cr-destructive-border)] bg-[var(--cr-destructive-wash)] p-6` requiring confirmation text (`ARCHIVE PIPELINE`) before activating `bg-[var(--destructive)] text-[var(--destructive-foreground)]`.

---

## 6. Career Playbooks & API Documentation (`/docs`)

- **Three-Column Calm Reading Layout**: Sticky `220px` left chapter tree (`Quickstart`, `Task Capture Syntax`, `Match Score Weights`, `Webhook Schema`), centered `max-w-[68ch]` warm-paper/white guide column, and right `"On This Page"` anchor list.
- **Interactive Syntax Examples**: Clean dark charcoal code frames (`bg-[var(--cr-band-dark)] text-[var(--cr-band-dark-ink)] rounded-[var(--radius)] p-4 font-mono text-xs`) demonstrating natural-language task capture (`"Prep Kestrel panel tomorrow p1 #hiring"`) alongside a live Copy button (`Copy` → `Check` for `1.8s` + `role="status"` announcement).

---

## 7. Pricing & Plan Comparison (`/pricing`)

- **Billing Cadence Pill Toggle**: Rounded pill switch (`Monthly` / `Annual`) with `<StatusBadge tone="match" label="Save 20%" />`.
- **Three-Tier Plan Grid (`grid-cols-1 md:grid-cols-3 gap-5`)**:
  - **Starter (Free)**: White `.cr-card`, unlimited daily checklists, 15 tracked applications, secondary quiet CTA.
  - **Career Pro (Recommended)**: Highlighted border (`border-[var(--cr-pill-ink)]`), AI match-score rings, unlimited interview prep boards, `.cr-btn-tactile` coral primary CTA.
  - **Hiring Team**: Polarity-contrasted `bg-[var(--cr-band-dark)] text-[var(--cr-band-dark-ink)]` card for collaborative candidate scorecards and shared hiring tasks, paired with inverted bone pill CTA.
- **Feature Comparison Matrix**: Single white card table divided by `1px solid var(--border)` hairlines with tabular seat limits and crisp `Check` / `—` cells.

---

## 8. Authentication Screens (`/login`, `/signup`)

- **Split Warm Paper & Editorial Panel (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Calm Proof Column**: `bg-[var(--cr-peach-band)]` (light) / `bg-[var(--cr-app-bg)]` (dark) featuring brand emblem, concise headline (`"One calm place for daily tasks and career milestones"`), a sample mini `<MatchScoreCard />` preview, and a `.cr-mark`-highlighted customer quote.
  - **Right Auth Card**: Centered `max-w-sm w-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--cr-shadow-card)]`:
    - Explicit demo-mode notice badge where simulated login is offered (`"Demo session — credentials stay local"`).
    - Validated email (`alex@example.com`) and password fields with inline `aria-invalid` + `role="alert"` error messaging, and full-width `.cr-btn-tactile` primary submit button.

---

## 9. Create / Edit Task & Role Forms (`/tasks/new`, `/roles/new`)

- **Inline Quick Capture & Full Modal Form**:
  - Inputs: `w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none`.
  - Priority Segmented Control (`P1 Urgent` / `P2 Focus` / `P3 Later`): Native radio or `<button type="button" aria-pressed>` chips using `--cr-accent-wash` (`P1`), `--cr-warning-wash` (`P2`), and `--secondary` (`P3`).
  - Compensation & Match Fields: Monospace numeric inputs (`min`, `max`, `matchScore`) with explicit validation messages (`"Enter a valid target salary range before saving."`).
  - Form Footer: Quiet `"Cancel"` button + `.cr-btn-tactile` `"Save Task"` or `.cr-btn-pill` `"Add Application"` action triggering a `.cr-toast-up` confirmation toast.

---

## 10. Empty, Loading, Error & Toast States

- **Loading Skeleton (`aria-busy="true"`)**: Mirrors exact task row height (`h-11`) or match card layout using `.cr-skeleton` shimmer blocks inside `bg-[var(--card)] border border-[var(--border)]`, paused automatically when `[data-offscreen="true"]`.
- **Empty State**: `rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--secondary)] p-8 text-center space-y-3` with a `40×40` Phosphor `ListChecks` or `Briefcase` badge, plain message (`"All caught up for today."` or `"No tasks match that filter."`), and working `.cr-btn-tactile` or `.cr-btn-pill` recovery button.
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--cr-destructive-border)] bg-[var(--cr-destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` with concrete status (`"Could not sync hiring tracker (503). Changes remain saved locally."`) and `"Retry Sync"` action.
- **Toast Notification (`role="status" aria-live="polite"`)**: Anchored `fixed bottom-5 right-5 z-50`, styled `cr-toast-up rounded-[var(--radius)] bg-[var(--cr-band-dark)] text-[var(--cr-band-dark-ink)] px-4 py-3 text-xs font-medium shadow-[var(--cr-shadow-dialog)] flex items-center gap-3` with emerald/coral status indicator, optional `"Undo"` button, and accessible close trigger.

---

## 11. Warm Paper Footer

- **Full-Width Closing Band**: `border-t border-[var(--border)] bg-[var(--cr-peach-band)] text-[var(--foreground)]` (shifts smoothly to `var(--cr-app-bg)` in Dark mode).
- **Layout**: `max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12` pairing brand summary + operational status indicator (`h-2 w-2 rounded-full bg-[var(--highlight)]` + `"All career sync services operational"`) with 4 scannable link groups (`Product`, `Workflows`, `Guides`, `Company`) and a bottom legal row with theme switcher and keyboard shortcut hint (`⌘K`).

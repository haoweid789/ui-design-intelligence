# APP_PATTERNS.md — Relay Full-Stack Support App Specification (v2.2.0)

**Purpose:** Beyond marketing pages, `uikit-relay` powers complete omnichannel support consoles, AI copilot inboxes, grounding knowledge managers, auth flows, settings screens, and telemetry views. Apply these **11 production blueprints**, binding every surface, ink, border, and state strictly to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--rl-surface-navy)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work seamlessly.

---

## 1. AppShell + Accessible Mobile Drawer (`templates/ChatbotInboxShell.tsx`)

Use drop-in `templates/ChatbotInboxShell.tsx` or match its exact anatomy:
- **Universal Skip Link**: First focusable child in the root flex container (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] ...">Skip to content</a>`).
- **Outer Shell**: `flex min-h-screen flex-col bg-[var(--app-bg)] text-[var(--foreground)]`.
- **Sticky Frosted Topbar**: `sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6`.
  - Left: Mobile menu toggle (`sm:hidden`, `aria-expanded={mobileOpen}`) + clean typographic workspace wordmark (`Relay` / customer workspace name).
  - Center: Pill navigation links (`rounded-full px-3 py-1.5 text-xs font-medium`), active item with `aria-current="page"` styled `bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]` and `font-mono tabular-nums` unread counts (`12`).
  - Right: `⌘K` search trigger (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)]`).
- **Accessible Mobile Drawer**: Full-viewport `bg-[var(--backdrop)] backdrop-blur-xs` backdrop housing a `.rl-drawer-slide` dialog (`role="dialog" aria-modal="true" aria-label="Mobile support navigation"`), locking `document.body.style.overflow`, trapping `Tab`/`Shift+Tab`, closing on `Escape` or backdrop click, and restoring focus to the toggle button.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`, `templates/CommandPalette.tsx`)

- **Global Shortcut**: Bind `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell level to open `<CommandPalette />`.
- **Overlay & Dialog**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs` housing `rl-pill-pop w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--rl-shadow-overlay)]`.
- **Keyboard & Listbox Semantics**: Auto-focused search input filtering grouped actions (`Inbox`, `Copilot`, `Knowledge`, `Workflows`). Results use `role="listbox"` and `role="option"` with `aria-selected`, cycling via `ArrowDown`/`ArrowUp`, executing on `Enter`, and closing cleanly on `Escape` (`e.stopPropagation()` so nested drawers stay open). Active row highlights with `bg-[var(--rl-blue-tint)] font-medium text-[var(--primary)]`.

---

## 3. KPI & SLA Telemetry Metric Strip

Compose crisp support KPI tiles pairing `tabular-nums` figures with `<Sparkline />` (`templates/Sparkline.tsx`) and `<StatusBadge />` (`templates/StatusBadge.tsx`):
- **Responsive Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **KPI Card Shell**: `rl-card p-4 flex flex-col justify-between gap-2`.
- **Featured AI Deflection Tile**: `rounded-[var(--radius-card)] border border-[var(--rl-blue-border)] bg-[var(--secondary)] p-4 shadow-[var(--rl-shadow-card)]`.
- **Anatomy**:
  - Metric Label: `font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]` (e.g., `AI Deflection Rate`, `Median First Response`, `Open Escalations`, `CSAT Rolling 7d`).
  - Primary Value: `font-mono text-[26px] font-semibold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` (e.g., `68.4%`, `1m 18s`, `4`, `4.92 / 5`).
  - Trend Pill: `<StatusBadge label="+6.2%" tone="success" />` or `<StatusBadge label="2 near SLA" tone="warning" />`.
  - Embedded `<Sparkline data={series} label="7-day AI deflection trend" height={34} />`.

---

## 4. Filterable Ticket Queue Data Table & Pagination

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`.
  - Channel & Status Pills: `rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer` — active uses `bg-[var(--primary)] text-[var(--primary-foreground)]`; inactive uses `text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]`.
  - Ticket Search: `h-8 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] pl-8 pr-3 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none`.
- **Table Structure**:
  - Wrapper: `overflow-x-auto rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--rl-shadow-card)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `rl-source-card border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--rl-blue-tint)]/60`.
  - Columns: Ticket ID (`font-mono text-xs tabular-nums`, `#RLY-2041`), Customer (verified `/generated/relay-avatar-*.webp` `24×24` + name & email), Subject (`truncate max-w-[280px]`), Copilot Confidence (`font-mono tabular-nums`), Status (`<StatusBadge />`), SLA Remaining (`font-mono tabular-nums text-right`).
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Previous` / `Next` hairline buttons (`Showing 1–20 of 184 tickets`).

---

## 5. Forms, Reply Composers, Checkboxes, Toggles & Validation

- **Text / Email / Select / Composer Textarea**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`
- **Field Label & Helper**: Label uses `mb-1.5 block text-xs font-semibold text-[var(--foreground)]`; helper copy uses `mt-1 text-[11px] text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Input modifier: `border-[var(--rl-danger-border)] bg-[var(--rl-danger-bg)]` paired with `aria-invalid="true"` and `aria-describedby`.
  - Message (`role="alert"`): `mt-1 font-mono text-[11px] text-[var(--rl-danger-text)]`.
- **Checkbox**: `h-4 w-4 rounded-[4px] border border-[var(--input)] accent-[var(--primary)]`.
- **Pill Toggle Switch**: `role="switch" aria-checked={enabled}` on `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--primary)]` checked, `bg-[var(--border)]` unchecked) with crisp `h-4 w-4 rounded-full bg-[var(--card)]` thumb.
- **Webhook / API Key Copy Field**: `flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--rl-surface-navy)] px-3 py-2 font-mono text-xs text-[var(--rl-navy-foreground)]` with a copy button toggling `"Copy"` → `"Copied"` for `1.8s` inside an `aria-live="polite"` region.

---

## 6. Modals & Copilot Slide-Over Detail Drawers

- **Confirmation / Macro Editor Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-xs`.
  - Panel: `rl-pill-pop relative w-full max-w-md rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--rl-shadow-overlay)]`.
  - Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, closes on `Escape`, close `X` icon, or backdrop click, and restores focus to the opener.
- **Copilot Context Slide-Over Drawer**:
  - Container: `rl-drawer-slide fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--rl-shadow-overlay)]`.
  - Anatomy: Midnight or surface sticky header (`h-14 border-b border-[var(--border)] px-5`), scrollable customer profile + cited docs body (`flex-1 overflow-y-auto p-5`), sticky action footer (`border-t border-[var(--border)] bg-[var(--surface)] p-4`).
  - **Nested Escape**: If a confirmation dialog opens above the drawer, pressing `Escape` closes only the dialog while keeping the drawer open.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Layout (`grid min-h-screen grid-cols-1 bg-[var(--background)] lg:grid-cols-2`)**:
  - **Left Sky-Canvas Brand Panel**: Relative `.rl-sky-backdrop` container featuring the `Relay` typographic wordmark, crisp white floating sample chat bubble preview (customer question + AI draft citation), and a bottom `bg-[var(--rl-surface-navy)] text-[var(--rl-navy-foreground)]` proof pill (`"68% median auto-resolution · 99.98% routing uptime"`).
  - **Right Auth Card**: Centered `w-full max-w-sm rl-card p-7`:
    - Concise heading (`Sign in to Relay Console`) + `<StatusBadge label="SSO Ready" tone="ai" />`.
    - Identity Provider buttons (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] py-2.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] cursor-pointer`) rendered with crisp multi-path `<svg>` marks (`Continue with Workspace SSO`, `Sign in with Passkey`)—never single plain letters.
    - Hairline `or` divider (`border-t border-[var(--border)]`).
    - Work email (`beth@example.com`) + password or magic-link form with inline validation and `.rl-btn-primary w-full py-2.5 text-xs font-semibold` submit button.

---

## 8. Settings, Routing Preferences & Danger Zone Console

- **2-Column Layout**: Sticky vertical settings nav (`w-52 shrink-0`, active section `rounded-[var(--radius)] bg-[var(--rl-blue-tint)] font-semibold text-[var(--primary)]`) paired with stacked `.rl-card p-6` preference panels grouped by target screen:
  1. `Appearance & Density` (Light/Dark theme toggle, compact vs comfortable thread spacing)
  2. `AI Copilot & Grounding` (default confidence threshold `50%`–`95%`, auto-draft toggle, citation format)
  3. `SLA & Escalation Rules` (first-response target minutes, auto-escalate channel)
  4. `Team & Webhooks` (signing secret copy row, webhook delivery URL)
- **Live Propagation Contract**: Saving draft preferences (`Save changes` / `Restore defaults`) MUST observably update target screens (e.g., applying saved `Min Confidence` to `<KnowledgeBaseSources />`, updating workspace name in `<ChatbotInboxShell />`, and adjusting SLA badge thresholds in the queue).
- **Danger Zone Card**: `rounded-[var(--radius-card)] border border-[var(--rl-danger-border)] bg-[var(--rl-danger-bg)] p-6` requiring typed workspace slug confirmation (`Type "relay-ops" to purge archived transcripts`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (3-Pane Live Inbox & Grounding Copilot)

Relay's signature workspace orchestrates real-time triage in a single balanced 3-pane stage:
1. **Left Pane (`280px` — Queue List)**: Filterable conversation cards with verified local customer avatars (`/generated/relay-avatar-*.webp`), channel icon (`@phosphor-icons/react`), snippet preview, and `font-mono tabular-nums` SLA countdown.
2. **Center Pane (`minmax(0,1fr)` — `<AiSupportCopilotThread />`)**: Midnight `#030d26` (`var(--rl-surface-navy)`) ticket header with `Resolved` toggle (`aria-pressed`), directional customer/AI/agent message stream (`.rl-msg-left` / `.rl-msg-right`), 3-dot copilot typing indicator (`.rl-typing-dot`), 1-click workflow macro pills, and live reply composer.
3. **Right Pane (`320px` — Customer Context & `<KnowledgeBaseSources />`)**: Account tier, recent order/workspace metadata, and live grounding sources panel where agents adjust the confidence slider (`50%`–`95%`) and click `Re-index` without leaving the active chat.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton (`aria-busy="true"`)**: Match the exact inbox thread or KPI card layout with `.rl-skeleton` bars (`rounded-[var(--radius)]` pulse) inside `.rl-card` frames—avoid oversized pill blobs.
- **Empty Queue State (`"Inbox zero"`)**: `rl-card p-10 text-center flex flex-col items-center gap-3`:
  - `64×64` local spot illustration (`/generated/relay-empty-inbox.webp`) or `48×48` sky-tinted icon medallion (`bg-[var(--secondary)] text-[var(--primary)] rounded-[var(--radius-card)]`)
  - Heading (`font-semibold text-sm text-[var(--foreground)]`: `Inbox zero — all priority threads resolved`)
  - Action button (`Reset filters` or `Review knowledge gaps`).
- **Delivery / Sync Error Banner (`role="alert"`)**: `rounded-[var(--radius-card)] border border-[var(--rl-danger-border)] bg-[var(--rl-danger-bg)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--rl-danger-text)]` showing concrete error code (`WEBHOOK_502: Outbound mail relay timed out`) and a hairline `Retry delivery` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rl-pill-pop flex items-center gap-2.5 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--rl-surface-navy)] px-4 py-3 text-xs text-[var(--rl-navy-foreground)] shadow-[var(--rl-shadow-overlay)]`.
- **Semantic Indicator Dot**: `h-2 w-2 shrink-0 rounded-full` mapped to `var(--rl-success-solid)` (success), `var(--rl-navy-accent)` (AI draft), `var(--warning)` (warning), or `var(--destructive)` (error).
- **Lifecycle**: Auto-dismisses after `3s` (pausing on hover/focus) with an explicit `×` button (`aria-label="Dismiss notification"`).

# APP_PATTERNS.md — Aether Full-Stack Platform & Console Blueprints (v2.2.0)

**Purpose:** Beyond frontier landing pages, agent platforms require cohesive multi-surface workspaces, command palettes, telemetry dashboards, filterable directories, auth portals, settings consoles, and resilient async states. Apply all **11 Weightless Frontier blueprints** below using 100% semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--card)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work identically out of the box.

---

## 1. AppShell (Collapsible Sidebar + Mobile Drawer + Frosted Pill Topbar)

- **Universal Skip Link**: Render `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] ae-pill bg-[var(--primary)] px-4 py-2 text-[13px] font-medium text-[var(--primary-foreground)]">Skip to content</a>` as the first focusable element inside the root wrapper.
- **Outer Shell**: `min-h-screen flex bg-[var(--app-bg)] text-[var(--foreground)]`.
- **Desktop Sidebar (`w-64 shrink-0`)**:
  - Container: `hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-[var(--border)] bg-[var(--background)]`.
  - Top Brand Bar: `flex h-16 items-center justify-between border-b border-[var(--border)] px-5` with geometric Aether prism mark and workspace pill badge (`ae-mono text-[11px] rounded-full bg-[var(--secondary)] px-2.5 py-0.5`).
  - Primary Action Pill: `m-4 ae-pill flex items-center justify-center gap-2 bg-[var(--primary)] px-4 py-2.5 text-[13px] font-medium text-[var(--primary-foreground)]` (`+ New agent run`).
  - Nav Item (default): `mx-3 flex items-center gap-2.5 rounded-full px-3.5 py-2 text-[13.5px] text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] transition-colors cursor-pointer`.
  - Nav Item (active, `aria-current="page"`): `mx-3 flex items-center gap-2.5 rounded-full bg-[var(--secondary)] px-3.5 py-2 text-[13.5px] font-medium text-[var(--foreground)]` with `text-[var(--accent)]` icon.
  - Bottom Quota Card: `m-4 rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-3.5` displaying active model (`Apex-4 Neon`), 5-hour quota progress bar (`bg-[var(--accent)]`), and `ae-mono text-[11.5px]` refresh countdown.
- **Accessible Mobile Drawer**: Triggered from the topbar menu icon (`lg:hidden`), mounts over `bg-[var(--ae-backdrop)] backdrop-blur-xs`, exposes `role="dialog" aria-modal="true" aria-label="Workspace navigation"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, dismisses on `Escape` or backdrop click, and restores focus to the menu toggle button.
- **Sticky Frosted Topbar**: `sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--ae-topbar-bg)] px-4 backdrop-blur-md lg:px-6`.
  - Left: Mobile menu toggle + breadcrumb (`northstar / checkout-service / agent-runs`).
  - Right: Pill `⌘K` search trigger (`ae-pill border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-[12.5px] text-[var(--muted-foreground)]`) + primary `Deploy agent` pill CTA.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)

- **Global Shortcut**: Bind `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` globally (guarding against hijacking multiline editor shortcuts where appropriate).
- **Overlay Backdrop**: `fixed inset-0 z-50 flex items-start justify-center pt-[12vh] bg-[var(--ae-backdrop)] backdrop-blur-sm p-4`.
- **Dialog Frame**: `w-full max-w-xl overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ae-shadow-float)]` (`role="dialog" aria-modal="true" aria-label="Command palette"`).
- **Search Input**: `w-full h-14 border-b border-[var(--border)] bg-transparent px-5 text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none`.
- **Grouped Actions**: Sections for `Agent Surfaces`, `Recent Runs`, `Workflows`, and `Workspace Commands`. `ArrowUp` / `ArrowDown` moves selection (`rounded-[14px] bg-[var(--secondary)] text-[var(--foreground)]`); `Enter` executes and closes; `Escape` dismisses and restores focus to the trigger control.

---

## 3. KPI & Telemetry Metric Strip

Pair `rounded-[24px]` bento cards with `templates/Sparkline.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- **Standard Card**: `ae-card p-5`.
- **Primary Highlight Card**: `ae-sky-wash rounded-[24px] border border-[var(--accent)]/40 bg-[var(--background)] p-5 shadow-[var(--ae-shadow-card)]`.
- **Telemetry Anatomy**:
  - Label: `ae-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - Primary Value: `ae-mono mt-2 text-[28px] font-medium tracking-[-0.03em] text-[var(--foreground)]` (e.g., `11.2 s`, `99.4%`, `1.84M tok`).
  - Positive Delta Pill: `ae-mono rounded-full bg-[var(--ae-success-wash)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground)]`.
  - Negative Delta Pill: `ae-mono rounded-full bg-[var(--ae-destructive-wash)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--destructive)]`.
  - Embedded `<Sparkline data={series} label="Median agent latency over 7 days" height={36} />` aligned bottom-right.

---

## 4. Filterable Data Table, Pagination & Faceted Directory

### A. Faceted Workflow Directory (`templates/UseCaseFilterGrid.tsx`)
- **Left Filter Rail (`w-[260px]`)**: `rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5` housing grouped checkboxes (`accent-[var(--accent)]`), `Reset` link in `var(--accent)`, and right-aligned `ae-mono` facet counts.
- **Top Search Capsule**: Full-width `rounded-full` search input (`Search use cases...`) paired with an `aria-live="polite"` filtered counter (`Showing X of Y workflows`).
- **3-Column Card Grid**: `.ae-card` cards with top-left Phosphor icon, top-right role label, `19px` medium heading, 3-line summary, and `rounded-full bg-[var(--secondary)]` bottom tags.

### B. Paginated Run Ledger Table
- **Container**: `overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--background)] shadow-[var(--ae-shadow-card)]`.
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-5 py-3.5` with pill status filters (`All`, `Verified`, `Running`, `Failed`) and a `rounded-full` search field.
- **Table Structure**:
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--card)] ae-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - `<tbody>`: `divide-y divide-[var(--border)]` with `hover:bg-[var(--card)] transition-colors` rows; durations, token counts, and run IDs aligned right in `ae-mono`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] px-5 py-3 ae-mono text-[12px] text-[var(--muted-foreground)]` with `ae-pill` `Previous` / `Next` controls.

---

## 5. Forms, Inputs, Checkboxes, Pill Toggles & Validation

- **Text / Email / Select / Textarea**:
  `w-full rounded-[16px] border border-[var(--input)] bg-[var(--background)] px-4 py-2.5 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Field Label**: `mb-1.5 block text-[13px] font-medium text-[var(--foreground)]`.
- **Helper Text**: `mt-1.5 text-[12.5px] text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Invalid input modifier: `border-[var(--destructive)] bg-[var(--ae-destructive-wash)]` paired with `aria-invalid="true"` and `aria-describedby`.
  - Error message: `mt-1.5 text-[12px] font-medium text-[var(--destructive)]` (`role="alert"`).
- **Checkbox**: `h-4 w-4 rounded accent-[var(--accent)]`.
- **Weightless Pill Toggle**: `h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer` (`bg-[var(--accent)]` checked, `bg-[var(--secondary)] border border-[var(--border)]` unchecked) with circular thumb (`h-5 w-5 rounded-full bg-[var(--background)] shadow-sm`) and `role="switch" aria-checked={enabled}`.
- **API Key / CLI Secret Copy Bar**: `flex items-center justify-between gap-3 rounded-[16px] border border-[var(--ae-terminal-border)] bg-[var(--ae-terminal-bg)] px-4 py-2.5 ae-mono text-[12.5px] text-[var(--ae-terminal-code)]` with `.ae-pill` copy button confirming `"Copied"` for `2.5s` via `aria-live="polite"`.

---

## 6. Modals & Slide-Over Detail Drawers

- **Modal Dialog**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--ae-backdrop)] backdrop-blur-sm p-4`.
  - Panel: `relative w-full max-w-lg rounded-[24px] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--ae-shadow-float)]`.
  - Accessibility Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, closes on `Escape`, close button, or backdrop click, and restores focus to the trigger control. When nested over a drawer, `Escape` closes only the topmost layer first.
- **Slide-Over Run Inspector Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] shadow-[var(--ae-shadow-float)]`.
  - Anatomy: Sticky header (`h-16 border-b border-[var(--border)] px-6 flex items-center justify-between`), independently scrollable body (`flex-1 overflow-y-auto p-6`), and sticky pill action footer (`border-t border-[var(--border)] p-4`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Orbital Atmosphere Panel**: Relative `bg-[var(--card)]` container backed by `<OrbitalParticleCanvas variant="arch" />`, featuring the original `Aether` emblem, calm medium-weight display tagline (`Give your ideas room to take flight`), and a concise `rounded-[24px]` telemetry card (`"11 s median verification · 6 editor surfaces"`).
  - **Right Form Panel**: Centered `w-full max-w-md rounded-[24px] border border-[var(--border)] bg-[var(--background)] p-8 shadow-[var(--ae-shadow-card)]`:
    - Tonal pill eyebrow (`Aether Cloud` / `Create Workspace`).
    - SSO / Passkey pill buttons (`ae-pill w-full border border-[var(--border)] bg-[var(--card)] py-2.5 flex items-center justify-center gap-2 text-[13.5px] font-medium text-[var(--foreground)] hover:bg-[var(--secondary)]`) rendered with crisp multi-path SVG icons—never single-letter fallbacks.
    - Hairline `or` divider (`border-t border-[var(--border)]`).
    - Work email (`name@example.com`) + password or magic-link `.ae-pill` submit button (`w-full bg-[var(--primary)] py-2.5 text-[14px] font-medium text-[var(--primary-foreground)]`).

---

## 8. Settings, Plans (`PlanTierGrid.tsx`) & Danger Zone

- **2-Column Settings Console**: Sticky pill section rail (`w-56 shrink-0`, active section `rounded-full bg-[var(--secondary)] font-medium text-[var(--foreground)]`) paired with stacked `rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6` cards (`Workspace Profile`, `Default Model & Sandbox`, `API Keys & CLI Sessions`, `Quotas & Plan`).
- **4-Tier Journey Pricing Grid (`templates/PlanTierGrid.tsx`)**: Embed inside Billing/Plans with working Monthly/Annual billing pill (`aria-pressed`), clearly labeled sample prices, featured `.ae-sky-wash` luminous cobalt rim, and wired `onSelectPlan` callback.
- **State Propagation Rule**: Saving any setting (workspace display name, default orchestrator model such as `Apex-4 Neon` vs `Helios-4 Carbon`, sandbox strictness, or Light/Dark theme) MUST immediately update the AppShell sidebar, active workspace switcher defaults, and breadcrumbs—never operate as a disconnected form.
- **Danger Zone Card**: `rounded-[24px] border border-[var(--destructive)]/40 bg-[var(--ae-destructive-wash)] p-6` with explicit typed confirmation input (`Type "northstar/checkout-service" to confirm`) gating a `ae-pill bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (`AgentSurfaceSwitcher.tsx`)

Aether's signature workspace seamlessly unifies 4 agent execution surfaces inside one keyboard-accessible container:
- **Surface Tabs Row (`role="tablist"`)**: 4 equal-width `rounded-[16px]` selector tiles (`Aether App`, `Aether CLI`, `For IDEs`, `Aether SDK`) with icon badge left, `ae-mono` version pill (`v2.5+`, `ae · v1.2+`, `6 IDEs`, `TypeScript`) top-right, and animated `.ae-surface-bar` (`aeSurfaceGlide`) bottom indicator.
- **Embedded Live Stage (`role="tabpanel"`, `.ae-chip-in`)**: Framed in `rounded-[24px] border border-[var(--border)] bg-[var(--background)]`:
  - *Aether App*: Split conversation sidebar (`Sample conversation`, `Conversation History`, `Projects`) + active stream (`Worked for 11s >`, inline code chips, structured change log).
  - *Aether CLI*: Obsidian terminal stage (`bg-[var(--ae-terminal-bg)]`) showing live command transcript (`$ ae run ...`), test verification summary, and emerald `exit 0 · 8.4s` pill.
  - *For IDEs*: Multi-editor inline diff view displaying supported editor chips and `var(--highlight)` diff additions.
  - *Aether SDK*: Typed TypeScript orchestrator snippet inside `bg-[var(--ae-terminal-bg)]` with interactive `Copy snippet` pill button.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Match final `24px` bento cards and `9999px` pill tags using `.ae-skeleton` (`@keyframes aeSkeletonPulse`, opacity-only shimmer) inside `rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-6` containers (`aria-busy="true"`).
- **Empty State**: `rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center`:
  - `48×48` tinted icon container (`rounded-2xl bg-[var(--secondary)] text-[var(--accent)]`).
  - Calm `15px` medium heading (`No matching workflows found`).
  - Concrete single-sentence next action + `.ae-pill bg-[var(--primary)] text-[var(--primary-foreground)]` button (`Reset all filters` or `Start first run`).
- **Quota / Sync Error Banner**: `rounded-[24px] border border-[var(--destructive)]/40 bg-[var(--ae-destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` (`role="alert"`) displaying exact error code (`QUOTA_EXCEEDED_429` or `SANDBOX_SYNC_TIMEOUT`), concise recovery hint, and an `.ae-pill` `Retry sync` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Capsule**: `ae-chip-in flex items-center gap-3 rounded-full border border-[var(--ae-terminal-border)] bg-[var(--ae-terminal-bg)] px-4 py-2.5 text-[13px] font-medium text-[var(--ae-terminal-fg)] shadow-[var(--ae-shadow-float)]`.
- **Semantic Status Dot**: `h-2 w-2 shrink-0 rounded-full` tinted `var(--highlight)` (success), `var(--warning)` (warning), or `var(--destructive)` (error).
- **Lifecycle**: Auto-dismisses after `3.0s` (pausing on hover/focus) with an accessible `X` dismiss button (`aria-label="Dismiss notification"`).

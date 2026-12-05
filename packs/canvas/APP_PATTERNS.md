# APP_PATTERNS.md — Canvas — Multiplayer Studio Application Blueprints (v2.2.0)

**Purpose:** Beyond marketing showcase stages, `uikit-canvas` powers full-stack multiplayer design editors, component library managers, token registries, and collaborative SaaS consoles. Apply these **11 Canvas studio blueprints** bound strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--accent)`, `var(--highlight)`, `var(--destructive)`) so Light (`#ffffff` / `#f5f5f5`) and Dark (`#1e1e1e` / `#252526` / `#2c2c2c`) studio modes switch cleanly.

---

## 1. AppShell + Accessible Mobile Drawer (`templates/StudioCanvasShell.tsx`)

Use drop-in `templates/StudioCanvasShell.tsx` or match its exact studio chrome:
- **Skip Link**: First focusable item inside root container: `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:text-[var(--primary-foreground)]">Skip to content</a>`.
- **Sticky Frosted Studio Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Left: Mobile menu toggle (`sm:hidden`) + truncated brand/file title (`Canvas / Core UI v2.2`).
  - Center: View tabs marking the active route with `aria-current="page"` (`bg-[var(--primary)] text-[var(--primary-foreground)]` active vs `text-[var(--muted-foreground)] hover:bg-[var(--surface)]`).
  - Right: `⌘K` search pill (`border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px]`).
- **Accessible Mobile Drawer**: Renders `role="dialog" aria-modal="true" aria-label="Mobile studio navigation"` with `.cv-prompt-pop`, locks `document.body.style.overflow` while open, dismisses on `Escape` or route select, and restores focus to the menu toggle button on close.
- **Main Stage Container**: `<main id="main-content" className="flex-1 bg-[var(--app-bg)] p-4 sm:p-6">`.

---

## 2. Command Palette (`⌘K` / `Ctrl+K` — `templates/CommandPalette.tsx`)

- **Global Trigger**: Bind `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell level (skipping editable inputs unless intentional).
- **Backdrop & Frame**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs` housing `w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--cv-shadow-stage)] cv-prompt-pop`.
- **Keyboard Contract**: `role="dialog" aria-modal="true"`; `ArrowDown` / `ArrowUp` cycle `activeIndex` (`bg-[var(--accent-wash)]` active row); `Enter` invokes `onSelect()` and closes; `Escape` or backdrop click dismisses cleanly.
- **Studio Commands**: Include frame actions (`Create Artboard`, `Toggle Dark Studio`, `Publish Token Library`, `Inspect Auto-Layout`) with right-aligned monospace shortcut keycaps (`F`, `⇧D`, `⌘⇧P`).

---

## 3. KPI & Telemetry Metric Strip

Compose library health strips with `<Sparkline />` (`templates/Sparkline.tsx`) and `<StatusBadge />` (`templates/StatusBadge.tsx`):
- **Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Metric Card**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--cv-inset-frame)]`.
- **Featured Highlight Card**: `rounded-[var(--radius-lg)] border border-[var(--accent)] bg-[var(--card)] p-4 shadow-[var(--cv-shadow-card)]`.
- **Typography**:
  - Label: `font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - Figure: `font-mono text-[28px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]`.
  - Delta Pill: Positive `bg-[var(--success-wash)] text-[var(--success-ink)]`; warning `bg-[var(--warning-wash)] text-[var(--warning-ink)]`; error `bg-[var(--destructive-wash)] text-[var(--destructive-ink)]`.
  - Embedded `<Sparkline data={series} height={32} />` directly below the figure.

---

## 4. Filterable Data Table & Pagination

Designed for **Team Component Libraries**, **Token Registries**, and **Version Snapshots**:
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3`.
  - Status Tabs (`All`, `Published`, `Draft`, `Detached`): `rounded-[var(--radius)] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer` — active `bg-[var(--primary)] text-[var(--primary-foreground)]`, inactive `text-[var(--muted-foreground)] hover:bg-[var(--surface)]`.
  - Search Input: `h-8 rounded-[var(--radius-md)] border border-[var(--input)] bg-[var(--surface)] pl-8 pr-3 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Table Anatomy**:
  - Container: `overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--accent-wash)]/50 transition-colors`.
  - Numeric Cells (Instances, Detaches, Size): `font-mono text-xs tabular-nums text-right text-[var(--foreground)]`.
  - Status Column: `<StatusBadge tone="success" | "warning" | "error" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--muted-foreground)] tabular-nums` with `Previous` / `Next` buttons (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1`).

---

## 5. Forms, Inputs, Sliders, Toggles & Validation

- **Text / Email / Select Inputs**: `w-full rounded-[var(--radius-md)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Field Label**: `mb-1.5 block font-mono text-[11px] font-medium text-[var(--foreground)]`.
- **Validation Error State**:
  - Input modifier: `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`.
  - Inline error text: `mt-1 font-mono text-[11px] text-[var(--destructive-ink)]` (`role="alert"`).
- **Range Sliders (Inspector Geometry)**: `w-full accent-[var(--primary)] cursor-pointer` paired with a live `font-mono tabular-nums` readout (`{value}px`).
- **Studio Toggle Switch**: `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--accent)]` checked vs `bg-[var(--muted)] border border-[var(--border)]` unchecked) with a `h-4 w-4 rounded-full bg-[var(--card)]` thumb (`role="switch" aria-checked={enabled}`).
- **Token Copy Snippet**: `flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--foreground)]` with a copy button toggling `"Copy"` → `"Copied"` for `1.8s` (`aria-live="polite"`).

---

## 6. Modals & Slide-Over Property Drawers

- **Modal Dialog**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Panel: `w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--cv-shadow-stage)] cv-prompt-pop`.
  - Keyboard Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, closes on `Escape` and backdrop click, and restores focus to the trigger control.
- **Slide-Over Property / Revision Drawer**:
  - Frame: `fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--cv-shadow-stage)]`.
  - Nested `Escape` Discipline: When a modal confirmation (e.g., `"Detach component"`) opens atop a slide-over drawer, pressing `Escape` dismisses ONLY the topmost modal while keeping the drawer open.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Studio Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Stage Panel**: `.cv-stage-backdrop` canvas showcasing a live miniature floating `.cv-artboard-card` with collaborator cursor pills (`Northstar`, `Meridian`) and weight `400` `-0.02em` headline (`"Design systems at full team velocity."`).
  - **Right Auth Card**: Centered `max-w-sm w-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--cv-shadow-card)]`:
    - Studio eyebrow (`Workspace Sign In`)
    - OAuth / SSO buttons (`Continue with Workspace SSO`, `Sign in with Passkey`) rendered with crisp multi-path `<svg>` marks inside `rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] py-2.5 text-sm font-medium text-[var(--foreground)]`.
    - Hairline `or` separator (`border-t border-[var(--border)]`).
    - Email (`maya@example.com`) + password / magic-link submit button (`w-full rounded-[var(--radius-md)] bg-[var(--primary)] py-2.5 text-sm font-medium text-[var(--primary-foreground)]`).

---

## 8. Settings, Team Libraries & Danger Zone

- **Two-Column Studio Settings**: Sticky vertical navigation (`w-52 shrink-0`, active section `bg-[var(--accent-wash)] text-[var(--accent-ink)] font-medium`) beside stacked `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6` cards (`Studio Identity`, `Published Libraries`, `Variable Modes`, `Export Webhooks`).
- **Observable State Propagation**: Saving a workspace name, default frame radius, grid snap step (`4px` / `8px`), or Light/Dark mode preference MUST immediately update the live `<StudioCanvasShell />` header, `<MultiplayerStage />` artboard defaults, and token preview panels—never leave a dead form.
- **Danger Zone Card**: `rounded-[var(--radius-lg)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring explicit typed confirmation (`Type "Canvas / Core UI" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` destructive CTA.

---

## 9. Domain-Signature Interactive Workspace (Multiplayer Stage + Token Inspector)

Canvas's signature editing experience composes `templates/MultiplayerStage.tsx` and `templates/TokenInspectorPanel.tsx` inside `<StudioCanvasShell />`:
- **Primary Stage (`MultiplayerStage.tsx`)**: Left/top artboard selector (`Hero Frame`, `Pricing Card`, `Token Sheet`), live corner-radius range input, `.cv-stage-backdrop` radial ambient mesh, drifting collaborator cursors (`Northstar` in `--accent`, `Meridian` in `--highlight`) with automatic offscreen pause, and floating bottom vector dock (`Move`, `Frame`, `Pen`, `Comment`).
- **Companion Auto-Layout Inspector (`TokenInspectorPanel.tsx`)**: Live Row/Column direction buttons, Item Gap slider (`4px`–`24px`), Corner Radius slider (`0px`–`24px`), and semantic fill-token swatch buttons (`--accent`, `--highlight`, `--success`, `--destructive`) mutating a live bounded preview card with zero hardcoded hexes.

---

## 10. Loading Skeletons, Empty States & Sync Error Banners

- **Loading Skeleton**: Render `.cv-skeleton-shimmer` blocks (`rounded-[var(--radius-md)]`) matching exact artboard and layer-row geometry inside `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5` (`aria-busy="true"`).
- **Empty Layer State**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center`:
  - `48×48` studio icon tile (`rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]`) with `@phosphor-icons/react` `<FrameCorners />`
  - Heading (`No layers on page`), single-sentence hint, and primary CTA (`+ New Frame`).
- **Sync Error Banner**: `rounded-[var(--radius-lg)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` (`role="alert"`) displaying error code (`SYNC_CONFLICT_409`), clear explanation, and a `rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium` `Retry` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-40 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] px-4 py-3 text-xs text-[var(--popover-foreground)] shadow-[var(--cv-shadow-dock)] flex items-center gap-2.5 cv-prompt-pop`.
- **Status Indicator**: `h-2 w-2 rounded-full` bound to `bg-[var(--success)]` (published), `bg-[var(--accent)]` (copied/synced), `bg-[var(--warning)]` (detached), or `bg-[var(--destructive)]` (sync failed).
- **Lifecycle**: Auto-dismisses after `2.8s`, pauses timer on pointer hover or keyboard focus, and exposes a close button (`aria-label="Dismiss notification"`).

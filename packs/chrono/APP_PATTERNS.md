# APP_PATTERNS.md — Chrono Full-Stack Scheduling UI Blueprints (v2.2.0)

**Purpose:** Chrono spans public booking links, host scheduling consoles, team routing dashboards, availability editors, authentication, and workspace settings. Apply all **11 semantic blueprints** below using CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--destructive)`, `var(--border)`) so Light and Dark modes work identically with zero hardcoded hexes.

---

## 1. Scheduling AppShell + Frosted Topbar + Accessible Mobile Drawer

Use drop-in `templates/BookingCalendarShell.tsx` or match its exact structure:
- **Skip Link**: First focusable node inside the root container (`<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`) pointing to `<main id="main-content">`.
- **Workspace Canvas**: `flex min-h-screen flex-col bg-[var(--app-bg)] text-[var(--foreground)]`.
- **Sticky Frosted Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6`.
  - Brand Title: Bold tight-tracked `text-sm font-bold tracking-tight text-[var(--foreground)]`.
  - Navigation Pills: Active item exposes `aria-current="page"` with `bg-[var(--primary)] font-semibold text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)]`; inactive items use `text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]`; optional counts use `font-mono text-[10px] tabular-nums`.
  - Command Trigger: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px]` with `<kbd>` `⌘K` badge.
- **Accessible Mobile Drawer**: Triggered below `640px`, overlays `bg-[var(--backdrop)] backdrop-blur-xs`, renders `role="dialog" aria-modal="true" aria-label="Mobile scheduling navigation"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the hamburger toggle button.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)

Use drop-in `templates/CommandPalette.tsx`:
- **Global Shortcut**: Listen for `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell level to toggle `open`.
- **Overlay & Panel**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs` housing a `max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--cr-shadow-overlay)]` dialog (`role="dialog" aria-modal="true"`).
- **Keyboard Traversal**: `ArrowDown` and `ArrowUp` cycle `activeIndex` across filtered scheduling commands (`New event type`, `Copy 30m booking link`, `Jump to availability`, `Toggle 24h clock`); `Enter` executes and closes; `Escape` dismisses and restores focus to the prior active element.

---

## 3. KPI & Telemetry Metric Strip

Compose with `MetricCard` from `templates/StatusBadge.tsx` and `Sparkline` from `templates/Sparkline.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- **Standard Card**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--cr-shadow-card)]`.
- **Featured Card**: `rounded-[var(--radius-lg)] border border-[var(--primary)] bg-[var(--cr-surface-warm)] p-5 shadow-[var(--cr-shadow-card)]`.
- **Metric Hierarchy**:
  - Label: `font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]` (e.g., `BOOKED THIS WEEK`, `SHOW RATE`, `MEDIAN LEAD TIME`, `CONFLICTS PREVENTED`).
  - Value: `font-mono text-[28px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]`.
  - Delta Pill: `bg-[var(--highlight-wash)] text-[var(--booked-ink)]` for positive velocity, `bg-[var(--destructive-wash)] text-[var(--destructive-ink)]` for cancellations.
  - Inline Sparkline: `<Sparkline data={[14, 19, 17, 24, 28, 26, 34]} label="Weekly confirmed bookings" height={34} />`.

---

## 4. Filterable Bookings Data Table & Pagination

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`.
  - Segment Filter Tabs (`Upcoming`, `Pending`, `Past`, `Canceled`): Active tab uses `bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)]`; inactive uses `text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Search Input: `rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] pl-8 pr-3 py-1.5 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]`.
- **Table Structure**:
  - Frame: `overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--cr-shadow-card)]`.
  - Header (`<thead>`): `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - Rows (`<tbody>`): `divide-y divide-[var(--border)]` with `hover:bg-[var(--surface)]/60 transition-colors`.
  - Columns: `Event Type & Host`, `Date & Time` (`font-mono text-xs tabular-nums`), `Timezone`, `Duration` (`30m`), `Status` (`<StatusBadge tone="success" | "warning" | "error" | "neutral" />`), and row action button (`Reschedule` / `Details`).
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` buttons (`Showing 1–10 of 42 bookings`).

---

## 5. Forms, Inputs, Weekday Switches & Validation

- **Text / Email / URL Slug / Select**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none`.
- **Booking Slug Field**: Join a read-only prefix chip (`border-r border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 font-mono text-[11px] text-[var(--muted-foreground)]` showing `chrono.example.com/elena/`) with the editable slug input inside a single `rounded-[var(--radius)] border border-[var(--input)]` group.
- **Weekday Availability Switch**: Pill track (`h-5 w-9 rounded-full`) with `role="switch" aria-checked={enabled}` using `bg-[var(--primary)]` when active and `bg-[var(--muted)] border border-[var(--border)]` when inactive (`templates/AvailabilityScheduleEditor.tsx`).
- **Inline Validation Error**: Apply `border-[var(--destructive)] bg-[var(--destructive-wash)]` + `aria-invalid="true"` + `aria-describedby` pointing to `<p role="alert" className="mt-1 font-mono text-[11px] text-[var(--destructive-ink)]">`.
- **Copy Link Action**: Inline button toggling `"Copy link"` → `"Copied"` for `1.8s` with `aria-live="polite"`.

---

## 6. Modals & Slide-Over Booking Detail Drawers

- **Confirmation / Reschedule Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Panel: `w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--cr-shadow-overlay)]`.
  - Accessibility: `role="dialog" aria-modal="true" aria-labelledby`, focus trap, backdrop click close, nested `Escape` closes only the topmost layer first, and focus restores to the triggering control.
- **Slide-Over Booking Inspector Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--cr-shadow-overlay)]`.
  - Anatomy: Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`), independently scrollable guest notes / timezone / calendar sync body (`flex-1 overflow-y-auto p-5`), and sticky footer (`border-t border-[var(--border)] bg-[var(--surface)] p-4 flex justify-end gap-2`) with `Cancel Booking` and `Reschedule` actions.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Two-Column Canvas (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Preview Stage (`bg-[var(--cr-surface-warm)] border-r border-[var(--border)]`)**: Showcases Chrono's wordmark, tight-tracked display headline (`"Where people find the time to meet."`), and a compact read-only preview of a confirmed booking pill (`Thu Dec 11 · 10:30 AM · Asia/Ho_Chi_Minh`) with emerald `#22c55e` dot.
  - **Right Auth Card**: Centered `max-w-sm w-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--cr-shadow-card)]`:
    - OAuth / SSO provider buttons (`Continue with CalDAV SSO`, `Sign in with Passkey`) rendered with crisp multi-path `<svg>` marks (never single text letters) inside `w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] py-2.5 text-xs font-medium text-[var(--foreground)]`.
    - Hairline `or` divider (`border-t border-[var(--border)]`).
    - Work email (`elena@example.com`) + password or magic-link CTA using `.cr-btn-primary` (`w-full py-2.5`).

---

## 8. Settings, Calendar Connections & Danger Zone Console

- **2-Column Settings Architecture**: Left section navigation (`w-52 shrink-0` covering `Profile & Booking Link`, `Calendar Sync`, `Time Format & Defaults`, `Routing & Buffers`, `Danger Zone`) paired with `.cr-card` configuration panels (`p-6`).
- **Live State Propagation Rule**: Saving preferences—such as default clock format (`12h` vs `24h`), host timezone (`Asia/Ho_Chi_Minh`, `America/New_York`, `Europe/London`), display name (`Elena Rostova`), or minimum notice buffer (`15m`)—MUST immediately propagate into the active `BookingSlotPicker`, `AvailabilityScheduleEditor`, and `BookingCalendarShell` views rather than acting as a mock form.
- **Danger Zone Card**: `rounded-[var(--radius-lg)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-6` requiring explicit slug confirmation (`Type "elena/30min" to delete event type`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (3-Pane Picker + Weekly Hours)

Chrono's signature interactive experience pairs two drop-in templates side-by-side or across dedicated workspace tabs:
1. **3-Pane Booking Slot Picker (`templates/BookingSlotPicker.tsx`)**:
   - Column 1 (`240px`): Host name, event title (`Architecture Sync`), duration (`30 min`), video channel (`Chrono Video`), and interactive timezone `<select>`.
   - Column 2 (`1fr`): Month heading (`December 2026`), `12h`/`24h` segmented switch, and interactive date grid with `aria-pressed` state.
   - Column 3 (`220px`): Filtered `tabular-nums` slot buttons, bevel `Confirm Slot` CTA, and animated `.cr-slot-pop` live confirmation badge.
2. **Weekly Working Hours Editor (`templates/AvailabilityScheduleEditor.tsx`)**:
   - Header bar displaying active day count, schedule timezone `<select>`, and one-click `"Copy Mon to M–F"` button.
   - Per-day `role="switch"` rows revealing start/end `<select>` bounds when enabled or `"Unavailable"` when disabled.
   - Notice buffer footer (`0m`, `15m`, `30m`) with `aria-pressed` active state.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Render `.cr-skeleton` rectangles (`rounded-[var(--radius)]`) matching the exact 3-pane slot picker or booking table row geometry inside a `.cr-card` container (`aria-busy="true"`). Pause offscreen skeletons with `data-offscreen="true"`.
- **Empty State**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center`:
  - `44×44` icon badge (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]`) containing `@phosphor-icons/react` `CalendarBlank`.
  - Bold heading (`text-sm font-bold text-[var(--foreground)]`: `"No open slots on this date"`).
  - Concise helper sentence + `.cr-btn-primary` CTA (`"Jump to next available day"`).
- **Error Banner**: `rounded-[var(--radius)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` (`role="alert"`) displaying a concrete calendar sync conflict code (`CALENDAR_SYNC_409`), explanation, and a secondary `Retry sync` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `flex items-center gap-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--primary)] px-4 py-3 text-xs font-medium text-[var(--primary-foreground)] shadow-[var(--cr-shadow-overlay)]`.
- **Semantic Indicator Dot**: `h-2 w-2 shrink-0 rounded-full` tinted `bg-[var(--highlight)]` (booked/saved), `bg-[var(--warning)]` (pending/buffer), or `bg-[var(--destructive)]` (conflict/error).
- **Dismissal**: Auto-dismisses after `3s` (pausing on hover/focus) and exposes an accessible `X` close button (`aria-label="Dismiss notification"`).

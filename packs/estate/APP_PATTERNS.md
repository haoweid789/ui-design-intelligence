# APP_PATTERNS.md — Estate Full-Stack Property Application Blueprints (v2.2.0)

**Purpose:** Beyond marketing hero banners, production real-estate platforms combine interactive property discovery grids, neighborhood map consoles, mortgage calculators, viewing schedulers, agent sign-in flows, and saved-search settings. Apply these **11 Estate blueprints** bound strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--es-navy-hero)`, `var(--es-coral)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work identically out of the box.

---

## 1. Portal AppShell & Accessible Mobile Drawer (`templates/PropertyPortalShell.tsx`)

Use drop-in `templates/PropertyPortalShell.tsx` or match its exact anatomy:
- **Universal Skip Link**: First focusable child in root container:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`
- **Outer Shell**: `min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`.
- **Sticky Header (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Brand Wordmark (`Estate` / `Northstar Homes`) + desktop pill nav (`Buy`, `Rent`, `Mortgages`, `Saved Homes`).
  - Active Nav Pill (`aria-current="page"`): `rounded-full bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)]`.
  - Inactive Nav Pill: `rounded-full px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Right Trigger: Rounded `⌘K` search pill (`border border-[var(--border)] bg-[var(--background)] shadow-[var(--es-shadow-pill)]`).
- **Accessible Mobile Drawer**: Triggered below `sm:` / `md:`, renders `role="dialog" aria-modal="true" aria-label="Mobile property navigation"` over `bg-[var(--surface)] border-b border-[var(--border)] shadow-[var(--es-shadow-card)]`, closes on `Escape` (calling `stopPropagation()`), and restores focus to the menu toggle button on close.

---

## 2. Neighborhood & Tool Command Palette (`templates/CommandPalette.tsx`)

- **Keyboard Shortcut**: Global `keydown` binding `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` (skipping active textareas).
- **Backdrop**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24`.
- **Dialog Frame**: `w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--es-shadow-card)]` (`role="dialog" aria-modal="true"`).
- **Input & Grouped List**: Auto-focused search input filtering `Buy`, `Rent`, `Tools`, and `Saved` groups (`North Hill District`, `Harbor Quays`, `Monthly Mortgage Estimator`, `Saved Property Shortlist`).
- **Keyboard Navigation**: `ArrowDown` / `ArrowUp` cycles active index (highlighted with `bg-[var(--accent-wash)] font-medium`), `Enter` executes and closes, and `Escape` closes only the palette layer without dismissing an underlying drawer.

---

## 3. Market KPI & Neighborhood Telemetry Strip

Compose compact market health strips using semantic cards + `templates/Sparkline.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- **Default Market Metric Card**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--es-shadow-card)]`.
- **Featured Twilight Metric Card**: `rounded-[var(--radius)] bg-[var(--es-navy-hero)] text-[var(--es-hero-foreground)] p-4 shadow-[var(--es-shadow-card)]`.
- **Typography & Sparkline**:
  - Label: `font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` (or `text-[var(--es-hero-muted)]` inside navy card).
  - Value: `font-mono text-[26px] font-bold tabular-nums tracking-tight text-[var(--foreground)]` (e.g., `$685,000`, `18 days`, `6.25%`).
  - Trend Pill: `<StatusBadge tone="success" label="+4.2% YoY" />` or `<StatusBadge tone="saved" label="14 Saved" />`.
  - Embedded `<Sparkline data={medianIndex} height={36} label="North Hill 12-month median price index" />` below the figure.

---

## 4. Filterable Property Data Table & Pagination

For brokerage pipelines, comparable sales (`Comps`), and rental portfolios:
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`.
  - Mode Filter Pills (`All`, `Active`, `Under Offer`, `Leased`): Active uses `rounded-full bg-[var(--highlight)] text-[var(--background)] font-semibold`; inactive uses `text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Search Field: `h-9 rounded-full border border-[var(--border)] bg-[var(--background)] pl-9 pr-3 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none`.
- **Table Structure**:
  - Container: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--es-shadow-card)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--surface)] transition-colors`.
  - Price / Sq-Ft / DOM Cells: `font-mono text-xs font-semibold tabular-nums text-right text-[var(--foreground)]`.
  - Status Column: `<StatusBadge tone="success" | "warning" | "error" | "saved" | "neutral" />`.
- **Pagination Bar**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Previous` / `Next` pill buttons (`Showing 1–12 of 142 homes`).

---

## 5. Forms, Viewing Scheduler, Toggles & Validation

- **Text / Email / Date / Select Inputs**:
  `w-full rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none`
- **Field Label**: `block text-xs font-semibold text-[var(--foreground)] mb-1.5`.
- **Inline Validation Error**:
  - Input error state: `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`.
  - Helper error line: `mt-1 font-mono text-[11px] text-[var(--destructive)]` (`role="alert"`).
- **Tour Type Segmented Toggle (`In-Person` / `Video Walkthrough`)**:
  Rounded pill group `inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5` where active option uses `bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold`.
- **Alert Preference Switch**:
  `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--primary)]` checked, `bg-[var(--muted)] border border-[var(--border)]` unchecked) with crisp circle thumb (`h-4 w-4 rounded-full bg-[var(--background)]`) and `role="switch" aria-checked={enabled}`.
- **Viewing Request Confirmation**: Validating buyer name, email (`buyer@example.com`), and preferred date immediately displays an inline `<StatusBadge tone="success" label="Viewing Requested" />` confirmation card with tour summary and `"Reschedule"` button.

---

## 6. Modals & Slide-Over Property Detail Drawers

- **Confirmation / Inquiry Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Frame: `w-full max-w-md rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] p-6 shadow-[var(--es-shadow-card)]`.
  - Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps focus, restores focus on dismiss, and respects nested `Escape` priority.
- **Slide-Over Property Detail Drawer**:
  - Frame: `fixed inset-y-0 right-0 z-40 w-full max-w-lg border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--es-shadow-card)] flex flex-col`.
  - Anatomy: Sticky top header with address, `<StatusBadge />`, heart bookmark button, and `X` close button; independently scrollable body containing architectural photo (`16:9`), key specs (`Beds` / `Baths` / `Sq Ft` / `Price/Sq Ft` in `font-mono tabular-nums`), embedded `<MortgageCalculatorCard />`, and neighborhood `<Sparkline />`; sticky footer with `"Schedule Viewing"` primary mint CTA (`bg-[var(--primary)] text-[var(--primary-foreground)]`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Twilight Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Twilight Brand Panel**: `bg-[var(--es-navy-hero)] text-[var(--es-hero-foreground)] p-8 lg:p-12 flex flex-col justify-between` featuring the `Estate` wordmark, crisp architectural exterior photo (`/generated/estate-hero-bg.webp`), value headline (`"Believe in finding it"`), and a compact neighborhood stats card (`"142 verified listings · 4.96 avg neighborhood score"` in `text-[var(--primary)]`).
  - **Right Form Card**: Centered `max-w-sm w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--es-shadow-card)]`:
    - Simulated-auth disclosure badge where demo credentials are used (`"Demo Buyer Account — no credentials leave this browser"`).
    - Passkey / Email Magic-Link action buttons with crisp multi-path SVG icons (never bare letters).
    - Validated work/buyer email (`alex@example.com`) + password fields and full-width mint CTA (`bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold`).

---

## 8. Settings, Alert Preferences & Danger Zone

- **2-Column Layout**: Left navigation rail (`w-56 shrink-0`, active section `rounded-[var(--radius-btn)] bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold border-l-2 border-[var(--primary)]`) paired with stacked `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6` cards (`Search Profile`, `Price-Drop Alerts`, `Mortgage Defaults`, `Saved Searches`).
- **Observable State Propagation**: Saving default APR (`6.25%`), down-payment preset (`20%`), currency display, or default neighborhood (`North Hill District`) MUST immediately update `<MortgageCalculatorCard />`, `<PropertyListingFilterGrid />`, and header summary badges across target views.
- **Danger Zone Card**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring explicit confirmation (`Type "DELETE SHORTLIST" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` purge button.

---

## 9. Domain-Signature Interactive Workspace (Discovery Grid + Mortgage Estimator)

Estate's flagship workspace pairs live property discovery with instant monthly affordability feedback:
- **Discovery Panel (`templates/PropertyListingFilterGrid.tsx`)**: Rounded search pill bar, `All`/`Buy`/`Rent` mode switcher, `1+`–`4+ Beds` select, copy-link clipboard action, coral `#ff385c` heart shortlisting with `.es-heart-pop`, and interactive card selection.
- **Affordability Panel (`templates/MortgageCalculatorCard.tsx`)**: Synchronizes `defaultPrice` with the selected property listing, projecting live Principal & Interest vs. Tax+HOA percentages inside the twilight `#1e2340` readout banner and two-tone breakdown bar.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Mirror listing card proportions (`h-28` thumbnail block + 3 text bars) inside `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4` using `.es-shimmer-track` (`aria-busy="true"`). Pause shimmer loops when scrolled out of view via `[data-offscreen="true"]`.
- **Empty Search State**: `rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-3` showing a `40×40` Phosphor `HouseLine` icon container, clear summary (`"No properties match those filters."`), and high-contrast mint `"Clear Search Filters"` button.
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` displaying concrete error text (`"Listing feed unavailable (503). Showing cached neighborhood prices."`) and a crisp outline `"Retry"` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--radius)] bg-[var(--es-navy-hero)] text-[var(--es-hero-foreground)] border border-[var(--border)] px-4 py-3 text-xs font-medium shadow-[var(--es-shadow-card)] flex items-center gap-2.5`.
- **Status Dot & Action**: `h-2 w-2 rounded-full` tinted `var(--primary)` (saved/copied), `var(--es-coral)` (bookmarked), `var(--warning)` (price update), or `var(--destructive)` (error), auto-dismissing after `2.8s` (pausing on hover/focus) with an accessible `X` close button (`aria-label="Dismiss notification"`).

# APP_PATTERNS.md — Haven Full-Stack Hospitality Blueprints (v2.2.0)

**Purpose:** Production travel and hospitality applications span discovery landing pages, interactive stay grids, detailed booking views, host revenue consoles, settings that mutate live pricing views, partner docs, membership pricing, auth flows, creation wizards, 4-state resilience, and light editorial footers. Compose all **11 Haven screen recipes** using 100% semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--destructive)`) so Light and Dark modes work identically on the first pass.

---

## 1. Landing Page (Hero Pill Search + Category Ribbon + Curated Stay Grid)

- **Top Band**: `<StayMarketplaceShell />` hosting centered 3-tab product navigation (`Homes`, `Retreats` with `NEW` badge, `Local Guides` with `NEW` badge), `<PillSearchBar />` inside `searchSlot`, horizontal category ribbon (`All Stays`, `Coastal`, `Timber Cabins`, `Design Homes`, `Wellness Retreats`, `Hillside Estates`), and the `"Display total with taxes"` toggle pill.
- **Editorial Lead**: Modest `24px`–`28px` sentence-case H1 (`"Stays designed for unhurried weekends"`) tucked cleanly below the category ribbon so photography carries immediate fold weight.
- **Stay Grid**: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6` rendering `<StayListingCard />` wrapped in `<ScrollReveal delayMs={(idx % 4) * 50}>`.
- **Mid-Page Deep Dusk Spotlight Band**: Polarity-flipped `rounded-[var(--radius-lg)] bg-[var(--hv-dusk)] text-[var(--hv-dusk-foreground)] p-6 sm:p-8` featuring a 2-column Host Onboarding or Seasonal Retreat editorial highlight with a coral-rose primary CTA or crisp white pill CTA.

---

## 2. AppShell & Host Workspace (`templates/StayMarketplaceShell.tsx`)

- **Universal Skip Link**: First focusable child in root container:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`
- **Sticky Header (`h-16`)**: `border-b border-[var(--hv-hairline-soft)] bg-[var(--topbar-bg)] backdrop-blur-md`. Active product tab renders a `2px` underline rule in `var(--foreground)` with `aria-current="page"`.
- **Host Console Workspace Variant**: Pairs `<StayMarketplaceShell />` with a 4-card KPI telemetry strip (`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`) showing **Occupancy Rate (`84%`)**, **Average Nightly Rate (`$274`)**, **30-Day Payout (`$9,420`)**, and **Guest Rating (`4.94`)**, each pairing `font-mono tabular-nums` values with `<StatusBadge />` and `<Sparkline />`.
- **Accessible Mobile Drawer**: Opens via `SlidersHorizontal` button below `md:`, sets `role="dialog" aria-modal="true" aria-label="Mobile marketplace navigation"`, closes on `Escape` (`e.stopPropagation()`), and restores focus to the menu toggle button.

---

## 3. List / Activity + Search, Filter & `⌘K` Palette (`PillSearchBar.tsx`, `CommandPalette.tsx`)

- **Discovery Filter Flow**: `<PillSearchBar />` filters stays by destination (`Where`), date length (`When`: `2n`, `4n`, `7n`, `3n`), and guest capacity (`Who`: `1–12 guests`), synchronized with the active category tab and `"Display total with taxes"` switch.
- **Reservation Activity Table (Host View)**:
  - Container: `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--hv-shadow-card)]`.
  - Toolbar: Status filter pills (`All`, `Confirmed`, `Check-in Today`, `Pending`, `Cancelled`) + search input (`h-9 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 text-xs`).
  - Columns: Guest & Stay (`text-sm font-medium`), Dates & Nights (`font-mono tabular-nums`), Payout (`font-mono font-semibold tabular-nums text-right`), and `<StatusBadge tone="success" | "warning" | "error" | "favorite" />`.
- **Command Palette (`⌘K`)**: Global `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` opens `<CommandPalette />` across `Destinations`, `Collections`, `Saved`, and `Host Tools` with `↑`/`↓`/`Enter`/`Esc` keyboard navigation.

---

## 4. Stay Detail View (Photo Mosaic + 64px Trust Rating + Sticky Reservation Rail)

- **Container**: Centered `max-w-[1080px]` layout for clean editorial proportions.
- **Title & Toolbar**: `22px`–`26px` sentence-case H1 (`"Arbor Ridge Cedar Glass Pavilion"`) paired with ink star rating (`★ 4.94 · 186 reviews`), `"Copy link"`, and `"Save"` coral heart buttons.
- **5-Photo Mosaic**: `grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 overflow-hidden rounded-[var(--radius)]` with a `2×2` primary hero frame on the left and 4 secondary frames on the right (`aspect-[4/3]`).
- **Two-Column Split (`lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-10`)**:
  - **Left Column**: Host summary bar, hairline-divided key highlights (Self check-in, Dedicated workspace, Free cancellation window), narrative description (`text-[var(--hv-body-secondary)] leading-relaxed`), 2-column amenity rows with `@phosphor-icons/react` icons, **Peak Trust 64px Rating Display** (`4.94` flanked by laurel marks + 6 sub-score progress bars), and 2-column guest review cards.
  - **Right Sticky Reservation Rail**: `sticky top-24 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--hv-shadow-card)]` showing live nightly rate, check-in/check-out date grid, guest stepper, full-width `h-12` coral `Reserve` button (`hv-btn-primary`), and itemized fee breakdown (`$248 × 3 nights`, `$65 cleaning fee`, `$97 local hospitality taxes`, bold `$906 total`). Collapses to a compact sticky bottom booking bar on mobile (`< 768px`).

---

## 5. Settings Affecting Target Screens & Danger Zone

- **2-Column Settings Layout**: Left section rail (`w-56 shrink-0`, active link `rounded-[var(--radius-btn)] bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold border-l-2 border-[var(--primary)]`) + stacked `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6` cards (`Pricing & Currency`, `Saved Search Defaults`, `Host Payout Preferences`, `Notifications`).
- **Observable Cross-Screen Propagation**:
  - Toggling **"Always display total with taxes"** in Settings immediately updates the header switch in `<StayMarketplaceShell />`, every `<StayListingCard />` price line, and the Stay Detail reservation rail.
  - Updating **Display Currency (`USD` / `EUR` / `GBP`)** or **Default Guest Count (`2` → `4`)** updates the header globe badge, `<PillSearchBar />` default `Who` segment, and filtered grid results.
  - Switching **Theme (`Light` / `Dark`)** toggles `data-theme` cleanly across every surface.
- **Danger Zone Card**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring typed confirmation (`"ARCHIVE LISTING"`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 6. Docs & Host Channel API Reference (`/docs`)

- **3-Column Documentation Layout**: Sticky left guide tree (`Getting Started`, `Availability Webhooks`, `Seasonal Pricing Rules`, `Tax Remittance`, `Calendar Sync`), readable `max-w-[700px]` prose center (`Plus Jakarta Sans` `15px`/`1.6` with `var(--hv-body-secondary)`), and right `On this page` anchor rail.
- **Code Blocks & Endpoint Pills**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]` with `JetBrains Mono` syntax, HTTP method `<StatusBadge />` pills (`GET`, `POST`), copy-snippet button (`Copy` → `Check`), and live response schema tables in `tabular-nums`.

---

## 7. Pricing (Host Plans & Concierge Tiers)

- **3-Column Tier Grid (`grid-cols-1 md:grid-cols-3 gap-6`)**:
  - **Independent Host (Standard)**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6` — `3%` host service fee, instant calendar sync, transparent tax invoicing.
  - **Collection Host (Featured Dusk Polarity Flip)**: `rounded-[var(--radius)] bg-[var(--hv-dusk)] text-[var(--hv-dusk-foreground)] p-6 shadow-[var(--hv-shadow-float)]` — highlighted badge, dynamic seasonal rate suggestions, dedicated concierge support, and full-width coral primary CTA (`hv-btn-primary`).
  - **Boutique Hospitality Group**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6` — multi-property portfolio console, custom channel API, and SLA reporting.
- **Billing Toggle**: Monthly / Annual pill switcher (`role="switch"` or `aria-pressed` pill tabs) with `font-mono tabular-nums` fee comparisons.

---

## 8. Authentication Screens (`/login`, `/signup`)

- **Split Hospitality Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Editorial Dusk Showcase**: `bg-[var(--hv-dusk)] text-[var(--hv-dusk-foreground)] p-8 lg:p-12 flex flex-col justify-between` with the `Haven` compass mark, verified local hospitality interior photo (`/generated/haven-hero-stay.webp`), calm tagline (`"Belong wherever the weekend takes you"`), and aggregate trust card (`"4.94 avg stay rating across 1,420 verified homes"`).
  - **Right Auth Card**: Centered `max-w-sm w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--hv-shadow-card)]` containing role switch (`Traveler` / `Host`), simulated demo disclosure pill when demo mode is active (`"Demo session — credentials stay local"`), validated email (`guest@example.com`) + password fields (`h-12 rounded-[var(--radius-btn)]`), and full-width coral `Continue` CTA (`hv-btn-primary`).

---

## 9. Create / Edit Stay Listing & Pricing Form

- **Multi-Section Form Frame**: Centered `max-w-2xl` stepped or sectioned cards (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6 space-y-5`):
  1. **Basics**: Stay title, destination region, category pill group (`Coastal`, `Timber Cabin`, `Design Home`, `Wellness Retreat`), guest & bed steppers (`Minus` / `Plus`).
  2. **Pricing & Tax Transparency**: Nightly base rate (`$248`), weekend multiplier, cleaning fee (`$65`), local tax percentage (`12%`), and a live side-by-side preview of `<StayListingCard />` showing both before-tax and total-with-taxes math.
  3. **House Rules & Check-in**: Flexible toggle switches (`role="switch"`) for `Instant Book`, `Self check-in keypad`, and `Dedicated workspace`.
- **Validation**: Invalid inputs apply `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"`, `aria-describedby`, and `role="alert"` helper copy (`"Enter a nightly rate between $35 and $12,000."`).

---

## 10. Loading Skeletons, Empty States, Error Banners & Toasts

- **Loading Stay Grid**: 4–8 skeleton cards mirroring `aspect-[4/3]` photo plates + 3 metadata bars using `.hv-shimmer-track` (`aria-busy="true"`). Attach `[data-offscreen="true"]` via `IntersectionObserver` to pause shimmer loops offscreen.
- **Empty Search State**: `rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center space-y-3` featuring a `44×44` circular `Compass` emblem, clear headline (`"No stays match your dates and filters."`), and coral `"Reset search filters"` CTA (`hv-btn-primary`).
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` showing actionable copy (`"Live availability feed timed out (503). Showing last verified rates."`) and an outlined `"Retry"` button.
- **Toast Notification (`role="status" aria-live="polite"`)**: Fixed bottom-right (`bottom-5 right-5 z-50`) dusk pill card (`rounded-[var(--radius)] bg-[var(--hv-dusk)] text-[var(--hv-dusk-foreground)] px-4 py-3 text-xs font-medium shadow-[var(--hv-shadow-float)]`) with semantic status dot (`--primary`, `--success`, `--warning`, `--destructive`) and accessible dismiss button.

---

## 11. Light Editorial Marketplace Footer

- **Surface**: Matches the light canvas (`bg-[var(--surface)] border-t border-[var(--hv-hairline-soft)]` or `bg-[var(--background)] border-t border-[var(--hv-hairline-soft)]`) — never heavy jarring black slabs unless intentionally building a dark-mode view.
- **Top Inspiration Grid**: Destination link tabs (`Coastal`, `Mountains`, `Design`, `Retreats`) over a 6-column desktop (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4`) grid where each cell pairs city/region title (`text-sm font-semibold text-[var(--foreground)]`) with stay type sub-label (`text-xs text-[var(--muted-foreground)]`, e.g., `"Northstar Coast / Ocean cottages"`).
- **3-Column Navigation Links**: `Support`, `Hosting`, and `Haven` columns (`py-10 gap-8 grid-cols-1 md:grid-cols-3`) separated by `1px solid var(--hv-hairline-soft)`.
- **Legal & Locale Band**: Bottom flex row displaying copyright (`"© 2026 Haven Stays · example.com"`), Privacy / Terms / Sitemap links, and interactive `Globe` language + currency selectors (`English (US) · $ USD`) in `text-xs text-[var(--muted-foreground)]`.

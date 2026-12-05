# APP_PATTERNS.md — Workgrid — Multi-Status OS (11-Screen Architecture, v2.2.0)

Every screen in a **Workgrid — Multi-Status OS** application shares one unified operational scenario: **Northstar Product Ops** coordinating their **Q4 Platform Launch & Enterprise Intake** across interactive multi-status tables, Kanban columns, team update threads, and live budget/progress rollups.

---

## §1. Landing & Multi-View Hero Workbench
- **Navigation**: Clean white sticky header (`#ffffff`, `1px solid var(--border)`), Workgrid indigo mark + wordmark, 6 screen links (`Home`, `Boards`, `Updates`, `Pricing`, `Settings`, `Docs`), `⌘K` palette button, Light/Dark theme switcher, and one electric-indigo `Open Boards` CTA. Responsive `@container (max-width: 1160px)` 2-row or menu layout ensuring `0px` overlap across `390px–1440px`.
- **Hero Section**: Asymmetric 2-column grid (`1fr 1.12fr`). Left column: eyebrow chip (`MULTI-STATUS WORK OS v2.2`), bold `Plus Jakarta Sans` H1, concise copy, primary electric-indigo CTA (`Launch Live Board`), secondary mist-outlined CTA (`Read Team Updates`), and 3-metric tabular summary (`94% on-time sprint`, `4 live status bands`, `$148,500 tracked budget`). Right column: **Interactive Multi-View Sprint Stage** allowing visitors to toggle `Table / Kanban / Rollup`, click any status cell (`Working -> Stuck -> Done -> Review`) live, and watch the stacked multi-color progress bar recalculate instantaneously.
- **View Archetype Strip**: 3 mist-surface capability cards explaining `Relational Tables`, `Instant Status Triage`, and `Automated Rollup Summaries`.

## §2. Workspace — Relational Multi-Status Boards (`Boards`)
- **View Switcher Toolbar (`ViewSwitcherToolbar`)**: Switch live between `Main Table`, `Status Kanban`, and `Timeline`, filter rows by search query or status pill, and display active count (`tabular-nums`).
- **Grouped Relational Grid (`MultiStatusDataGrid`)**: Two collapsible/scannable workstream groups (`Q4 Platform Launch` with indigo left rail; `Customer Onboarding` with emerald left rail). Clicking any status pill cycles `Working -> Stuck -> Done -> Review` live with `.wg-pill-flip`, dynamically recalculating each group's stacked progress bar and top KPI totals!
- **Inline Add Item**: Bottom form row (`Add item title`, owner/group selector, `Add` electric-indigo button) inserting a new live record with `.wg-row-insert` animation and full validation.

## §3. Activity / List — Team Updates Feed (`Updates`)
- **Filter Controls**: Instant search across update message, author, or item ID; custom keyboard Select filtering by workstream group (`All groups`, `Q4 Platform Launch`, `Customer Onboarding`, `Security & Compliance`); live result counter; and `Reset filters` button.
- **Update Feed & Detail Trigger**: Chronological white cards on soft mist frame displaying author initials avatar (respecting `Show owner avatars` setting!), workstream tag, linked item status badge, timestamp, and `Open Item Drawer` action.

## §4. Detail — Item Updates & Sub-Items Drawer
- **Slide-Over / Inline Inspector**: Opens from any row in `Boards` or update card in `Updates`. Shows Item ID (`.wg-mono`), editable/clickable Status pill, Owner, Due Date, Allocated Budget (`.toLocaleString("en-US")`), Sub-item checklist with live completion count, recent status change trail, and a quick `Post Update` composer appending directly to the `Updates` feed.

## §5. Settings — Board Density, Avatars & Default Filters
- **Target-Screen Scoped Preferences** (with draft controls, explicit `Save Settings` confirmation banner, and `Restore Defaults`):
  - **Boards & Updates Display**: Toggle `Show owner avatars` (immediately shows/hides initials badges in `Boards` owner column and `Updates` cards).
  - **Table Density**: Toggle `Compact row height` (tightens vertical row padding in `Boards` for high-density spreadsheet triage).
  - **Default Status Filter**: Custom keyboard Select (`All`, `Working`, `Stuck`, `Done`, `Review`) applied as the initial status filter on `Boards`.
  - **Theme Polarity**: Switch between Crisp White Light and Deep Navy Dark mode.

## §6. Docs / Help — Schema API & Pack Quickstart
- **Developer & Admin Reference**: CLI/registry install commands (`npx uikits-md@latest add workgrid`, `npx shadcn@latest add https://uikits.tech/r/workgrid.json`), copy buttons with clipboard error handling, status color token swatch table (showing Light + Dark pairs and WCAG contrast), and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## §7. Pricing — Seat & Automation Tiers
- **Billing Switch**: Monthly / Annual (`Save 20%`) updating per-seat prices live (`.toLocaleString("en-US")`).
- **3-Column Tier Grid**: `Standard` (white hairline card), `Pro Work OS` (featured indigo-bordered elevated card with electric-indigo CTA), and `Enterprise` (deep navy contrast card `#1b1f3b` with white copy).

## §8. Auth — Workspace Sign-In & SSO
- **Centered Crisp White Card on Mist Ground**: Bound `<label>` inputs, email/workspace validation (`ops@northstar.example.com`), inline `role="alert"` error message, explicit simulated-preview notice, and focus-visible indigo ring.

## §9. Create / Edit Form — Inline & Modal Board Item Form
- **Structured Input Bar**: Validates non-empty item title, allows selecting workstream group and initial status via custom Select, appends item with `.wg-row-insert`, clears input, and announces creation via `aria-live="polite"`.

## §10. Empty, Loading & Error States
- **Loading**: `.wg-skeleton` mist shimmer rows mirroring exact column widths.
- **Error**: Rose-bordered inline banner (`Sync conflict detected — retry board fetch`) with one-click retry action.
- **Empty**: Centered white panel with Phosphor icon, concise explanation, and `Reset filters` button.

## §11. Footer
- **Deep Navy Contrast Band (`#1b1f3b` in Light, `#0b0d16` in Dark)**: Workgrid brand lockup + `v2.2.0` tag, links across all 6 screens, pack links, sample-data disclosure, and `Back to top` button.

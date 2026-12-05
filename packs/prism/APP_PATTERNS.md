# APP_PATTERNS.md — Prism — Product Analytics 11 Screen Blueprints (v2.2.0)

Every screen recipe below connects around one coherent sample analytics workflow (**Northstar Cloud** diagnosing onboarding conversion drop-off, tracking weekly retention cohorts, configuring telemetry retention settings, and validating SDK event schemas). All surfaces consume CSS custom properties from `tokens.css`.

---

## 1. Marketing Landing Page
- **Structure**: `max-w-[1200px]` centered `.pr-sheet-frame` over `--background` (`#fbfbfd` / `#0e0e16`) with sticky `56px` hairline header (`--topbar-bg`), hero display band over subtle `.pr-prism-backdrop`, live interactive `<ConversionFunnelChart />` instrument tray, 4-up hairline-ruled capability grid (zero drop shadows), deep indigo `--pr-chapter-bg` (`#16132c`) SQL & benchmark chapter, 3-tier pricing summary, and structured footer.
- **Hierarchy**: One `48px` `Space Grotesk` (`500`, `-0.025em`) H1, one primary `--primary` CTA (`"Open Live Sandbox"`), one quiet secondary `--secondary` CTA (`"Read Event Spec"`).
- **Motion**: Above-the-fold hero renders immediately (`opacity: 1`); below-fold chapters wrap in `<ScrollReveal />`; funnel bars sweep on mount via `.pr-funnel-bar`.

## 2. Analytics Studio Workspace (`AnalyticsStudioShell.tsx`)
- **Structure**: Full-height workspace (`max-w-[1440px]` inner content) with persistent `56px` sticky topbar (`--topbar-bg` + `border-b var(--border)`), compact left collapsible sidebar rail (`224px` desktop, collapsible drawer on mobile `< 768px`), top segment filter chip bar (`All Events`, `Web`, `Mobile`, `Enterprise`, date window `7d / 30d / 90d`), 4-up `.pr-metric-card` KPI strip with inline `<Sparkline />`, and main analytical canvas hosting `<ConversionFunnelChart />` + `<RetentionCohortMatrix />`.
- **Interactive Controls**: `⌘K` command trigger opens `<CommandPalette />`; theme switcher toggles `[data-theme="light"]` / `[data-theme="dark"]`; sidebar collapse preserves active report state.

## 3. Live Event Stream / Activity List + Search & Filter
- **Structure**: Toolbar with live streaming status indicator (`.pr-live-dot` inside an offscreen-aware container + Pause/Resume button), search input filtering by `event_name` or `user_id`, segment filter chips (`.pr-filter-chip.pr-chip-snap`), and hairline-ruled event table inside a `--card`.
- **Row Anatomy**: ISO UTC timestamp (`JetBrains Mono`, `.pr-tabular`), monospace event chip (`checkout_started`, `workspace_created`), distinct account (`northstar-0412`), latency (`42ms` right-aligned), and `<StatusBadge />` (`Valid` / `Schema Drift` / `Dropped`).
- **Motion**: New rows prepend with `.pr-event-flash` (`260ms var(--ease-snap)`), rate-limited to one visual batch per `600ms`.

## 4. Funnel Step & Event Detail View
- **Structure**: Split master-detail drawer or dedicated route (`64%` analytical breakdown / `36%` property inspector) triggered by selecting any funnel step, cohort cell, or event row.
- **Content**: Step-to-step conversion summary, median time-to-convert (`JetBrains Mono`), top drop-off error reasons colored in `--pr-coral-ink`, JSON payload inspector over `--pr-chapter-bg`, and one-click `"Create Cohort from Drop-Off"` action.
- **Keyboard**: Pressing `Escape` closes the detail drawer (`e.stopPropagation()`) and restores focus to the triggering funnel bar or table row.

## 5. Workspace Settings (Affecting Target Screens)
- **Structure**: Left category anchor nav (`Project`, `Attribution & Windows`, `Data Retention`, `API Keys`, `Alerts`) + right hairline-ruled form cards (`max-w-[760px]`).
- **Observable Cross-Screen Effects**:
  - Changing **Default Conversion Window** (`7 days` / `14 days` / `30 days`) immediately recalculates funnel completion rates and updates the window pill on the Funnel Explorer.
  - Changing **Cohort Granularity** (`Daily` / `Weekly` / `Monthly`) updates column headers (`D0..D6` vs `W0..W6`) in `<RetentionCohortMatrix />`.
  - Toggling **Strict Schema Validation** flags unmapped event properties with `<StatusBadge tone="warning" />` in the Live Event Stream.
- **Feedback**: Inline `"Saved — workspace views updated"` confirmation banner with `aria-live="polite"`.

## 6. Developer Docs & SQL / SDK Workbench
- **Structure**: Three-column layout (`240px` sticky section nav + `720px` reading sheet on `--surface` + `200px` right on-page TOC).
- **Content**: Multi-tab SDK install block (`TypeScript`, `Python`, `SQL`, `cURL`) inside deep indigo `--pr-chapter-bg` (`#16132c`) with `role="tablist"` / `role="tab"`, copy button announcing `"Snippet copied"` in a live region, property schema table with `required` / `optional` chips, and semantic tip/warning callouts using `--accent-wash` and `--warning-wash`.

## 7. Pricing & Event Volume Estimator
- **Structure**: Hairline-ruled 3-tier comparison cards (`Starter`, `Growth`, `Enterprise`) over subtle `.pr-prism-backdrop`, paired with an interactive monthly tracked-events range slider (`100K` → `50M+`) that dynamically computes tabular monthly pricing in `JetBrains Mono`.
- **Visual Anchor**: The recommended `Growth` plan sits inside a `1px solid var(--primary)` highlighted card with `--accent-wash` badge; `Enterprise` uses deep indigo `--pr-chapter-bg` contrast with high-contrast `--pr-chapter-ink` copy and SLA checklist.

## 8. Authentication & Workspace Sign-In
- **Structure**: Centered `420px` `--card` framed on the hairline-ruled `--background` grid with top Prism mark, workspace email input (`40px` height, `--radius-btn`), password/SSO toggle, and single electric violet `--primary` submit CTA.
- **Validation**: Inline field-level error messages in `--destructive` with `Warning` icon and `aria-describedby` linking—never browser-default alert boxes.

## 9. Create / Edit Funnel & Experiment Form
- **Structure**: Two-column builder (`55%` step & filter definition form / `45%` live preview `<ConversionFunnelChart />` updating on every step edit).
- **Controls**: Ordered event step rows (`Step 1: signup_completed`, `Step 2: project_connected`, `Step 3: first_query_run`), inline property filter chips (`plan = growth`), attribution window select, keyboard reorder buttons (`Move Up` / `Move Down`), and explicit Cancel / Save Funnel actions with dirty-state guard.

## 10. Empty, Loading, Error & Guardrail States
- **Loading Skeleton**: Hairline-bordered `--card` placeholders matching exact funnel bar and cohort grid dimensions (`aspect` / height locked to prevent CLS), with calm reduced-motion-safe fill pulses.
- **Empty State**: Centered `Funnel` or `ChartBar` icon inside a `40px` `--accent-wash` container, clear analytical title (`"No events matched this window"`), specific cause, and primary recovery button (`"Reset Filters"` or `"Send Test Event"`).
- **Error State**: Crisp `--destructive-border` panel on `--destructive-wash` showing HTTP/query error code in `JetBrains Mono`, plain-English explanation, and `"Retry Query"` action.
- **Underpowered Experiment Guardrail**: `--warning-wash` banner noting remaining sample size required before concluding significance.

## 11. Structured Footer
- **Structure**: Full-width hairline top rule (`border-t border-[var(--border)]`) over `--app-bg` (or rounded `--pr-chapter-bg` dark closing band on marketing pages), 5-column link grid (`Product`, `Analytics`, `Developers`, `Governance`, `Company`), uppercase `11px` mono column headers, workspace status pill (`All Ingestion Pipelines Operational` with `--success` dot), and RFC 2606 contact/legal row (`analytics@northstar.example.com`).

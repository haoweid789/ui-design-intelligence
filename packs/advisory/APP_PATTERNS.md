# Advisory — Consulting Hub — Application Screen Blueprints (v2.2.0)

Every blueprint enforces strict `0px` corners, alternating `#ffffff` / `#f5f5f3` bands, institutional `#111315` charcoal top chrome, `Cormorant Garamond` weight-300 display headlines, and verifiable `@phosphor-icons/react` iconography.

## 1. Landing & Flagship Hero Card Blueprint
- **Top Chrome**: Full-width charcoal `#111315` navigation bar with left square emblem + `Advisory Partners` wordmark, 6 primary routes (`Home`, `Briefings`, `Research`, `Engagements`, `Settings`, `Docs`), `⌘K` search button, and Light/Dark theme switch. Zero overlapping controls across `390px–1280px` via clean 2-row reflow below `1160px`.
- **Flagship Architectural Hero**: Locked `16:9` / `min-height: 460px` container embedding `/images/hero-boardroom.webp` (`fetchPriority="high"`, `object-fit: cover`) beneath `var(--av-scrim)`. Left 62% carries uppercase mono eyebrow (`Q4 2026 EXECUTIVE BRIEFING`), animated 2px teal rule (`.av-rule-accent`), weight-300 `Cormorant Garamond` headline (`Capital Allocation & Structural Productivity Outlook`), concise abstract, one deep-teal CTA (`Open Sector Briefings`), and one sharp outlined button (`Browse Research Archive`).
- **Global Macro KPI Strip**: 4 hairline-divided cells right below the hero (`Global Capex`, `EBITDA Margin Shift`, `Supply Reallocation`, `Boardroom Confidence`) with `JetBrains Mono` `tabular-nums`, basis-point deltas, currency formatting synced with Settings (`USD` / `EUR`), and optional footnote indices (`[01]`–`[04]`).
- **Editorial Proof & FAQ**: 3-column featured research rail on `#f5f5f3` stone, design palette swatch list with copy feedback, FAQ accordion, and final install CTA.

## 2. Workspace — Sector Forecast Workbench (`Briefings`)
- **Sector Switcher Rail**: Sharp `0px` horizontal tab bar (`Energy`, `Banking`, `Logistics`, `Healthcare`) with a 2px bottom teal active bar.
- **Scenario & Horizon Controls**: Toggle forecast horizon (`FY2026`, `FY2028`) and macro stress scenario (`Base Case`, `Accelerated Capex`, `Tight Credit`) recalculating all regional margin bars, total capital pool (in USD or EUR per Settings), and partner takeaways live.
- **Regional Margin Matrix**: 4-region horizontal bar chart (North America, Europe, Asia-Pacific, Latin America) displaying baseline vs. projected EBITDA margins with `tabular-nums` right-aligned labels and zero overlapping text.
- **Methodology Footnote Bar**: Dynamically appears/hides based on the Settings `Show footnote indices` preference.

## 3. Activity & Research Archive (`Research`)
- **Filter Toolbar**: Sharp search input matching ID, title, practice, or partner name; custom keyboard `AdvisorySelect` Practice filter (`All Practices`, `Energy & Transition`, `Banking & Capital`, `Global Logistics`, `Healthcare Systems`, `Macro Strategy`) seeded from Settings' `Default practice filter`; Saved-only filter toggle; live match count.
- **Publication List / Grid**: 0px sharp rows/cards displaying practice eyebrow, ID (`ADV-2026-041`), title, lead partner, reading time, citation count, bookmark button, and `<StatusBadge />`.
- **Empty State**: Clean hairline well explaining zero matches with one `Reset filters` button restoring defaults immediately.

## 4. Detail — Formal Abstract & Findings Drawer
- **Trigger & Animation**: Clicking any research card or Home insight opens a formal right-edge slide-over drawer (`.av-drawer-enter`) with `role="dialog" aria-modal="true"`.
- **Contents**: Full executive abstract, 3 numbered boardroom takeaways, empirical data table, partner attribution, footnote methodology notes (when enabled), Save/Bookmark toggle, and a `Inspect sector forecast` button navigating directly to that practice in `Briefings`.
- **Dismissal**: Close button, backdrop click, or `Escape` restores focus to the triggering publication card while preserving search/filter state.

## 5. Settings Panel (Live Propagation)
- **Target-Screen Grouping**:
  1. *Briefings & Engagements*: Display Currency (`USD ($)` vs `EUR (€)`) — converts every capital allocation metric, KPI figure, and engagement retainer across `Home`, `Briefings`, and `Engagements`.
  2. *Briefings & Research*: Show Footnote Indices (`[01]`, `[02]` superscripts and methodology footer bar) — immediately toggles across `Home`, `Briefings`, and `Research`.
  3. *Research Archive*: Default Practice Filter (`AdvisorySelect`) — updates the active default practice filter in `Research`.
  4. *Global Shell*: Surface Theme (`Editorial Light` vs `Dark Charcoal`).
- **Draft & Save Lifecycle**: Explicit draft buffer, `Save preferences` primary button (persisting for the active preview session and showing a verified live status banner), and `Restore defaults` button.

## 6. Documentation & Methodology Reference (`Docs`)
- **Quickstart**: Copyable CLI (`npx uikits-md@latest add advisory --platform all --out .`) and registry commands with real `navigator.clipboard` copy confirmation AND an inline error banner if clipboard permissions fail.
- **27-File Reference**: Concise inventory of tokens, specs, and templates linking directly back to the skill pack viewer.

## 7. Pricing — Client Engagement Models (`Engagements`)
- **3 Sharp Tiers**: `Diagnostic Sprint` (light card), `Boardroom Retainer` (polarity-flipped charcoal `#111315` featured tier with `#2dd4bf` teal accent rule), and `Global Transformation Mandate` (light card).
- **Interactive Scope Estimator**: Adjust practice workstreams (`1–4`) and quarterly board workshops (`1–6`) to calculate estimated quarterly investment live in the selected currency (`USD` / `EUR`), formatted with `.toLocaleString("en-US")`.

## 8. Authentication — Client Partner Portal (`Auth`)
- **Split Architectural Layout**: Left panel displays verified architectural photography (`/images/hero-boardroom.webp`) with charcoal scrim and mandate confidentiality notice; right panel displays a sharp `0px` sign-in form with corporate email validation (`@example.com`), SSO passkey action, inline validation alerts, and simulated-session disclaimer.

## 9. Create / Request Briefing Form
- **Structured Intake**: Practice selector, target region, board meeting date, briefing scope textarea, client validation with accessible `aria-invalid` / `aria-describedby` messages, Submit confirmation banner, and Cancel restoration.

## 10. Loading, Empty & Error States
- **Loading**: Sharp `0px` hairline skeleton rows without pulsing neon shimmer.
- **Empty**: Explicit filter summary + single `Reset filters` action.
- **Error / Retry**: High-contrast `--destructive` 2px left-border callout with actionable `Retry` control.

## 11. Institutional Charcoal Footer
- **Consistent Anchor**: Shared across all 6 screens on `#111315` charcoal ground: wordmark + version badge, 6-screen navigation links, standard internal documentation & resource links (`/docs`, `/settings`), RFC 2606 contact (`briefings@advisory-partners.example.com`), and `Back to top` button.

# Ratewise — Finance Compare Application Patterns (`APP_PATTERNS.md`)

All 11 full-stack screens below share one unified personal-finance comparison workflow (**Ratewise Compare**), consistent neutral institutions (`Arbor Direct`, `Northstar Vault`, `Kestrel Federal`, `Veridian Online`, `Helios Reserve`, `Crestline Mutual`, `Bramwell Trust`, `Vesper Bank`), and live Settings propagation.

---

## §1. Landing & Spruce Editorial Hero Rate Selector
- **Navigation**: Pure-white sticky header (`64px`) collapsing cleanly at drawer widths (`<= 1160px`) into a 2-row flex layout (`height: auto`, Row 1 = Brand + Utilities, Row 2 = full-width scrollable nav) and compact mobile menu at `<= 640px`.
- **Hero Band**: Deep spruce gradient banner (`#074730` → `#0c6b48`) with pale-lime editorial trust badges (`Updated daily · Verified APY feeds`), bold white `Space Grotesk` headline, and a crisp white layered-hairline **Interactive Rate Selector & APY Telemetry Hero Card** (category switcher for High-Yield Savings, 12-Mo CD, 30-Yr Mortgage, Cash-Back; deposit/loan slider; SVG benchmark telemetry with labeled coordinate grid and opaque `rx="4"` pill badges).
- **Below Fold**: Mint-wash `#eef6f2` top category cards, pale-lime `#e8f8c2` expert-tip panel containing a dark forest `#074730` multiplier stat block, and editorial methodology summary.

## §2. Workspace — Interactive Side-by-Side Comparison Matrix
- **Calculator Control Strip**: Deposit amount slider (`$5,000`–`$250,000`, seeded by Settings `Default deposit`), term slider (`6`–`60` months), product category tabs (`Savings APY`, `CDs`, `Mortgage APR`, `Rewards`), and sort selector (`Highest Net Return`, `Lowest Minimum`, `Editor Rating`) via custom keyboard `<RatewiseSelect />`.
- **Comparison Matrix**: Hairline-separated institution rows recalculating projected compound earnings live, displaying editorial star rating, Top Pick mint ribbon, optional **Effective APR/APY Breakdown** row (fee-adjusted yield + compounding cadence, controlled by Settings), and Compare-Pin checkboxes.
- **Pinned Side-by-Side Tray**: Pinning 2–3 institutions reveals a crisp comparison tray juxtaposing headline rate, minimum balance, monthly fee, and projected net earnings.

## §3. List / Activity — Financial Rate Guides & Briefs
- **Filter Toolbar**: Instant search input (matches title, topic, summary, or analyst), custom keyboard `<RatewiseSelect />` topic filter (`All`, `Savings`, `Mortgages`, `Credit`, `CDs`), result counter, and empty state with `Reset Filters` button.
- **Guide Cards**: Hairline-ruled editorial list rows showing topic tag, updated timestamp, read time, headline takeaway stat, and `Open brief & calculator` action.

## §4. Detail — Rate Brief & Embedded Break-Even Calculator Drawer
- **Trigger**: Clicking any brief opens a slide-over `.rw-mint-fade` drawer (`role="dialog" aria-modal="true"`) with `Escape` close & trigger focus restoration.
- **Contents**: Analyst byline, verification timestamp, structured takeaway bullets, and a live interactive mini-calculator (e.g., High-Yield vs National Average extra earnings or Refinance Monthly Savings break-even calculator) using tabular `.rw-mono` outputs.

## §5. Settings — Live Comparison Preferences
- **Target-Screen Grouping**:
  1. **Comparison Matrix**: `Show effective APR breakdown` toggle showing/hiding fee-adjusted yield & compounding rows across Home Hero Selector & Compare Matrix; `Default deposit amount` (`$10,000`, `$50,000`, `$100,000` via `<RatewiseSelect />`) seeding Home & Compare sliders.
  2. **Guides & Appearance**: `Default Guides topic filter` (`All`, `Savings`, `Mortgages`, `Credit`, `CDs` via `<RatewiseSelect />`) pre-filtering Guides; `Theme mode` (`Editorial Light` / `Spruce Dark`) switching `data-theme`.
- **Lifecycle**: Draft state with `Save Settings` primary 4px spruce button, confirmation status banner, and `Reset Defaults` outline button.

## §6. Docs — Quickstart, Tokens & Kit Manifest
- **Install & Copy**: CLI (`npx uikits-md@latest add ratewise`), registry (`https://uikits.tech/r/ratewise.json`), and lint check copy blocks with clipboard error fallback notice.
- **Dual-Mode Palette & Links**: Verified contrast table, 27-file inventory, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## §7. Pricing — Partner Disclosure & Data Subscriptions
- **Tiers**: `Consumer Portal ($0 Free Forever)`, `Ratewise Plus ($9/mo)` (custom rate-drop alerts & multi-account yield tracking), and `Institutional Rate Feed ($299/mo)` (JSON APY/APR feed API).
- **Editorial Independence Disclosure**: Dedicated mint-wash transparency card detailing how editorial scores remain independent of partner referrals.

## §8. Auth — Rate-Alert Account Sign-In
- **Structure**: Clean `440px` hairline card on `#eef6f2` mint wash with email input, inline validation, simulated magic-link confirmation banner, and clear sandbox disclosure.

## §9. Create / Edit Form — Custom Rate-Drop Alert Builder
- **Validation**: Select product category (`<RatewiseSelect />`), target APY/APR threshold input with range checks, alert cadence toggle, and Save/Cancel controls returning focus cleanly.

## §10. Empty, Loading & Error States
- **Loading**: `.rw-skeleton` hairline rows matching comparison table heights (`CLS === 0`), paused offscreen.
- **Empty**: Clear explanation + single `Reset filters` 4px spruce button.
- **Error**: Crimson-bordered inline alert (`role="alert"`) with explicit `Retry rate feed` action.

## §11. Global Footer
- **Layout**: Soft mint-tinted (`#f6faf8`) 3-column footer (Brand + version + independent editorial disclaimer, Application Screens navigation, and standard internal documentation links `/docs/tokens`, `/docs/components`).

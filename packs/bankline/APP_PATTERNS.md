# Bankline — Application Screen Blueprints (v2.2.0)

All 11 core screens share one consistent consumer banking workflow: **a household customer (`Claire Bennett`, member ID `BK-40928`) reviewing checking/savings/card balances, modeling APY interest, sending an instant domestic transfer, auditing monthly statements, adjusting privacy/currency settings, and comparing account tiers**.

---

## §1. Landing & Institutional Hero (`Home`)

- **Top Utility & Persona Chrome**: Single clean white header with `Bankline` wordmark, persona tabs (`Personal | Business | Wealth`), primary screen navigation (`Home`, `Transfer`, `Statements`, `Account Tiers`, `Settings`, `Docs`), `⌘K` Quick Jump trigger, and Light/Dark theme switch.
- **Full-Bleed Trust-Blue Hero Band (`.bk-hero-band`)**: Two-column split pairing an airy `Inter 300` headline (`Banking built on clear balances and instant clarity`) + dual CTA pair (`.bk-btn-open` Forest Green `Open Premier Savings` + outlined white `Send a Transfer`) on the left, with the flagship **Interactive Account Balance & APY Estimator Hero Card** on the right.
- **Hero Centerpiece Card**: Crisp white card (`border-radius: 6px`, specular top rim, `isolation: isolate`) displaying Total Checking (`•••• 4812`), Premier Savings (`•••• 9104`, `4.35% APY`), and Platinum Rewards Card (`•••• 3319`), a privacy mask toggle, an interactive deposit slider (`$5,000`–`$150,000`) showing real-time annual interest earnings, and a precision SVG 6-month balance trajectory with opaque coordinate pills.
- **Account Quick-Access Strip & Ruled Disclosure**: 3-column summary strip (`Same-Day ACH`, `Zero Overdraft Surprises`, `Deposit Protection up to $250,000`) followed by a `.bk-disclosure` block.

---

## §2. Workspace — Instant Transfers & Spending Breakdown (`Transfer`)

- **Left Column — QuickTransferFormCard**: Source account selector (`Total Checking •••• 4812` or `Premier Savings •••• 9104`), verified recipient selector (`Northstar Property Trust`, `Clearwater Electric`, `Alder Childcare Cooperative`, `Internal Premier Savings`), underline-styled monetary input with live currency symbol (`$` or `£`), memo field, and real validation (rejects `<= 0`, rejects amount exceeding available balance, rejects over `$10,000` single-transfer cap).
- **Live Recalculation & Receipt Pop**: Submitting debits the source balance immediately across the entire portal, appends a new `Posted` transaction to `Statements`, and triggers a `.bk-transfer-pop` confirmation banner with a tabular reference code (`TRN-2026-8841`).
- **Right Column — Monthly Category Spend Bars & Daily Limit Meter**: Tabular spend bars across `Housing`, `Groceries`, `Utilities`, `Transit`, and `Savings Transfers` driven by `--chart-1..5`, plus a live daily transfer limit bar showing remaining headroom.

---

## §3. List / Activity — Searchable Statements Ledger (`Statements`)

- **Filter Toolbar**: Instant search input matching merchant name, reference ID, or memo + accessible custom dropdown (`BanklineSelect`) filtering by account (`All Accounts`, `Total Checking`, `Premier Savings`, `Rewards Card`) + clear result counter (`Showing 12 of 12 entries`).
- **Ledger Table**: High-contrast scannable rows with date, merchant/counterparty, account badge, `<StatusBadge />` (`Posted`, `Pending`, `Scheduled`, `Insured`), and right-aligned `.bk-mono` credit (`+$3,840.00` in forest green) or debit (`-$1,650.00`).
- **Empty State**: Styled empty state when filters yield zero records with a single `Reset Filters` button restoring defaults.

---

## §4. Detail — Slide-Over Statement Receipt Inspector

- Clicking any statement row opens a slide-over receipt drawer (`role="dialog" aria-modal="true"`) displaying merchant category code (MCC), settlement rail (`ACH Same-Day`, `Internal Ledger`, `Card Network`), masked account digits, authorization timestamp, running post-transaction balance, and `Download CSV Receipt` / `Report Discrepancy` actions.
- Pressing `Escape` closes the drawer cleanly and restores keyboard focus to the originating row button.

---

## §5. Settings — Privacy, Currency & Default Ledger Filters (`Settings`)

- Grouped explicitly by target screen with clear live-effect descriptions:
  1. **Account Privacy (`Home` & `Transfer`)**: `Mask account digits` toggle (`•••• 4812` vs `0041-8892-4812`) immediately updating every balance card, transfer dropdown, and statement receipt.
  2. **Display Currency (`Home`, `Transfer`, `Statements`)**: Switch between `USD ($)` and `GBP (£)` (applying a deterministic reference rate `0.79`) immediately updating all formatted balances, APY outputs, and ledger amounts.
  3. **Statements Default Filter (`Statements`)**: Select default account filter (`All Accounts`, `Total Checking`, `Premier Savings`, `Rewards Card`) applied automatically when opening Statements.
  4. **Appearance**: Light Institutional vs Dark Midnight theme mode.
- Includes explicit `Save Settings` confirmation toast + `Reset to Defaults` button, noting that preferences persist within the active preview session without transmitting personal data.

---

## §6. Documentation & Integration Hub (`Docs`)

- Quickstart CLI & registry install snippets with clipboard copy button and graceful clipboard error fallback banner.
- Token swatch list (color hex, WCAG contrast ratios, semantic role), typography scale preview, template inventory table, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## §7. Pricing / Account Tiers (`Account Tiers`)

- 3-column institutional tier comparison (`Everyday Checking`, `Premier Relationship` with `2px solid var(--primary)` featured rim, and `Private Household Reserve`) with monthly fee waiver criteria, APY rate badges, wire/ATM fee waivers, and Forest Green `.bk-btn-open` account-opening CTAs alongside a ruled `.bk-disclosure` rate schedule.

---

## §8. Authentication & Member Sign-In

- Compact white sign-in card sitting inside a trust-blue hero band or clean neutral surface: underline username and password inputs (`.bk-input-underline`), `Remember username` crisp 4px checkbox, Trust Blue `Sign in` CTA, inline validation state (`aria-invalid="true"` + rosy crimson underline), and clear notice when authentication is simulated in demo mode.

---

## §9. Create / Edit Form (Recurring Transfer & Payee Setup)

- Two-step verified form with explicit `<label>` associations, inline numeric validation, routing/account format hints, submit confirmation state, cancel/reset action, and immediate append into the live activity ledger.

---

## §10. Empty, Loading & Error States

- **Loading**: `.bk-skeleton` pulse blocks matching exact balance card and ledger row heights (`CLS === 0`), paused when offscreen or under `prefers-reduced-motion`.
- **Empty**: Clear explanation of active search/filter criteria + one-click `Reset Filters` button.
- **Error**: High-contrast crimson alert banner (`.bk-alert-slide`, `role="alert"`) describing exact recovery steps (e.g., transfer exceeds available checking balance) with `Dismiss` or `Retry`.

---

## §11. Institutional Footer & Regulatory Disclosures

- Crisp top-bordered footer containing Bankline identity + version badge, 4 organized link columns (`Banking Screens`, `Account Products`, `Security & Privacy`, `Resources`), boxed `Member Deposit Protection · Equal Housing Lender` seal, mandatory `.bk-disclosure` legal summary paragraph, and `Back to top` control.

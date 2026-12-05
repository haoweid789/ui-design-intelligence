# Neobank — Metal Banking Application Patterns (`APP_PATTERNS.md`)

All 11 full-stack screens below share one cohesive multi-currency digital banking workflow (**Neobank Metal**), consistent sample accounts (`USD`, `EUR`, `GBP`, `JPY`), neutral correspondents (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Loomis`), and cross-screen live Settings propagation.

---

## §1. Landing & Flagship Metal Hero Card
- **Navigation**: Sticky single-row desktop header (`64px`) collapsing cleanly into a 2-row flex header at drawer widths (`<= 1160px`: Row 1 = Brand + Utilities, Row 2 = full-width scrollable nav) and compact mobile menu at `<= 640px`.
- **Hero Split**: Left column pairs a tight `-0.035em` `Plus Jakarta Sans` headline, yield emerald live interbank pill, primary white/cobalt pill CTA, and secondary outline pill CTA. Right column renders the **Flagship Metal Card + Live FX Hero Workbench** with specular hairline frame (`inset 0 1px 0 rgba(255,255,255,0.14)`), finish switcher, instant Freeze Card toggle, live USD/EUR/GBP/JPY converter, and SVG 7-day FX curve with opaque `rx="4"` pill labels.
- **Below Fold**: 4-up consolidated liquidity KPI strip, 3-step multi-currency architecture band, and Metal security guarantees.

## §2. Workspace — Multi-Currency Vaults & Live Convert Desk
- **Currency Vault Grid**: 4 interactive currency accounts (`USD`, `EUR`, `GBP`, `JPY`) displaying tabular balances formatted with `.toLocaleString("en-US")`, local IBAN/routing badges, and active highlight ring.
- **Live Convert Form**: Custom keyboard `<NeobankSelect />` pickers for Source & Target currencies, numeric amount input with `Max` quick-fill button, live rate preview (showing bps spread when Settings `Show interbank spread` is enabled), and `Convert Now` primary pill button that atomically debits source, credits destination, and prepends a settled record to Transfers.
- **Savings Yield Vaults & Metal Perks**: Dedicated yield pockets (`4.75% APY` USD, `3.40% APY` EUR) and interactive Metal card perks checklist (airport lounge passes, 0% weekday FX, travel insurance).

## §3. List / Activity — Cross-Border Transfers Ledger
- **Filter Toolbar**: Instant search input (matches ID, counterparty, corridor, or memo), custom keyboard `<NeobankSelect />` currency filter (`All`, `USD`, `EUR`, `GBP`, `JPY`), status pills (`All`, `Settled`, `Pending`, `Frozen`), and tabular result count.
- **Ledger Rows**: Hover-elevated rows showing counterparty, rail badge (`SEPA Instant`, `SWIFT gpi`, `FX Desk`, `Metal Card`), timestamp, status `<StatusBadge />`, and right-aligned tabular amount.
- **Empty State**: Styled empty panel with `Reset Filters` pill button whenever no rows match.

## §4. Detail — Transfer Settlement Trace Drawer
- **Trigger**: Clicking any row in Transfers opens a slide-over `.nb-sheet-rise` drawer (`role="dialog" aria-modal="true"`) with `Escape` close & trigger focus restoration.
- **Contents**: Transfer ID with Copy button, settlement rail timeline (`Initiated → FX Locked → Clearing → Settled`), locked exchange rate, interbank spread bps breakdown (respecting Settings), counterparty BIC/IBAN, and `Download Receipt` action toast.

## §5. Settings — Live Cockpit Preferences
- **Target-Screen Grouping**:
  1. **Home & Vaults**: `Home currency` (`USD` / `EUR` / `GBP` via `<NeobankSelect />`) recalculating total portfolio net worth and default FX base currency.
  2. **FX Transparency**: `Show interbank spread` toggle showing/hiding live basis-point spreads & fee comparisons across Home, Vaults, and Transfers Trace Drawer.
  3. **Appearance & Ledger**: `Theme mode` (`Midnight Dark` / `Gallery Light`) switching `data-theme`, plus `Default Transfers currency` pre-filtering the Transfers screen.
- **Lifecycle**: Explicit draft state, `Save Preferences` primary pill button with confirmation banner, `Reset Defaults` outline pill, and clear disclosure that preferences persist in the current session.

## §6. Docs — Treasury API & Skill Pack Quickstart
- **Install & Copy**: One-click CLI (`npx uikits-md@latest add neobank`), registry (`https://uikits.tech/r/neobank.json`), and MCP copy blocks with clipboard error fallback notice.
- **Token Reference & Links**: Live Dark/Light color swatch table with WCAG ratios, 27-file kit manifest, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## §7. Pricing — Metal Subscription Tiers
- **4-Tier Grid**: `Standard ($0/mo)`, `Plus ($5/mo)`, **`Metal ($18/mo)`** (featured cobalt halo `.nb-panel-featured` with `Most Popular` badge), and `Ultra ($45/mo)`.
- **Interactive Controls**: Monthly vs Annual (`Save 20%`) pill switch + monthly cross-border FX volume slider estimating annual fee savings vs traditional 3.2% retail bank spreads.

## §8. Auth — Passkey & Biometric Sign-In Flow
- **Structure**: Centered `440px` `.nb-panel` card on `#0b0d12` stage with email/phone input, inline field validation, simulated Passkey / 6-digit OTP verification confirmation, and clear sandbox disclosure notice.

## §9. Create / Edit Form — New Cross-Border Beneficiary & Spend Limit
- **Validation**: Structured form for beneficiary legal name, IBAN/routing format check, currency `<NeobankSelect />`, and daily card spend limit slider with Save/Cancel actions returning focus cleanly.

## §10. Empty, Loading & Error States
- **Loading**: `.nb-skeleton` opacity-pulse rows matching exact ledger/balance heights (`CLS === 0`), paused offscreen.
- **Empty**: Descriptive microcopy + single `Reset Filters` or `Add Currency Vault` pill CTA.
- **Error**: Rose-tinted inline alert banner (`role="alert"`) with explicit `Retry Quote` action when an FX feed times out.

## §11. Global Footer
- **Layout**: 3-column grid (Brand + version + regulatory notice, Interactive Screens links, and standard internal documentation routes `/docs/quickstart`, `/docs/tokens`, `/docs/components`), plus Back-to-Top button.

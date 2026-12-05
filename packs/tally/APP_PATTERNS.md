# APP_PATTERNS.md — 11 Complete Screen Blueprints for Tally — Corporate Spend (v2.2.0)

All 11 blueprints below share one cohesive corporate spend workflow (**Northstar Labs Finance Operations** — virtual corporate card issuance, automated expense policy enforcement, treasury cash-yield management, and ERP close) and compose exclusively from `tokens.css` variables and the 7 drop-in TSX templates.

---

## 1. Marketing Landing Page

- **Page Rhythm**: `40px` `var(--tl-charcoal)` announcement bar -> sticky `var(--topbar-bg)` navbar (`wordmark`, 4 links, `Sign in`, `34px` acid-lime `Start free` button, charcoal `Book demo` pill) -> white Hero split -> monochrome customer grid (`1px solid var(--tl-border-soft)`) -> 2-up / 3-up warm stone (`var(--surface)`) feature tiles -> interactive `<VirtualCardWidget />` + live `<SpendPolicyLedger />` band -> 3-column Pricing preview -> warm stone CTA banner (`64px` padding) -> `var(--tl-charcoal)` multi-column footer.
- **Hero Split**:
  - Left column: Eyebrow (`TREASURY & SPEND OPERATIONS`) + `64px` weight-400 two-tone `<h1>` (`Control every company dollar.` in `var(--foreground)`, `Automate cards, bills, and treasury yield.` in `var(--muted-foreground)`) + `12px`-radius email-capture wrapper (`4px` inset, `52px` acid-lime `Get started` button + charcoal `Explore workspace` pill).
  - Right column: Interactive `<VirtualCardWidget />` mounted inside a warm stone frame showing live monthly spend progress (`policy-bar-fill`) and a live freeze switch.
- **Section Break**: `128px` vertical rhythm desktop (`64px` mobile); `<ScrollReveal>` wraps each band (`0ms`–`120ms` stagger).

---

## 2. AppShell & Treasury Workspace (`/workspace`)

- **Container**: `<TreasuryAppShell />` with `min-h-screen bg-[var(--app-bg)] text-[var(--foreground)]`, `<a href="#main-content">` skip link, sticky `56px` topbar (`bg-[var(--topbar-bg)] backdrop-blur-md border-b border-[var(--border)]`), entity selector (`Northstar Labs US · Operating`), primary tab navigation (`Overview`, `Spend Ledger`, `Virtual Cards`, `Treasury`, `Policies`, `Settings`), theme mode switcher, and `⌘K` search button.
- **KPI Strip (3-Column Grid)**:
  1. **Operating Cash**: `$4,820,450.00` (`font-mono tabular-nums`), `+6.2% MoM` in `var(--success)`, `<Sparkline />` (`--chart-1`).
  2. **Treasury Yield**: `4.85% APY` (`$19,482.10` accrued MTD), `<Sparkline />` (`--chart-2`).
  3. **Monthly Card Spend**: `$142,890.00` of `$200,000.00` company cap (`71.4%`), animated `.tl-policy-bar` in `var(--primary)` / `var(--tl-charcoal)`.
- **Lower Split**: `SpendPolicyLedger` (2/3 width) beside active `VirtualCardWidget` + upcoming bill approvals (1/3 width).

---

## 3. List / Activity Queue with Search & Filter (`/ledger`)

- **Component**: `<SpendPolicyLedger />` wrapped in a `var(--card)` container (`border border-[var(--border)] rounded-[var(--radius-card)]`).
- **Filter Controls**:
  - Status filter pills (`All`, `Pending`, `Approved`, `Flagged`) using `var(--tl-charcoal)` active pill fill with `var(--tl-on-charcoal)` ink and `var(--surface)` inactive pills.
  - Real-time merchant / department search input (`rounded-[var(--radius-btn)] border-[var(--input)]`).
  - Department dropdown (`All departments`, `Infrastructure`, `Field Sales`, `Security`, `Operations`).
- **Ledger Rows**:
  - Header row on `var(--app-bg)` in `11px` uppercase `font-mono` eyebrow labels.
  - Rows animate on filter change with `.tl-ledger-row` (`ledger-row-snap`, `160ms`).
  - Right-aligned `font-mono tabular-nums` currency column; inline `<StatusBadge />`; one-click **Approve** action button (`tl-btn-primary`) triggering `.tl-approval-pop` confirmation and updating the queue summary badge live.

---

## 4. Transaction & Card Detail View (`/cards/[id]`)

- **Layout**: Breadcrumb header (`Virtual Cards / Kestrel Cloud Infra · •••• 4821`) + 2-column split.
- **Left Column**: `<VirtualCardWidget />` with metallic tilt, revealable card metadata (`Copy last-4` with `aria-live="polite"` feedback), live monthly limit adjustment slider (`$5,000`–`$100,000`), and charcoal `Freeze Card` / acid-lime `Resume Card` toggle.
- **Right Column**:
  - Policy Rules panel on `var(--surface)`: allowed merchant categories (`Cloud Compute`, `DNS & Hosting`), receipt requirement threshold (`>= $75.00`), auto-lock date.
  - Audit Trail timeline (`1px` vertical hairline in `var(--border)`) logging limit changes, approvals, and ERP journal sync IDs (`JRN-2026-4418`).
- **Slide-Over Variant**: When opened from a ledger row, render inside an accessible `role="dialog"` sheet (`shadow-[var(--tl-shadow-sheet)]`, `.tl-sheet-enter`) where pressing `Escape` dismisses the sheet without closing parent navigation.

---

## 5. Settings Affecting Target Screens (`/settings`)

- **Navigation**: Left vertical rail (`Company Policy`, `Approval Thresholds`, `Treasury Auto-Sweep`, `ERP Mapping`, `Appearance`).
- **Live Cross-Screen Controls**:
  1. **Receipt Required Threshold** (`$25`, `$75`, `$250`): Saving immediately updates which transactions in `<SpendPolicyLedger />` display the `Receipt Needed` warning badge.
  2. **Auto-Approve Limit** (`$500`, `$1,000`, `$2,500`): Persisted in state; transactions below threshold transition to `Auto-Approved`.
  3. **Theme Mode (`Light` / `Dark`)**: Updates `document.documentElement.dataset.theme`, propagating `tokens.css` variables across all screens.
  4. **Default Currency Display (`USD $` / `EUR €` / `GBP £`)**: Re-formats tabular ledger readouts and KPI cards synchronously.
- **Save Bar**: Sticky bottom confirmation bar on `var(--surface)` with `Unsaved policy changes`, stone `Discard` button, and acid-lime `Save policy` CTA plus `aria-live` toast confirmation.

---

## 6. Developer Docs & Treasury API Reference (`/docs`)

- **Layout**: 3-column reading shell — collapsible section sidebar (`Authentication`, `Cards API`, `Spend Policies`, `Webhooks`), centered `68ch` specification prose on `var(--background)`, and right-hand charcoal code panel (`bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)] rounded-[var(--radius-card)]`).
- **API Examples**: Tabbed `cURL`, `TypeScript`, and `JSON Response` switchers (`role="tablist"`) with one-click copy (`Copy` -> `Check` for `2.5s`) demonstrating `POST /v1/cards/virtual` with merchant category lock payloads and `idempotency_key` headers using `api.tally.example.com`.

---

## 7. Pricing & Plan Matrix (`/pricing`)

- **Header**: Two-tone `48px` headline + billing cadence toggle (`Monthly` / `Annual · Save 15%`).
- **3-Column Tier Grid (`rounded-[var(--radius-md)]`, `padding: 40px 32px`)**:
  1. **Core** (`$0 / user / mo`): White `var(--card)`, `1px solid var(--border)`, warm stone top tab (`Essential controls`), soft stone `Start free` CTA.
  2. **Plus** (`$15 / user / mo` — **Featured**): Stays white `var(--card)` with a **`3px solid var(--primary)`** outline and acid-lime top tab (`Automated close`, `#0c0a08` ink), full-width acid-lime `Start 14-day trial` CTA. Never flood the full card background with neon lime.
  3. **Enterprise** (`Custom`): White `var(--card)`, `1px solid var(--border)`, charcoal top tab (`Multi-entity`), full-width charcoal pill `Contact treasury team`.
- **Feature Comparison Table**: `1px solid var(--tl-border-strong)` row rules, `var(--muted-foreground)` labels with subtle dotted tooltips, tabular checkmarks, and `1px solid var(--foreground)` group headers.

---

## 8. Authentication & SSO Flow (`/auth`)

- **Layout**: Centered `440px` warm stone card (`var(--surface)`, `1px solid var(--border)`, `rounded-[var(--radius-card)]`, `padding: 40px 32px`) over clean `var(--background)` canvas.
- **Fields**: Work email (`finance@northstar.example.com`), SSO passkey / SAML option (`Continue with SAML SSO` charcoal pill), divider rule (`or sign in with password`), password input with show/hide toggle, and full-width `42px` acid-lime `Sign in to workspace` CTA.
- **Error Handling**: Inline `var(--destructive)` validation banner (`role="alert"`) and field-level `aria-describedby` guidance when credentials fail or MFA code expires.

---

## 9. Create / Edit Virtual Card & Policy Form (`/cards/new`)

- **Structure**: Single-column `680px` form grouped into 3 bordered sections (`Card Identity`, `Monthly Limit & Cadence`, `Merchant & Receipt Rules`).
- **Live Preview Rail**: Side-by-side `<VirtualCardWidget />` updates cardholder name, department badge, and spend limit live as the user types.
- **Controls**: Floating/top-label inputs (`height: 44px`, `rounded-[var(--radius-btn)]`, `border-[var(--input)]`), numeric currency input (`font-mono tabular-nums`), segmented cadence selector (`Monthly`, `Quarterly`, `One-time`), and primary acid-lime `Issue virtual card` button paired with stone `Cancel`.

---

## 10. Empty, Loading, Error & Toast States

- **Loading Skeleton**: Warm stone (`var(--surface)`) placeholder bars matching exact final table row heights (`52px`) and card geometry — zero layout shift (`CLS = 0`).
- **Empty State**: Centered `var(--surface)` panel with `@phosphor-icons/react` `Funnel` or `CreditCard` icon inside a `40px` bordered tile, concise copy (`No transactions match your filters`), and a single stone `Reset filters` action.
- **Error State**: `var(--destructive-wash)` panel with `1px solid var(--destructive-border)`, `Warning` icon in `var(--destructive)`, plain diagnostic copy (`Unable to sync ERP journal entries. Connection timed out.`), and charcoal `Retry sync` button.
- **Toast Confirmation**: Bottom-right `var(--tl-charcoal)` pill notification (`text-[var(--tl-on-charcoal)]`, `shadow-[var(--tl-shadow-sheet)]`, `role="status"`, `aria-live="polite"`) with acid-lime `CheckCircle` accent icon (`2.8s` auto-dismiss, pausable on hover/focus).

---

## 11. Charcoal Bookend Footer

- **Surface**: Full-width `var(--tl-charcoal)` (`#1a1919` light / `#181816` dark with top `1px solid var(--border)`), `padding: 96px 0 64px`.
- **Content**: Top newsletter / product-release email capture (dark variant with acid-lime `Subscribe` button), 5 balanced link columns (`Product`, `Treasury`, `Governance`, `Resources`, `Company`) with `var(--tl-on-charcoal)` column headers and `var(--tl-on-charcoal-muted)` (`8.38:1` AAA) links, `1px` subtle divider, and bottom copyright + regulatory disclosure in `12px` mono/sans (`© 2026 Northstar Treasury Inc. · tally.example.com`).

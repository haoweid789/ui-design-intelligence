# APP_PATTERNS.md — Ledger Full-Stack Fintech UI Blueprints (v2.2.0)

**Purpose:** High-trust fintech products span far beyond a marketing hero. When building payments dashboards, billing consoles, merchant onboarding, webhook monitors, developer portals, auth screens, or account settings, implement these **11 Ledger production blueprints** using 100% semantic CSS variables (`var(--...)`) so Light and Dark modes stay in complete parity.

---

## 1. Ledger AppShell (Collapsible Sidebar + Mobile Drawer + Topbar)

Use drop-in `templates/LedgerAppShell.tsx` or match this exact token-driven structure:
- **Skip Link (First Focusable Element)**:
  `sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]` linking to `#main-content`.
- **Outer Shell**: `min-h-screen flex bg-[var(--background)] text-[var(--foreground)] font-sans`.
- **Desktop Sidebar (`w-[224px] shrink-0`)**:
  - `hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--surface)] p-4`
  - Workspace header with `@phosphor-icons/react` `Vault` icon inside `h-6 w-6 rounded-[5px] bg-[var(--primary)] text-[var(--primary-foreground)]` + workspace label (`Meridian Treasury`).
  - Nav Item (default): `flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)] transition-colors`
  - Nav Item (active, `aria-current="page"`): `border border-[var(--border)] bg-[var(--card)] text-[var(--primary)] shadow-xs`
  - Bottom API Mode Indicator: `rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-3 text-xs` displaying `● Live keys active` (`text-[var(--chart-3)]`) or `● Test mode` (`text-[var(--chart-4)]`).
- **Mobile Drawer (`< 1024px`)**:
  - Backdrop scrim: `fixed inset-0 z-30 bg-[var(--ld-scrim)] lg:hidden`.
  - Drawer `<aside>`: `role="dialog"`, `aria-modal="true"`, closes on `Escape` or scrim click, and restores keyboard focus to the topbar menu button (`toggleBtnRef.current?.focus()`).
- **Sticky Topbar (`h-14`)**: `flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5` with breadcrumb/title on the left and `⌘K` trigger + single-voltage `bg-[var(--primary)] text-[var(--primary-foreground)]` primary CTA (`Create invoice`) on the right.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)

- **Global Trigger**: Listen for `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` (ignoring editable inputs when appropriate) and bind `Escape` to close and restore focus.
- **Backdrop**: `fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-[var(--ld-scrim)] backdrop-blur-xs p-4`.
- **Dialog Panel (`role="dialog"`, `aria-modal="true"`)**:
  `w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ld-shadow-elevated)]` animated via `--ease-expo`.
- **Search Input**: `w-full h-12 border-b border-[var(--border)] bg-transparent px-4 font-mono text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none`.
- **Result Groups**: `Payments (ch_...)`, `Invoices (INV-...)`, `Customers`, `API Endpoints`, and `Quick Actions` (`Create payment link`, `Roll test key`, `Export CSV`). Active keyboard row uses `bg-[var(--surface)] text-[var(--primary)] border-l-2 border-[var(--primary)]`.

---

## 3. Unified Segmented KPI & Treasury Metric Rail

Avoid 4 disconnected floating rounded boxes inside an outer card. Render a **unified 4-cell hairline-divided metric rail** flush to the workspace container:
- **Container**: `grid grid-cols-1 border-b border-[var(--border)] bg-[var(--card)] sm:grid-cols-2 xl:grid-cols-4`.
- **Cell**: `flex flex-col justify-between gap-1.5 border-b border-[var(--border)] px-5 py-3.5 sm:border-r sm:last:border-r-0 xl:border-b-0`.
- **Anatomy**:
  - Top row: muted 11.5px label (`Gross Volume`, `Pending Hold`, `Refunded`, `Auth Rate`) + inline semantic delta (`font-mono text-[11px] font-semibold` in `var(--chart-3)` / `var(--chart-4)` / `var(--muted-foreground)` — no redundant pill chrome).
  - Focal figure: `ld-tabular font-mono text-[21px] font-semibold tracking-tight text-[var(--foreground)]` (e.g., `$46,720.00`).
  - Bottom micro-visual: a 4px proportional composition bar (Settled / Pending / Refunded mix) on the primary Gross Volume cell or `<Sparkline />` paired with concise `tabular-nums` context (`30% of gross · ready to capture`).

---

## 4. Dense Sortable & Selectable Payments Ledger Data Table

- **Toolbar & Contextual Bulk Bar**:
  - Default toolbar: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-5 py-3` with instant search input, faceted Status + Currency dropdowns, and a **Density Toggle** (`Compact` / `Comfy` switching `data-density="compact" | "comfortable"` via CSS row-padding custom properties).
  - Contextual mass-action bar: When ≥1 row checkbox is checked, swap the toolbar cleanly in place to display `N selected`, applicable bulk actions (`Capture pending (N)`, `Copy CSV`), and `Clear selection`.
- **Sortable Column Headers**: Interactive `<button>` headers (`Customer`, `Risk`, `Amount`) with `aria-sort="ascending" | "descending" | "none"` and subtle `CaretUp`/`CaretDown` directional indicators.
- **Dense Scannable Row Anatomy (`38px` compact / `48px` comfortable)**:
  - **Custom `color-scheme`-safe checkbox** (`appearance: none` with explicit border/background/checkmark SVG so dark parent themes never paint dark unchecked squares on light tables).
  - **Multi-layer primary cell**: Customer name (`font-semibold`) + inline mono ID (`pay_9482`) on line 1, settlement window (`T+0 Instant`, `Awaiting capture`) as muted sub-meta on line 2.
  - **Method cell**: `@phosphor-icons/react` `CreditCard` / `Bank` icon + masked last-4 in monospace.
  - **Risk micro-meter cell**: 34px horizontal risk bar tinted by score threshold (`var(--chart-3)` / `var(--chart-4)` / `var(--destructive)`) + right-aligned `tabular-nums` score.
  - **Status pill**: Single 6px dot + tinted hairline badge; ensure mobile-only inline badges use higher specificity (`.status-pill.mobile-only { display: none; }`) so status never renders twice on desktop.
  - **Amount & Hover Quick-Actions**: Right-aligned `ld-tabular font-mono` amount + inline `Capture` quick-action revealed on row hover/focus for `Pending` items + `ArrowRight` micro-slide on hover.
- **Responsive Collapse**: Use `@container` queries (`820px` and `520px`) to progressively drop secondary columns (`Method`, `Risk`, `Time`) so `0px` horizontal overflow holds inside split drawers and mobile viewports.

---

## 5. Forms, Currency Inputs, Toggles & Validation

- **Field Label**: `mb-1.5 block text-xs font-medium text-[var(--foreground)]` bound with explicit `htmlFor`.
- **Standard Input / Select / Textarea**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none focus:shadow-[var(--ld-focus-ring)]`
- **Currency & Rate Input**: Composite container with fixed left currency badge (`USD`, `EUR`) in `bg-[var(--surface)] text-[var(--muted-foreground)] font-mono text-xs` and right-aligned `ld-tabular font-mono` value field.
- **Validation Error State**:
  - Input modifier: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby="<id>-error"`.
  - Inline error message: `mt-1 font-mono text-[11px] text-[var(--destructive)]` (e.g., `"Amount must be at least $0.50 USD."`).
- **Toggle Switch**: `role="switch"` + `aria-checked`, rounded track (`h-5 w-9 rounded-full p-0.5 transition-colors`) switching between `bg-[var(--primary)]` (on) and `bg-[var(--border)]` (off) with `h-4 w-4 rounded-full bg-[var(--card)] shadow-xs`.
- **API Key / Webhook Secret Copy Row**: `flex items-center justify-between rounded-[var(--radius)] border border-[var(--ld-code-border)] bg-[var(--ld-code-bg)] px-3.5 py-2.5 font-mono text-xs text-[var(--ld-code-foreground)]` with `Copy` button in `text-[var(--accent)]` announcing `"Copied"` inside `aria-live="polite"`.

---

## 6. Modals & Slide-Over Charge Detail Drawers

- **Confirmation Modal (e.g., Issue Refund / Roll API Key)**:
  - Scrim: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--ld-scrim)] backdrop-blur-xs p-4`.
  - Panel (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`): `w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--ld-shadow-elevated)]`.
  - Close behavior: MUST dismiss on `Escape`, close `×` button, and backdrop click, restoring focus to the triggering button.
- **Slide-Over Charge / Payout Detail Drawer**:
  - `fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-[var(--card)] shadow-[var(--ld-shadow-elevated)]`.
  - Sticky header (`ch_3Q8x9L` + status pill + close button) → scrollable body (payment method breakdown, fee waterfall, timeline events with `.ld-tabular`) → sticky action footer (`Download receipt`, `Issue partial refund`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/sso`)

- **Desktop 2-Column Split (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Editorial Brand Panel**: Deep navy `bg-[var(--ld-dark)] text-[var(--ld-navy-ink)]` layered with subtle `<MeshHeroBackdrop variant="payments" />`, workspace mark (`Vault` icon), weight-300 display headline, and one verifiable SLA proof card (`"99.998% API uptime · < 140ms median auth"` in `bg-[var(--ld-navy-cell)] border border-[var(--ld-navy-border)]`).
  - **Right Form Panel**: Centered `max-w-sm w-full` card (`ld-twilight-card p-7`) containing:
    - Eyebrow label (`Meridian Treasury Console`)
    - SSO / Passkey actions (`border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--card)] w-full py-2.5 rounded-[var(--radius)] flex items-center justify-center gap-2 text-sm font-medium`) using `@phosphor-icons/react` (`Key`, `ShieldCheck`) or verified multi-path SVG marks
    - Dashed `or` divider (`border-t border-dashed border-[var(--ld-border-dashed)]`)
    - Work email (`finance@example.com`) + password fields with single-voltage `bg-[var(--primary)]` submit CTA.

---

## 8. Settings, API Keys, Webhooks & Danger Zone

- **2-Column Settings Shell**:
  - Left sticky vertical nav (`w-48 shrink-0`): `Business Profile`, `API Keys`, `Webhooks`, `Team & Roles`, `Billing & Limits` — active link styled with `bg-[var(--surface)] text-[var(--primary)] border-l-2 border-[var(--primary)]`.
  - Right stacked `.ld-twilight-card` sections (`space-y-6`):
    - **API Keys**: Masked live/test keys (`pk_live_...`, `sk_live_...`) with 1-click reveal, copy, and expiry rotation metadata.
    - **Webhooks**: Endpoint URL table (`https://api.example.com/webhooks/ledger`) with delivery rate (`99.94%`), subscribed events (`payment_intent.succeeded`), and `Send test event` trigger.
- **Danger Zone Card**: `rounded-[var(--radius-lg)] border border-[var(--destructive)] bg-[var(--surface)] p-6` containing explicit warning copy, typed confirmation input (e.g., workspace slug), and `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button (`Revoke all live keys` / `Close treasury account`).

---

## 9. Domain-Signature Interactive Workspace: Bento Flows, Split Pricing & SDK Hub

Ledger's unmistakable visual signature combines three drop-in interactive modules:
1. **DOM-First Authorization & Execution Waterfall Card (`templates/BentoFlowCard.tsx`)**: Renders real miniaturized Workbench software UI—not 3 SVG circles—combining an API endpoint bar (`POST /v1/payment_intents`), focal `tabular-nums` amount + Fee/Net settlement split, interactive proportional latency waterfall segments (`Tokenize`, `Risk Radar`, `Settlement`) with offscreen animation pause, and a flush hairline signal evaluation matrix below.
2. **Split Light/Navy Pricing Contrast (`templates/SplitPricingCards.tsx`)**: Pairs a `var(--card)` Standard card crowned with `.ld-shutter-bar` and subdued `var(--surface)` rate cell (`2.9% + 30¢`) beside a `var(--ld-dark)` Custom enterprise card with 4 stacked `var(--ld-navy-cell)` cells and cyan `var(--accent)` CTA.
3. **Multi-Language Developer SDK Hub (`templates/SdkCodeTabs.tsx`)**: Renders `Node`, `Python`, and `cURL` snippets inside `var(--ld-code-bg)` with accessible `role="tablist"` switching and 1-click clipboard confirmation. Pair alongside a split Checkout Preview card displaying real product photography (`/media/ledger-studio-kettle.webp`) and live currency calculation.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Match exact card and ledger row dimensions using subtle pulsing blocks (`bg-[var(--muted)] animate-pulse rounded-[var(--radius-sm)]`) inside `.ld-twilight-card` frames—never spinners floating in empty white space.
- **Empty State**: `rounded-[var(--radius-lg)] border border-dashed border-[var(--ld-border-dashed)] bg-[var(--surface)] p-10 text-center flex flex-col items-center`:
  - `@phosphor-icons/react` `Receipt` or `CreditCard` icon inside `h-12 w-12 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--primary)]`
  - Crisp title (`No charges recorded yet`) + 1-line guidance + single-voltage `bg-[var(--primary)]` CTA (`Create payment link`).
- **Error Banner**: `rounded-[var(--radius)] border border-[var(--destructive)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-4` with `@phosphor-icons/react` `WarningCircle` (`text-[var(--destructive)]`), exact error code (`webhook_delivery_timeout`), and a `Retry` button (`border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium`).

---

## 11. Toast Notification System

- **Position & Live Region**: Fixed bottom-right (`fixed bottom-5 right-5 z-50 flex flex-col gap-2`), announcing updates via `role="status"` and `aria-live="polite"`.
- **Toast Surface**: `flex items-center gap-2.5 rounded-[var(--radius)] border border-[var(--ld-navy-border)] bg-[var(--ld-dark)] px-4 py-3 text-xs font-medium text-[var(--ld-navy-ink)] shadow-[var(--ld-shadow-elevated)]`.
- **Semantic Status Dot**: `h-2 w-2 rounded-full` tinted `bg-[var(--chart-3)]` (settled/success), `bg-[var(--chart-4)]` (pending/warning), or `bg-[var(--destructive)]` (declined/error). Auto-dismisses after `3.0s` (paused on hover/focus) with a keyboard-focusable `×` close button (`aria-label="Dismiss notification"`).

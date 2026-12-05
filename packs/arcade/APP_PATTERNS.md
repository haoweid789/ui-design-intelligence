# APP_PATTERNS.md — Arcade — Creator Commerce Full-Stack UI Patterns (v2.2.0)

**Purpose:** Beyond storefront landing pages, creator platforms require complete seller consoles, payout ledgers, catalog managers, authentication flows, and store settings. Apply these **11 neo-brutalist production blueprints** using semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--highlight)`, `var(--success)`, `var(--destructive)`, `var(--border)`, `var(--ar-shadow-card)`) so Light and Dark modes stay 100% consistent.

---

## 1. AppShell (`CreatorStoreShell`) + Mobile Drawer

Use drop-in `templates/CreatorStoreShell.tsx` or match its exact anatomy:
- **Skip Link**: First focusable element in root (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:border-2 focus:border-[var(--border)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-bold focus:text-[var(--primary-foreground)]">Skip to content</a>`).
- **Outer Shell**: `min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col`.
- **Sticky Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b-2 border-[var(--border)] bg-[var(--topbar-bg)] px-4 sm:px-6`.
  - Left: Mobile toggle button (`sm:hidden rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] p-1.5 shadow-[var(--ar-shadow-pill)]`) + bold brand mark (`font-black tracking-tight text-sm`).
  - Center Desktop Nav: Pill tabs with `aria-current="page"` on active route (`border-2 border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ar-shadow-pill)]`) and compact `font-mono tabular-nums` item counts.
  - Right: `⌘K` search trigger (`rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] font-bold shadow-[var(--ar-shadow-pill)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)]`).
- **Accessible Mobile Drawer**: Renders with `role="dialog" aria-modal="true" aria-label="Mobile store navigation"`, `border-b-2 border-[var(--border)] bg-[var(--surface)]`, closes on `Escape` or route selection, and restores keyboard focus to `menuButtonRef`.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)

Use drop-in `templates/CommandPalette.tsx`:
- **Keyboard Trigger**: Bind global `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` to open; `ArrowUp`/`ArrowDown` moves active selection; `Enter` invokes `onSelect()` and closes; `Escape` stops propagation (nested-Escape safe) and closes.
- **Backdrop & Frame**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24` housing `w-full max-w-md rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ar-shadow-card)]` (`role="dialog" aria-modal="true"`).
- **Active Option Highlight**: `border-2 border-[var(--border)] bg-[var(--accent)] text-[var(--accent-foreground)] shadow-[var(--ar-shadow-pill)]` with contrasting `font-mono` `<kbd>` shortcut chip.

---

## 3. KPI & Creator Revenue Metric Strip

Compose 4-column seller KPI rows (`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`):
- **Featured Net Balance Tile**: `rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)] p-5 shadow-[var(--ar-shadow-card)]`.
- **Standard Paper KPI Tile**: `ar-card p-5` (`bg-[var(--card)] text-[var(--card-foreground)]`).
- **Typography & Embedded Sparkline**:
  - Eyebrow: `font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]` (or `text-[var(--highlight-foreground)]` on yellow header).
  - Value: `mt-1.5 font-mono text-[28px] font-bold tabular-nums tracking-tight`.
  - Delta Badge: `<StatusBadge tone="success" label="+18.4%" />` or `<StatusBadge tone="error" label="-2.1%" />`.
  - Velocity Trend: Embed `<Sparkline data={weeklyUsd} height={36} />` from `templates/Sparkline.tsx` inside a bordered footer band (`mt-3 pt-3 border-t-2 border-[var(--border)]`).

---

## 4. Filterable Data Table & Pagination

Style product catalogs, license keys, and payout history tables:
- **Wrapper**: `rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--card)] shadow-[var(--ar-shadow-card)] overflow-hidden`.
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3` with rounded filter pills (`aria-pressed`), search input (`border-2 border-[var(--input)] bg-[var(--background)]`), and bulk export CTA.
- **Table Anatomy**:
  - `<thead>`: `border-b-2 border-[var(--border)] bg-[var(--surface)] font-mono text-[10.5px] font-bold uppercase text-[var(--muted-foreground)]` (`scope="col"` on every `<th>`).
  - `<tbody>`: `bg-[var(--background)] divide-y divide-[var(--border)]`; rows highlight with `hover:bg-[var(--surface)]`.
  - Monetary & Count Columns: Strictly `text-right font-mono tabular-nums font-bold`.
  - Status Column: `<StatusBadge tone="success" | "warning" | "error" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs tabular-nums` with crisp `border-2 border-[var(--border)] rounded-[var(--radius)] shadow-[var(--ar-shadow-pill)]` `Prev` / `Next` controls.

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Field Label**: `block font-mono text-xs font-bold uppercase tracking-wide text-[var(--foreground)] mb-1.5`.
- **Text / Price / Select / Textarea**: `w-full rounded-[var(--radius)] border-2 border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`.
- **Inline Validation Error**: Add `border-[var(--destructive)] bg-[var(--destructive-wash)]` + `aria-invalid="true"` + `aria-describedby` pointing to `<p role="alert" className="mt-1 font-mono text-[11px] font-bold text-[var(--destructive)]">`.
- **Neo-Brutalist Checkbox**: `h-4 w-4 rounded-[var(--radius)] border-2 border-[var(--border)] accent-[var(--primary)]`.
- **Tactile Toggle Switch**: `role="switch" aria-checked={enabled}` using a crisp `h-6 w-11 rounded-full border-2 border-[var(--border)] p-0.5 transition-colors` (`bg-[var(--primary)]` when on, `bg-[var(--surface)]` when off) with a `h-4 w-4 rounded-full border-2 border-[var(--border)] bg-[var(--ar-pop-surface)]` thumb.
- **License / Webhook Secret Copy Row**: `flex items-center justify-between rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs` paired with a button toggling `"Copy"` → `"Copied"` for `1.8s` (`aria-live="polite"`).

---

## 6. Modals & Slide-Over Detail Drawers

- **Modal Dialog**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4`.
  - Panel: `relative w-full max-w-md rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] p-6 shadow-[var(--ar-shadow-card)]`.
  - Header Strip Option: Full-bleed `bg-[var(--highlight)] text-[var(--highlight-foreground)] border-b-2 border-[var(--border)] -mx-6 -mt-6 mb-5 px-6 py-4` for payout confirmation modals.
  - Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard `Tab`, closes only the topmost layer on `Escape`, and restores focus to its trigger.
- **Slide-Over Product / Order Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 w-full max-w-lg border-l-2 border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] flex flex-col`.
  - Sections: Sticky `h-14` header (`bg-[var(--surface)] border-b-2 border-[var(--border)]`), independently scrollable body (`flex-1 overflow-y-auto p-6`), and sticky action footer (`border-t-2 border-[var(--border)] bg-[var(--surface)] p-4`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Pop-Art Brand Panel**: `bg-[var(--accent)] text-[var(--accent-foreground)] border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--border)] p-8 lg:p-14 flex flex-col justify-between`, displaying the bold `Arcade` wordmark, giant `Inter` display headline (`"Go from 0 to $1."`), and a creator `.ar-bubble` proof quote (`@studio_north · "$4,120 paid out this week"`).
  - **Right Form Panel**: Centered `max-w-sm w-full` inside `ar-card p-6 sm:p-7`:
    - OAuth / Passkey buttons: `w-full rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] py-2.5 flex items-center justify-center gap-2 text-xs font-bold shadow-[var(--ar-shadow-pill)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)] cursor-pointer` paired with crisp multi-path `<svg>` provider marks.
    - Solid `or` divider (`border-t-2 border-[var(--border)]`).
    - Email (`creator@example.com`) + password / magic-link CTA (`ar-btn-primary w-full py-2.5 text-sm font-bold`).

---

## 8. Settings, Payout Accounts & Danger Zone Console

- **2-Column Layout**: Sticky section navigation (`w-52 shrink-0 space-y-1.5`; active pill `border-2 border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ar-shadow-pill)]`) paired with stacked `ar-card p-6` configuration cards (`Storefront Identity`, `Payout Schedule & Bank`, `Tax & VAT Receipts`, `Custom Domain`).
- **State Propagation Rule**: Saving changes (storefront handle `@studio_north`, payout cadence `Weekly` vs `Monthly`, default currency, or theme preference) MUST propagate immediately to `<CreatorStoreShell>` header branding, storefront cards, and `<CreatorPayoutLedger>` summary labels—never leave settings as disconnected dummy inputs.
- **Danger Zone Card**: `rounded-[var(--radius-card)] border-2 border-[var(--destructive)] bg-[var(--destructive-wash)] p-6 space-y-3` requiring typed handle confirmation (`Type "@studio_north" to unpublish store`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (Storefront Catalog + Payout Ledger)

Arcade's signature creator workspace pairs customer-facing drops with live creator accounting:
- **Catalog Stage (`templates/BrutalistProductCard.tsx`)**: Filter drops across `All` / `Icons` / `Templates` / `Audio`, search by product title or `@creator` handle, clear zero-match states via one-click `"Reset Filters"`, and toggle `Buy Now` → `In Bag` updating the live yellow bag counter badge.
- **Earnings & 10% Platform Fee Ledger (`templates/CreatorPayoutLedger.tsx`)**: Switch `7d` / `30d` / `All` windows in the sunshine-yellow summary header, inspect itemized sales, gross USD, and net 90% earnings in `font-mono tabular-nums`, and click `Request Payout` to transition the action button into mint settled state (`Sent $6,863`).

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Render crisp bordered `.ar-skeleton` blocks inside `ar-card` containers (`aria-busy="true"`) matching final card swatch height (`h-24`), title line, and price chip geometry—never soft rounded gray blobs.
- **Empty State**: `rounded-[var(--radius-card)] border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center flex flex-col items-center gap-3`:
  - `48×48` bordered icon badge (`rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)] shadow-[var(--ar-shadow-pill)]`)
  - Bold title (`text-sm font-bold text-[var(--foreground)]`) + concise next step + `.ar-btn-primary` CTA (`Publish First Drop` or `Reset Filters`).
- **Error Banner**: `rounded-[var(--radius-card)] border-2 border-[var(--destructive)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` (`role="alert"`) displaying exact error code (`PAYOUT_HOLD_402`), clear remediation text, and a `border-2 border-[var(--border)] bg-[var(--background)]` `Retry` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2.5` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] px-4 py-3 font-mono text-xs font-bold shadow-[var(--ar-shadow-card)] flex items-center gap-2.5`.
- **Tone Swatch**: `h-3 w-3 shrink-0 rounded-full border border-[var(--border)]` filled with `bg-[var(--success)]`, `bg-[var(--highlight)]`, or `bg-[var(--destructive)]`.
- **Lifecycle**: Auto-dismisses after `3.0s` (pausing on hover/focus) with a crisp `aria-label="Dismiss notification"` `X` button.

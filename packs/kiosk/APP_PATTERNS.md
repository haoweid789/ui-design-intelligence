# APP_PATTERNS.md — Kiosk Full-Stack Commerce UI Specification (v2.2.0)

**Purpose:** Editorial storefronts are only half of a commerce platform. When building merchant operations consoles, express checkouts, fulfillment queues, catalog/discount editors, customer auth flows, or payout settings, apply all **11 Kiosk production blueprints** below. Every class uses semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--accent)`, `var(--border)`, `var(--destructive)`) so Dark Obsidian-Teal and Light Express Checkout modes work seamlessly with zero hardcoded hexes.

---

## 1. AppShell + Accessible Mobile Drawer (`templates/MerchantConsoleShell.tsx`)

Use drop-in `templates/MerchantConsoleShell.tsx` or match its exact anatomy:
- **Universal Skip Link**: First focusable child (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]">Skip to content</a>`).
- **Outer Shell**: `min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`.
- **Sticky Console Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Left: Mobile menu button (`sm:hidden`, `aria-expanded={mobileOpen}`) + plain typographic brand wordmark (`Kiosk` / `Northstar Apparel`).
  - Center Desktop Pill Nav: Active tab uses `rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold` with `aria-current="page"`; inactive uses `text-[var(--muted-foreground)] hover:text-[var(--foreground)]`. Optional count badges render in `font-mono text-[10px] tabular-nums`.
  - Right: `⌘K` search button (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] font-mono text-[11px]`).
- **Accessible Mobile Drawer**: Full-height slide-over overlay (`bg-[var(--backdrop)] backdrop-blur-xs`) containing `<aside role="dialog" aria-modal="true" aria-label="Mobile merchant navigation">` with `Tab`/`Shift+Tab` focus trapping, `document.body.style.overflow = "hidden"` scroll lock, `Escape` dismissal, and automatic focus restoration back to the menu toggle button on close.

---

## 2. Command Palette (`⌘K` / `Ctrl+K` — `templates/CommandPalette.tsx`)

- **Global Keyboard Binding**: Listen for `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell level to toggle `<CommandPalette open={open} onClose={...} actions={...} />`.
- **Overlay & Frame**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs`; dialog container uses `w-full max-w-md overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-2xl` (`role="dialog" aria-modal="true" aria-label="Command palette"`).
- **Capture-Phase Nested Escape**: `window.addEventListener("keydown", onKeyDown, true)` intercepts `Escape` and calls `e.stopPropagation()` so closing `<CommandPalette />` never dismisses an underlying drawer simultaneously.
- **Commerce Command Groups**: Wire actions for `Jump to Order #KSK-4092`, `Create Discount Code`, `Dispatch Ready Labels`, `Switch Dark/Light Checkout Parity`, and `Open Payout Settings` with monospace shortcut hints (`G O`, `C D`, `T M`).

---

## 3. KPI & Telemetry Metric Strip

Compose with `<Sparkline />` (`templates/Sparkline.tsx`) and `<StatusBadge />` (`templates/StatusBadge.tsx`):
- **Grid**: `grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4`.
- **Standard Metric Tile**: `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5`.
- **Featured Conversion Tile**: `.kk-teal-card p-5` highlighting primary express conversion rate (`98.7%`, `+15.4%`).
- **Metric Typography**:
  - Label: `font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]`.
  - Primary Readout: `mt-2 font-mono text-2xl sm:text-[28px] font-semibold tabular-nums tracking-tight text-[var(--foreground)]` (e.g., `$128,490`, `98.7%`, `310 ms`, `42 orders`).
  - Delta Pill: Positive `rounded-full bg-[var(--accent-wash)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--accent)]`; negative `rounded-full bg-[var(--destructive-wash)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--destructive)]`.
  - Embedded `<Sparkline data={gmvSeries} label="7-day GMV velocity" height={34} />` placed below the readout.

---

## 4. Filterable Data Table, Batch Actions & Pagination (`templates/MerchantOrderFulfillment.tsx`)

- **Header Toolbar**: `flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3` housing live count (`aria-live="polite"`), `aria-pressed` pill tabs (`All`, `Unfulfilled`, `Ready`, `Shipped`), and a search field filtering by Order ID, customer name, or SKU.
- **Table Anatomy**:
  - Wrapper: `overflow-x-auto bg-[var(--background)]`.
  - `<thead>`: `border-b border-[var(--border)] font-mono text-[10.5px] uppercase text-[var(--muted-foreground)]`.
  - `<tbody>`: `divide-y divide-[var(--border)]`; rows use `hover:bg-[var(--surface)]/70 transition-colors`.
  - Selection Checkboxes: Native `<input type="checkbox" aria-label="Select order #KSK-4092" className="accent-[var(--primary)] cursor-pointer" />`.
  - Semantic Status Pills: `Shipped` uses `bg-[var(--accent-wash)] text-[var(--accent)]`; `Ready` uses `bg-[var(--info-wash)] text-[var(--info)]`; `Unfulfilled` uses `bg-[var(--warning-wash)] text-[var(--warning)]`.
  - Monetary & Order Columns: `font-mono font-semibold tabular-nums text-right`.
- **Batch Action & Pagination Footer**: `flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5` showing selected batch count (`font-mono text-[11px] tabular-nums`), `Prev` / `Next` controls (`Showing 1–20 of 84 orders`), and the pill `Dispatch Labels` button (`bg-[var(--primary)] text-[var(--primary-foreground)]`).

---

## 5. Forms, Product/Discount Editors, Toggles & Validation

- **Labeled Inputs (`<input>`, `<select>`, `<textarea>`)**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 py-2 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]`
- **Field Label & Helper**: `<label className="block text-xs font-medium text-[var(--foreground)] mb-1.5">` + `<p className="mt-1 text-[11px] text-[var(--muted-foreground)]">`.
- **Inline Validation Errors**: Apply `border-[var(--destructive)] bg-[var(--destructive-wash)]`, `aria-invalid="true"`, and `aria-describedby` linking `<p role="alert" className="mt-1 font-mono text-[11px] text-[var(--destructive)]">SKU code must follow KSK-XXXX format.</p>`.
- **Product / Promo Creation Pattern**: Provide an in-session form to add a new SKU (`Title`, `Unit Price`, `Inventory`, `Fulfillment Region`) or discount rule (`KIOSK20`, `20% off`, `Active` switch) that appends directly to the live catalog/order state with immediate feedback.
- **Merchant Toggle Switch**: `role="switch" aria-checked={enabled}` pill track (`h-5 w-9 rounded-full p-0.5 transition-colors`, `bg-[var(--primary)]` active vs `bg-[var(--surface)] border border-[var(--border)]` inactive) with `h-4 w-4 rounded-full bg-[var(--primary-foreground)]` thumb.
- **Webhook / Storefront Token Copy Field**: `flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs` with clipboard copy catching permission errors cleanly and toggling `"Copy"` → `"Copied"` for `1.8s` via `aria-live="polite"`.

---

## 6. Modals & Slide-Over Order Inspection Drawers

- **Confirmation Modal (Refund / Void Label)**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4`.
  - Panel: `w-full max-w-md rounded-[var(--radius-panel)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] p-5 shadow-2xl` (`role="dialog" aria-modal="true" aria-labelledby`).
  - Actions: Secondary `Cancel` (`border-[var(--border)] bg-[var(--surface)]`) + primary or `bg-[var(--destructive)] text-[var(--destructive-foreground)]` confirm trigger.
- **Slide-Over Order Detail Drawer**:
  - Container: `fixed inset-y-0 right-0 z-50 w-full max-w-lg border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-2xl flex flex-col`.
  - Preserves list scroll and active filter context behind it; includes sticky order header (`#KSK-4092` + `<StatusBadge />`), scrollable line-item breakdown and shipping timeline, and sticky footer (`Print Carrier Label`, `Issue Refund`).
  - **Nested Escape Contract**: When a refund modal opens on top of the order drawer, pressing `Escape` dismisses ONLY the refund modal first while preserving the open drawer.

---

## 7. Merchant & Customer Auth Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Architecture (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Editorial Brand Stage**: `.kk-teal-card` full-bleed panel featuring the `Kiosk` typographic wordmark, `300`-weight display headline (`"Unified commerce for modern merchants."`), and a live telemetry badge (`98.7% express conversion · 140+ currencies`).
  - **Right Auth Form Panel**: Centered `max-w-sm w-full rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7`:
    - Express Passkey / SSO buttons (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] py-2.5 text-xs font-medium hover:border-[var(--primary)]`) paired with crisp multi-path `<svg>` identity icons or Phosphor `Key` / `ShieldCheck` glyphs.
    - Labeled work email (`merchant@example.com`) and password fields with explicit inline validation and a pill `Sign in to Console` CTA (`bg-[var(--primary)] text-[var(--primary-foreground)]`).
    - Preview/demo builds MUST display a clear simulated-session notice (`"Preview mode — authenticates locally with zero external network calls."`).

---

## 8. Storefront Settings & Danger Zone Console

- **2-Column Layout**: Vertical section nav (`General`, `Checkout Theme`, `Currencies & Tax`, `Shipping & Labels`, `Danger Zone`) paired with stacked `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] p-5` cards.
- **Observable Settings Propagation Rule**: Provide explicit `Draft` / `Save Changes` / `Restore Defaults` controls for:
  1. Checkout theme parity (`Obsidian-Teal Dark` ↔ `Light Express Checkout`) toggling `data-theme` live.
  2. Default store currency (`USD $`, `EUR €`, `GBP £`, `JPY ¥`) updating formatted prices across Home, Fulfillment Queue, and Express Checkout.
  3. Default express promo code (`KIOSK20`, `WELCOME10`, or disabled) syncing immediately into `<StorefrontConversionCard />`.
- **Danger Zone Card**: `rounded-[var(--radius-card)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-5` requiring exact store handle confirmation (`Type "northstar-apparel" to archive storefront`) before enabling the destructive button.

---

## 9. Domain-Signature Interactive Workspace (Express Checkout + Conversion Split)

Anchor the primary interactive commerce showcase with `templates/StorefrontConversionCard.tsx` paired above or beside `templates/MerchantOrderFulfillment.tsx`:
- **Left Express Checkout Panel**: Live product card (`Modular Leather Tote`, `$48.00`), `-`/`+` quantity stepper (`1`–`10`), `KIOSK20` (`-20%`) promo code input with form submit, live `tabular-nums` subtotal/discount/total breakdown, and one-tap `Express Pay` trigger confirming `Order #KSK-4092 Confirmed` with `aria-live="polite"`.
- **Right Obsidian-Teal Analytics Panel (`.kk-teal-card`)**: `290.7deg` obsidian-teal gradient presenting `98.7%` light-weight (`font-light`) conversion readout, `+15.4%` mint uplift pill, `310 ms` median pay latency, and `Tokenized PCI Level 1 Vault` trust strip.

---

## 10. Loading Skeletons, Empty States & Gateway Error Banners

- **Loading Skeleton**: Use `.kk-skeleton` rectangles inside `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] p-4` (`aria-busy="true"`) matching exact KPI card heights and fulfillment table column widths—never generic spinning loaders alone.
- **Empty Fulfillment Queue**: `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-10 text-center flex flex-col items-center gap-3`:
  - `48×48` rounded icon well (`rounded-[var(--radius-card)] bg-[var(--accent-wash)] text-[var(--accent)]`) with Phosphor `Package` icon.
  - Heading (`"All orders fulfilled"`) + single-line guidance + pill CTA (`Reset filters` or `Create manual order`).
- **Gateway / Payment Error Banner**: `rounded-[var(--radius-card)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` (`role="alert"`) displaying exact error code (`GATEWAY_TIMEOUT_504`), merchant impact, and a `Retry Capture` button (`bg-[var(--card)] border border-[var(--border)]`).

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] px-4 py-3 text-xs shadow-2xl flex items-center gap-2.5`.
- **Semantic Icon & Lifecycle**: Pair with Phosphor `CheckCircle` (`text-[var(--accent)]`), `Warning` (`text-[var(--warning)]`), or `XCircle` (`text-[var(--destructive)]`), auto-dismiss after `3.0s` (pausing on hover/focus), and include an explicit `X` close button (`aria-label="Dismiss notification"`).

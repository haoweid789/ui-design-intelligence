# APP_PATTERNS.md — Cipher Full-Stack Developer Console Specification (v2.2.0)

**Purpose:** Beyond editorial serif landing stages, developer platforms live inside API consoles, webhook inspectors, key vaults, DNS domain verification screens, and billing dashboards. Apply these **11 Cipher production blueprints** across every console and SaaS view. Every class binds strictly to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--cp-surface-deep)`, `var(--card)`, `var(--surface)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--accent-foreground)`, `var(--border)`, `var(--success)`, `var(--warning)`, `var(--destructive)`) so Dark (`#000000`/`#141517`) and Light (`#fafafa`/`#ffffff`) modes work identically out of the box.

---

## 1. AppShell + Accessible Mobile Drawer (`templates/ApiConsoleShell.tsx`)

Use drop-in `templates/ApiConsoleShell.tsx` or match its exact semantic anatomy:
- **Skip Link**: First focusable element inside the root shell (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-[var(--accent-foreground)]">Skip to content</a>`).
- **Outer Shell**: `min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`.
- **Sticky Frosted Topbar**: `sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6`.
  - Left: Mobile toggle (`sm:hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-1.5`) + workspace brand mark (`Cipher Console`).
  - Center: Horizontal navigation buttons (`aria-current="page"` on active tab: `bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold`; inactive: `text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]`) with optional `font-mono tabular-nums` count badges.
  - Right: `⌘K` search button (`rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--cp-surface-deep)] px-2.5 py-1 font-mono text-[11px]`).
- **Accessible Mobile Dialog Drawer**: Overlays `bg-[var(--backdrop)] backdrop-blur-xs`, renders `role="dialog" aria-modal="true" aria-label="Mobile console navigation"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the hamburger toggle button.
- **Main Workspace**: `<main id="main-content" className="flex-1 bg-[var(--app-bg)] p-4 sm:p-6">`.

---

## 2. Keyboard Command Palette (`⌘K` / `Ctrl+K` — `templates/CommandPalette.tsx`)

- **Global Hotkey**: Wire `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` at the shell root to toggle `<CommandPalette open={open} onClose={...} actions={...} />`.
- **Overlay Backdrop**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs`.
- **Dialog Panel**: `cp-card-sheen w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-2xl` (`role="dialog" aria-modal="true"`).
- **Keyboard Discipline**: Supports real-time query filtering, `ArrowDown` / `ArrowUp` cursor traversal (`bg-[var(--accent-wash)]` active row highlight), `Enter` action invocation, and `Escape` dismissal (`e.stopPropagation()` so nested overlays close one layer at a time).

---

## 3. KPI & Telemetry Metric Strip

Pair `.cp-card-sheen` containers with `templates/Sparkline.tsx` and `templates/StatusBadge.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`.
- **Card Frame**: `cp-card-sheen rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5`.
- **Anatomy**:
  - Label Row: `flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]` with optional live indicator dot (`.cp-live-dot h-1.5 w-1.5 rounded-full bg-[var(--success)]`).
  - Metric Figure: `mt-2 font-mono text-[28px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]` (`99.98%`, `34ms`, `1,420,890`).
  - Delta Pill: `rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[11px] tabular-nums` using `--success-wash` / `--success` for positive delivery trends or `--destructive-wash` / `--destructive` for elevated bounce rates.
  - Embedded `<Sparkline data={series} label="24h email delivery throughput" height={32} />` placed below the metric (`mt-3`).

---

## 4. Filterable Data Table & Pagination

Use `templates/WebhookDeliveryTable.tsx` for signed webhook streams, or compose generic API log tables (Emails, Domains, API Keys) with matching anatomy:
- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--cp-surface-deep)] px-4 py-3`.
  - Filter Chips: `rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] uppercase cursor-pointer` — active uses `bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold`; inactive uses `border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]`.
  - Search Box: `rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--card)] pl-8 pr-3 py-1.5 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Table Structure**:
  - Container: `cp-card-sheen overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)]`.
  - Header (`<thead>`): `border-b border-[var(--border)] bg-[var(--cp-surface-deep)] font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]`.
  - Body (`<tbody>`): `divide-y divide-[var(--border)]` with hover highlight `hover:bg-[var(--accent-wash)]/40 transition-colors`.
  - Status Column: `<StatusBadge label="HTTP 200" tone="success" />` or `<StatusBadge label="HTTP 422" tone="error" />`.
  - Numeric/ID Columns: `font-mono text-xs tabular-nums text-[var(--foreground)]`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--cp-surface-deep)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` bordered surface buttons (`Showing 1–25 of 1,420`).

---

## 5. Forms, Inputs, Checkboxes, Toggles, API Key Vault & Validation

- **Text / Email / Domain / Select Inputs**:
  `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--cp-surface-deep)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`
- **Field Label & Helper**: Label in `block mb-1.5 font-mono text-xs font-medium text-[var(--foreground)]`; helper in `mt-1 text-xs text-[var(--muted-foreground)]`.
- **Inline Validation Error**:
  - Input modifier: `border-[var(--destructive)] bg-[var(--destructive-wash)]` with `aria-invalid="true"` and `aria-describedby`.
  - Error copy (`role="alert"`): `mt-1 font-mono text-[11px] text-[var(--destructive)]`.
- **Checkbox**: `h-4 w-4 rounded-[var(--radius-sm)] border border-[var(--input)] accent-[var(--accent)]`.
- **Toggle Switch (`role="switch"`)**: Track `h-5 w-9 rounded-full p-0.5 transition-colors` (`bg-[var(--accent)]` checked, `bg-[var(--muted)] border border-[var(--border)]` unchecked) with thumb `h-4 w-4 rounded-full bg-[var(--foreground)]` (or `var(--accent-foreground)` when active).
- **Masked API Key Copy Row**: `flex items-center justify-between gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--cp-surface-deep)] px-3.5 py-2 font-mono text-xs tabular-nums text-[var(--foreground)]` displaying `cph_live_99a1••••••••4f82` with reveal/copy buttons updating `"Copy"` -> `"Copied"` for `1.6s` (`aria-live="polite"`).

---

## 6. Modals & Slide-Over Detail Drawers

- **Confirmation / Create-Key Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 backdrop-blur-xs`.
  - Frame: `cp-card-sheen w-full max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-2xl`.
  - A11y Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps keyboard focus, dismisses on `Escape`, close `X` icon, and backdrop click, and restores focus to the trigger control. Nested `Escape` dismisses only the topmost layer first.
- **Slide-Over Email / Trace Detail Drawer**:
  - Frame: `fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-2xl`.
  - Regions: Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`), independently scrollable JSON/SMTP header body (`flex-1 overflow-y-auto p-5`), and sticky footer (`border-t border-[var(--border)] bg-[var(--cp-surface-deep)] px-5 py-3 flex justify-end gap-2`).

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Desktop Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Obsidian Brand Panel**: Relative `bg-[var(--background)]` panel layered with `--cp-conic-beam` studio lighting, displaying the `Cipher` wordmark, monumental `Newsreader` display heading (`"Email built for engineering teams."`), and a compact `.cp-card-sheen` live infrastructure readout (`"99.98% delivered · 34ms median API latency · TLS 1.3"`).
  - **Right Auth Form Panel**: Centered `max-w-sm w-full` `.cp-card-sheen rounded-[var(--radius-lg)] p-7`:
    - Cyan-ice eyebrow pill (`Console Access` / `Create API Workspace`)
    - SSO buttons (`w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] py-2.5 flex items-center justify-center gap-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer`): `"Continue with Repository SSO"` and `"Sign in with Passkey"` using crisp multi-path inline `<svg>` marks (never single letters).
    - Hairline `or` divider (`border-t border-[var(--border)]`).
    - Work email (`dev@example.com`) + password or magic-link CTA (`cp-btn-primary w-full py-2.5 text-sm font-medium`).

---

## 8. Settings, Sending Domains (DKIM/SPF) & Danger Zone

- **2-Column Layout**: Sticky section rail (`w-52 shrink-0`, active link `bg-[var(--accent-wash)] text-[var(--foreground)] font-medium rounded-[var(--radius-sm)]`) paired with stacked `.cp-card-sheen p-6` cards (`Workspace Profile`, `Sending Domains & DKIM`, `Webhook Signing Secrets`, `API Rate Limits & Plan`).
- **Observable Propagation Rule**: Updating workspace name, default sending domain (`mail.example.com`), region (`us-east-1` / `eu-central-1`), or theme preference (`dark` / `light`) MUST immediately update the console header, SDK snippets, and target screens—never act as a disconnected mock form.
- **Danger Zone Card**: `rounded-[var(--radius-lg)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring explicit typed confirmation (`Type "mail.example.com" to revoke domain`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (SDK Playground + Live Webhook Stream)

Cipher's defining workspace unites request execution and delivery verification side by side:
- **Primary Split Layout (`grid-cols-1 xl:grid-cols-12 gap-5`)**:
  - **SDK Execution Column (`xl:col-span-6`)**: Mount `<SdkEmailTester />` (`templates/SdkEmailTester.tsx`) allowing developers to switch `Node`, `Go`, and `cURL`, edit the RFC 2606 test recipient (`dev@example.com`), copy the live snippet, and trigger `"Test Send"` to observe immediate `200 OK` ID and millisecond latency feedback.
  - **Signed Webhook Stream Column (`xl:col-span-6`)**: Mount `<WebhookDeliveryTable />` (`templates/WebhookDeliveryTable.tsx`) allowing engineers to filter `all` / `2xx` / `errors`, smoothly expand signed `POST` JSON payloads via `.cp-accordion-body`, and click `"Replay"` on failed `HTTP 422` deliveries to watch them recover to `HTTP 200` live.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Render `.cp-skeleton` blocks matching final row/card heights inside `.cp-card-sheen` containers (`aria-busy="true"`). Pause ambient pulse offscreen via `[data-offscreen="true"]`.
- **Empty State**: `cp-card-sheen p-10 text-center flex flex-col items-center gap-3`:
  - `44×44` icon frame (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--cp-surface-deep)] flex items-center justify-center text-[var(--accent)]`) with a Phosphor icon (`PaperPlaneTilt` or `WebhooksLogo`).
  - Concise heading (`text-sm font-medium text-[var(--foreground)]`: `"No webhook deliveries recorded in this window"`).
  - One-sentence guidance + `.cp-btn-primary` CTA (`"Send Test Email"`).
- **Error Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` displaying HTTP status code (`HTTP 503`), human message, and a bordered `Retry` button.

---

## 11. Toast Notification System

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Frame**: `cp-card-sheen rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] px-4 py-3 font-mono text-xs text-[var(--popover-foreground)] shadow-2xl flex items-center gap-2.5`.
- **Semantic Status Dot**: `h-2 w-2 rounded-full` bound to `bg-[var(--success)]`, `bg-[var(--warning)]`, or `bg-[var(--destructive)]`.
- **Lifecycle**: Auto-dismisses after `2.8s` (pausing countdown on hover/focus) with a keyboard-focusable `X` close button (`aria-label="Dismiss notification"`).

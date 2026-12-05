# APP_PATTERNS.md — Broadsheet Full-Stack Editorial & CMS Blueprints (v2.2.0)

**Purpose:** Production technology publications and headless editorial CMS storefronts share a unified workflow—breaking front-page coverage, chronological StoryStream curation, long-form dispatch reading, schema editing, readership telemetry, reader subscriptions, and newsroom settings. Implement these **11 Broadsheet screen blueprints** bound strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--destructive)`) so Dark (`#111114`) and Broadsheet Paper Light (`#fafaf9`) modes switch cleanly with zero soft drop shadows.

---

## 1. Landing / Magazine Front Page

- **Composition**: `<EditorialStreamShell>` (live-wire ticker + sticky `1px` hairline masthead) → Full-bleed cover hero with `Space Grotesk` `40px`–`88px` display headline (`<ScrollReveal variant="headline">`), thin-weight `Inter` whisper kicker (`19px` `font-light uppercase tracking-[0.10em]`), and high-contrast acid-mint primary CTA (`bs-btn-primary`) → Dual-column saturated `<FeatureBlockCard variant="mint">` and `<FeatureBlockCard variant="violet">` showcase → 12-column main section pairing `<StoryStreamTimeline>` (8 cols) with a right-hand hardware verdict & readership `<Sparkline>` column (4 cols).
- **Rhythm**: Use `64px` vertical canvas breaks (`py-16`) between saturated color-block bands so `#111114` canvas voids reset the reader's eye.

---

## 2. AppShell / Editorial CMS Workspace (`templates/EditorialStreamShell.tsx`)

- **Universal Skip Link**: First focusable child: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`.
- **Live-Wire Ticker Strip**: `bg-[var(--bs-ticker-bg)] border-b border-[var(--border)]` with `LIVE WIRE` pill, `.bs-ticker-track` headlines, `IntersectionObserver` `data-offscreen` pause, and explicit `Pause`/`Play` toggle button (`aria-pressed`).
- **Sticky Hairline Masthead (`h-16`)**: `sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bs-topbar-bg)] backdrop-blur-md`. Displays `Space Grotesk` wordmark + mono edition subtitle (`VOL. 14 · TECH WIRE`), desktop `.bs-category-pill` section tabs (`aria-current="page"`), `⌘K` search pill, and primary acid-mint `Subscribe` pill CTA.
- **CMS Workspace Split**: Inside `<main id="main-content">`, pair a collapsible left desk rail (`w-60 border-r border-[var(--border)] bg-[var(--app-bg)]`, document types: `Dispatches`, `Reviews`, `Live Blogs`, `Schemas`, `Webhooks`) with a central structured block editor canvas (`bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--border)]`) and a live StoryStream preview rail.
- **Accessible Mobile Drawer**: `role="dialog" aria-modal="true" aria-label="Mobile editorial navigation"` over `bg-[var(--surface)] border-b border-[var(--bs-border-strong)]`, closing on nested `Escape` (`e.stopPropagation()`) and restoring focus to the menu button.

---

## 3. List / Chronological Activity + Search & Filter (`templates/StoryStreamTimeline.tsx`)

- **Toolbar**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4` housing desk filter pills (`All`, `Hardware`, `AI`, `Reviews`, `Policy` with `aria-pressed`), a `"Saved (N)"` violet toggle pill, and a `4px`-radius typewriter search field (`rounded-[var(--radius-input)] border-[var(--input)] focus:border-[var(--primary)]`).
- **Chronological Rail**: `<ol className="relative space-y-4 border-l border-dashed border-[var(--bs-rail)] pl-4 sm:pl-6">` with `#3cffd0` spine markers, `JetBrains Mono` UPPERCASE `UTC` timestamps, `20px` story tiles alternating slate (`default`) and saturated accent blocks (`mint`, `violet`, `spotlight`), interactive bookmark stars (`.bs-bookmark-snap`), and safe clipboard permalink copy.
- **CMS Activity Table Variant**: When listing structured CMS drafts or webhook deliveries, wrap in `overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)]` with `bs-mono-caps` column headers, `border-b border-[var(--border)]` hairline rows, `<StatusBadge />` states (`live`, `exclusive`, `review`, `correction`, `neutral`), and `font-mono tabular-nums` timestamps/payload sizes.

---

## 4. Detail View (Long-Form Dispatch & Hardware Review Reader)

- **Header Band**: Breadcrumb desk kicker (`bs-mono-caps text-[var(--primary)]`), `<StatusBadge />`, `Space Grotesk` H1 (`36px`–`64px`, `-0.035em` tracking), thin `Inter` deck (`19px`), byline row (author avatar `rounded-full`, `BY MARA CHEN`, `UPDATED 14:42 UTC`, `6 MIN READ`), bookmark button, and copy-link control.
- **Media Frame**: `rounded-[var(--radius-sm)] border border-[var(--bs-image-frame)] overflow-hidden aspect-[16/9]` with crisp `bs-mono-caps` photo credit below—static on hover.
- **Reading Column & Verdict Sidebar**: `68ch` `Inter` body (`16px`–`18px`, `leading-[1.65]`) paired with a sticky right sidebar card (`rounded-[var(--radius-feature)] bg-[var(--bs-tile-amber)] text-[var(--bs-tile-amber-ink)] p-6` for hardware review scorecards displaying `9.2 / 10` in `JetBrains Mono`, `PROS` / `CONS` bullet lists, and lab benchmark sparklines).

---

## 5. Settings Affecting Target Screens

- **Layout**: 2-column settings grid (`w-56` left desk rail with active `border-l-2 border-[var(--primary)] bg-[var(--accent-wash)]` + stacked `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6` panels: `Reading Appearance`, `StoryStream Wire`, `Newsletter Alerts`, `CMS API Keys`, `Danger Zone`).
- **Observable Target-Screen Propagation**:
  - Switching **Theme Mode** (`Dark Editorial` / `Broadsheet Paper`) immediately toggles `data-theme="dark"` ↔ `data-theme="light"` across every shell, story tile, and sparkline.
  - Toggling **Auto-Scroll Live Wire Ticker** immediately updates `tickerPaused` in `<EditorialStreamShell />`.
  - Selecting **Default Home Desk** (`StoryStream`, `Hardware`, `AI & Compute`, `Reviews`) updates the active section tab and pre-filters `<StoryStreamTimeline />`.
  - Toggling **Compact Timestamps (`UTC` vs `Relative`)** updates every `<time>` marker along the timeline spine.
- **Danger Zone**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-6` requiring typed confirmation (`Type "REVOKE KEYS" to confirm`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 6. Docs & Headless CMS API Reference

- **3-Column Docs Shell**: Left sticky navigation tree (`Schema Types`, `StoryStream Query API`, `Live Webhooks`, `SDK Quickstart`), center documentation prose (`max-w-[70ch]`, `Space Grotesk` headings, `Inter` body), and right sticky `On This Page` anchor list + curl/TypeScript code panel.
- **Code Blocks**: `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] overflow-hidden` with a `border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2` header bar showing filename/endpoint in `bs-mono-caps`, HTTP method pill (`GET` in `--success-wash`, `POST` in `--exclusive-wash`), and safe `Copy` button swapping to `Check` for `1.8s`.
- **Command Search (`templates/CommandPalette.tsx`)**: `⌘K` opens the hairline-bordered palette to jump directly between endpoints, schema guides, and live dispatches.

---

## 7. Pricing & Reader Membership Storefront

- **3-Column Membership & CMS Tier Grid**: `grid grid-cols-1 md:grid-cols-3 gap-6` with billing cadence toggle (`Monthly` / `Annual · Save 20%` pill switch updating prices live in `font-mono tabular-nums`).
- **Tier Differentiation (Color-Block Elevation, Zero Shadow)**:
  - **Reader Free**: `rounded-[var(--radius-feature)] border border-[var(--border)] bg-[var(--card)] p-6` (`$0/mo`, public StoryStream + daily digest).
  - **Broadsheet Pro (Featured)**: Polarity-elevated acid-mint or electric violet card (`bg-[var(--bs-tile-violet)] text-[var(--bs-tile-violet-ink)] border-[var(--bs-tile-violet)] p-7`, `$12/mo`, ad-free long-form, audio dispatches, hardware lab datasets) with crisp high-contrast pill CTA.
  - **Newsroom CMS Enterprise**: `rounded-[var(--radius-feature)] border border-[var(--primary)] bg-[var(--surface)] p-6` (`$149/mo`, multi-desk schema branching, webhook firehose, SSO).

---

## 8. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Split Editorial Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Color-Block Masthead Panel**: Full-height electric violet (`bg-[var(--bs-tile-violet)] text-[var(--bs-tile-violet-ink)]`) or dark grid-patterned panel showcasing the bold `BROADSHEET` wordmark, editorial promise (`"Real-time tech journalism and structured publishing without the noise."`), and a crisp `1px` framed subscriber stat readout (`48,200 PRO READERS · 99.98% WIRE UPTIME`).
  - **Right Hairline Form Card**: Centered `max-w-sm w-full rounded-[var(--radius)] border border-[var(--bs-border-strong)] bg-[var(--card)] p-7`:
    - Simulated-auth disclosure chip where demo access is offered (`"Demo Newsroom Account — local browser state only"`).
    - Passkey & Magic-Link buttons with crisp Phosphor icons (`LockSimple`, `Lightning`).
    - Typewriter-edged (`rounded-[var(--radius-input)]`) email (`editor@example.com`) and password inputs with inline validation (`aria-invalid="true"`, `role="alert"`) and full-width `bs-btn-primary` submit pill.

---

## 9. Create / Edit Dispatch & CMS Document Form

- **Toolbar**: Sticky top publish strip displaying draft status (`<StatusBadge tone="review" label="DRAFT · UNSAVED" />`), last autosave timestamp (`font-mono tabular-nums`), `"Preview Tile"` toggle, and `"Publish to StoryStream"` primary acid-mint CTA.
- **Structured Fields**:
  - **Desk Selector**: Radio pill group (`Hardware`, `AI`, `Reviews`, `Policy`) with `aria-pressed`.
  - **Color-Block Tone Selector**: Interactive swatch selector (`Slate`, `Acid Mint`, `Electric Violet`, `Signal Amber`, `Hot Coral`, `Spotlight`) updating an adjacent live `<FeatureBlockCard />` preview immediately.
  - **Headline, Kicker & Deck Inputs**: `rounded-[var(--radius-input)]` inputs with live mono character counters (`64 / 90 CHARS`, turning `var(--warning)` above `80` and `var(--destructive)` above `90`).
  - **Validation & Confirmation**: Submitting invalid fields highlights borders in `var(--destructive)` with `role="alert"` helper copy; valid publish appends the dispatch to the top of `<StoryStreamTimeline>` and fires a `role="status"` toast.

---

## 10. Empty, Loading & Error States

- **Loading Skeleton**: Mirror StoryStream tile proportions (`1px` bordered `rounded-[var(--radius)] bg-[var(--card)] p-5` containing `.bs-skeleton` timestamp bar, `h-6` headline bar, and two `h-3.5` deck bars with `aria-busy="true"`). Pause `.bs-skeleton` offscreen via `[data-offscreen="true"]`.
- **Empty State**: `rounded-[var(--radius)] border border-dashed border-[var(--bs-border-strong)] bg-[var(--surface)] p-8 text-center space-y-3` displaying a crisp `Space Grotesk` message (`"No dispatches match that filter."`), helper line, and `bs-btn-primary` `"Reset Stream Filters"` CTA.
- **Error / Wire Disconnect Banner (`role="alert"`)**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` presenting concrete telemetry (`"StoryStream sync timed out (504). Showing cached dispatches from 14:42 UTC."`) and a crisp outlined `"Retry Sync"` button.
- **Toast Region (`role="status" aria-live="polite"`)**: Fixed bottom-right stack (`fixed bottom-5 right-5 z-50`), flat `1px` `border-[var(--primary)] bg-[var(--popover)] text-[var(--foreground)] rounded-[var(--radius)] px-4 py-3` frame (zero soft shadow), auto-dismissing after `3.0s` (paused on hover/focus) with an `X` dismiss button.

---

## 11. Editorial Masthead Footer

- **Anatomy**: Full-width `border-t border-[var(--bs-border-strong)] bg-[var(--app-bg)] text-[var(--foreground)]` band anchoring the page with:
  1. Oversized `Space Grotesk` `BROADSHEET` footer wordmark (`48px`–`72px`, tight `-0.04em` tracking) + one-line colophon (`"Independent technology journalism & structured editorial publishing."`).
  2. Four structured navigation columns (`DESKS`, `REVIEWS & LABS`, `CMS PLATFORM`, `COLOPHON`) headed in `bs-mono-caps text-[11px] text-[var(--primary)]` with links shifting to `var(--bs-link-hover)` on hover.
  3. Inline newsletter dispatch signup form (`4px` input `reader@example.com` + acid-mint `Join Wire` pill button with live confirmation).
  4. Bottom legal & feed utility bar (`© 2026 Broadsheet · RSS · Atom · JSON Feed · Ethics & Corrections · broadsheet.example.com`) separated by a `1px` `border-[var(--border)]` rule.

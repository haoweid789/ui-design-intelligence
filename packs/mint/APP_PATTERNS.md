# Mint — Developer Docs — Application & Screen Patterns (`v2.2.0`)

All 11 screen blueprints below follow a single cohesive sample product workflow: **Northstar Cloud API (`api.northstar.example.com`)**—a developer documentation portal where engineers authenticate with bearer tokens, configure webhook endpoints, inspect REST responses in a live Try-It playground, review delivery telemetry, and manage API preferences.

---

## 1. Landing — Developer Portal Home

- **Layout**: Sticky `56px` drafting topbar (`Northstar Docs`, version chip `v2.4`, `⌘K` search pill, theme toggle) over a `1200px` centered drafting sheet bordered by `1px solid var(--border)` rules and a faint top `var(--mt-hero-wash)`.
- **Hero Content**:
  - Monospace eyebrow (`NORTHSTAR PLATFORM API · V2.4`) in `var(--mt-emerald-deep)`.
  - Tight-tracked `48px` `Inter` headline (`Build reliable webhooks and event pipelines in minutes.`).
  - Lead paragraph (`17px`, `max-w-[58ch]`, `var(--muted-foreground)`).
  - Single filled leaf-emerald primary button (`Read Quickstart`) paired with one hairline secondary button (`Explore REST API`) and an interactive `⌘K` search trigger.
  - **Right-Column Interactive Code + DOM-First Request Trace Card**: Pair the multi-language SDK `.mt-code-slab` (`TypeScript` / `Python` / `cURL`) directly above a **DOM-First API Request Trace Waterfall & Header Inspector Card** (never a flat `<svg><rect><text>` 3-box schematic):
    - **Request Header Bar**: `GET /v2/projects` · synced active SDK chip (`TypeScript SDK` / `Python SDK` / `cURL CLI`) · `200 OK · 64ms p95` status pill.
    - **Proportional DOM Waterfall Stages**: 3 clickable `<button>` stage rows (`01 Client Auth · 12ms`, `02 Edge Gateway · 19ms`, `03 JSON Spec · 33ms`) with `>= 11px` mono IDs/metrics, `>= 12.5px` semibold titles, dedicated left gutter connectors + semantic LEDs (never crossing text), upstream/active/downstream highlighting, ruler ticks (`0ms`..`64ms`), and emerald/slate proportional timing bars.
    - **Flush Hairline 3-Row Telemetry Strip**: Displays headers and validation checks for the selected stage (`x-request-id`, `cache-control`, `schema-validate`, synced `x-sdk-runtime`) with `tabular-nums` check timings and status dots—responding cleanly across `1440px`, `700px`, and `390px` with `0px` horizontal overflow.
- **Below the Fold**:
  - 3-column Quickstart card grid (`.mt-sheet-card` inside `<ScrollReveal>` with `0ms` / `55ms` / `110ms` staggers): *Authentication*, *Webhook Verification*, *TypeScript & Go SDKs*.
  - 2-column split showcasing `<CalloutCodeCard />` (`client.ts` / `verify.py`) beside 3 stacked `<EndpointMetricCard />` telemetry tiles with `<Sparkline />` (`99.99%` Uptime, `64 ms` p95 Latency, `1.4M/min` Events).

---

## 2. AppShell / Workspace — 3-Column Documentation Portal (`DocsPortalShell`)

- **Structure**:
  1. **Topbar (`56px`, sticky)**: Mobile drawer toggle (`< 1024px`), desktop horizontal sidebar collapse button (`>= 1024px`), brand mark + version selector listbox (`v2.4`, `v2.3`, `v1.9 LTS`), `⌘K` search trigger, SDK/REST shortcuts, and Light/Dark theme switch.
  2. **Left Sidebar (`256px` on `var(--surface)`)**: Collapses horizontally in its entirety when toggled, defaults closed on mobile inside a backdrop drawer, and preserves the active doc on toggle. Groups (`GETTING STARTED`, `REST REFERENCE`, `SDK GUIDES`) render `.mt-rail-item` rows with `.mt-rail-indicator` (`rail-indicator-slide`) on the active document and compact HTTP method badges.
  3. **Center Reading Sheet (`flex-1`, `max-w-[74ch]`)**: Pure white `#ffffff` (`#0b1110` dark) prose column with clear breadcrumb, `h1`, prose sections, callouts, code cards, and previous/next pagination footer.
  4. **Sticky Right Rail (`288px–320px`, `>= 1280px`)**: `ON THIS PAGE` TOC with `.mt-toc-active` indicator (`toc-heading-fade`) above the pinned `ApiPlaygroundPanel` widget.

---

## 3. List / Activity + Search & Filter — Endpoint Directory & Delivery Log

- **Top Filter Bar**: Blueprint-ruled bar housing live keyword input, HTTP method filter toggles (`ALL`, `GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and status filter (`2xx`, `4xx`, `5xx`).
- **Endpoint Directory Table**: Monospace route path (`/v2/workspaces/{id}/webhooks`), color-coded `<StatusBadge />`, lifecycle badge (`STABLE`, `BETA`, `DEPRECATED`), p95 latency (`mt-mono`, right-aligned), and click-to-open detail drawer/route.
- **Webhook Delivery Log**: Compact tabular rows displaying Delivery ID (`dlv_01J9M8`), timestamp (`UTC`), HTTP response badge (`200 OK` emerald, `429` amber, `502` crimson), duration (`84 ms`), and one-click `Replay` button.
- **Global Search**: Triggering `⌘K` opens `<CommandPalette />` filtering guides, endpoints, SDKs, and portal actions with `ArrowUp`/`ArrowDown`/`Enter` and nested `Escape`.

---

## 4. Detail View — REST Endpoint Reference + Live Try-It

- **Header**: `<StatusBadge tone="post" label="POST" />` + `<StatusBadge tone="stable" label="STABLE" />` beside copyable monospace route `/v2/workspaces/{workspace_id}/webhooks`.
- **Left / Center Prose Column**:
  - Endpoint summary, rate-limit note (`120 req/min per token`), and scope requirement (`webhooks:write`).
  - Blueprint-ruled **Path & Query Parameters** table (property name in `.mt-inline-code`, type badge `string | integer`, crimson `REQUIRED` pill, description).
  - **Request & Response Schema** collapsible object tree with copyable field paths.
  - `<CalloutCodeCard />` highlighting HMAC-SHA256 signature verification.
- **Right Rail (`ApiPlaygroundPanel`)**: Live editable parameters, editable JSON payload, language switcher (`cURL`, `TS`, `Python`, `Go`), spring-confirmed `Copy`, and `Send Request` executing with a **DOM-First Request Trace Waterfall & Header Inspector** (3 clickable proportional HTML stages synced to response latency and active SDK tab + flush hairline 3-row header/check strip) paired with `.mt-json-reveal` status + response body.

---

## 5. Settings Affecting Target Screens — Portal & Sandbox Preferences

Settings MUST visibly mutate target documentation and playground surfaces rather than sitting as decorative toggles:

| Setting Control | Stored Preference | Observable Target Impact |
| :--- | :--- | :--- |
| **Default SDK Language** (`cURL` / `TypeScript` / `Python` / `Go`) | `mint.sdkLang` | Immediately selects the active code tab across all `<CalloutCodeCard />` blocks and `<ApiPlaygroundPanel />` snippets. |
| **Sandbox Base Environment** (`Sandbox` / `Staging EU` / `Localhost`) | `mint.baseUrl` | Rewrites the interpolated request URL in `ApiPlaygroundPanel` (`https://sandbox.northstar.example.com` vs `http://localhost:8787`). |
| **Appearance Theme** (`Light Drafting` / `Dark Pine-Slate`) | `mint.theme` | Toggles `[data-theme="light"]` / `[data-theme="dark"]` on `DocsPortalShell` across every route. |
| **Code Line Numbers** (`On` / `Off`) | `mint.lineNumbers` | Shows or hides the tabular line-number gutter inside every `<CalloutCodeCard />`. |
| **Prose Reading Density** (`Comfortable 68ch` / `Compact 74ch`) | `mint.density` | Adjusts prose measure and vertical spacing across guide pages. |

---

## 6. Docs / API Guides & Changelog Hub

- **Versioned MDX Guides**: Breadcrumb trail (`Guides / Authentication / Scoped Tokens`), last-updated monospace stamp (`Updated Dec 2026`), structured `h2`/`h3` headings linked to the sticky TOC, numbered step lists with inline `.mt-inline-code` chips, and previous/next guide navigation cards.
- **Release Changelog Stream**: Vertical `1px solid var(--border)` timeline rail with emerald version dots (`v2.4.0`, `v2.3.2`), date in `mt-mono`, semantic change badges (`ADDED`, `CHANGED`, `DEPRECATED`), and collapsible migration diffs inside `.mt-code-slab`.

---

## 7. Pricing — Developer API Tiers

- **3-Column Blueprint Grid**:
  1. **Starter (Free)**: White `.mt-sheet-card`, `50,000` API calls/mo, 3 webhook endpoints, community docs access, hairline secondary CTA.
  2. **Scale ($79/mo — Featured)**: `2px solid var(--mt-emerald)` border, subtle `var(--accent-wash)` top header strip, `5,000,000` API calls/mo, 30-day delivery replay, custom docs domain, filled leaf-emerald primary CTA.
  3. **Enterprise (Custom)**: Dedicated regional clusters, SAML SSO, 99.99% SLA, audit logs, hairline secondary CTA.
- **Feature Comparison Matrix**: Blueprint-ruled table below tiers with tabular limits, sticky header row, and emerald check icons (`CheckCircle`).

---

## 8. Auth — Developer Sign-In & Token Provisioning

- **Centered Drafting Card (`max-w-[420px]`)**: Set over subtle `.mt-drafting-stage` dot-grid with blueprint framing lines.
- **Controls**: Work email input (`dev@arbor.example.com`), password/SSO passkey option, leaf-emerald primary submit (`Sign in to Northstar`), clear inline validation in `var(--destructive)`, and post-login redirect to API Keys workspace.

---

## 9. Create / Edit Form — Register Webhook Endpoint

- **Single-Column Precision Form (`max-w-[640px]`)**:
  - Endpoint URL (`https://hooks.vesper.example.com/events`) with live HTTPS validation.
  - Event Subscriptions checklist grouped by resource (`deployment.ready`, `schema.updated`, `token.rotated`).
  - Retry Policy selector (`Exponential · 6 attempts` / `Fixed · 3 attempts`) and Secret Rotation cadence (`30d` / `90d`).
  - On submit: displays a copy-once signing secret callout (`whsec_kestrel_...`) with `.mt-copy-pop` confirmation and appends the new endpoint directly to the Directory list.

---

## 10. Empty, Loading & Error States

- **Empty State**: Centered blueprint card with `BookOpen` or `TerminalWindow` icon in `var(--mt-surface-raised)`, concise diagnosis (`No endpoints match "billing"`), and a one-click `Reset filters` button.
- **Loading State**: Structured `.mt-skeleton` bars mimicking the 3-column prose + code slab geometry (never a lone generic spinner) with `[data-offscreen="true"]` animation pause.
- **Error State**: `<CalloutCard tone="danger" title="429 Rate Limit Exceeded">` displaying exact `Retry-After: 18s` header in `.mt-mono`, request trace ID (`req_01J9M7`), and an actionable `Retry Request` button.

---

## 11. Footer — Ruled Drafting Footer

- **Layout**: Top `1px solid var(--border)` rule on `var(--surface)`, 4 evenly spaced columns (`Documentation`, `API Reference`, `SDKs & Tools`, `Platform Status`) with `mt-mono` uppercase headers and `13px` links.
- **Bottom Legal Bar**: Separated by a hairline rule—left displays system status pill (`All API Systems Operational` in emerald), center/right displays Light/Dark theme switch and neutral copyright (`© Northstar Platform · MIT License`).

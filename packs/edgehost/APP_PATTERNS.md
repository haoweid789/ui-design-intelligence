# APP_PATTERNS.md — Edgehost 11-Screen Full-Stack Architecture Blueprint (v2.2.0)

Every route built with `uikit-edgehost` follows one coherent web-deployment workflow centered around neutral sample projects (`Northstar Storefront`, `Kestrel API`, `Vesper Docs`, `Arbor Checkout`) deployed to `edge.example.com`. Use these 11 screen blueprints to deliver complete marketing and console surfaces without inventing mismatched layouts.

---

## §1. Platform Landing & Deployment Stage Showcase (`/`)

- **Shell**: Full-width cool mist canvas (`var(--background)` `#f3f7f8` / `#071317`), sticky `64px` top header with brand wordmark, 5 clean nav items (`Platform`, `Edge Functions`, `Previews`, `Docs`, `Pricing`), and one primary cyan-teal pill (`Start Deploying`).
- **Hero Stage**: Large outer pure white rounded stage (`rounded-[var(--radius-lg)]`, `max-w-[1280px]`, `p-8 lg:p-14`) housing a left-aligned `Plus Jakarta Sans` `clamp(2.5rem, 5.5vw, 5rem)` (`-0.04em`) H1 (*"Ship web apps to every edge region in seconds"*), lead paragraph in `--eh-ink-secondary`, one primary pill (`.eh-pill-primary`) paired with a hairline outline pill (`View Live Demo`), and on the right a deep teal-slate contrast card (`.eh-contrast-card`) streaming a live atomic preview URL and 38-PoP latency pill.
- **Unified Hairline Metric Rail**: Single pure white `16px` stage divided by crisp `1px solid var(--border)` vertical hairlines (`1.4M DEPLOYS / DAY`, `11ms GLOBAL P95 EDGE`, `ACTIVE PRODUCTION #48a9c1`) with `36px` semibold `tabular-nums` figures, inline semantic deltas (`+18.4% 7d`, `-2.1ms vs SLA`, live `99.99% uptime` dot), compact proportional composition/latency bars, and `11px` uppercase `JetBrains Mono` captions (`+0.08em`). Collapses to horizontal hairline dividers below `820px`.
- **3-Step Product Stage (`Build` · `Preview` · `Edge Run`) + Global Anycast PoP Workbench**: Wide white `.eh-stage-outer` pairing the 3-step interactive Atomic Release Pipeline on the left with a **DOM-first Global Anycast PoP Routing Workbench** on the right:
  - **Header Bar**: `GLOBAL ANYCAST EDGE MESH` eyebrow, live `38 / 38 PoPs online` beacon chip, and active atomic release hash (`#48a9c1 · 8f2e41b`).
  - **5 Interactive HTML/DOM PoP Region Cards** (`sfo1 US-West`, `iad1 US-East`, `fra1 EU-Central`, `sin1 AP-South`, `hnd1 AP-East`): Real `<button>` cards arranged in a balanced 3-over-2 bento grid (2-col with full-span 5th card below `820px`, 1-col below `520px`) with crisp region code badges, semantic status LEDs, `>= 12.5px` semibold city titles, `>= 11px` mono `Warm P95` latency micro-bars (`scaleX`), `Cold` start ms, `req/s` throughput, and live `ACTIVE` / `UPSTREAM` / `NEXT HOP` relation highlighting.
  - **Active Routing-Hop Trace Strip**: Dedicated flex gutter connectors (`sfo1 → iad1 → fra1 → sin1 → hnd1`) showing exact inter-PoP replication latencies (`62ms`, `74ms`, `148ms`, `68ms`) with animated hot-link sweeps that never overlap node labels.
  - **Flush Dark-Slate Telemetry Footer Bar**: Edge-to-edge `.eh-contrast-card` footer with specular top hairline (`inset 0 1px 0 rgba(255,255,255,0.12)`) and 4 hairline-divided live metrics (`WARM P95`, `COLD START`, `TRAFFIC SHARE`, `ISOLATE STATUS`) — zero floating radar circles.

## §2. Edge Cloud Workspace Overview (`/workspace`)

- **Shell**: `<EdgeDeployShell />` with sticky frosted top bar (`--topbar-bg`), segmented pill navigation (`Deployments`, `Edge Functions`, `Domains`, `Logs`, `Settings`), live PoP status indicator (`Production · 38 PoPs` with `.eh-region-dot`), and `⌘K` search pill opening `<CommandPalette />`.
- **Top Metric Strip**: 4 pure white `16px` stages showing `Active Production SHA`, `Edge Invocations (24h)` + `<Sparkline />`, `CDN Cache Hit Ratio` (`98.4%`), and `Cold Start P95` (`11ms`).
- **Split Workspace Grid (`12-col`)**: Left `7 cols` render `<AtomicPreviewList />` (recent production & branch previews with one-click promote); right `5 cols` render `<EdgeFunctionInspector />` in a deep teal-slate contrast card combining 5 interactive DOM-first PoP node cards, a dedicated-gutter routing-hop trace strip, a 4-cell unified hairline telemetry rail, and instant edge route invocation.

## §3. Deployments List & Atomic Activity Feed (`/deployments`)

- **Filter Toolbar**: Pure white rounded bar containing the segmented environment tab rail (`All`, `Production`, `Preview`, `Failed` on `--secondary` track with active white pill), branch/commit search input, and a single `"Trigger Atomic Deploy"` primary pill.
- **Row Anatomy**: Each atomic deployment row shows `<StatusBadge />`, commit message + `JetBrains Mono` short SHA (`8f2e41b`), branch chip (`main`, `feat/edge-cache`), PoP cluster tag (`iad1 · fra1`), build duration (`14.2s` `tabular-nums`), immutable preview URL (`https://deploy-48a9c1--northstar.edge.example.com`) with copy button (`"Copied"` confirmation), and overflow/promote action.
- **Active Build Row**: Renders a `6px` `.eh-deploy-track` bar with `.eh-deploy-sweep` moving across the row while status is `building`.

## §4. Deployment & Edge Function Detail Inspector (`/deployments/[id]`)

- **Header Stage**: Breadcrumb (`Northstar Storefront / deploy-48a9c1`), live `<StatusBadge />`, commit author & timestamp, primary `"Promote to Production"` pill (or `"Instant Rollback"` outline pill for prior releases), and immutable preview link opening in a new tab.
- **Two-Column Split**:
  - **Build & Runtime Contrast Card (`.eh-contrast-card`)**: Collapsible step accordion (`Clone & Restore Cache · 1.8s`, `Compile Edge Bundle · 7.4s`, `Propagate to 38 PoPs · 5.0s`) with streaming monospace log output, copy-log button, and timestamp filter.
  - **Edge Telemetry Stage (`.eh-stage`)**: Regional P95 breakdown table (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`), `<Sparkline />` throughput chart, and custom response header audit (`cache-control`, `x-edge-region`, `strict-transport-security`).

## §5. Workspace Settings Affecting Target Screens (`/settings`)

- **Cross-Screen Propagation Contract**: Saved settings MUST mutate live target screens across the application:
  - **Default Edge Region (`iad1` / `fra1` / `sin1` / `hnd1` / `sfo1`)**: Updates the active PoP pill in `<EdgeDeployShell />` and pre-selects the region in `<EdgeFunctionInspector />`.
  - **Auto-Preview URLs on Branch Push (`On` / `Off`)**: Toggles whether newly triggered deployments in `<AtomicPreviewList />` publish branch preview URLs or restrict to manual promotion.
  - **Appearance Mode (`Light` / `Dark`)**: Applies `data-theme="light"` or `data-theme="dark"` on `document.documentElement` so all semantic tokens update synchronously.
  - **Environment Variables Vault**: Key/value masked editor (`EDGE_SIGNING_KEY`, `CACHE_TTL_SECONDS`) with scoped environment pills (`Production`, `Preview`, `Local`) and reveal toggle with `aria-pressed`.

## §6. Developer CLI & Runtime Docs (`/docs`)

- **3-Column Layout**: Left collapsible sidebar (`Getting Started`, `Atomic Deploys`, `Edge Functions`, `Cache Headers`, `CLI Reference`), center readable `68ch` pure white documentation stage (`16px` `Plus Jakarta Sans`, `1.6` leading), right sticky `"On this page"` outline.
- **Code Blocks**: Framed in `.eh-contrast-card` (`#0f2228` / `#0b191e`) with file/command header strip (`edgehost.toml` or `Terminal`), `JetBrains Mono` `13px`, and one-click `"Copy"` pill (`aria-live="polite"` confirmation).

## §7. Pricing Tiers & Feature Comparison Matrix (`/pricing`)

- **Billing Cadence Pill Rail**: Centered segmented switch (`Monthly` / `Annual · Save 20%`) updating tier figures immediately in `tabular-nums`.
- **4-Column Tier Grid**: `Starter ($0)`, `Team ($24/mo)`, `Scale ($89/mo)` — featured with a `2px` `--eh-highlight` (`#14b8a6`) accent border, deep slate `POPULAR` mono badge, and filled primary pill — and `Enterprise (Custom)` with outline pill.
- **Comparison Stage**: Single large `.eh-stage-outer` table grouping `Atomic Deployments`, `Edge Functions`, `Bandwidth & PoPs`, and `Security & SLA` with subtle `--eh-border-subtle` dividers and sticky tier header row.

## §8. Authentication & Team SSO (`/auth`)

- **Split Composition**: Left centered pure white `16px` rounded auth stage (`max-w-[440px]`) on cool mist canvas with email magic-link form, passkey/SSO outline pills (`Continue with SSO`, `Continue with Git Key`), inline validation (`aria-invalid` + `aria-describedby`), and single primary pill (`Sign in to Edgehost`).
- **Right Architectural Frame**: Deep teal-slate contrast stage showcasing live global edge status (`38/38 PoPs Operational`), zero-downtime atomic swap readout, and customer quote from a neutral organization (`Helios Engineering`).

## §9. Create Project / Deploy Configuration Form (`/projects/new`)

- **Guided Multi-Section Stage**: Pure white rounded stage separated by `1px var(--border)` rules:
  1. **Repository & Branch**: Source slug input (`northstar/storefront`), production branch (`main`), auto-detected build preset chips (`Static Edge`, `Hybrid SSR`, `Edge API`).
  2. **Build & Output Paths**: `Build Command` (`npm run build`), `Publish Directory` (`dist`), `Edge Functions Dir` (`edge/functions`) in `JetBrains Mono`.
  3. **Live Preflight Summary**: Inset `--secondary` summary box previewing the generated subdomain (`northstar-storefront.edge.example.com`) and primary `"Deploy Site Now"` pill button.

## §10. Complete 4-State Parity (Loading, Empty, Error, Toast)

- **Loading Skeleton**: Pure white `16px` card matching real row heights with `.eh-deploy-track` / `.eh-deploy-sweep` progress bars paused under `[data-offscreen="true"]`.
- **Empty State**: Dashed `1px var(--eh-border-strong)` stage centered with a `40px` muted circular Phosphor icon well (`CloudArrowUp` or `Funnel`), crisp title, 1-sentence guidance, and a single working reset/create pill button.
- **Error Banner**: Rounded `16px` surface tinted with `var(--destructive-wash)` and `1px solid var(--destructive-border)`, `Warning` icon, concise error code (`ERR_EDGE_BUNDLE_TIMEOUT`), and an outline `"Retry Build"` button.
- **Toast Notification**: Bottom-right floating `.eh-contrast-card` (`role="status"`, `aria-live="polite"`) displaying confirmation (`"Promoted deploy-48a9c1 to Production"`) with dismiss button and `Escape` closure.

## §11. Site Footer & Network Status Strip

- **Structure**: Cool mist canvas ground (`var(--background)`), `1px solid var(--border)` top rule, 3 balanced navigation columns (`PLATFORM`, `DEVELOPERS`, `COMPANY`) under `11px` uppercase `JetBrains Mono` headings (`+0.08em`), live network badge (`All 38 Edge PoPs Operational` with `.eh-region-dot`), and compact mono legal bar (`© 2026 EDGEHOST CLOUD · STATUS · PRIVACY · SECURITY · COOKIE PREFERENCES`).

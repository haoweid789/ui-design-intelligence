# APP_PATTERNS.md — Spark Build Framework Application Blueprints (v2.2.0)

**Purpose:** Every surface in a Spark web framework portal—from the dark ruled-grid showcase to the HMR benchmark workspace, module graph registry, compiler settings, editorial serif documentation, cloud CI pricing, and authentication—shares one sample workflow (`Northstar Web`, built with `Spark v4.2`) and binds 100% to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--secondary)`, `var(--muted)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--input)`, `var(--destructive)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing & Showcase Hero

- **Outer Frame**: `min-h-screen bg-[var(--background)] text-[var(--foreground)]` with `max-w-[1280px] mx-auto border-x border-[var(--border)]`.
- **Top Sticky Navigation (`h-16`)**: `sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--sp-topbar-bg)] px-5 lg:px-8 backdrop-blur-sm`:
  - Left: `Lightning` emblem + `Spark` wordmark + `<StatusBadge tone="mint">v4.2</StatusBadge>`.
  - Center: `Guide`, `Benchmarks`, `Modules`, `Playground`, `Pricing`.
  - Right: `Search ⌘K` button (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs`), Dark ↔ Editorial Paper theme toggle, and `Get Started` `.sp-btn-primary`.
- **Hero Stage (`.sp-hero-halo`)**:
  - Announcement pill (`.sp-pill-snap rounded-full border border-[var(--sp-violet-border)] bg-[var(--sp-violet-wash)] px-3 py-1 font-mono text-xs text-[var(--sp-violet-text)]`): `Spark 4.2 · Sub-15ms HMR across 10k modules`.
  - Display `<h1>` (`clamp(2.5rem, 5.5vw, 4.25rem)`, `-0.035em` tracking, `Plus Jakarta Sans` weight `600`).
  - Dual CTAs: `.sp-btn-primary` (`Get Started`, `#071c14` on `#34d399`) + `.sp-btn-outline` (`Explore Benchmarks`).
  - Interactive CLI Install Tabs: `npm` / `pnpm` / `yarn` / `spark` tabs using `.sp-code-tab` glide underline above a copyable `JetBrains Mono` command (`pnpm create spark@latest northstar-web`) with `1.8s` `"Copied"` state.
- **Hairline-Ruled Feature Cells**: `grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--border)] border-y border-[var(--border)]` hosting `.sp-ruled-cell.sp-tick-frame` tiles.
- **Editorial Serif Manifesto Band (`.sp-serif-band`)**: Full-width ruled section contrasting `Georgia` serif architectural prose against a compact `spark.config.ts` snippet.

---

## 2. Build Workspace & Dev Server Console (`templates/FrameworkDocsShell.tsx`)

- **Shell Architecture**: Mount `<FrameworkDocsShell />` with a skip-to-content link (`#main-content`), `64px` topbar (`⌘K` trigger, active target badge `ES2024 · ESM`, theme switcher), horizontally collapsible `264px` left rail (default collapsed on mobile `< 1024px`, opening as an accessible `role="dialog" aria-modal="true"` drawer with `Escape` + focus restore), and independently scrollable `<main id="main-content">`.
- **Top KPI Telemetry Strip**: 4-column `grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3` hairline cells showing `Cold Start (118 ms)`, `HMR Median (14 ms)`, `Active Modules (412)`, and `Gzipped Bundle (38.4 kB)` paired with `<Sparkline />` curves (`--chart-1`, `--chart-2`).
- **Live HMR Benchmark Arena**: Embed `<HmrBenchmarkPanel />` with interactive scenario tabs (`Cold Start`, `HMR Update`, `Prod Build`) and `Re-run benchmark` action.
- **Global Command Palette (`templates/CommandPalette.tsx`)**: Bound to `Cmd/Ctrl+K` (and header button), supporting `ArrowUp`/`ArrowDown`/`Enter` execution and `Escape` dismissal with focus restoration.

---

## 3. List & Build Activity / Module Graph (`templates/ModuleGraphGrid.tsx`)

- **DOM-First 4-Tier Layered ESM Module Dependency Graph (`<LayeredModuleGraph />`)**:
  - Render 4 horizontal HTML/DOM dependency columns (`01 ENTRY`, `02 PACKAGES`, `03 ROUTES`, `04 CHUNKS`) inside a `.sp-ruled-cell.sp-tick-frame` compiler blueprint stage, collapsing cleanly via `@container` at `<= 820px` (2×2 tiered layout with a full-row `02→03 ↓` bridge gutter) and `<= 520px` (1-column vertical pipeline with `↓` gutter connectors) for `0px` horizontal overflow across desktop, split-pane drawers, and mobile.
  - Every module (`entry-server.ts`, `@spark/router`, `@spark/island-hydrate`, `routes/home.tsx`, `loaders/metrics.ts`, `dist/server.mjs`, `dist/islands.js`) is a keyboard-accessible `<button aria-pressed>` card—NEVER a clipped `<svg><rect><text>` box and NEVER paired with a redundant duplicate node-chip pile underneath.
  - Each DOM node card renders: semantic status LED + relation indicator (`ACTIVE`, `↑ IN`, `↓ OUT`, or tier role), right-aligned `tabular-nums` transform time (`12 ms`), full unclipped module name (`>= 12.5px` semibold with `<wbr />` at `/`), proportional timing micro-bar (`4px`), and synced `gzip kB` / `raw kB` bundle weight + edge degree.
  - Clicking any node card highlights direct upstream & downstream dependencies in emerald (`var(--sp-mint)`) or violet (`var(--sp-violet)`), illuminates active directional connectors strictly inside dedicated column gutters (using dashed pass-through lines for skip-tier edges such as `@spark/island-hydrate → dist/islands.js`), dims unrelated nodes (`opacity: 0.44`, restoring on hover/focus), and drives the adjacent `Module Inspector` and active trace strip seamlessly.
- **Module Registry Toolbar**: Search input (`Search modules, loaders, or adapters...`), category pill tabs (`All`, `Core`, `SSR`, `Edge`, `Testing`) with `.sp-pill-snap` active feedback, and sort toggle (`Weekly Installs` / `Bundle Size`).
- **Ruled Grid**: 3-column `grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4` cards (`bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-5`), each displaying module name (`@spark/edge-ssr`), `<StatusBadge />` (`Official` / `Community` / `Beta`), concise description, dashed divider, `tabular-nums` bundle size (`4.2 kB`) + weekly installs (`840k/wk`), and one-click CLI copy button.
- **Build Activity Stream**: Chronological hairline-divided list (`44px` rows) logging live transforms (`src/routes/home.tsx`, `11 ms`, `<StatusBadge tone="mint">HMR</StatusBadge>`) with keyboard-accessible row selection.

---

## 4. Detail View — Module & Chunk Inspector

- **Live Graph-Synced Inspector**: Selecting any DOM module card in the 4-tier dependency graph updates the right-hand `Module Inspector` with full source path, role badge, transform latency (`ms`), synced `gzip`/`raw` chunk weight, bidirectional clickable `Upstream inputs` (`←`) and `Downstream edges` (`→`) chips, plugin directory jump link, and live `spark.config.ts` / CLI tabs.
- **Split Header**: Breadcrumb (`Modules / @spark/edge-ssr`), title + version badge (`v4.2.1`), `Install module` primary button, and copyable `spark.config.ts` registration snippet.
- **Two-Column Detail Body**:
  - Left (`8 cols`): Compatibility matrix table (`Node 20+`, `Edge Worker`, `Deno-free ESM`), changelog releases, and `<Sparkline />` bundle-size trend across the last 12 releases.
  - Right (`4 cols`): Sticky hairline property card (`Gzipped Size`, `Tree-Shakeable`, `Zero Runtime Deps`, `Peer Range`, `License MIT`) and dependency tree list linking back to related modules.
- **Slide-Over Inspector Variant**: Inside `<ModuleGraphGrid />`, clicking any module (or `Inspect config` from the layered graph trace strip) opens an accessible slide-over inspector drawer (`role="dialog" aria-modal="true"`) closing cleanly on `Escape` before any parent dialog.

---

## 5. Settings Affecting Target Screens

- **Settings Layout**: Two-column layout (`200px` sub-navigation: `Compiler`, `HMR & Dev Server`, `Docs & Appearance`, `Deploy Targets`, `Danger Zone`; right column stacked `.sp-ruled-cell rounded-[var(--radius)] p-6` forms).
- **Observable Cross-Screen Persistence**:
  - **Appearance Mode** (`Dark Ruled Grid` ↔ `Editorial Paper Light`): Toggles `data-theme="dark"` / `data-theme="light"` immediately across Landing, Workspace, Docs, and Benchmarks.
  - **Default Package Manager** (`pnpm`, `npm`, `yarn`, `spark`): Persists so every CLI install bar and module copy snippet on Landing, Docs, and Module Graph updates to the chosen manager.
  - **Build Target & Source Maps** (`ES2024`, `ES2022`, `Legacy Dual`, `Sourcemaps: Hidden/Inline`): Updates the active target pill in the Workspace topbar and live `spark.config.ts` code preview on Docs.
  - **Save Confirmation**: Clicking `Save compiler settings` emits a `role="status"` toast and updates a visible `"Saved · Active in workspace"` `<StatusBadge tone="mint" />`.

---

## 6. Editorial Documentation Portal (`templates/FrameworkDocsShell.tsx`)

- **Three-Column Reader**:
  - Left (`264px` collapsible rail): Grouped links (`Getting Started`, `Core Concepts`, `Compiler API`, `Plugins`, `Migration`) with active item tinted in `var(--sp-violet-text)` / `var(--primary)` and `aria-current="page"`.
  - Center (`max-w-[68ch]` reading measure): Uppercase mono breadcrumb (`GUIDE · HOT MODULE REPLACEMENT`), `Plus Jakarta Sans` `H1`, `.sp-serif-band` (`Georgia` `18px/1.75`) architectural explanation, `JetBrains Mono` fenced code blocks with `.sp-code-tab` filename/language tabs (`spark.config.ts`, `tsconfig.json`), mint-tinted Tip and violet-tinted Compatibility Note callouts, and `Previous` / `Next` hairline pager cards.
  - Right (`200px` `"On this page"` outline rail, hidden `< 1280px`): Anchor headings highlighting the active section on scroll.

---

## 7. Pricing & Cloud Build Tiers

- **Billing Cadence Switch**: Accessible `role="switch"` (`Monthly` / `Annual · Save 20%`) updating all `JetBrains Mono tabular-nums` figures synchronously.
- **4-Column Hairline Rail**: `grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)] border border-[var(--border)] rounded-[var(--radius)] bg-[var(--surface)]`:
  - `Open Source ($0)` — MIT framework, local dev server, unlimited community plugins.
  - `Cloud Build ($24/mo)` — Remote incremental cache, preview deploys, 5,000 build minutes (`Recommended` violet badge + single `.sp-btn-primary` CTA).
  - `Team ($79/mo)` — Distributed cache cluster, SSO, custom edge workers, 25,000 build minutes.
  - `Enterprise (Custom)` — Dedicated build runners, SLA 99.99%, audit log exports.

---

## 8. Authentication & CLI Device Login (`/login`, `/signup`, `/cli-auth`)

- **Centered Stage**: `min-h-screen flex items-center justify-center bg-[var(--background)] sp-hero-halo px-4`.
- **Auth Card (`max-w-[400px] w-full`)**: `.sp-ruled-cell.sp-cell-glow rounded-[var(--radius)] p-7 space-y-5`:
  - Top `Spark` emblem (`Lightning` in `var(--primary)` tile) + `Sign in to Spark Cloud`.
  - Provider buttons (`Continue with Passkey`, `Continue with SAML SSO`) using crisp `@phosphor-icons/react` (`ShieldCheck`, `Key`) icons on `.sp-btn-outline`.
  - Hairline divider (`or continue with email`) + work email input (`dev@example.com`) + `.sp-btn-primary w-full` (`Send sign-in link`).
  - CLI Device Auth variant: Monospace 8-character pairing code (`SPK-4920`) inside a bordered `var(--muted)` well with one-click `Approve CLI session`.

---

## 9. Create / Edit Form (`Create Starter` / `Register Plugin`)

- **Structured Multi-Field Form**:
  - Project / Plugin Name (`@northstar/image-opt`), Category Select (`Core`, `SSR`, `Edge`, `Testing`), Entry Point (`src/plugin.ts`), Compatibility checkboxes (`ESM`, `SSR`, `Edge Runtime`), and live `spark.config.ts` preview pane updating as the user types.
  - **Validation Contract**: Inline errors attach `aria-invalid="true"` and `aria-describedby`, border switches to `var(--destructive)`, and concise `JetBrains Mono` error copy renders beneath the field (`Package scope must start with @ or lowercase letters`).
  - **Submit**: `.sp-btn-primary` (`Publish plugin`) with loading spinner state and immediate confirmation toast.

---

## 10. Loading, Empty, Error & Toast States

- **Loading Skeleton**: Ruled cell skeleton rows matching exact final card/table heights using `.sp-skeleton` (`rounded-[var(--radius-xs)] bg-[var(--muted)]`, pausing offscreen).
- **Empty State**: Centered `.sp-ruled-cell rounded-[var(--radius)] px-6 py-12 text-center` with `Package` icon (`32px`, `opacity-60`), heading (`No matching modules`), muted helper (`Try clearing your category filter or search query.`), and `.sp-btn-outline` (`Reset filters`).
- **Error Banner**: `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] px-4 py-3 flex flex-wrap items-center justify-between gap-3` showing `Transform failed in src/routes/home.tsx (line 42)` and a single `Retry build` button.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[360px] w-full` (`role="status" aria-live="polite"`) hosting `bg-[var(--popover)] border border-[var(--input)] shadow-[var(--sp-shadow-overlay)] rounded-[var(--radius)] px-4 py-3` cards with a `8px` semantic status dot, concise message (`Copied pnpm create spark@latest`), and dismiss `X` button.

---

## 11. Ruled Footer

- **Layout**: Border-top `1px solid var(--border)` band on `var(--background)` containing a 4-column link grid (`Framework`, `Ecosystem`, `Documentation`, `Community`) with uppercase `.sp-eyebrow` column headers and `14px` muted links transitioning to `var(--foreground)` on hover.
- **Newsletter / Release Alerts Strip**: Inline email field + `Subscribe` button joined cleanly with `var(--radius)` outer corners.
- **Bottom Legal Rule**: Top hairline divider separating `Spark v4.2.0 · MIT License · Northstar Open Web Foundation (example.com)` from theme toggle and `llms.txt` / status indicators.

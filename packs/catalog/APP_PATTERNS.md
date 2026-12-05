# APP_PATTERNS.md — Catalog Full-Stack App UI Specification (v2.2.0)

**Purpose:** Design-system platforms span marketing landing pages, interactive component workbenches, visual diff queues, documentation hubs, and team settings. Build all **11 Catalog — Component Workshop screens** below using semantic CSS custom properties (`var(--...)`) so both Midnight Dark (`#0f1422` / `#171e30`) and White Catalog Light (`#ffffff` / `#f5f7fb`) modes stay unified and WCAG 2.2 AA compliant.

---

## 1. Landing Page (Midnight Hero Wash + Interactive Device Stage)

- **Top Navigation Bar (`h-16`)**: Translucent `.ct-chrome` sticky header spanning `max-w-[1280px]`, featuring the coral-pink cube emblem + `Space Grotesk` wordmark left, horizontal nav links (`Workshop`, `Addons`, `Docs`, `Pricing`) center, and a `rounded-full` search trigger (`Search docs ⌘K`) + primary `--primary` CTA (`Launch Workshop`) right.
- **Atmospheric Hero Band**: Anchored on `var(--background)` layered with `background-image: var(--ct-hero-wash)` (subtle coral-pink + cyan radial glow fading cleanly into midnight navy within the hero fold).
  - Top coral highlight pill (`.ct-pin-badge` with `.ct-glow-pulse` paused offscreen).
  - `Space Grotesk` H1 (`clamp(36px, 5vw, 56px)`, `font-bold`, `tracking-[-0.03em]`), concise `max-w-[54ch]` `Inter` subcopy, and paired CTA controls: solid `--primary` button (`Start Building`) + outlined CLI copy pill (`npx uikits-md add catalog`).
  - Centered interactive `<ViewportDeviceFrame />` + `<ComponentPropStage />` composite immediately below the headline so visitors test live props and responsive widths directly on the landing page.
- **Feature & Ecosystem Bands**: Alternating `py-20` sections separated by `1px solid var(--border)` rules—3-column hairline feature cards (`rounded-[8px]`, zero heavy shadow) wrapped in staggered `<ScrollReveal delayMs={idx * 45}>`.

---

## 2. Component Workshop Workspace (`WorkshopShell` + `ViewportDeviceFrame` + `ComponentPropStage`)

- **Shell Structure**: Mount `<WorkshopShell />` with universal `<a href="#main-content">` skip link, sticky `h-14` `.ct-chrome` topbar (`⌘K` trigger, Light/Dark toggle, branch status badge), and a horizontally collapsible `w-64` story-tree sidebar (defaults closed on mobile inside an accessible `role="dialog"` drawer while preserving the active story).
- **Stage + Inspector Flow**:
  - Top: `<ViewportDeviceFrame />` providing live `Mobile (390px)`, `Tablet (768px)`, `Desktop (1080px)`, and `Fluid (100%)` resizing with orientation toggle, zoom steps, and toggleable `.ct-stage-canvas` dot grid.
  - Main Stage: `<ComponentPropStage />` docking `Controls`, `Actions`, `A11y`, and `Code` tabs directly beneath the isolated canvas so editing any prop immediately mutates the preview and generated JSX snippet.
- **Global Quick-Jump**: Mount `<CommandPalette />` listening for `⌘K` / `Ctrl+K` to jump across stories, viewports, addons, and tokens without touching the pointer.

---

## 3. List & Visual Diff Activity Screen (Story Registry & Snapshot Queue)

- **KPI Header Strip**: Four `<WorkshopMetricTile />` cards (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`) displaying `Story Coverage`, `Visual Diffs`, `A11y Pass Rate`, and `Median Bundle` paired with `<Sparkline />` velocity curves.
- **Filter Toolbar (`rounded-t-[8px] border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`)**:
  - Status filter pills (`All`, `Passed`, `Visual Diff`, `Failed`, `Pinned`) styled with `rounded-full` cyan active wash (`--ct-pin-cyan-bg`) vs neutral hover.
  - Synchronous monospace filter input (`Filter by component, branch, or author...`) and package group selector (`Primitives`, `Workshop Patterns`, `Telemetry`).
- **Hairline Activity Table**: `overflow-x-auto rounded-[8px] border border-[var(--border)] bg-[var(--card)]` with `font-mono text-[10.5px] uppercase` headers, hoverable rows (`hover:bg-[var(--ct-surface-hover)]`), component icon + story path, `<StatusBadge />` (`passed`, `diff`, `failed`, `coral`), `tabular-nums` pixel delta (`0.00%` / `+1.42%`) and render time (`12ms`), plus a `Review` action button opening the Detail route.
- **Pagination Bar**: Compact `bg-[var(--ct-footer-bg)]` footer reporting `Showing 1–20 of 148 stories` with accessible `Previous` / `Next` buttons.

---

## 4. Component & Story Detail View

- **Split Header**: Breadcrumb (`Primitives / ActionButton / Primary`), `<StatusBadge tone="passed" label="WCAG AA" />`, `<StatusBadge tone="coral" label="Pinned" />`, and `Approve Snapshot` (`--primary`) + `Copy Import` secondary CTA.
- **Interactive Sandbox + Side-by-Side Diff**:
  - Primary tab renders the live `<ComponentPropStage />` inside `<ViewportDeviceFrame />`.
  - Visual Diff tab places `Baseline` and `Candidate` snapshots side by side inside `rounded-[8px] border border-[var(--border)]` frames with an interactive diff-highlight toggle using `--ct-coral` overlays.
- **Prop Specification Table**: `JetBrains Mono` prop name, TypeScript union signature, default value pill, and concise `Inter` description—clicking any row highlights its corresponding live control in the prop dock.

---

## 5. Workshop Settings (Persisted Controls Affecting Target Screens)

- **2-Column Settings Console**: Sticky left rail (`w-52`: `Workspace`, `Canvas & Grid`, `Viewports`, `Tokens & Sync`, `Access & Danger`) paired with stacked `rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-6` sections.
- **Observable Cross-Screen Settings**: Every saved preference MUST propagate to the live Workshop and Detail screens:
  - **Default Theme Mode (`Dark` / `Light`)**: Updates `document.documentElement.dataset.theme` immediately across all routes.
  - **Default Canvas Dot Grid (`On` / `Off`)**: Sets the initial `showGridByDefault` state of `<ViewportDeviceFrame />` and `<ComponentPropStage />`.
  - **Default Viewport Preset (`Mobile` / `Tablet` / `Desktop` / `Fluid`)**: Updates the initial preview width on the Workshop screen.
  - **Reduced Motion Override & Strict AA Badge Enforcement**: Toggles motion reductions and surfaces contrast warnings directly inside the `A11y` inspector tab.
- **Danger Zone Card**: Highlighted with `color-mix(in srgb, var(--destructive) 40%, transparent)` border and `6%` surface wash; requires typed confirmation (`RESET WORKSHOP`) before clearing custom presets and cached baselines.

---

## 6. Documentation & Token Reference Hub

- **3-Column Catalog Docs Layout**: Switches naturally between Midnight Dark and crisp White Catalog Light mode (`#ffffff` article column, `#f5f7fb` sidebar):
  - Left (`w-60`): Version selector (`v2.2.0`) + grouped docs links (`Getting Started`, `Core Tokens`, `Prop Controls`, `Device Simulation`, `CI Visual Diffs`) with active item in `--ct-cyan`.
  - Center (`max-w-[720px]`): `Space Grotesk` headings, `Inter` `16px/26px` prose, copyable CLI install blocks (`h-10` header strip + `Copy` confirm), interactive live embedded `<ComponentPropStage />` demos, and live dual-mode color swatch cards.
  - Right (`w-52`, `hidden xl:block`): Sticky `On this page` table of contents tracking active scroll anchors in `--ct-cyan`.

---

## 7. Team & Enterprise Pricing Page

- **Billing Cadence Toggle**: `rounded-full` Monthly / Annual (`Save 20%` coral pin badge) switch updating all tier prices synchronously with `tabular-nums`.
- **3-Column Tier Grid (`grid-cols-1 lg:grid-cols-3 gap-6`)**:
  - **Community (`$0 / seat`)**: Unlimited local stories, prop controls, device simulator, W3C DTCG export (`1px solid var(--border)` card).
  - **Team Workshop (`$24 / seat`, Featured)**: Highlighted with `color-mix(in srgb, var(--ct-coral) 44%, transparent)` border and `var(--ct-coral-glow)` halo, `.ct-pin-badge` (`Most Popular`), cloud visual diffs, PR review links, and `--primary` CTA.
  - **Organization (`Custom`)**: SAML SSO, dedicated visual diff runners, private addon registry, and SLA telemetry.
- **Feature Comparison Matrix**: Compact hairline table using `<CheckCircle />` (`--ct-emerald`) and `tabular-nums` snapshot quotas.

---

## 8. Authentication Screens (`/login`, `/signup`, `/sso`)

- **Split Workshop Stage Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Atmospheric Column**: Midnight-navy stage washed with `var(--ct-hero-wash)` + dot-grid canvas overlay, coral cube brand emblem, `Space Grotesk` headline (`"Review every component state before merge"`), and one live `<WorkshopMetricTile />` preview (`99.2% visual check accuracy · 14ms stage render`).
  - **Right Form Column**: Centered `max-w-sm w-full rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-7 shadow-[var(--ct-chrome-shadow)]`:
    - Eyebrow (`<StatusBadge tone="coral" label="Workshop Cloud" />`)
    - Multi-path SVG SSO controls (`Continue with Passkey`, `Continue with Git SSO`, `Continue with OIDC`) styled with `border-[var(--border)] bg-[var(--surface)]`—never bare single-character text placeholders.
    - Hairline divider + work email & password/magic-link inputs with inline `var(--destructive)` validation and `--primary` submit CTA.

---

## 9. Create / Edit Component Story & Token Form

- **Structured Workbench Drawer / Route**: Used to register a new component story, define prop schemas, or edit design tokens.
- **Form Controls (`100%` Semantic Vars)**:
  - Inputs & Selects: `w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--ct-ink-faint)] focus:border-[var(--ct-cyan)] focus:outline-none`.
  - Dynamic Prop Schema Rows: Add/remove prop definitions (`name`, `type: string | boolean | enum | number`, `defaultValue`) with instant preview inside an adjacent live `<ComponentPropStage />`.
  - Validation Errors: Border turns `var(--destructive)` with `color-mix(in srgb, var(--destructive) 8%, transparent)` field tint and concise monospace message (`Duplicate prop key "variant" in schema`).
  - Footer Bar: `Cancel` secondary button + `Save Story` (`--primary`) emitting a confirmation toast and updating the sidebar tree immediately.

---

## 10. Empty, Loading, Error & Toast States

- **Loading Skeletons (`.ct-skeleton`)**: Match exact target card, tree-row, and stage dimensions (`rounded-[8px] border border-[var(--border)] bg-[var(--card)]`) with opacity-only shimmer paused offscreen (`[data-offscreen="true"]`).
- **Empty State**: Centered `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-10 text-center`:
  - `44×44` tinted icon well (`bg-[var(--muted)] border border-[var(--border)] rounded-[8px]`) containing `@phosphor-icons/react` `<Cube />` or `<MagnifyingGlass />`.
  - Direct title (`No matching component stories`), concise 1-line guidance, and `Clear Filters (Esc)` action button.
- **Error Banner**: `rounded-[8px] border p-4 flex flex-wrap items-center justify-between gap-3` styled with `color-mix(in srgb, var(--destructive) 42%, transparent)` border and `10%` background tint, `<Warning />` icon (`--ct-danger`), factual cause (`Visual snapshot runner timed out after 8s`), and `Retry Build` control.
- **Toast Stack (`fixed bottom-5 right-5 z-50`)**: `role="status"` / `aria-live="polite"` translucent `.ct-chrome rounded-[10px] px-3.5 py-2.5` cards with semantic status icons (`CheckCircle` emerald, `Warning` amber, `XCircle` danger), auto-dismiss after `3.2s` (paused on hover/focus), and accessible close button.

---

## 11. Dual-Mode Footer

- **Surface & Rule**: `border-t border-[var(--border)] bg-[var(--ct-footer-bg)]` (`#0a0e19` Dark / `#f5f7fb` Light), `py-12 px-4 sm:px-6 lg:px-8`.
- **Top Newsletter Row**: Compact `Join release updates` strip with work email input (`you@example.com`, `rounded-[8px]`, `h-11`) and nested `--primary` `Subscribe` button (`rounded-[6px]`).
- **4-Column Link Grid**: `Workshop` (`Sandbox`, `Device Frames`, `Prop Inspector`, `Visual Diffs`), `Documentation` (`Quick Start`, `Tokens`, `Accessibility`, `CLI Reference`), `Ecosystem` (`Addons`, `Showcase`, `Templates`, `Changelog`), and `Organization` (`About`, `Security`, `Status`, `License`).
- **Bottom Legal Strip**: Brand mark, MIT license notice, system status pill (`<StatusBadge tone="passed" label="All Runners Operational" />`), and Light/Dark theme switch.

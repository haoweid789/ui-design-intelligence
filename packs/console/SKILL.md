---
name: uikit-console
version: "2.2.0"
description: Implements warm bone and charcoal internal-tools builders, SQL and REST/API query workbenches, multi-stage CI build job matrices, command palettes, ops settings consoles, developer documentation, pricing calculators, auth flows, and operational telemetry using the Console — Internal Ops design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "console"
  version: "2.2.0"
  category: "devtools-internal"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/console-hero.webp"
---

# uikit-console — Master Execution Protocol (v2.2.0)

You are building production internal-tools software and CI/CD automation workbenches with the **Console — Internal Ops** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance blueprints). Pair with `registry/backbone/` (`uikit-backbone`) when a project needs broader enterprise form controls or standard web layout scaffolding.

**INTERNAL OPS EXECUTION MANDATE:**
Never treat this pack as a generic dashboard skin. Ground every Light-mode screen on warm bone (`#f5f4f0`) with pure white (`#ffffff`) inspector panes, a crisp warm charcoal top operational bar (`#1c1b19`), warm stone `1px` hairline dividers (`#d8d5ce`), decisive blue primary actions (`#2563eb` with `#ffffff` ink at `5.17:1 AA`), compact `4px` (`0.25rem`) utilitarian radii paired with pill-shaped primary actions, `Inter` light-weight headlines (`300`–`400`) paired with `JetBrains Mono` (`tabular-nums`) for SQL queries, commit hashes, runner specs, and build durations, all 5 calibrated motion behaviors, and full warm charcoal Dark mode (`#141413` / `#1e1d1b` / `#f3f2ee` / `#60a5fa`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in starter templates matching the active user task:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Internal-Tools Marketing & Platform Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/QueryBuilderPanel.tsx`, `templates/BuildPipelineMatrix.tsx`, `templates/StatusBadge.tsx` |
| **Internal Ops Workbench Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/InternalOpsShell.tsx`, `templates/QueryBuilderPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **SQL / REST / GraphQL Query Builder** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/QueryBuilderPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **CI/CD Build Job Matrix & Release Console** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/BuildPipelineMatrix.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Ops Launcher** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/InternalOpsShell.tsx` |
| **Settings, RBAC, Auth & Resource Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/InternalOpsShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **API / Connector Docs & Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/QueryBuilderPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Ops Telemetry & Queue Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Verification)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check console --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add console --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/console.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `console`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["300", "400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.cn-root` on `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-console.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This activates Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) semantic bridges, warm charcoal top chrome (`.cn-chrome`), pure white inspector panes (`.cn-pane`), all 6 compositor keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `InternalOpsShell.tsx`, `QueryBuilderPanel.tsx`, `BuildPipelineMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-console/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface authored under `uikit-console` MUST satisfy all 12 rules on the initial pass:

1. **Warm Bone Canvas + White Panes + Charcoal Top Chrome**: Ground Light mode on `#f5f4f0` (`var(--background)`), frame sidebars in `#eceae3` (`var(--app-bg)`), lift query/matrix inspector sheets to `#ffffff` (`var(--surface)`), and anchor top operational chrome in warm charcoal `#1c1b19` (`var(--cn-chrome)` with `#f5f4f0` ink). Dark mode flips seamlessly to `#141413` canvas, `#1e1d1b` panes, `#f3f2ee` ink, and `#60a5fa` accent.
2. **100% Semantic CSS Variables (Zero Hardcoded Hex in TSX)**: Never write `#f5f4f0`, `#1c1b19`, `#2563eb`, `bg-white`, `bg-black`, or `bg-zinc-950` inside reusable template JSX. Bind every fill, border, text color, and status wash strictly to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--cn-chrome)`, `var(--foreground)`, `var(--primary)`, `var(--border)`, `var(--cn-*-wash)`).
3. **Decisive Blue Primary + Charcoal Utilitarian Pill Hierarchy**: Spend decisive blue (`--primary`: `#2563eb` light with `#ffffff` ink `5.17:1 AA`; `#60a5fa` dark with `#141413` ink `7.25:1 AAA`) strictly on the single primary execution CTA per pane (`Run Query`, `Deploy Release`, `Trigger Build`). Pair secondary committed actions with warm charcoal/bone utilitarian pills (`.cn-btn-pill`) and quiet outlined pills (`.cn-btn-outline`).
4. **Warm Stone Hairline Grids Over Heavy Shadows**: Divide query editors, tabular results, pipeline matrices, and footer columns with `1px solid var(--border)` (`#d8d5ce` light; `#2e2d29` dark). Keep pane elevation whisper-flat (`--cn-shadow-panel`) and reserve deeper shadows (`--cn-shadow-drawer`) strictly for floating drawers and command palettes.
5. **Compact `0.25rem` (`4px`) Pane Geometry + Pill Actions**: Keep inspector panes, code editors, inputs, and table rows tightly disciplined at `4px` (`var(--radius)`), drawers/palettes at `6px` (`var(--radius-md)`), and primary/secondary action buttons at `9999px` (`var(--radius-pill)`). Never apply `rounded-2xl`, `rounded-3xl`, or `shadow-2xl`.
6. **Light-Weight `Inter` Headlines + `JetBrains Mono` Operational Precision**: Style marketing and hero headlines in `Inter` weight `300` (`clamp(36px, 4.6vw, 64px)`, `-0.025em` tracking, `1.06` line-height) and panel titles in weight `500`. Render every SQL statement, API endpoint, commit hash, runner spec, query duration (`24 ms`), row count, and keyboard hint in `.cn-mono` (`JetBrains Mono` + `tabular-nums`).
7. **Interactive SQL / API Query Workbench & DOM-First Data Bus (`QueryBuilderPanel.tsx`)**: Lead with a **DOM-first 3-Column Data Bus & Query Binding Canvas** (clickable HTML/DOM datasource cards left: `postgres-prod-ro SQL`, `rest-api-v2 API`, `iam.operator_grants RO`; dark-charcoal `SQL Planner` / `Query Engine` live execution hub center using `var(--cn-chrome)`; clickable HTML/DOM target binding cards right: `table_deployments TABLE`, `row_inspector CRUD`, `ci_job_ledger TRACE`) joined exclusively by orthogonal hairline paths inside dedicated column gutters (zero `<svg><rect><text>` node boxes), collapsing cleanly into a vertical pipeline at `<= 820px` and `<= 520px`. Below the bus, include switchable SQL/API query tabs, editable dark charcoal code editor (`var(--cn-code-bg)`) with line numbers and `Cmd/Ctrl+Enter` execution, live `.cn-query-pulse` progress bar during run, tabbed `Results` / `JSON` / `Explain Plan` output, selectable rows with `.cn-row-snap` accent rails, and full Loading/Empty/Error states.
8. **Multi-Stage CI Build Matrix & Log Drawer (`BuildPipelineMatrix.tsx`)**: Render filterable build pipelines (`All`, `Passed`, `Running`, `Queued`, `Failed`), stage-by-stage progression pills (`Lint`, `Unit`, `Build`, `Deploy`), `tabular-nums` durations, interactive `Trigger Build` / `Re-run Job` controls, and a slide-open `.cn-drawer-open` Job Log Drawer showing monospace build transcripts.
9. **Global `⌘K` Ops Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and topbar Jump buttons to `<CommandPalette />` with `.cn-drawer-open` entrance, `ArrowUp`/`ArrowDown` highlight, `Enter` activation, and nested `Escape` (first press clears non-empty filter query via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Behaviors, Offscreen Pause & No-JS Safety**: Implement `grid-panel-settle`, `query-run-pulse`, `row-select-snap`, `drawer-crisp-open`, and `status-dot-fade` cleanly in `tokens.css`. Pause repeating animations (`.cn-query-pulse`, `.cn-status-dot`, `.cn-skeleton`) offscreen via `[data-offscreen="true"]`, keep `.cn-reveal` visible without JS (`@media (scripting: none)`), and disable all motion under `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively across navigation, pipeline stages, query actions, and status badges (`Database`, `Play`, `TerminalWindow`, `GitBranch`, `Table`, `CheckCircle`, `XCircle`, `Clock`, `Warning`, `MagnifyingGlass`, `SlidersHorizontal`). Never use external stock placeholder URLs or unstyled empty boxes.
12. **Skip Link, Independently Scrollable Panes & Zero Mobile Overflow**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship complete Loading/Empty/Error/Toast states, keep sidebars collapsible on `< 1024px`, and verify `0px` horizontal overflow at `390×844` and `1440×900`.

---

## 4. Blueprint Recipes

- **Internal-Tools Control Room**: Mount `<InternalOpsShell />` with warm charcoal top chrome (`Northstar Ops`), `production`/`staging` toggle, 4-up hairline KPI strip (`Query p95`, `Build Pass Rate`, `Active Runners`, `Deploys / 24h`) using `<Sparkline series={1..4} />`, stacked `<QueryBuilderPanel />` and `<BuildPipelineMatrix />`, plus global `<CommandPalette />`.
- **Developer & Ops Landing Hero**: Pair a weight-300 warm charcoal display headline on `#f5f4f0` bone canvas with a pill CTA pair (`Start building` decisive blue + `View live console` charcoal outline) above a hairline-framed interactive `<QueryBuilderPanel />` showcase.
- **Release & Audit Console**: Combine `<BuildPipelineMatrix />` with a right-side `.cn-drawer-open` inspector showing runner logs, environment variables, and one-click rollback confirmation.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Colors in JSX/TSX**: Never embed `#f5f4f0`, `#ffffff`, `#1c1b19`, `#2563eb`, `bg-black`, or `bg-zinc-950` inside reusable templates where Light ↔ Dark semantic tokens belong.
- **BANNED — White Text on Dark `#60a5fa` Accent**: White text on `#60a5fa` fails WCAG AA (`2.54:1`). Always pair dark-mode `#60a5fa` with `var(--primary-foreground)` (`#141413`, `7.25:1 AAA`).
- **BANNED — Vibecode Gradients & Oversized Soft Bubbles**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500`) — enforced by `lint.json`.
- **BANNED — Proportional Jumping Telemetry Numerals**: Every execution duration, row count, commit SHA, build ID, and runner metric MUST use `.cn-mono` (`tabular-nums`).
- **BANNED — SVG `<rect>` + `<text>` Node-Graph Boxes & Line-Through-Label Collisions**: Never render architecture, topology, or data-bus node cards as `<svg><rect><text>` boxes or route connector strokes over labels. Render every node as an interactive HTML/DOM `<button>` or `<div>` card (`>= 12.5px` semibold titles, `>= 11px` mono IDs/metrics, semantic status LED, inline latency/throughput micro-bar) and confine orthogonal connector tracks strictly to dedicated column gutters.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never insert external stock placeholder URLs, empty gray image boxes, or third-party vendor names in copy, schemas, or templates. Use original neutral entities (`Console`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Meridian`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **DOM-First Node-Card & Topology Architecture**: Build data-bus, connector, and query-binding topologies as CSS Grid columns of real HTML/DOM `<button>`/`<div>` cards (`>= 12.5px` semibold titles, `>= 11px` mono IDs/metrics, semantic status LEDs, live telemetry micro-bars, and crisp upstream/downstream relation highlighting) framed over a subtle hairline coordinate grid. Keep dark charcoal execution hubs (`var(--cn-chrome)`) razor-crisp with specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.12)`), `var(--cn-chrome-blue)` / `var(--cn-chrome-emerald)` AAA signal ink, and `tabular-nums` execution stats. Restrict orthogonal SVG connector lines (`vectorEffect="non-scaling-stroke"`) strictly to dedicated column gutters so paths NEVER cross text, and collapse cleanly to a vertical stacked pipeline at `<= 820px` and `<= 520px` with `0px` horizontal overflow.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

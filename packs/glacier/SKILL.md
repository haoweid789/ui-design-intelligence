---
name: uikit-glacier
version: "2.2.0"
description: Implements cool-white and ice-grey enterprise cloud data warehouse platforms, SQL query workbenches, virtual warehouse compute meters, credit and TB storage cost tables, two-tone geometric marketing pages, command palettes, governance settings, developer docs, and telemetry sparklines using the Glacier — Data Cloud design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "glacier"
  version: "2.2.0"
  category: "data-cloud"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/glacier-hero.webp"
---

# uikit-glacier — Master Execution Protocol (v2.2.0)

You are building production enterprise data cloud platforms, SQL analytics workbenches, and warehouse compute governance consoles with the **Glacier — Data Cloud** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance blueprints). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires broader enterprise form primitives or standard web layout scaffolding.

**DATA CLOUD EXECUTION MANDATE:**
Never treat this pack as a generic dashboard template. Anchor every Light-mode experience on alternating pure white (`#ffffff`) and cool ice-grey (`#f2f6fa`) architectural bands with deep slate ink (`#0f1d2e` — zero pure `#000000`), an arctic navy footer and SQL deck (`#071828`), decisive sky-blue primary pill actions (`#0284c7`, hover & small-text ink `#0369a1` at `5.93:1 AA`), luminous cyan highlights (`#0ea5e9`), heavy `Space Grotesk` two-tone display headers, `Inter` operational prose, `JetBrains Mono` (`tabular-nums`) warehouse credit and TB storage telemetry, all 5 registered motion behaviors (`credit-meter-fill`, `band-cool-rise`, `query-tab-snap`, `schema-row-fade`, `pill-hover-lift`), and full arctic-night Dark mode (`#09111a` / `#111d2c` / `#edf4fb` / `#38bdf8` with `#09111a` ink at `8.86:1 AAA`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in starter templates matching the active user task:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Enterprise Data Cloud Landing & Two-Tone Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/WarehouseCostTable.tsx`, `templates/SqlQueryWorkbench.tsx`, `templates/StatusBadge.tsx` |
| **Data Cloud Workspace Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/DataCloudShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Warehouse Fleet & Compute Credit Governance** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/WarehouseCostTable.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **SQL Analytics Worksheet & Query Profiler** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/SqlQueryWorkbench.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Data Cloud Launcher** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/DataCloudShell.tsx` |
| **Governance Settings, Auth & Resource Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/DataCloudShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **SQL Reference Docs & Credit / TB Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/SqlQueryWorkbench.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Compute Burn & Storage Telemetry Charts** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/WarehouseCostTable.tsx` |
| **Any UI Task (Pre-Flight Verification)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check glacier --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add glacier --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/glacier.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `glacier`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Space_Grotesk` (`weight: ["500", "600", "700"]`, variable `--font-space-grotesk`), `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.gl-root` on `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-glacier.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This activates Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) semantic bridges, cool ice-grey bands (`.gl-band-ice`), two-layer slate elevation (`.gl-card`), decisive uppercase pill actions (`.gl-btn-primary`, `.gl-btn-outline`), arctic navy closing bands (`.gl-navy-band`), all 5 registered motion primitives, offscreen pauses, and accessibility media queries.
4. **Install All 7 Starter Templates**:
   Copy `DataCloudShell.tsx`, `WarehouseCostTable.tsx`, `SqlQueryWorkbench.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-glacier/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface authored under `uikit-glacier` MUST satisfy all 12 rules on the initial pass:

1. **Pure White & Cool Ice-Grey Alternating Bands + Arctic Navy Closure**: Ground Light mode on `#ffffff` (`var(--background)`) alternating cleanly into `#f2f6fa` cool ice-grey (`var(--surface)`) chapter bands with `#0f1d2e` deep slate ink (`17.00:1 AAA`, zero pure `#000000`), closing every marketing or docs page in an arctic navy band (`var(--gl-navy)`, `#071828`). Dark mode switches cleanly to `#09111a` canvas, `#111d2c` panes, `#edf4fb` ink, and `#38bdf8` sky-blue accent (`#09111a` ink, `8.86:1 AAA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never embed `#ffffff`, `#f2f6fa`, `#0f1d2e`, `#0284c7`, `bg-black`, `text-black`, `bg-zinc-950`, or `bg-slate-950` inside reusable templates. Bind every fill, border, text color, shadow, and status wash strictly to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--gl-navy)`, `var(--foreground)`, `var(--primary)`, `var(--border)`, `var(--gl-*-wash)`).
3. **Two-Tone Geometric `Space Grotesk` Display Headers**: Style marketing `<h1>` and major section headings in `Space Grotesk` weight `700` with tight compressed leading (`0.94`–`1.04`) and negative tracking (`-0.03em`), splitting line 1 in `var(--foreground)` and line 2 in `var(--primary)` (or `var(--gl-sky-ink)` on small headings).
4. **Decisive Sky-Blue Pill Hierarchy & AA Link Discipline**: Keep strictly ONE filled sky-blue pill CTA per hero or control header (`.gl-btn-primary gl-pill-lift`, `rounded-full`), paired with an outlined sky-blue pill (`.gl-btn-outline`) or deep-slate contrast pill (`.gl-btn-contrast`). Use `var(--gl-sky-ink)` (`#0369a1` light `5.93:1 AA` on white / `5.46:1 AA` on ice-grey; `#38bdf8` dark `7.93:1 AAA`) for all body-size blue links and inline telemetry tags, and ALWAYS pair dark-mode `#38bdf8` buttons with `#09111a` ink (`var(--primary-foreground)`).
5. **Rounded `0.5rem` (`8px`) Card Architecture + Two-Layer Slate Shadows**: Keep cards, warehouse panels, SQL wells, and form inputs disciplined at `0.5rem` (`var(--radius)`), spotlight panels at `0.75rem` (`var(--radius-lg)`), compact tags at `0.25rem` (`var(--radius-sm)`), and pills/filter tabs at `9999px` (`var(--radius-pill)`). Lift primary white cards on cool ice-grey bands with `--gl-shadow-card` instead of heavy black drops. Never apply `rounded-2xl`, `rounded-3xl`, or `shadow-2xl`.
6. **Mandatory `JetBrains Mono` (`tabular-nums`) Credit & TB Telemetry**: Every compute credit figure (`48.6 cr/hr`, `1,842.0 cr`), storage cost (`$23.00 / TB`), warehouse size (`X-SMALL`–`X-LARGE`), bytes scanned (`14.2 GB`), partition pruning ratio (`94.8%`), query duration (`184 ms`), and SQL line number MUST apply `.gl-mono` (`font-variant-numeric: tabular-nums`) and right-align numeric table columns.
7. **Live Warehouse Compute Meters (`WarehouseCostTable.tsx`)**: Render filterable virtual warehouses with animated `.gl-meter-fill` credit budget utilization bars, live `Resume` / `Suspend` and `Scale Up` controls, right-aligned `tabular-nums` compute/TB metrics, click-to-inspect `.gl-row-fade` detail panel, and full Loading/Empty/Error states.
8. **Multi-Tab SQL Analytics Workbench (`SqlQueryWorkbench.tsx`)**: Provide switchable SQL worksheets with `.gl-tab-snap` indicators, warehouse & role context pills, arctic navy `var(--gl-code-bg)` editable SQL deck with line numbers and `Cmd/Ctrl+Enter` execution, live-region `"Copied"` confirmation (`1.8s`), tabbed `Results` / `Query Profile` / `JSON` output, and Loading/Empty/Error states.
9. **Global `⌘K` Data Cloud Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and topbar Jump buttons to `<CommandPalette />` with `ArrowUp`/`ArrowDown` highlight, `Enter` activation, and nested `Escape` (first press clears non-empty filter text via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Profiles, Offscreen Pause & No-JS Safety**: Implement `credit-meter-fill`, `band-cool-rise`, `query-tab-snap`, `schema-row-fade`, and `pill-hover-lift` cleanly in `tokens.css`. Pause repeating animations (`.gl-status-pulse`, `.gl-skeleton`) offscreen via `[data-offscreen="true"]`, keep `.gl-reveal` visible without JS (`@media (scripting: none)`), and disable all motion under `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively (`Database`, `HardDrives`, `Cpu`, `Gauge`, `Play`, `Pause`, `Lightning`, `Table`, `FileSql`, `ChartBar`, `CheckCircle`, `Warning`, `XCircle`, `ShieldCheck`, `MagnifyingGlass`, `SlidersHorizontal`). Never use external stock placeholder URLs or empty gray boxes.
12. **Skip Link, Independently Scrollable Panes & Zero Mobile Overflow**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship complete Loading/Empty/Error/Toast states, keep sidebars collapsible on `< 1024px`, and verify `0px` horizontal overflow at `390×844` and `1440×900`.

---

## 4. Blueprint Recipes

- **Data Cloud Control Plane**: Mount `<DataCloudShell />` with `Northstar Cloud` topbar, `ACCOUNTADMIN` / `ANALYST` role toggle, `us-east-1` / `eu-west-1` region switcher, 4-up KPI strip (`Credits / 24h`, `Active Storage`, `Median Query Time`, `Result Cache Hit`) using `<Sparkline series={1..4} />`, stacked `<WarehouseCostTable />` and `<SqlQueryWorkbench />`, plus global `<CommandPalette />`.
- **Enterprise Warehouse Marketing Page**: Pair a two-tone `Space Grotesk` weight-700 hero (`UNIFY ENTERPRISE DATA.` in `#0f1d2e` + `SCALE COMPUTE INSTANTLY.` in `#0284c7`) over a subtle cool blueprint grid with uppercase pill CTAs (`START FREE TRIAL` + `EXPLORE PRICING`), alternating `#ffffff` and `#f2f6fa` bands wrapped in `<ScrollReveal />`, a 4-column credit pricing matrix, and a closing sky-blue CTA straddling the `#071828` arctic navy footer.
- **Cost & Credit Governance Console**: Combine `<WarehouseCostTable />` with a budget threshold slider in Settings that dynamically updates warning states (`>= 80%` cap) on warehouse credit meters across target screens.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Colors in JSX/TSX**: Never embed `#ffffff`, `#f2f6fa`, `#0f1d2e`, `#0284c7`, `bg-black`, `text-black`, `bg-zinc-950`, or `bg-slate-950` inside reusable templates where Light ↔ Dark semantic tokens belong.
- **BANNED — White Text on Dark `#38bdf8` Accent**: White text on `#38bdf8` fails WCAG AA (`2.14:1`). Always pair dark-mode `#38bdf8` with `var(--primary-foreground)` (`#09111a`, `8.86:1 AAA`).
- **BANNED — Vibecode Gradients & Oversized Soft Bubbles**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500`) — enforced by `lint.json`.
- **BANNED — Proportional Jumping Telemetry Numerals**: Every compute credit burn, TB storage volume, query duration, partition count, and dollar rate MUST apply `.gl-mono` (`tabular-nums`).
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never insert external stock placeholder URLs, empty gray image boxes, or third-party vendor names in copy, SQL queries, schemas, or templates. Use original neutral entities (`Glacier`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

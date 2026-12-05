---
name: uikit-erpgrid
version: "2.2.0"
description: Implements enterprise cloud ERP consoles, multi-entity general ledger workspaces, purchase-order approval tables, organizational hierarchy inspectors, SOX compliance audit trails, executive close-readiness frames, pricing calculators, and command palettes using the Erpgrid — Enterprise Suite design system (warm neutral #f8f7f5 canvas, pure #ffffff application frames, #0a6ed1 cobalt bands, #1a1918 charcoal controls, #c73828 sparse alerts, 0.25rem radius, Inter + JetBrains Mono, Light & Dark modes, W3C DTCG tokens, Tailwind CSS v4 @theme bridge, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "erpgrid"
  version: "2.2.0"
  category: "enterprise-erp"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/erpgrid-hero.webp"
---

# uikit-erpgrid — Master Execution Protocol (v2.2.0)

You are building mission-critical enterprise cloud ERP, procurement governance, financial consolidation, and compliance audit consoles with the **Erpgrid — Enterprise Suite** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or standard shell scaffolding while preserving Erpgrid's warm-neutral application-frame architecture.

**ENTERPRISE FRAME EXECUTION MANDATE:**
Never treat this pack as a consumer marketing site or neon dashboard. Ground every default Light screen on a warm neutral ladder (`#f8f7f5` canvas, `#f1efec` recessed rail, `#ffffff` pure-white application frame panels framed by `1px solid #e2ded8`), anchor primary action buttons in disciplined charcoal (`#1a1918` with `#ffffff` ink at `17.56:1 AAA`), spend flat enterprise cobalt (`#0a6ed1` with `#ffffff` ink at `5.04:1 AA`) on structural header bands, active tabs, and inline links, reserve sparse crimson (`#c73828` at `5.22:1 AA`) strictly for policy holds and audit exceptions, enforce crisp `0.25rem` (`4px`) control radii, typeset every monetary amount, GL account code, and PO identifier in `JetBrains Mono` (`tabular-nums` + `.toLocaleString("en-US")`), wire all 5 registered motion primitives, and guarantee complete Dark Charcoal (`#121211` / `#1c1b1a` / `#f4f3f1` / `#60a5fa`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **ERP Platform Landing & Close-Readiness Frame** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/EnterpriseFrameShell.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Enterprise Application Frame Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/EnterpriseFrameShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Procurement Ledger & PO Approval Queue** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§3, §9), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/ProcurementLedgerGrid.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Org Hierarchy & Cost-Center Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/OrgHierarchyInspector.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` Enterprise Command Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/EnterpriseFrameShell.tsx` |
| **Audit Trails, Settings, Pricing & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§8, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/EnterpriseFrameShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **API & Implementation Documentation** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check erpgrid --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add erpgrid --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/erpgrid.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `erpgrid`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.ep-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-erpgrid.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Warm Neutral Light default (`:root, [data-theme="light"], .light`) and Dark Charcoal (`[data-theme="dark"], .dark`) modes, `.ep-frame`, `.ep-btn-charcoal`, `.ep-btn-cobalt`, all 5 motion keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `EnterpriseFrameShell.tsx`, `ProcurementLedgerGrid.tsx`, `OrgHierarchyInspector.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-erpgrid/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-erpgrid` MUST satisfy all 12 rules on the first pass:

1. **Warm Neutral Ladder + Application-Frame Hierarchy**: Ground Light mode on warm neutral `#f8f7f5` (`--background`), recess secondary strips to `#f1efec` (`--app-bg`), and lift every operational workspace panel to pure `#ffffff` (`--surface`) bordered by `1px solid #e2ded8` with specular hairline framing (`--ep-shadow-frame`). Dark mode transitions cleanly to `#121211` / `#1c1b1a` / `#f4f3f1` / `#60a5fa` (`7.37:1 AAA` with `#121211` ink).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw hex values or `bg-black` / `bg-slate-900` / `bg-zinc-950` inside reusable template JSX. Reference semantic tokens exclusively (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--ep-charcoal)`, `var(--ep-crimson-wash)`).
3. **Charcoal Primary Controls + Flat Cobalt Structural Bands + Sparse Crimson Alerts**: Style primary ledger actions (`Approve PO`, `Post Journal`, `Save Settings`) in disciplined charcoal (`#1a1918` with `#ffffff` ink `17.56:1 AAA`), use flat cobalt (`#0a6ed1`) for frame header bands, active tab bars, and interactive links, and reserve crimson (`#c73828`) exclusively for policy holds, exception flags, and validation errors.
4. **Crisp `0.25rem` (`4px`) Enterprise Geometry**: Keep buttons, inputs, tables, badges, and frames tight at `0.25rem` (`4px`) to `0.375rem` (`6px`). Never use puffy `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
5. **Dual-Register `Inter` + `JetBrains Mono` Tabular Discipline**: Use `Inter` weight steps (`400`, `500`, `600`, `700`) to distinguish list items, labels, and section titles without giant display bloat. Render EVERY monetary total, GL account code (`GL 6120-04`), PO number (`PO-8401`), close-readiness percentage, and SOX control hash in `.ep-mono` (`JetBrains Mono` + `tabular-nums`) with `.toLocaleString("en-US")`.
6. **Flagship Interactive Executive Finance/Supply Hero Frame**: Build a live multi-entity hero console featuring a flat cobalt frame header, interactive entity selector (`Consolidated`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`), real-time Close-Readiness radial SVG gauges, supply fill-rate coordinate telemetry with **opaque label backdrop pills (`rx="4"`) and zero colliding SVG text**, and synchronized live ledger KPIs.
7. **Live Purchase-Order Approval Ledger (`ProcurementLedgerGrid.tsx`)**: Support instant `Approve` and `Hold` row actions recalculating Committed Spend, Pending Approvals, Held Exceptions, and Cost-Center utilization bars in real time, plus toggleable Row Density (`Standard` / `Compact`) and GL Account Code visibility.
8. **Organizational Hierarchy Inspector (`OrgHierarchyInspector.tsx`)**: Render expandable subsidiary/cost-center trees with keyboard navigation, allocated vs. actual spend bars, and entity controller contact metadata.
9. **Global `⌘K` Enterprise Command Palette (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to a clean `role="dialog" aria-modal="true"` palette with wrap ArrowUp/ArrowDown navigation, Enter execution, and nested Escape (clears query first via `stopPropagation`, second press closes and restores focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `frame-panel-snap`, `row-focus-glide`, `kpi-tile-settle`, `tab-bar-shift`, and `drawer-steady-open` via compositor-only CSS keyframes. Pause live telemetry indicators offscreen (`[data-offscreen="true"]`), keep content visible without JS (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively across navigation, ledger rows, hierarchy trees, and audit drawers (`Buildings`, `CheckCircle`, `ClipboardText`, `Coins`, `Command`, `Copy`, `Database`, `Factory`, `Funnel`, `Gauge`, `GearSix`, `MagnifyingGlass`, `Moon`, `Package`, `Plus`, `Receipt`, `ShieldCheck`, `Sun`, `Table`, `TreeStructure`, `Truck`, `Warning`, `XCircle`).
12. **Skip Link, Forced Colors & Zero Drawer Overlap**: Include a skip link to `#main-content`, enforce zero overlapping header links from `390px` mobile drawers through `1280px+` desktops, ship complete Loading/Empty/Error states, and support `@media (forced-colors: active)`.

---

## 4. Blueprint Recipes

- **Executive Finance & Supply Landing**: Quiet application-frame header (`<EnterpriseFrameShell />`), flagship interactive Finance & Supply Hero Card with flat cobalt title bar, multi-entity switcher, live close-readiness SVG gauges & coordinate telemetry, 3-step close workflow band, palette contrast strip, FAQ accordion, and install CTA.
- **Procurement Approval Workspace (`Ledger`)**: KPI strip (`Committed Spend`, `Pending Queue`, `Policy Holds`, `Budget Utilization`) paired with `<ProcurementLedgerGrid />`, inline `Create Purchase Order` form, and live `<OrgHierarchyInspector />` cost-center breakdown.
- **Compliance & Journal Audit Log (`Audits`)**: Search input, custom keyboard Entity Select (`ErpgridSelect`), status filter chips (`All`, `Posted`, `Pending Review`, `Exception`), optional GL Account Code column, and steady right-edge Audit Trail Drawer inspecting balanced debit/credit journal lines and SOX control hashes.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in Reusable JSX/TSX**: Always reference semantic CSS variables so Light and Dark modes switch seamlessly.
- **BANNED — Puffy Consumer Cards & Vibecode Gradients**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, `from-indigo-500`, `from-purple-500`, or `to-pink-500` — blocked by `lint.json`.
- **BANNED — Overusing Alert Crimson**: Never color primary buttons or decorative chrome with `#c73828`. Crimson is strictly reserved for policy holds, budget exceptions, and validation errors.
- **BANNED — Unformatted Numbers & Colliding SVG Labels**: Format all large currency values with `.toLocaleString("en-US")` and place every SVG annotation inside an opaque pill with explicit clearance.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never reference external placeholder image domains or third-party ERP vendors anywhere. Use original neutral entities (`Erpgrid Cloud`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`, `Arbor LATAM`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw warehouses, factories, delivery trucks, or office buildings with cartoon `<svg>` polygons.
- **High-Craft Technical Hero Cards & Precision SVGs**: The flagship Finance & Supply Hero Card MUST feature specular hairline framing (`--ep-shadow-frame`), flat cobalt band framing, live multi-entity controls, labeled close-readiness radial gauges and coordinate axes, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) guaranteeing zero text-on-line or text-on-text collisions.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

---
name: uikit-workgrid
version: "2.2.0"
description: Implements colorful relational Work OS boards, spreadsheet-database hybrid tables, clickable multi-status columns (Working, Stuck, Done, Review), inline item creation, multi-view switchers, team update feeds, pricing, settings, and command palettes using the Workgrid — Multi-Status OS design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "workgrid"
  version: "2.2.0"
  category: "saas-workos"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/workgrid-hero.webp"
---

# uikit-workgrid — Master Execution Protocol (v2.2.0)

You are building structured relational Work OS suites, multi-status spreadsheet-database workspaces, sprint roadmaps, and cross-functional team trackers with the **Workgrid — Multi-Status OS** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an app needs additional standard primitives while preserving Workgrid's crisp white grid and vibrant semantic status columns.

**MULTI-STATUS WORK OS EXECUTION MANDATE:**
Never ship a monochrome gray table where triage states vanish into noise. Anchor Light screens on crisp pure white (`#ffffff`), separate grouped workstreams on soft mist (`#f5f6fa`), set typography in geometric `Plus Jakarta Sans` with deep navy ink (`#1b1f3b`, `16.0:1 AAA`), spend electric indigo (`#4f46e5` with `#ffffff` ink at `6.29:1 AA+`) for ONE decisive primary action per toolbar, encode task state immediately through full-fill WCAG AA semantic status cells (`Done` `#007a55`, `Working` `#b45309`, `Stuck` `#cc294b`, `Review` `#0267a8`, `Planned` `#5b3fd6` — all >= 5.0:1 with white ink), render stacked progress rollups at the bottom of every group, format all record IDs, budgets, points, and percentages in `JetBrains Mono` (`tabular-nums`), enforce `0.5rem` (`8px`) board geometry, wire all 5 motion profiles, and ship full Deep Navy Dark mode (`#0f111c` / `#181b2b` / `#f2f4fb` / `#818cf8` with `#0f111c` ink at `6.9:1 AA+`) **on the first pass**.

---

## 1. Task Routing Table

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates |
| :--- | :--- | :--- | :--- |
| **Work OS Landing & Multi-View Hero Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/MultiStatusDataGrid.tsx`, `templates/ViewSwitcherToolbar.tsx` |
| **Workspace Shell & Board Navigation** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/WorkOsShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Relational Multi-Status Data Grid** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/MultiStatusDataGrid.tsx`, `templates/ViewSwitcherToolbar.tsx`, `templates/StatusBadge.tsx` |
| **Team Updates Feed & Detail Drawer** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Board Command Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/WorkOsShell.tsx` |
| **Settings, Density & Avatar Controls** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/WorkOsShell.tsx`, `templates/StatusBadge.tsx` |
| **API Docs, Schema Specs & Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Pre-Flight Verification Gate** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check workgrid --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add workgrid --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/workgrid.json`
   - MCP: call `get_ui_kit_skill` and `get_ui_kit_file` for `workgrid`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700", "800"]`, variable `--font-plus-jakarta`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.wg-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-workgrid.tokens.css`) and `tokens/tailwind.css` in your root stylesheet for Light default + Dark companion tokens, multi-status semantic fills, all 5 keyframes, offscreen pause, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `WorkOsShell.tsx`, `MultiStatusDataGrid.tsx`, `ViewSwitcherToolbar.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-workgrid/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Pure White Grid + Soft Mist Bands + Deep Navy Dark Parity**: Ground Light mode on `#ffffff` (`--background`), group headers on `#f5f6fa` (`--surface`), and ink on `#1b1f3b` (`--foreground`). In Dark mode (`[data-theme="dark"]` / `.dark`), switch cleanly to `#0f111c` canvas, `#181b2b` grouped headers, `#f2f4fb` ink, and `#818cf8` primary with `#0f111c` ink (`6.9:1 AA+`).
2. **100% Semantic CSS Variables in Templates**: Never hardcode `#ffffff`, `#4f46e5`, `#00a878`, `bg-indigo-600`, or `bg-zinc-950` inside reusable template JSX. Use `var(--background)`, `var(--surface)`, `var(--primary)`, and `var(--wg-status-*)`.
3. **Interactive Multi-Status Triage Cells (`MultiStatusDataGrid.tsx`)**: Every item row includes an interactive status button cycling `Working -> Stuck -> Done -> Review` live with `.wg-pill-flip` micro-motion, updating the group's stacked progress rollup bar immediately.
4. **WCAG AA Semantic Fill Discipline**: Light status fills pair white ink (`#ffffff`) with calibrated saturated fills (`Done` `#007a55` `5.3:1`, `Working` `#b45309` `5.02:1`, `Stuck` `#cc294b` `5.25:1`, `Review` `#0267a8` `5.9:1`). Dark status fills flip automatically to luminous fills (`#34d399`, `#fbbf24`, `#fb7185`, `#38bdf8`) paired with deep navy ink (`#0f111c`, all >= `7.2:1 AAA`).
5. **Single Electric-Indigo CTA Hierarchy**: Spend filled `#4f46e5` (`--primary`) on ONE primary action per toolbar (`+ New Item`, `Create Board`, `Save Preferences`). Pair view tabs and filters with crisp `1px solid var(--border)` outlined controls.
6. **Multi-View Switcher Toolbar (`ViewSwitcherToolbar.tsx`)**: Support instant view switching (`Main Table`, `Status Kanban`, `Timeline`) with active indicator glide (`.wg-tab-glide`), instant search, and status/group filtering.
7. **Inline Item Creation & Validation**: Provide an inline `+ Add item to group` form at the bottom of the relational board that inserts new rows live with `.wg-row-insert` and recalculates stacked status ratios and budget totals immediately.
8. **Tabular Numerals & Locale Grouping**: Format every item ID (`WG-401`), budget (`$18,500`), story point total, and percentage completion (`68%`) in `.wg-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
9. **Global `⌘K` Board Palette & Nested Escape (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K`, wrap arrow navigation, and implement nested `Escape` (clear query first, close dialog second, restore trigger focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause**: Implement `status-pill-flip`, `grid-row-insert`, `view-tab-glide`, `cell-focus-snap`, and `progress-bar-fill` via compositor-only CSS transforms/opacity. Pause repeating animations offscreen (`[data-offscreen="true"]`) and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use verified `@phosphor-icons/react` exports (`Table`, `Kanban`, `CalendarBlank`, `Plus`, `CheckCircle`, `WarningCircle`, `Clock`, `Eye`, `UsersThree`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `ChatCircleText`).
12. **Skip Link, Live Settings Propagation & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>`, wire Settings toggles (`Show owner avatars`, `Compact row height`, `Default status filter`) to visibly affect `Boards` and `Updates`, and maintain `0px` horizontal overflow from `390px` to `1440px`.

---

## 4. Blueprint Recipes

- **Hero Multi-View Sprint Stage**: Split white-and-mist hero featuring a bold `Plus Jakarta Sans` headline + electric-indigo `Open Live Board` CTA on the left, paired with a live interactive **Sprint & Roadmap Board Preview** on the right with `Table / Kanban / Progress` tabs, clickable status cells, and live stacked progress bar.
- **Relational Work OS Workspace**: `WorkOsShell` + `ViewSwitcherToolbar` + `MultiStatusDataGrid` grouped by workstream (`Q4 Platform Launch`, `Customer Onboarding`) with left accent rails, clickable status pills, inline Add Item form, and slide-over item detail drawer.
- **Team Updates & Rollup Activity**: Searchable team updates stream filtered by workstream group via custom keyboard Select, linking directly to item details and velocity `<Sparkline />`.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in Reusable TSX**: Use semantic CSS variables exclusively.
- **BANNED — Low-Contrast Yellow/Mint Pills with White Text**: Never place white text on pastel yellow or bright neon green; always use calibrated `var(--wg-status-*)` paired with `var(--wg-status-ink)`.
- **BANNED — Vibecode Multi-Stop Neon Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, `to-pink-500`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
- **BANNED — Unformatted Raw Numbers**: Never render `$18500`; format with `.toLocaleString("en-US")` and `.wg-mono`.
- **BANNED — External Stock Placeholders & Third-Party Trademarks**: Use original neutral entities (`Workgrid`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw people, office scenes, or hardware with primitive `<svg>` polygons. Use real local `.webp` assets for photography and initials badges/Phosphor icons for avatars.
- **High-Craft Technical Hero Cards & Precision SVGs**: Hero board cards and progress charts MUST feature crisp `1px solid var(--border)` framing with top specular edge (`inset 0 1px 0 rgba(255,255,255,0.95)` light / `inset 0 1px 0 rgba(255,255,255,0.1)` dark), opaque SVG label pills (`rx="4"`), `tabular-nums`, zero overlapping text, and real clickable state.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

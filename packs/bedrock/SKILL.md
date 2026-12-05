---
name: uikit-bedrock
version: "2.2.0"
description: Implements enterprise declarative infrastructure-as-code control planes, structured 0px carbon grid consoles, state plan diff panels (+add / ~change / -destroy), multi-cloud module registries, drift monitors, documentation hubs, and command palettes using the Bedrock — Carbon Infra design system (W3C DTCG tokens, CSS v4 @theme bridge, Figma variables JSON, Light & Dark carbon modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "bedrock"
  version: "2.2.0"
  category: "devtools-infra"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/bedrock-hero.webp"
---

# uikit-bedrock — Master Execution Protocol (v2.2.0)

You are building enterprise infrastructure-as-code consoles, declarative state diff panels, and platform engineering portals with the **Bedrock — Carbon Infra** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or layout primitives while preserving Bedrock's 0px architectural carbon grid discipline.

**ARCHITECTURAL CARBON INFRA EXECUTION MANDATE:**
Never soften this system with rounded cards, pill CTAs, or atmospheric blur gradients. Anchor every Light screen on crisp `#ffffff` and layered `#f4f4f4` grid tiles divided by `1px` `#e0e0e0` hairlines, pair calm weight-300 `Inter` architectural headlines with `IBM Plex Mono` declarative state diffs and resource addresses, anchor inverted code/diff stages and footers in `#161616` carbon panels, reserve decisive engineering blue (`#0f62fe` with `#ffffff` ink at `4.82:1 AA`) for primary actions and active `2px` bottom focus rules, enforce strict `0px` sharp corners across every control, wire all 5 architectural motion primitives, and guarantee complete Dark Carbon (`#161616` / `#262626` / `#f4f4f4` / `#4589ff` with `#161616` ink at `5.39:1 AA`) parity **on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in templates matching the user's request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **IaC Platform Landing & Plan Summary** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/StatePlanDiffPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Enterprise Infra Console Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/InfraControlShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Declarative Plan Diff & Drift Workbench** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/StatePlanDiffPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Multi-Cloud Module & State Registry** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §9), `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/ModuleRegistryTable.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Infrastructure Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/InfraControlShell.tsx` |
| **Settings, Policy Guardrails & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/InfraControlShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Declarative CLI Docs & Reference** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatePlanDiffPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Drift & Resource Apply Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check bedrock --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add bedrock --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/bedrock.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `bedrock`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["300", "400", "500", "600", "700"]`, variable `--font-inter`) and `IBM_Plex_Mono` (`weight: ["400", "500", "600", "700"]`, variable `--font-ibm-plex-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.bd-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-bedrock.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Light default (`:root, [data-theme="light"], .light`) and Dark Carbon (`[data-theme="dark"], .dark`) semantic bridges, `.bd-tile`, `.bd-carbon-panel`, `.bd-btn-primary`, all 5 motion keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `InfraControlShell.tsx`, `StatePlanDiffPanel.tsx`, `ModuleRegistryTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-bedrock/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-bedrock` MUST satisfy all 12 rules on the first pass:

1. **Structured Light Grid Default + Dark Carbon Parity**: Ground Light mode on `#ffffff` (`var(--background)`), alternate bands and recessed inputs on `#f4f4f4` (`var(--surface)`), and anchor high-density diff viewports and footers in `#161616` carbon (`var(--bd-carbon)`). Switching to `[data-theme="dark"]` / `.dark` pivots cleanly to `#161616` canvas, `#262626` tiles, `#f4f4f4` ink (`16.49:1 AAA`), and `#4589ff` primary buttons paired with `#161616` dark ink (`5.39:1 AA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw `#hex` literals, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every tile, border, diff wash, and status indicator to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--bd-add)`, `var(--bd-change)`, `var(--bd-destroy)`).
3. **Strict `0px` Sharp Orthogonal Geometry**: Every button, input, tab, card, grid tile, badge, table, and modal MUST use `border-radius: 0px` (`rounded-none`). Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or soft blurred drop shadows.
4. **Weight-300 `Inter` Display + `IBM Plex Mono` Resource Telemetry**: Set major architectural display headlines in calm light weight `300` `Inter` (`1.16` line-height, `-0.02em` tracking), body prose in `Inter` `400` with subtle `0.01em` tracking, and EVERY resource address (`module.vpc.net_subnet.core[0]`), plan summary (`+4 add / ~2 change / -0 destroy`), checksum, and JSON attribute in `.bd-mono` (`IBM Plex Mono` + `tabular-nums`).
5. **Single Engineering-Blue Accent Discipline**: Spend decisive blue (`--primary`: `#0f62fe` light with `#ffffff` ink `4.82:1 AA`; `#4589ff` dark with `#161616` ink `5.39:1 AA`) strictly on primary CTAs, text links, active tab underlines, and focus outlines. Keep secondary actions flat `#161616` carbon (`.bd-btn-secondary`) or outlined tertiary (`.bd-btn-tertiary`).
6. **Interactive Declarative Plan Diff Workbench (`StatePlanDiffPanel.tsx`)**: Present structured `+ add` (`#198038`), `~ change` (`#8e6a00`), and `- destroy` (`#da1e28`) summary bars, expandable resource attribute diffs in `IBM Plex Mono`, live **Approve Plan** and **Run Drift Check** controls, and an explicit policy-check verdict (`PASSED · 0 destructive locks`).
7. **Multi-Cloud Module & State Registry (`ModuleRegistryTable.tsx`)**: Provide searchable workspace and module inventories with keyboard provider filtering, semantic version pins, drift status indicators, and expandable state JSON attribute inspection.
8. **Global `⌘K` Infrastructure Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to `<CommandPalette />` with live filtering, `ArrowUp`/`ArrowDown` cycling, `Enter` activation, and capture-phase nested `Escape` (first press clears query via `stopPropagation()`, second press closes modal and restores trigger focus).
9. **Strict 8px Architectural Baseline Grid**: Align every toolbar height (`48px`), tile padding (`16px` / `24px`), input height (`40px`), and section gutter (`24px` / `32px`) to strict `8px` multiples separated by `1px` hairlines (`#e0e0e0` light / `#393939` dark).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `grid-tile-snap`, `plan-bar-expand`, `hairline-sweep`, `status-square-pulse`, and `drawer-rigid-slide` via compositor-only CSS keyframes in `tokens.css`. Pause `.bd-status-pulse` offscreen via `[data-offscreen="true"]`, honor `prefers-reduced-motion: reduce`, and keep content visible with scripting disabled (`@media (scripting: none)`).
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively (`Stack`, `GitDiff`, `ShieldCheck`, `TerminalWindow`, `CheckCircle`, `Warning`, `XCircle`, `ArrowsClockwise`, `MagnifyingGlass`, `SlidersHorizontal`, `Copy`, `Code`, `Cube`). Never embed external stock placeholder URLs or cartoon hardware SVGs.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, default mobile drawers closed, and confirm `0px` horizontal overflow across `390px`, `720px`, `960px`, and `1440px`.

---

## 4. Blueprint Recipes

- **Declarative IaC Control Plane**: Mount `<InfraControlShell />` with `48px` crisp top bar, 4-up carbon grid KPI strip (`Managed Resources`, `Pending Plan Diff`, `Drift Status`, `Policy Compliance`), interactive `<StatePlanDiffPanel />` (`+4 add / ~2 change / -0 destroy`), `<ModuleRegistryTable />`, and `<CommandPalette />`.
- **Enterprise Infrastructure Landing**: Structured `8px` grid hero with weight-300 `Inter` headline left + dark `#161616` carbon interactive plan diff Hero Workbench Card right -> alternating `#f4f4f4` module architecture band -> plan workflow steps -> pricing tier matrix -> inverted `#161616` carbon footer.
- **State Ledger & Drift Audit**: Filterable workspace state table by cloud provider (`kestrel-cloud`, `northstar-edge`, `vesper-net`) with live JSON state inspector drawer (`drawer-rigid-slide`).

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Rounded Corners or Pill Buttons**: Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl`. Every element stays strictly `0px`.
- **BANNED — Hardcoded `#hex` Literals in JSX**: Never hardcode hex values inside reusable TSX templates; always bind semantic CSS custom properties for Light ↔ Dark carbon parity.
- **BANNED — Vibecode Multi-Stop Neon Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, or `to-pink-500` — blocked by `lint.json`.
- **BANNED — Heavy Bold 700 Display Bloat**: Keep hero display headlines in authoritative light weight `300` `Inter` (reserving `600` for compact labels, tabs, and action controls).
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty media blocks, or third-party infrastructure vendor names. Use neutral original names (`Bedrock`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw server racks, cloud icons, buildings, or hardware boxes with flat cartoon `<svg>` polygons.
- **High-Craft Technical Hero Cards & Precision Framing**: The Hero Workbench Card MUST render a dark `#161616` carbon plan-diff frame with `inset 0 1px 0 rgba(255,255,255,0.12)` top hairline lighting, crisp `+4 add / ~2 change / -0 destroy` animated plan bars (`bd-plan-bar`), `IBM Plex Mono` resource addresses in `tabular-nums`, opaque `0px` status labels with ZERO SVG text collisions, and live **Approve Plan** / **Drift Check** controls that mutate plan state in real time.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

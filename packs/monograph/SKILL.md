---
name: uikit-monograph
version: "2.2.0"
description: Implements plain-text engineering manual interfaces, serverless database consoles, interactive ASCII cluster topology boxes, branchable schema DDL diff tables, pricing calculators, developer documentation, auth flows, and command palettes using the Monograph — Plain-Text DB design system (W3C DTCG tokens, CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "monograph"
  version: "2.2.0"
  category: "devtools-manual"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/monograph-hero.webp"
---

# uikit-monograph — Master Execution Protocol (v2.2.0)

You are building serverless database consoles, schema branching workbenches, and plain-text technical manuals with the **Monograph — Plain-Text DB** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application needs additional form or layout primitives while preserving Monograph's plain-text 0px manual discipline.

**PLAIN-TEXT MANUAL EXECUTION MANDATE:**
Never inflate this system into a soft, oversized marketing template. Anchor every Light screen on crisp flat `#ffffff` pages and `#f5f5f4` stone-paper surfaces, set ALL headings, prose, tables, and ASCII topology boxes in a unified `IBM Plex Mono` voice differentiated by weight (`400` / `500` / `600` / `700`), `1px` orthogonal `#404040` perimeter rules, dotted horizontal dividers, and a `2px` burnt-orange left title bar (`#c2410c` with `#ffffff` ink at `5.18:1 AA`). Enforce strict `0px` sharp corners across every button, input, tab, card, and modal, wire all 5 mechanical motion primitives, and preserve full Dark Terminal mode (`#101010` / `#191919` / `#f0f0ee` / `#fb923c` with `#101010` ink at `8.88:1 AAA`) parity **on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in templates matching the user's request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Database Manual Landing & TOC** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/AsciiTopologyCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Database Console Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/ManualInfraShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive Cluster Topology** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `MOTION.md`, `ASSETS.md`, `tokens.css` | `tokens/tokens.json` | `templates/AsciiTopologyCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Schema Branch & DDL Diff Table** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4, §9), `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/BranchSchemaDiffTable.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Manual Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/ManualInfraShell.tsx` |
| **Settings, Auth, Pricing & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/ManualInfraShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **CLI Reference Docs & Guides** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/AsciiTopologyCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Throughput & Lag Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check monograph --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add monograph --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/monograph.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `monograph`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load `IBM Plex Mono` in `src/app/layout.tsx`**:
   Import `IBM_Plex_Mono` (`weight: ["400", "500", "600", "700"]`, variable `--font-ibm-plex-mono`) via `next/font/google`. Attach the font variable class to `<html>` and apply `.mg-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-monograph.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Light default (`:root, [data-theme="light"], .light`) and Dark Terminal (`[data-theme="dark"], .dark`) bridges, `.mg-box`, `.mg-box-double`, `.mg-box-dashed`, `.mg-title-bar`, `.mg-dotted-rule`, all 5 mechanical keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `ManualInfraShell.tsx`, `AsciiTopologyCard.tsx`, `BranchSchemaDiffTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-monograph/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-monograph` MUST satisfy all 12 rules on the first pass:

1. **Flat White Manual Default + Dark Terminal Parity**: Anchor Light mode on `#ffffff` (`var(--background)`), stone-paper code/header blocks on `#f5f5f4` (`var(--surface)`), and pure `#111111` ink (`18.88:1 AAA`). Switching to `[data-theme="dark"]` / `.dark` transitions cleanly to `#101010` canvas, `#191919` surface, `#f0f0ee` ink (`16.76:1 AAA`), and `#fb923c` primary with `#101010` ink (`8.88:1 AAA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw `#hex` literals, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every surface, rule, badge wash, and focus ring to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--mg-rule)`, `var(--mg-*-wash)`).
3. **Strict `0px` Sharp Orthogonal Geometry**: Every box, button, tab, input, modal, badge, and table cell MUST maintain `border-radius: 0px` (`rounded-none`). Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or soft blurred drop shadows.
4. **Unified `IBM Plex Mono` Typography & Tabular Numerals**: Keep prose, navigation, labels, and tables in `IBM Plex Mono` (`14px–16px`, `1.5` line-height) with `font-variant-numeric: tabular-nums`. Establish hierarchy through weight (`400` body, `500` metrics, `600` labels/nav, `700` titles), `2px` burnt-orange left title bars (`.mg-title-bar`), and thin `1px` title underlines (`.mg-section-heading`), rather than bloated marketing headlines.
5. **Four Functional Signal Colors Only**: Reserve burnt orange (`--primary`: `#c2410c` light / `#fb923c` dark) strictly for primary CTAs, left title bars, and active focus; manual blue (`--mg-link`) for clickable references and selected form states; forest green (`--success`) for safe non-blocking DDL and engine status; and announcement yellow (`--mg-announcement` with `#111111` ink) strictly for changelog strips and key fact highlights.
6. **Interactive ASCII Cluster Topology (`AsciiTopologyCard.tsx`)**: Render primary/replica cluster routing using crisp Unicode box-drawing geometry (`╔═╗`, `┌─┐`, `│`, `├▶`) with interactive node focus, failover simulation, live QPS / lag readouts, and an `sr-only` accessibility summary—never blurry screenshots or cartoon clipart SVGs.
7. **Zero-Downtime Branch Schema Diffing (`BranchSchemaDiffTable.tsx`)**: Display side-by-side branch metadata (`main` vs feature branches), line-numbered `+` / `-` DDL statements, explicit lock-safety verification (`ONLINE · 0ms table lock`), and interactive deploy-request workflows with full Loading, Empty, and Error states.
8. **Global `⌘K` Manual Palette & Nested `Escape` (`CommandPalette.tsx`)**: Wire `Cmd/Ctrl+K` to `<CommandPalette />` with live keyboard filtering, `ArrowUp`/`ArrowDown` cycling, `Enter` execution, and capture-phase nested `Escape` (first press clears active query with `stopPropagation()`, second press closes palette and restores focus).
9. **Double-Framed Totals & Dashed Footers**: Use `.mg-box-double` (1px outer + 2px inset + 1px inner) for calculator total bars and deploy confirmation bars, `.mg-dotted-rule` for section breaks, and `.mg-box-dashed` for structured multi-column footers.
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `rule-draw-horizontal`, `ascii-line-fade`, `spec-row-snap`, `cursor-block-blink`, and `tab-underline-shift` via compositor-only CSS keyframes in `tokens.css`. Pause `.mg-cursor-blink` offscreen via `[data-offscreen="true"]`, honor `prefers-reduced-motion: reduce`, and keep content visible when scripting is disabled (`@media (scripting: none)`).
11. **Verified `@phosphor-icons/react` Iconography**: Pair plain-text typographic marks (`*`, `|`, `->`, `::`) with verified `@phosphor-icons/react` symbols (`Database`, `GitBranch`, `TerminalWindow`, `CheckCircle`, `Warning`, `Copy`, `MagnifyingGlass`, `ArrowRight`, `SlidersHorizontal`) where interactive affordances benefit from crisp vector cues.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, keep mobile navigation drawers closed by default, and guarantee `0px` horizontal overflow across `390px`, `768px`, and `1440px`.

---

## 4. Blueprint Recipes

- **Database Branch Console**: Mount `<ManualInfraShell />` on `#ffffff` canvas with piped header navigation, active branch selector (`main` / `feat/billing-index`), interactive `<AsciiTopologyCard />` showing query router -> 1 primary -> 2 read replicas, `<BranchSchemaDiffTable />` with online lock checker, `<Sparkline />` telemetry, and `<CommandPalette />`.
- **Plain-Text Engineering Manual Landing**: Top announcement strip -> piped top bar with `|` dividers -> `2px` burnt-orange barred page title -> manual table of contents -> interactive ASCII cluster topology workbench -> dotted section rules -> double-framed pricing estimator -> dashed 4-column footer.
- **DDL Revision Audit Log**: Searchable revision ledger with keyboard-accessible state filter, lock-safety badges (`ONLINE`, `QUEUED`, `MERGED`, `BLOCKED`), and expandable SQL inspection panel.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Rounded Corners or Soft Drop Shadows**: Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl` anywhere. Monograph is strictly `0px` orthogonal geometry.
- **BANNED — Hardcoded `#hex` Colors in JSX**: Never hardcode hex literals in reusable TSX templates; always bind semantic CSS custom properties for Light ↔ Dark parity.
- **BANNED — Vibecode Neon Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, or `to-pink-500` — blocked by `lint.json`.
- **BANNED — Mixed Decorative Typefaces**: Never mix decorative display serifs or rounded sans fonts into Monograph manuals; `IBM Plex Mono` carries the full typographic voice.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty media blocks, or third-party vendor trademarks. Use neutral entities (`Monograph`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw physical servers, racks, buildings, or devices using flat cartoon `<svg>` polygons. Monograph expresses infrastructure visually through typographic ASCII box-drawing topology diagrams and crisp orthogonal telemetry readouts.
- **High-Craft Technical Hero Cards & Precision Framing**: The Hero Workbench Card MUST feature `1px` crisp `#404040` hairline framing with specular top edge (`inset 0 1px 0`), interactive primary/replica node switching with live QPS and replication lag metrics in `tabular-nums`, opaque `0px` status labels with zero text overlap, and real interactive controls—never an empty decorative box or fake loading ring.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

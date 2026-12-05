---
name: uikit-advisory
version: "2.2.0"
description: Implements authoritative global management consultancy hubs, executive research archives, sector forecast workbenches, boardroom macro briefings, engagement models, settings panels, and command palettes using the Advisory — Consulting Hub design system (0px sharp geometry, Cormorant Garamond weight-300 display + Inter + JetBrains Mono, Light & Dark modes, W3C DTCG tokens, Tailwind CSS v4 @theme bridge, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "advisory"
  version: "2.2.0"
  category: "enterprise-consulting"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/advisory-hero.webp"
---

# uikit-advisory — Master Execution Protocol (v2.2.0)

You are building authoritative executive consultancy hubs, strategic macro research libraries, sector forecast workbenches, and client engagement portals with the **Advisory — Consulting Hub** UI Skill Pack (`tokens/` + `templates/` + empirical screen and governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or standard shell scaffolding while preserving Advisory's razor-sharp architectural identity.

**EXECUTIVE CONSULTANCY EXECUTION MANDATE:**
Never treat this pack as a generic corporate landing template. Anchor every default Light screen on pure white (`#ffffff`) alternating with warm architectural stone bands (`#f5f5f3`), ground top navigation and footer chrome in institutional charcoal (`#111315`), set monumental headlines in weight-300 `Cormorant Garamond` paired with clean `Inter` body prose and `JetBrains Mono` footnote/KPI indices, enforce strict `0px` architectural corners across EVERY card, button, input, and drawer, reserve decisive deep teal (`#0d7a73` with `#ffffff` ink at `5.19:1 AA`) for one primary CTA and 2px editorial rule per band, use verified travertine studio photography (`/images/hero-boardroom.webp`) with calibrated charcoal scrims (never clipart `<svg>` buildings), wire all 5 registered motion primitives, and guarantee complete Dark Charcoal (`#0e1012` / `#181b1f` / `#f3f4f6` / `#2dd4bf`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in templates matching the active request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Consultancy Homepage & Quarterly Lead** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ExecutiveBriefingShell.tsx`, `templates/InsightReportGrid.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Executive Briefing Shell & Navigation** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/ExecutiveBriefingShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Sector Forecast & Benchmark Workbench** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§3), `DATA_VIZ.md`, `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/SectorBenchmarkMatrix.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Research Archive & Abstract Drawer** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/InsightReportGrid.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Executive Briefing Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/ExecutiveBriefingShell.tsx` |
| **Engagements, Settings, Auth & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/ExecutiveBriefingShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Methodology Docs & Citation Reference** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check advisory --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add advisory --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/advisory.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `advisory`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Cormorant_Garamond` (`weight: ["300", "400", "500", "600"]`, variable `--font-cormorant-garamond`), `Inter` (`weight: ["300", "400", "500", "600"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.av-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-advisory.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Light default (`:root, [data-theme="light"], .light`) and Dark Charcoal (`[data-theme="dark"], .dark`) bridges, `.av-display`, `.av-card`, `.av-btn-primary`, all 5 registered keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `ExecutiveBriefingShell.tsx`, `InsightReportGrid.tsx`, `SectorBenchmarkMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-advisory/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-advisory` MUST satisfy all 12 rules on the first pass:

1. **Strict `0px` Architectural Geometry**: Keep EVERY card, button, input, select menu, table container, modal, and formal slide-over drawer at `0px` corners (`rounded-none`, `maxCornerRadiusRem: 0.125`). Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or puffy pill buttons.
2. **Light Default + Dark Charcoal Parity**: Ground Light mode on pure white (`#ffffff`) alternating with warm stone (`#f5f5f3`) and charcoal navigation (`#111315`). Switching to `[data-theme="dark"]` / `.dark` shifts cleanly to `#0e1012` canvas, `#181b1f` surface, `#f3f4f6` ink (`17.32:1 AAA`), and `#2dd4bf` teal accent with `#0e1012` ink (`10.24:1 AAA`).
3. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw hex literals or `bg-slate-900` / `bg-zinc-950` inside reusable template JSX. Bind every surface, hairline border, ink tone, and badge wash strictly to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--av-charcoal)`, `var(--av-teal-wash)`).
4. **Monumental Weight-300 `Cormorant Garamond` Display + `Inter` Prose + `JetBrains Mono` Indices**: Set hero headlines in `Cormorant Garamond` weight `300` (`clamp(42px, 5.4vw, 80px)`, line-height `1.06`, tracking `-0.015em`), editorial abstracts in `Inter` (`16px / 1.6`), and EVERY basis-point delta, forecast figure, currency amount, publication ID, and footnote index (`[01]`) in `.av-mono` (`JetBrains Mono` + `tabular-nums`).
5. **Single Decisive Deep-Teal CTA Hierarchy**: Reserve filled deep teal (`#0d7a73` light / `#2dd4bf` dark) for ONE primary action per band (`Open Sector Briefings`, `Request Partner Mandate`, `Save Preferences`) and 2px editorial rule dividers. Pair secondary actions with sharp 1px outlined buttons (`.av-btn-outline`).
6. **Verified Architectural Photography — Zero Cartoon `<svg>` Buildings**: Flagship hero banners and editorial practice leads MUST embed verified studio architectural photography (`/images/hero-boardroom.webp`) with `fetchPriority="high"`, locked `aspect-ratio` (`CLS === 0`), descriptive `alt`, and calibrated charcoal scrims (`var(--av-scrim)`). NEVER render buildings, skylines, or conference rooms with flat `<svg>` polygons.
7. **Charcoal Institutional Top Chrome**: Anchor the global navigation bar and footer in charcoal (`var(--av-charcoal)`) with crisp white navigation links (`18.62:1 AAA`), a thin teal active indicator rule, and zero overlapping controls across `390px–1280px` containers.
8. **Interactive Sector Benchmark Workbench (`SectorBenchmarkMatrix.tsx`)**: Provide switchable practice sectors (`Energy`, `Banking`, `Logistics`, `Healthcare`), live regional margin bars, currency switching (`USD` / `EUR`), optional footnote index markers, and tabular basis-point deltas with zero colliding chart labels.
9. **Executive Research Archive & Abstract Drawer (`InsightReportGrid.tsx`)**: Support practice filtering, keyword search, citation counts, bookmarking, and formal right-hand abstract inspection drawers with `Escape` focus restoration.
10. **Global `⌘K` Executive Command Palette (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to a sharp `0px` command dialog (`role="dialog" aria-modal="true"`) supporting ArrowUp/ArrowDown wrap navigation, Enter jump, and nested Escape (clearing query first via `stopPropagation`, then closing and restoring focus).
11. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `editorial-band-rise`, `hairline-rule-expand`, `report-card-lift`, `drawer-formal-slide`, and `metric-settle` via compositor-only keyframes in `tokens.css`. Pause ambient indicators offscreen (`[data-offscreen="true"]`), keep content visible without JS (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
12. **Skip Link, Forced Colors & Zero Overflow**: Render a skip link to `#main-content` on every route, provide styled Loading/Empty/Error/Saved confirmation banners, support `@media (forced-colors: active)`, and verify `0px` horizontal overflow from `390px` mobile drawers to `1440px` desktop monitors.

---

## 4. Blueprint Recipes

- **Flagship Consultancy Landing**: Charcoal top chrome (`<ExecutiveBriefingShell />`), full-width architectural boardroom hero embedding `/images/hero-boardroom.webp` behind `var(--av-scrim)` with weight-300 `Cormorant Garamond` keynote headline, 4-column macro KPI strip (`Global Capex +6.4%`, `Productivity +148 bps`), warm-stone `#f5f5f3` `<InsightReportGrid />` band, white `<SectorBenchmarkMatrix />` preview, and institutional charcoal footer.
- **Sector Forecast Workbench**: Pair interactive sector tabs (`Energy`, `Banking`, `Logistics`, `Healthcare`) with scenario toggles (`Base`, `Accelerated Capex`, `Tight Credit`), calibrated regional EBITDA margin bars, currency-formatted capital allocation summaries, and partner footnotes.
- **Executive Research Library**: Combine live search input, sharp custom Practice Select dropdown, citation/publication status badges (`<StatusBadge />`), bookmark toggles, and a formal right-edge abstract drawer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Rounded Bubbles & Soft Drop Shadows**: Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `shadow-2xl`, or `blur-3xl`. Depth comes strictly from alternating white/stone bands and 1px hairline rules.
- **BANNED — Hardcoded `#hex` Literals in Reusable JSX/TSX**: Always reference semantic CSS custom properties so Light and Dark modes stay synchronized automatically.
- **BANNED — Clipart `<svg>` Buildings or Offices**: Physical architectural environments must use verified studio photography (`/images/hero-boardroom.webp`), never vector polygons.
- **BANNED — Vibecode Multi-Stop Neon Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, or `to-pink-500` — blocked by `lint.json`.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty media boxes, or third-party consulting firm names anywhere. Use original neutral entities (`Advisory Partners`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, boardrooms, architectural facades, garments, hardware devices, or landscapes with flat `<svg>` polygons. Physical subjects MUST embed verified local `.webp` studio photography (`/images/hero-boardroom.webp`) with `fetchPriority="high"`, locked `aspect-ratio` for `CLS === 0`, and calibrated gradient scrims for WCAG AA/AAA text legibility.
- **High-Craft Technical Charts & Precision SVGs**: Every sparkline, benchmark bar, and executive chart must use crisp 1px rules, `font-variant-numeric: tabular-nums`, `.toLocaleString("en-US")` number formatting, and opaque label backdrops with generous spacing so text NEVER collides with axes, polylines, or neighboring values.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

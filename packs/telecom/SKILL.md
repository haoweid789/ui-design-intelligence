---
name: uikit-telecom
version: "2.2.0"
description: Implements global 5G telecom carrier storefronts, enterprise connectivity portals, monumental uppercase chapter-band heroes, interactive 5G + fiber plan configurators, regional cell tower SLA matrices, incident inspection drawers, and carrier command palettes using the Telecom — Global Carrier design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "telecom"
  version: "2.2.0"
  category: "enterprise-telecom"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/telecom-hero.webp"
---

# uikit-telecom — Master Execution Protocol (v2.2.0)

You are building global 5G carrier portals, enterprise connectivity configurators, and real-time regional tower SLA consoles with the **Telecom — Global Carrier** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or layout primitives while preserving Telecom's strict `0px` architectural sharpness and high-contrast chapter-band discipline.

**GLOBAL CARRIER ARCHITECTURAL EXECUTION MANDATE:**
Never soften this system with rounded pills, blurred cards, or generic violet gradients. Alternate crisp `#ffffff` and `#f4f4f6` content chapters against inverted `#121216` charcoal bars and decisive `#d9001b` signal-red chapter bands (`5.29:1 AA` with `#ffffff` ink), set monumental uppercase hero headlines in weight-800 `Barlow Condensed` paired with calm weight-300 `Inter` sub-displays and `JetBrains Mono` network telemetry, enforce strict `0px` sharp corners across every button, card, input, badge, and modal, wire all 5 carrier motion primitives, and guarantee complete Dark Mode (`#0d0d10` / `#18181d` / `#f6f6f8` / `#f43f5e` with `#0d0d10` ink at `5.29:1 AA`) parity **on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in templates matching the user's request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Global Carrier Landing & 5G Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/CarrierFlagshipShell.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **5G + Fiber Plan Bundle Configurator** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/PlanTierConfigurator.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Regional Tower & SLA Status Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `DATA_VIZ.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CoverageStatusMatrix.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Carrier Command Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/CarrierFlagshipShell.tsx` |
| **Business SLA Tiers & Billing Views** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/PlanTierConfigurator.tsx`, `templates/StatusBadge.tsx` |
| **Settings, Billing Cycle & Region Filters** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8–§9), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CarrierFlagshipShell.tsx`, `templates/StatusBadge.tsx` |
| **Provisioning API Docs & CLI Reference** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §10–§11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/CarrierFlagshipShell.tsx`, `templates/ScrollReveal.tsx` |
| **Throughput & Latency Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§1, §3), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/CoverageStatusMatrix.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check telecom --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add telecom --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/telecom.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `telecom`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Barlow_Condensed` (`weight: ["600", "700", "800"]`, variable `--font-barlow-condensed`), `Inter` (`weight: ["300", "400", "500", "600", "700"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.tc-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-telecom.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This activates Light default (`:root, [data-theme="light"], .light`) and Dark mode (`[data-theme="dark"], .dark`), `.tc-chapter-red`, `.tc-chapter-dark`, `.tc-tile`, `.tc-btn-primary`, all 5 motion keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `CarrierFlagshipShell.tsx`, `PlanTierConfigurator.tsx`, `CoverageStatusMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-telecom/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-telecom` MUST satisfy all 12 rules on the first pass:

1. **Chapter-Band Polarity + Dark Mode Parity**: Anchor Light screens on crisp `#ffffff` (`var(--background)`) alternating with `#f4f4f6` (`var(--surface)`), bold `#d9001b` signal-red chapter bands (`5.29:1 AA` with `#ffffff` ink), and `#121216` charcoal headers/footers (`18.69:1 AAA`). Switching to `[data-theme="dark"]` / `.dark` transitions to `#0d0d10` canvas, `#18181d` surface, `#f6f6f8` ink (`17.98:1 AAA`), and `#f43f5e` primary buttons paired strictly with `#0d0d10` dark ink (`5.29:1 AA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw `#hex` literals, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every chapter band, card border, button fill, and status indicator to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--tc-charcoal)`, `var(--tc-optimal)`).
3. **Strict `0px` Sharp Architectural Geometry**: Every CTA button, configurator tile, input, badge, table, dropdown, and drawer MUST render with `border-radius: 0px` (`rounded-none`). Never apply `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or soft blurred drop shadows.
4. **Monumental `Barlow Condensed` Display + Weight-300 `Inter` Sub-Display + `JetBrains Mono` Telemetry**: Set billboard hero headlines in `Barlow Condensed` weight `800` uppercase with `-0.015em` tracking and `0.94` line-height, supporting section displays in calm weight `300` `Inter`, body copy in weight `400`/`600` `Inter`, and all tower IDs (`NA-NYC-5G04`), throughput (`3.84 Gbps`), latency (`9.4 ms`), and prices (`$142/mo`) in `.tc-mono` with `tabular-nums`.
5. **Single Signal-Red Accent Discipline**: Reserve signal red (`#d9001b` light / `#f43f5e` dark) exclusively for primary conversion buttons, active chapter anchors, active navigation underlines, and keyboard focus rings. Never introduce competing neon purples, pinks, or decorative gradients.
6. **Live Interactive 5G + Fiber Configurator (`PlanTierConfigurator.tsx`)**: Support 1–6 lines, tiered 5G/Fiber bundles, Global Roaming add-on, and Monthly/Annual billing toggles that recalculate itemized monthly totals, multi-line savings, and animated capacity bars in real time with `toLocaleString("en-US")` formatting.
7. **Searchable Regional 5G Tower & SLA Matrix (`CoverageStatusMatrix.tsx`)**: Filter cell sites by search query, region (`North America`, `Western Europe`, `East Asia`, `Nordic Core`), and operational SLA status (`optimal`, `degraded`, `maintenance`, `outage`) with live latency readouts and expandable incident details.
8. **Global `⌘K` Carrier Palette & Capture-Phase Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to `<CommandPalette />` with live query filtering, `ArrowUp`/`ArrowDown` cycling, `Enter` activation, and capture-phase nested `Escape` (first press clears active query, second press closes modal and restores trigger focus).
9. **Flagship Hero Telemetry Card Craft**: Render the interactive 5G throughput & latency telemetry Hero Card inside a dark `#121216` architectural frame with specular top hairline lighting (`inset 0 1px 0 rgba(255,255,255,0.14)`), labeled coordinate grid, interactive region switcher, and opaque `0px` label pills with ZERO SVG text-on-line or text-on-text collisions.
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `chapter-band-slide`, `signal-bar-calibrate`, `cta-invert-snap`, `accordion-crisp-open`, and `metric-tick-in` via compositor-only CSS keyframes. Pause `.tc-signal-beacon` offscreen via `[data-offscreen="true"]`, honor `prefers-reduced-motion: reduce`, and keep all content visible under `@media (scripting: none)`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Import verified Phosphor icons exclusively (`CellTower`, `Broadcast`, `CellSignalFull`, `SimCard`, `WifiHigh`, `GlobeHemisphereWest`, `Gauge`, `Pulse`, `ShieldCheck`, `ArrowsClockwise`, `MagnifyingGlass`, `SlidersHorizontal`, `Copy`, `TerminalWindow`). Never embed external stock placeholder URLs or cartoon hardware clipart SVGs.
12. **Skip Link, Independent Scroll Panes & Zero Horizontal Overflow**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, keep mobile navigation drawers closed by default, and guarantee `0px` horizontal overflow across `390px`, `768px`, and `1440px`.

---

## 4. Blueprint Recipes

- **Global Carrier Flagship Landing**: Charcoal `52px` top bar -> Signal-red (`#d9001b`) monumental chapter hero with `Barlow Condensed` headline + interactive charcoal 5G Telemetry Hero Card -> `#ffffff` 3-step enterprise deployment chapter -> `#f4f4f6` live 5G speed & regional coverage strip -> FAQ accordion -> `#121216` global carrier footer.
- **Enterprise 5G + Fiber Configurator**: Mount `<PlanTierConfigurator />` on `#ffffff` canvas with interactive Lines `1–6` stepper, 3 tier cards (`0px` sharp), Global Roaming toggle, and `#121216` charcoal live bill ledger on the right column.
- **Regional Network Operations Matrix**: Mount `<CoverageStatusMatrix />` with region dropdown, live search, status filter chips, `tabular-nums` throughput/latency cells, and `0px` incident detail drawer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Rounded Corners & Soft Pill Buttons**: Never use `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, or `shadow-2xl`. All controls stay strictly `0px`.
- **BANNED — Hardcoded `#hex` Literals in Reusable JSX**: Bind all colors to semantic CSS custom properties so Light and Dark modes stay synchronized without manual overrides.
- **BANNED — Multi-Stop Generic Gradients**: Never use `from-indigo-500`, `from-purple-500`, `via-purple-500`, or `to-pink-500` — blocked by `lint.json`.
- **BANNED — White Ink on Dark-Mode `#f43f5e`**: In Dark mode, `#f43f5e` buttons MUST use `#0d0d10` dark ink (`5.29:1 AA`), never white ink.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty image placeholders, or third-party telecom brand names. Use neutral original carrier names (`Telecom Global`, `Northstar 5G Core`, `Kestrel Fiber`, `Vesper Roam`, `Helios Backhaul`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Physical Hardware**: Never draw cell towers, smartphones, routers, or city skylines using primitive clipart `<svg>` polygons.
- **Precision Telemetry Hero Card**: The Hero Telemetry Card MUST render a dark `#121216` framed instrument with `inset 0 1px 0 rgba(255,255,255,0.14)` specular top lighting, labeled Y/X coordinate grid (`Gbps` / `UTC`), interactive regional selector tabs (`North America`, `Western Europe`, `East Asia`, `Nordic Core`), opaque `0px` data readout pills with ZERO overlapping text or lines, and live p95 latency metrics.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

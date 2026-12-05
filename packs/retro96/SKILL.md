---
name: uikit-retro96
description: Implements period-accurate 1996 enterprise hardware catalogs, interactive workstation configurators, SKU order tables, direct-order pricing, settings, and documentation portals using the Retro96 — 1996 Web Catalog design system (0px sharp geometry, literal black page frame, flat pastel ribbon cards, classic hypertext blue links, dual Light/Dark CRT tokens, W3C DTCG + tailwind.css + figma-variables.json, and 7 CSS-variable-first TSX templates).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "retro96"
  version: "2.2.0"
  category: "retro-web"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/retro96-hero.webp"
---

# uikit-retro96 — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Retro96 — 1996 Web Catalog** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + full design, motion, accessibility, content, and data-viz specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route shells beyond the 7 Retro96 starter templates.

**ANTI-VIBECODE MANDATE:**
Apply every visual token, 0px frame border, flat pastel product-line ribbon card, dual-mode Light/CRT Dark variable, motion primitive, keyboard contract, and WCAG 2.2 AA contrast ratio automatically on the first pass. Never deliver softened rounded cards, glossy gradients, cartoon clipart hardware SVGs, or broken dark-mode overrides.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then consult the exact companion specs and starter templates for your task:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Framed Portal Landing & Catalog Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CatalogFrameShell.tsx`, `templates/RibbonProductGrid.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **System Configurator / Workspace** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CatalogFrameShell.tsx`, `templates/SpecOrderTable.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **SKU Directory & Filterable Tables** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/SpecOrderTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Direct Orders / Pricing & Checkout** | `DESIGN.md`, `APP_PATTERNS.md` (§7, §9), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/RibbonProductGrid.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Settings, Preferences & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8, §9), `ACCESSIBILITY.md`, `tokens.css` | `templates/CatalogFrameShell.tsx`, `templates/StatusBadge.tsx` |
| **Technical Docs & Datasheets** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/CatalogFrameShell.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified strictly against semantic CSS variables |
| **Final Quality Gate (Mandatory)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check retro96 --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0)

1. **Load Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`), `Space_Grotesk` (`--font-space-grotesk`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, bind all three CSS variable classes to `<html>`, and style `<body>` with `bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately below `@import "tailwindcss";` in `src/app/globals.css`. Preserve both Light (`:root`, `[data-theme="light"]`, `.light`) and CRT Dark (`[data-theme="dark"]`, `.dark`) token sets.
3. **Install All 7 Starter Templates**:
   Copy `templates/CatalogFrameShell.tsx`, `templates/RibbonProductGrid.tsx`, `templates/SpecOrderTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-retro96/` (automated via `npx uikits-md add retro96 --platform all --out .`).
4. **Install Required Icons**:
   Install `@phosphor-icons/react` and import exclusively verified icon exports (never deprecated or third-party-named icon imports).

---

## 3. The 12 Mandatory First-Pass Contracts

1. **Strict 0px Sharp Geometry Everywhere**:
   Every outer frame, masthead, ribbon card, button, input, select menu, modal, and data table cell uses `0px` corners (`rounded-none` / `rounded-[var(--radius)]`). Never introduce `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, or `rounded-3xl`.
2. **Literal Black Outer Page Frame**:
   Wrap primary catalog stages in `.r9-page-frame` (`8px` solid `--r9-frame` outer border on desktop, `4px` on mobile) enclosing the crisp `--r9-canvas` stage and a black top masthead with a high-contrast direct-order phone callout (`1-800-555-0196`).
3. **Flat Pastel Product-Line Ribbon Cards**:
   Pair each hardware family with one dedicated flat pastel fill—sage (`--r9-ribbon-sage`), salmon (`--r9-ribbon-salmon`), sky (`--r9-ribbon-sky`), or peach (`--r9-ribbon-peach`)—under a white (`--r9-card`) bold uppercase title bar separated by a `1px solid var(--border)` hairline. Never add soft shadows or gradients to ribbon cards.
4. **High-Contrast Color Discipline (WCAG 2.2 AA & AAA)**:
   Pair all light-mode pastel ribbons with `#000000` ink (`>= 9.3:1` AAA), reserve `--r9-crimson` (`#d61f2c` + `#ffffff` = `5.4:1` AA) for primary NEW seals and direct-order CTAs, use classic hypertext blue (`#0000cc`, `9.4:1` AAA) underlined anchors for text links, and switch cleanly to CRT dark mode (`#141414` canvas, `#f4f4f0` ink, `#f87171` primary with `#141414` ink = `7.6:1` AAA).
5. **100% Semantic CSS Variables in TSX**:
   Never hardcode raw hex strings in template JSX or inline styles. Bind surfaces, borders, text, and charts exclusively to CSS variables (`var(--background)`, `var(--surface)`, `var(--r9-ribbon-sage)`, `var(--chart-1)`, etc.).
6. **Hard-Edge 1996 Depth Only**:
   Communicate elevation solely via `1px solid var(--border)` borders, the `8px` outer page frame, and crisp `2px 2px 0 #000` offset bevels (`.r9-bevel-box`). Never apply `shadow-lg`, `shadow-xl`, or atmospheric blur shadows.
7. **Precision Typographic Pairing & Tabular Numerals**:
   Set section eyebrow banners and ribbon titles in heavy uppercase `Space Grotesk`, UI controls in `Inter`, catalog paragraphs in `--font-catalog-serif` (`Georgia, "Times New Roman", serif`), and every SKU code, clock frequency (`166MHz`, `200MHz`), memory tier (`32MB EDO`), and dollar figure (`$2,499`) in `JetBrains Mono` with `tabular-nums`.
8. **Authentic Period Motion with Reduced-Motion & No-JS Safety**:
   Implement `.r9-sticker-pop`, `.r9-ribbon-snap`, `.r9-frame-flash`, `.r9-tab-shift`, and `<ScrollReveal>` (using `.js-ready` + `.is-in`). Honor `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, `@media (forced-colors: active)`, and pause offscreen ambient seals via `[data-offscreen="true"]`.
9. **Interactive Controls & Nested Keyboard Escape**:
   Connect search boxes, line filters, configurator option switches, spec modals, and `⌘K` / `Ctrl+K` `<CommandPalette>` to real state. Custom dropdowns MUST close on capture-phase `Escape` before dismissing enclosing dialogs or side drawers.
10. **Complete Loading, Empty, Error & Confirmation States**:
    Every catalog table and configurator view MUST handle `.r9-skeleton` stepped loading states, zero-result empty panels with one-click filter reset, bordered `var(--destructive)` error callouts with retry actions, and `role="status"` live confirmation strips.
11. **Zero Clipart Hardware SVGs — Precision Telemetry Only**:
    Never illustrate computers, monitors, laptops, or servers with primitive cartoon `<svg>` polygons. Use real studio `.webp` photography for physical hardware, or build precision framed benchmark bar charts and coordinate tables with opaque `0px` label boxes and zero text collisions.
12. **Skip Link, Responsive Reflow & CLI Verification**:
    Render a keyboard skip link (`Skip to main catalog`) as the first focusable element on every page, verify zero horizontal overflow across `390px`–`1440px`, ensure Settings toggles visibly affect Home/Configure/Catalog screens, and pass `npx uikits-md check retro96 --dir .`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Rounded corners (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) on frames, cards, inputs, tables, or buttons.
- **BANNED**: Soft diffused drop shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`), glassmorphism blur cards, or generic purple/indigo/pink gradients.
- **BANNED**: Cartoon clipart `<svg>` drawings of CRT monitors, desktop towers, or keyboards.
- **BANNED**: Hardcoded light-only hex colors in TSX components that break `[data-theme="dark"]` CRT mode.
- **BANNED**: Third-party computing trademarks, real historical hardware brand names, external stock placeholder URLs, or bare placeholder text blocks.

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw desktop towers, CRT displays, portables, racks, or peripherals with flat `<svg>` polygons. Physical hardware visuals require verified local studio `.webp` assets (`fetchPriority="high"`, locked aspect ratio, `CLS === 0`, high-contrast caption bars).
- **High-Craft Technical Catalog Hero & Precision Benchmark SVG**: Frame the flagship 1996 enterprise hardware catalog stage inside the literal black outer border with crisp pastel product ribbon directory cards (`Workstations`, `Towers`, `Portables`, `Servers`), bold crimson `NEW` seals, live quick-spec switching with `tabular-nums`, and a precision horizontal benchmark bar SVG featuring labeled gridlines, opaque `0px` numeric value boxes, and zero text-on-line or text-on-text collisions.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

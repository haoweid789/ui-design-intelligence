---
name: uikit-silicon
description: Implements high-energy GPU compute showcases, datacenter architecture portals, TFLOPS benchmark suites, driver registries, pricing tiers, settings, and technical documentation using the Silicon — GPU Compute design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dark carbon default + light paper companion, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "silicon"
  version: "2.2.0"
  category: "hardware-gpu"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/silicon-hero.webp"
---

# uikit-silicon — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Silicon — GPU Compute** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route page skeletons beyond the 7 Silicon starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose aesthetic inspiration. Apply every carbon-dark and light-paper CSS token, `2px` sharp hardware geometry constraint, AAA kinetic-lime ink pairing (`#0a0c0a` on `#76b900`), motion primitive, keyboard contract, accessibility landmark, and real studio media rule **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Hardware Launch / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/TflopsBenchmarkStage.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Benchmarks & Performance Console** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ComputeRackShell.tsx`, `templates/TflopsBenchmarkStage.tsx`, `templates/ArchitectureSpecTable.tsx`, `templates/Sparkline.tsx` |
| **Driver / SDK Release Registry** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ComputeRackShell.tsx`, `templates/ArchitectureSpecTable.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Cluster Pricing, Settings & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§10), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ComputeRackShell.tsx`, `templates/StatusBadge.tsx` |
| **Auth & Provisioning Console** | `DESIGN.md`, `APP_PATTERNS.md` (§8), `ASSETS.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **SDK Docs & Token Handoff** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json` | All 7 templates verified against semantic CSS custom properties |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check silicon --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Authoring Components)

Complete all four setup steps before writing feature views:

1. **Load Fonts in `src/app/layout.tsx`**:
   Load `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`, variable `--font-barlow-condensed`), `Inter` (variable `--font-inter`), and `JetBrains_Mono` (variable `--font-jetbrains-mono`) via `next/font/google`, attach all three variable classes to `<html>`, and style `<body>` with `bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify dark carbon default (`:root, [data-theme="dark"], .dark`) and light paper companion (`[data-theme="light"], .light`) blocks are intact.
3. **Install All 7 Starter Primitives**:
   Place `ComputeRackShell.tsx`, `TflopsBenchmarkStage.tsx`, `ArchitectureSpecTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-silicon/` (`npx uikits-md add silicon --platform all --out .`).
4. **Peer Dependencies**:
   Install `@phosphor-icons/react` exclusively for icons (enforced by `lint.json`). Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.

---

## 3. The 12-Point Automatic First-Pass Contract

Every interface authored under `uikit-silicon` MUST uphold all 12 rules automatically:

1. **Strict Sharp `2px` Hardware Geometry**:
   Use `0px` (`rounded-none`) on structural bands, headers, footers, and decorative corner squares, and `2px` (`rounded-[var(--radius)]`) on buttons, cards, badges, inputs, and tables. Hard upper cap is `4px` (`0.25rem`) on modal frames only.
2. **Mandatory Dark Ink on Kinetic Lime (`8.6:1` AAA)**:
   In dark mode, `#76b900` (`var(--primary)`) and `#a3e635` (`var(--highlight)`) MUST ALWAYS pair with `#0a0c0a` (`var(--primary-foreground)`) dark carbon ink—NEVER white text on `#76b900`. In light mode, switch primary fills to accessible lime-olive `#4d7c0f` paired with `#ffffff` (`5.1:1` AA).
3. **100% Semantic CSS Custom Properties**:
   Bind every background, border, ink, chart series, and accent in React JSX strictly to semantic tokens (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--border)`) with zero hardcoded `#hex` utilities so dark and light themes switch seamlessly.
4. **Machined Hairline Borders & Signature Corner Squares**:
   Separate compute modules using `1px solid var(--border)` and subtle top specular lighting (`var(--si-specular-edge)`), never soft consumer drop shadows. Anchor a crisp `10px` `.si-corner-square` onto featured rack panels and benchmark stages.
5. **Single-Accent Discipline**:
   Reserve kinetic lime (`var(--primary)` / `var(--accent)`) strictly for primary CTAs, active tabs, corner squares, and flagship throughput bars. Everything else stays dark carbon, graphite, and muted sage-gray.
6. **Architectural Condensed Display + Tabular Telemetry**:
   Render display headings in uppercase `Barlow Condensed` (`font-display`) and every TFLOPS score, TDP wattage, HBM capacity, driver version, and speedup multiplier in `JetBrains Mono` (`font-mono tabular-nums`).
7. **Live Interactive Benchmark & Workload Controls**:
   Make precision selectors (`FP4` / `FP8` / `FP16`), workload selectors (`LLM Training`, `Inference`, `Ray Tracing`, `Physics`), searchable SKU/driver registries, and custom keyboard dropdowns drive real observable recalculations across screens.
8. **Kinetic Hardware Motion with Full Safety Guards**:
   Implement `benchmark-bar-surge`, `lime-edge-scan`, `metric-counter-snap`, `rack-tile-rise`, and `tab-block-shift` via compositor-only `transform` and `opacity`. Pause ambient beams offscreen (`[data-offscreen="true"]`), honor `@media (prefers-reduced-motion: reduce)`, and keep content visible under `@media (scripting: none)`.
9. **Keyboard-First Navigation & Nested Escape**:
   Include a skip-to-content link as the first focusable element, `⌘K` / `Ctrl+K` command palette (`role="dialog" aria-modal="true"`), custom listbox dropdowns handling capture-phase `Escape`, arrow/Home/End navigation, and focus restoration to triggers.
10. **Complete Async & Session State Parity**:
    Provide sharp `.si-skeleton` loading placeholders, bordered empty states with reset actions, thermal/error banners with retry buttons, and clipboard copy confirmation feedback (including graceful error messaging if clipboard access fails).
11. **Verified Local Studio Hardware Media**:
    Render GPUs, compute blades, and datacenter racks via verified local `.webp` studio photography or 3D renders (`/media/silicon-*.webp`) with `fetchPriority="high"` on the hero LCP image, locked `aspect-ratio` (`CLS === 0`), and contrast-safe scrims.
12. **Responsive Zero-Overflow Verification & CLI Gate**:
    Verify clean zero-overlap layouts from `390px` mobile through `768px` drawer/tablet to `1440px` desktop, confirm Settings changes visibly propagate to target screens, and pass `CHECKLIST.md`, `tsc --noEmit`, and `npx uikits-md check silicon --dir .`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Rounded-pill or soft-card classes (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) or heavy drop shadows (`shadow-xl`).
- **BANNED**: White text placed on `#76b900` or `#a3e635` fills (fails WCAG AA contrast; always use `#0a0c0a`).
- **BANNED**: Generic indigo/purple/pink vibecode gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `to-pink-500`).
- **BANNED**: Drawing GPUs, circuit cards, server racks, or cooling shrouds with crude clipart `<svg>` polygons.
- **BANNED**: Third-party semiconductor trademarks, borrowed benchmarks, external stock placeholder URLs, or hardcoded `#hex` utilities in reusable templates.

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Hardware**: Never draw GPU shrouds, fin stacks, PCIe brackets, datacenter racks, or cooling manifolds using flat `<svg>` polygons or outline clipart. Physical hardware subjects MUST embed verified local `.webp` studio renders (`fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, calibrated dark scrims for WCAG AA/AAA copy legibility, zero baked-in text or logos).
- **High-Craft Technical Telemetry Panels**: Pair studio hardware photography with precision telemetry overlays and charts featuring subtle top specular hairlines (`inset 0 1px 0 rgba(244, 247, 244, 0.08)`), labeled coordinate ticks, `font-variant-numeric: tabular-nums`, and opaque label backdrops with zero text collisions.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

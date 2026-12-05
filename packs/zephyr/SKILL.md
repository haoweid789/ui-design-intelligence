---
name: uikit-zephyr
description: Implements high-throughput GPU inference cloud consoles, LLM API benchmark matrices, bare-metal cluster schedulers, developer CLI portals, pricing tables, docs, settings, auth flows, and telemetry visualizations using the Zephyr — Inference Cloud design system (stark monochrome #0a0a0c blueprint grid, razor 2px corners, signal orange #f97316 primary with #0a0a0c AAA ink, violet #a78bfa secondary highlight, Space Grotesk + Inter + IBM Plex Mono, Light/Dark modes, and 7 strict TypeScript templates).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "zephyr"
  version: "2.2.0"
  category: "ai-infra"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/zephyr-hero.webp"
---

# uikit-zephyr — Master Execution Protocol (v2.2.0)

You are building commercial-grade GPU inference clouds, serverless model routers, real-time throughput benchmark suites, and developer CLI infrastructure with the **Zephyr — Inference Cloud** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + engineering specifications). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form primitives or multi-route skeletons beyond the 7 Zephyr starter templates.

**FIRST-PASS PRECISION MANDATE:**
Apply every visual token, dual-mode CSS custom property, razor `2px` blueprint geometry rule, motion primitive, keyboard contract, accessibility landmark, and inference telemetry state **automatically on the very first pass**. Never leave soft rounded cards, low-contrast white-on-orange text, unwired benchmark sort controls, external stock placeholder media URLs, or unstyled light-mode views for a follow-up prompt.

---

## 1. Task Routing Table

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then route to the exact companion specification files and templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Inference Cloud Landing & CLI Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ThroughputBenchmarkTable.tsx`, `templates/GpuClusterMatrix.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **GPU Cluster Console & Telemetry Workspace** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4), `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md` | `templates/InferenceCloudShell.tsx`, `templates/GpuClusterMatrix.tsx`, `templates/Sparkline.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **API Benchmarks, Pricing & Model Catalog** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §7), `DATA_VIZ.md`, `CONTENT.md`, `tokens.css` | `templates/ThroughputBenchmarkTable.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Endpoint Detail & Deployment Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §9), `DATA_VIZ.md`, `MOTION.md` | `templates/GpuClusterMatrix.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Settings, Quotas & Theme Persistence** | `DESIGN.md`, `APP_PATTERNS.md` (§5), `ACCESSIBILITY.md`, `tokens.css` | `templates/InferenceCloudShell.tsx`, `templates/StatusBadge.tsx` |
| **API Reference, CLI Docs & Curl Snippets** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `CONTENT.md`, `ACCESSIBILITY.md` | `templates/InferenceCloudShell.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Auth, API Keys & Workspace Access** | `DESIGN.md`, `APP_PATTERNS.md` (§8), `ACCESSIBILITY.md`, `CONTENT.md` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export & Design-Tool Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified strictly against `var(--...)` custom properties |
| **Mandatory Final Verification Gate** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check zephyr --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Before Writing Feature Code)

1. **Load Fonts in `src/app/layout.tsx`**:
   Import `Space_Grotesk` (weights `500`, `600`, `700`, `--font-space-grotesk`), `Inter` (weights `400`, `500`, `600`, `--font-inter`), and `IBM_Plex_Mono` (weights `400`, `500`, `600`, `--font-ibm-plex-mono`) via `next/font/google`. Attach all three CSS variable classes to `<html>` and apply `zp-root bg-[var(--background)] text-[var(--foreground)] font-sans antialiased` to `<body>`.
2. **Import Dual-Mode Tokens & Tailwind CSS v4 Bridge**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Dark mode (`#0a0a0c`) activates by default on `:root`, `[data-theme="dark"]`, and `.dark`; Daylight Blueprint Sheet Light Mode (`#f7f7f9` / `#ffffff` / `#c2410c`) activates cleanly under `[data-theme="light"]` and `.light`.
3. **Install All 7 Zephyr Starter Templates**:
   Run `npx uikits-md@latest add zephyr --platform all --out .` and install `@phosphor-icons/react`.
4. **Scope Boundaries**:
   Engineered for React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+. Do not mix soft consumer pill libraries without overriding their border radii to `0.125rem` (`2px`).

---

## 3. First-Pass Mandatory Execution Rules (12 Concrete Contracts)

1. **Razor 2px Blueprint Geometry (`maxCornerRadiusRem: 0.25`)**:
   Enforce `0.125rem` (`2px`, `rounded-[var(--radius)]`) across panels, buttons, GPU cluster cells, inputs, badges, and benchmark containers; use `0px` (`rounded-none`) on full-bleed bands, meter tracks, and table dividers; cap floating command overlays strictly at `0.25rem` (`4px`, `--radius-overlay`). Never use `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or `rounded-full`.
2. **Stark Monochrome Canvas & 1px Hairline Blueprint Rules**:
   Anchor default dark surfaces on `#0a0a0c` (`var(--background)`) and `#141418` (`var(--surface)`) divided by crisp `1px solid var(--border)` grid hairlines and optional `.zp-blueprint-grid` (`32px` drafting coordinates). Never use generic dark slate/zinc backgrounds (`bg-slate-900`, `bg-zinc-950`) or blurry drop shadows (`shadow-xl`, `shadow-2xl`, `blur-3xl`).
3. **100% Semantic CSS Variables (Zero Hardcoded Hex in JSX)**:
   Bind every background, foreground, hairline, SVG chart stroke, and badge tone in React templates to semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--primary-foreground)`, `var(--highlight)`, `var(--border)`, `var(--chart-1)`..`--chart-5`) so Dark and Light blueprint modes invert with zero broken surfaces.
4. **AAA Signal-Orange & Violet-Amber Polarity Contract**:
   In Dark mode, ALWAYS pair `#0a0a0c` (`var(--primary-foreground)`) on `#f97316` Signal Orange (`7.06:1` AAA) and `#a78bfa` Violet (`7.27:1` AAA) fills—NEVER white text on `#f97316`. In Light mode, `--primary` calibrates to `#c2410c` with `#ffffff` (`5.18:1` AA) and `--highlight` calibrates to `#6d28d9` (`7.10:1` AAA).
5. **Three-Voice Typographic Discipline**:
   Use `Space Grotesk` (sentence-case, `-0.03em` to `-0.035em` tracking) for hero and section display headlines, `Inter` for clean prose and UI labels, and `IBM Plex Mono` (`font-variant-numeric: tabular-nums`) for uppercase tracked eyebrows (`+0.12em`), cluster IDs, CLI snippets, pricing per 1M tokens, `TTFT`, `ITL`, and `tok/s` readouts.
6. **Violet-Amber Throughput Calibration Meters**:
   Visualize output token velocity, GPU utilization, and KV-cache occupancy with flat `0px`-corner `.zp-meter-track` bars driven by `.zp-meter-fill` (`var(--zp-meter-gradient)` violet-to-orange fill + `480ms` `.zp-bar-calibrate` sweep). Pair every meter bar with an explicit right-aligned `IBM Plex Mono` numerical readout.
7. **Progressive Scroll Reveals & No-JS Visibility**:
   Wrap below-the-fold blueprint sections and metric grids in `<ScrollReveal delayMs={...}>` (`45ms–65ms` sibling stagger). For horizontal overflow containers (`overflow-x-auto`), always wrap the outer track so off-screen right siblings never remain stuck at `opacity: 0`. Rely on `html.js-ready` + `@media (scripting: none)` so content stays visible without JavaScript.
8. **Compositor-Only Motion, Offscreen Pause & Reduced Motion**:
   Animate strictly via `transform` and `opacity` (`blueprint-scan-in`, `cluster-cell-snap`, `bar-calibrate-ease`, `tab-underline-draw`, `metric-tick-flash`). Pause ambient pulse animations when offscreen using `[data-offscreen="true"]`, and suppress all transitions/animations cleanly under `@media (prefers-reduced-motion: reduce)`.
9. **Complete Interactive & Keyboard Wiring**:
   Wire real state for model search, precision filters (`FP8`, `BF16`, `FP4`), multi-column benchmark sorting (`tok/s`, `TTFT`, `$/1M`), GPU cluster rack inspection with Arrow key traversal, copy-to-clipboard CLI/curl commands (`1.8s` `"COPIED"` state), `⌘K` / `Ctrl+K` `<CommandPalette>`, mobile drawer focus trapping, and nested `Escape` dismissal.
10. **Full Application State Parity**:
    Ship every async view with razor `.zp-skeleton` loading placeholders matching final column geometry, hairline empty states with one-click filter reset, coral-framed error banners (`var(--destructive)`) with `Retry`, and `role="status"` live telemetry toasts.
11. **Zero Placeholder Media & Exclusive Phosphor Iconography**:
    Import UI icons exclusively from `@phosphor-icons/react` with `aria-hidden="true"` on decorative glyphs. Never reference external stock placeholder image services or empty media text blocks; render procedural SVG schematics or palette-locked imagery per `ASSETS.md`.
12. **Universal Skip Link, Viewport Integrity & Automated Gate**:
    Render `<a href="#main-content">Skip to content</a>` as the first focusable element on every page, confirm zero horizontal overflow at `390×844` and `1440×900`, confirm saved Settings visibly update target console views, and pass `npx uikits-md check zephyr --dir .` + `tsc --noEmit` with zero errors.

---

## 4. Blueprint Recipes

### Blueprint A — Inference Cloud Hero & Live CLI Strip
- Full-bleed `.zp-blueprint-grid` ground on `var(--background)` framed by `1px solid var(--border)` outer datum rules.
- Left column (7 cols): uppercase `.zp-eyebrow` (`[01] SERVERLESS & DEDICATED INFERENCE`), sentence-case `Space Grotesk` `<h1>` (`clamp(2.5rem, 5.5vw, 4rem)`), crisp `Inter` technical subtitle, primary `.zp-btn-primary` (`DEPLOY ENDPOINT`) + secondary `.zp-btn-secondary` (`RUN BENCHMARK`), and a one-click copyable `curl` / `zephyr` CLI strip.
- Right column (5 cols): `.zp-panel.zp-crosshair` hosting a live `<GpuClusterMatrix />` preview + violet-amber `tok/s` throughput readout strip.

### Blueprint B — Zero-Fluff API Benchmark Comparison
- Mount `<ThroughputBenchmarkTable />` inside a `1px solid var(--border)` panel on `var(--surface)`.
- Segmented modality/precision tabs (`ALL`, `FP8`, `BF16`, `FP4`) animated with `.zp-tab[data-active="true"]::after` (`tab-underline-draw`).
- Sortable numeric columns (`OUTPUT TOK/S`, `TTFT P50`, `ITL P99`, `CONTEXT`, `$/1M TOKENS`) paired with `.zp-meter-fill` throughput bars and copyable endpoint slugs.

### Blueprint C — Dedicated GPU Cluster Operations Console
- Wrap inside `<InferenceCloudShell />` with horizontally collapsible dark rail, sticky telemetry topbar (region selector, aggregate `tok/s`, `⌘K` trigger, theme polarity switch), interactive 16-node `<GpuClusterMatrix />` with Arrow-key inspection drawer, `<Sparkline />` telemetry cards (`--chart-1..5`), and filterable endpoint queue.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: Rounded corners above `4px` (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`) on buttons, panels, inputs, badges, or cluster cells.
- **BANNED**: White text placed over dark-mode `#f97316` Signal Orange or `#a78bfa` Violet fills—always use `var(--primary-foreground)` (`#0a0a0c`, `7.06:1` AAA).
- **BANNED**: Soft glowing drop shadows (`shadow-xl`, `shadow-2xl`, `blur-3xl`), generic indigo/purple/pink marketing gradients, or generic `bg-slate-900` / `bg-zinc-950` grounds.
- **BANNED**: Hardcoded `#hex` color utilities in React JSX templates, non-tabular numbers in throughput/latency tables, third-party trademarks, external stock placeholder URLs, or missing reduced-motion fallbacks.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

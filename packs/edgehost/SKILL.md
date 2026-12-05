---
name: uikit-edgehost
description: Implements production web edge cloud landing pages, atomic deployment consoles, preview URL review stages, edge function telemetry inspectors, keyboard command palettes, auth flows, settings panels, pricing matrices, and developer docs using the Edgehost — Web Edge Cloud design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, dual Light/Dark parity, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "edgehost"
  version: "2.2.0"
  category: "cloud-edge"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/edgehost-hero.webp"
---

# uikit-edgehost — Master Execution Protocol (v2.2.0)

You are building commercial web deployment consoles, global edge function workbenches, atomic preview review stages, and developer cloud platforms with the **Edgehost — Web Edge Cloud** UI Skill Pack (`tokens.css` + `tokens/*` + `templates/*` + `lint.json` + 10 engineering specifications). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route layout scaffolding beyond the 7 Edgehost starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as a vague palette suggestion. Apply Edgehost's cool studio mist canvas (`#f3f7f8` light / `#071317` dark), generous `1rem` (`16px`) rounded pure white deployment stages (`#ffffff` light / `#0f2127` dark), deep teal-slate contrast cards (`#0f2228` light / `#0b191e` dark with `#edf7f9` ink), accessible cyan-teal primary pill actions (`#0e7490` with `#ffffff` ink at `5.36:1 AA` in Light; `#22d3ee` with `#071317` ink at `10.43:1 AAA` in Dark), electric teal `#14b8a6` live beacons, crisp `1px` cool-slate hairlines (`#d4e2e6`), `Plus Jakarta Sans` tightly tracked display headings, `JetBrains Mono` `tabular-nums` telemetry, compositor-only motion profiles, and full Light/Dark parity **automatically on the very first pass**. The user must NEVER have to ask you to *"add animations"*, *"fix cyan button contrast"*, *"wire up deploy triggers and filters"*, or *"replace empty gray placeholder rectangles"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specs and starter templates for the user's surface:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Cloud Platform Landing & Deployment Showcase** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/EdgeDeployShell.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Atomic Deployments & Preview URL Stage** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `templates/EdgeDeployShell.tsx`, `templates/AtomicPreviewList.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Edge Functions & PoP Telemetry Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4), `DATA_VIZ.md`, `MOTION.md`, `tokens.css` | `templates/EdgeFunctionInspector.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Keyboard Command Palette (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/EdgeDeployShell.tsx` |
| **Settings, Env Vars, Domains & Auth Flows** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8–§9, §11), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/EdgeDeployShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **CLI Docs, Pricing Tiers & Comparison Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `ASSETS.md`, `tokens.css` | `templates/EdgeFunctionInspector.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global Traffic & Cold-Start Data Visualization** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§2, §4), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/EdgeFunctionInspector.tsx`, `templates/StatusBadge.tsx` |
| **Token Export & Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates bound strictly to semantic CSS variables |
| **Any UI Task (Mandatory Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check edgehost --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Authoring Views)

Complete all four setup steps before building application screens:

1. **Wire Webfonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700"]`, `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both variable classes to `<html>`, and apply `.eh-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately beneath your root stylesheet entry in `src/app/globals.css`. Verify both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) variable blocks, all 5 compositor `@keyframes`, `.eh-stage`, `.eh-contrast-card`, `.eh-reveal`, and `[data-offscreen="true"]` pause selectors remain intact.
3. **Install All 7 Starter Templates**:
   Install `templates/EdgeDeployShell.tsx`, `templates/AtomicPreviewList.tsx`, `templates/EdgeFunctionInspector.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-edgehost/` (`npx uikits-md add edgehost --platform all --out .` scaffolds them automatically).
4. **Dependencies & Scope**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`, enforced in `lint.json`).
   - Import UI icons exclusively from `@phosphor-icons/react` (`weight="regular"` for controls, `weight="fill"` for active status beacons and deployment badges).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, CSS v4 `@theme`, and TypeScript 5+.

---

## 3. The 12-Point Mandatory First-Pass Contract

Every interface shipped under `uikit-edgehost` MUST fulfill all 12 rules on the first pass:

1. **Studio Mist Canvas + Pure White Rounded Stages**:
   Float pure white `1rem` (`16px`) rounded deployment stages (`var(--card)` / `var(--surface)`) over cool mist `var(--background)` (`#f3f7f8` light / `#071317` dark). Use `var(--radius-lg)` (`24px`) for outer hero/product showcase stages and `1px solid var(--border)` (`#d4e2e6`) hairlines rather than heavy shadows.
2. **Deep Teal-Slate Contrast Cards & Accessible Pill Actions**:
   Frame edge runtime consoles, invocation headers, and featured benchmarks in `var(--eh-contrast-card)` (`#0f2228` light / `#0b191e` dark) with porcelain ink `var(--eh-contrast-ink)` (`#edf7f9`, `15.06:1 AAA`). On light surfaces, use `var(--primary)` (`#0e7490`) with `#ffffff` ink (`5.36:1 AA`); on contrast cards and in Dark mode, pair electric cyan `var(--eh-electric-cyan)` (`#22d3ee`) strictly with deep slate ink `var(--eh-electric-cyan-ink)` (`#071317`, `10.43:1 AAA`). Never place white text on bright cyan `#22d3ee` or `#14b8a6`.
3. **One Primary Pill Per Block & Pill Action Geometry**:
   Set every primary CTA, secondary outline button, segmented tab switcher, and status chip to `rounded-full` (`--radius-pill`). Place at most one primary cyan/teal pill per logical block; pair it with a hairline outline pill (`border-[var(--eh-border-strong)]`) or muted pill (`bg-[var(--secondary)]`).
4. **Tightly Tracked Display Voice + `JetBrains Mono` System Telemetry**:
   Set `Plus Jakarta Sans` display headings at weight `600` with tight negative tracking (`-0.04em` at `60px`–`80px`, `-0.02em` at `28px`–`32px`). Render every atomic preview URL, commit SHA, PoP code (`iad1`, `fra1`, `sin1`, `hnd1`, `sfo1`), build duration (`14.2s`), P95 latency (`11ms`), cache-hit ratio (`98.4%`), and uppercase eyebrow label in `font-mono tabular-nums`.
5. **Interactive Atomic Preview Stage (`AtomicPreviewList.tsx`)**:
   Wire real state for `All` / `Production` / `Preview` / `Failed` environment tabs (`aria-pressed`), branch/commit filter search, live `"Trigger Atomic Deploy"` simulation (transitioning `queued` → `building` with `.eh-deploy-sweep` → `ready` with a fresh immutable preview URL), one-click URL copy with `"Copied"` feedback and safe clipboard error fallback, `"Promote"` / `"Rollback"` controls, and an empty state with a working `"Reset Filters"` button.
6. **DOM-First Anycast PoP Workbench & Live Edge Function Telemetry (`EdgeFunctionInspector.tsx`)**:
   Render edge routing topologies as real HTML/DOM interactive PoP region cards (`sfo1 US-West`, `iad1 US-East`, `fra1 EU-Central`, `sin1 AP-South`, `hnd1 AP-East`) with crisp region code badges, semantic status LEDs, proportional `Warm P95` latency micro-bars (`transform: scaleX(...)`), `Cold` start ms, `req/s` throughput (`>= 11px` mono `tabular-nums`), and upstream/downstream peer highlighting—NEVER floating SVG radar circles (`<svg><circle><text>`). Pair the PoP grid with a dedicated-gutter routing-hop trace strip (`sfo1 → iad1 → fra1 → sin1 → hnd1` with inter-PoP replication ms), a unified hairline telemetry rail (Warm P95, Cold Start, Traffic Share, Isolate status), route selector (`/api/geo-route`, `/edge/auth-gate`, `/edge/ab-variant`, `/edge/og-render`), `<Sparkline />` throughput chart, and an `"Invoke Edge Route"` electric-cyan pill inside the deep teal-slate contrast card that appends timestamped response headers (`x-edge-region`, `x-edge-cache`, `x-edge-duration-ms`).
7. **100% Semantic CSS Variables Across Light & Dark**:
   Never hardcode `#hex` utility colors (`bg-[#ffffff]`, `text-[#0f2228]`, `bg-zinc-950`, `bg-neutral-950`, `bg-black`) inside reusable TSX templates—always bind to semantic CSS variables (`var(--background)`, `var(--card)`, `var(--surface)`, `var(--eh-contrast-card)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`) so Light and Dark modes flip cleanly without orphaned white boxes.
8. **Keyboard Command Palette (`⌘K`) & Nested Escape Hygiene**:
   Bind `Cmd/Ctrl+K` to `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard traversal. Every modal, command dialog, and mobile navigation drawer must declare `role="dialog"`, `aria-modal="true"`, stop `Escape` propagation (`e.stopPropagation()`) so only the topmost layer closes, and restore focus to the triggering button on close.
9. **Compositor-Only Motion, Offscreen Pause & Scroll Safety**:
   Animate strictly with GPU-composited `transform` and `opacity` using the 5 registered profiles (`stage-card-glide`, `cyan-pill-spring`, `deploy-progress-sweep`, `region-dot-pulse`, `tab-rail-shift`). Wrap below-the-fold sections in `<ScrollReveal>` (with immediate mount viewport check, `IntersectionObserver` guard, passive scroll fallback, and outer-wrapper rule for horizontal rails), pause ambient animations under `[data-offscreen="true"]`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
10. **Complete 4-State Application Parity**:
    Ship every deployment list, domain table, and function log stream with styled **Loading Skeletons** (`.eh-deploy-track` / `.eh-deploy-sweep`), **Empty States** (dashed cool-slate container + reset/create CTA), **Error Banners** (`var(--destructive-wash)` + `var(--destructive-border)` + `Retry`), and **Toast Notifications** (`role="status"`).
11. **Brand-Locked Media, Unified Hairline Rails & DOM-First Topology Workbenches**:
    Render showcase hero art and case-study frames from verified local raster assets (`/media/edgehost-*.webp` or `/generated/edgehost-*.webp` with `complete === true && naturalWidth > 0`). Build Hero KPI metrics as a single pure-white hairline-divided metric rail (`.eh-kpi-rail`) with inline deltas and proportional composition bars rather than 3 identical floating boxes, and build Global Anycast PoP routing maps as interactive HTML/DOM node cards + dedicated flex/grid hop connectors + flush deep teal-slate telemetry footers (never floating SVG concentric radar circles or `<svg><rect><text>` node boxes). Never emit external stock placeholder URLs or empty gray placeholder rectangles.
12. **Universal Skip Link, Brand-Safe Copy & Automated CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every route, use neutral original fixtures (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `edge.example.com`), confirm `0px` horizontal overflow at `390×844` and `1440×900`, and pass `npx uikits-md check edgehost --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: White text placed over electric cyan `#22d3ee` or electric teal `#14b8a6` pills (always pair `#22d3ee` with `#071317` ink and `#0e7490` with `#ffffff` ink).
- **BANNED**: Hardcoding light-only `#hex` classes or neutral pure-black utilities (`bg-black`, `text-black`, `bg-zinc-950`, `bg-neutral-950`) inside reusable templates.
- **BANNED**: `rounded-2xl`, `rounded-3xl`, heavy `shadow-2xl`, `blur-3xl`, or generic purple/indigo/fuchsia gradients (`from-indigo-500`, `from-purple-500`, `from-violet-600`, `from-fuchsia-500` — enforced as errors in `lint.json`).
- **BANNED**: Two competing primary cyan pills placed side by side in the same card header or CTA band, or `filter: blur()` scroll reveals.
- **BANNED**: Individual `<ScrollReveal>` wrappers on cards inside horizontal `overflow-x-auto` rails (wrap the outer track instead), or ambient animations missing `[data-offscreen="true"]` and `prefers-reduced-motion` guards.
- **BANNED**: Floating concentric SVG radar-circle PoP maps (`<svg><circle><text>`) over empty dotted panels, `<svg><rect><text>` node boxes where connector lines cross labels, or 3 disconnected identical Hero KPI boxes where a unified hairline metric rail belongs.
- **BANNED**: Third-party trademarks, external stock placeholder URLs, empty gray media boxes, or native browser `alert()` / `confirm()` popups.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

---
name: uikit-aether
description: Implements weightless frontier AI & agent platform interfaces, landing pages, consoles, auth flows, faceted directories, pricing matrices, docs, settings, and telemetry views using the Aether — Weightless Frontier design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "aether"
  version: "2.2.0"
  category: "ai-platform"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/aether-hero.webp"
---

# uikit-aether — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Aether — Weightless Frontier** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route page skeletons beyond the 7 Aether starter templates.

**WEIGHTLESS FRONTIER MANDATE:**
Never treat this pack as loose mood-board inspiration. Craft crisp `#ffffff` / `#f8f9fc` optical light canvases and `#121317` / `#18191d` obsidian dark canvases grounded by `#3279f9` luminous frontier blue accents, `#0ebc5f` telemetry emerald highlights, procedural `<OrbitalParticleCanvas />` radial dot-wave backdrops, `9999px` pill CTAs, `24px` bento cards with dual-layer elevation, interactive 4-surface agent switchers (`Aether App`, `Aether CLI`, `For IDEs`, `Aether SDK`), faceted directories, and full Light/Dark CSS variable parity **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"make it responsive"*, *"wire up keyboard controls"*, or *"replace those placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Frontier AI / Agent Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OrbitalParticleCanvas.tsx`, `templates/ScrollReveal.tsx`, `templates/EditorialBentoCard.tsx`, `templates/AgentSurfaceSwitcher.tsx`, `templates/PlanTierGrid.tsx` |
| **Agent Console & Multi-Surface Workspace** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§3, §9), `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/AgentSurfaceSwitcher.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Use-Case / Workflow / Model Directory** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §10), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/UseCaseFilterGrid.tsx`, `templates/EditorialBentoCard.tsx`, `templates/ScrollReveal.tsx` |
| **Pricing, Billing & Quota Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§8), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/PlanTierGrid.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7), `ASSETS.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OrbitalParticleCanvas.tsx`, `templates/ScrollReveal.tsx` |
| **Forms, Modals, Drawers & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/PlanTierGrid.tsx`, `templates/Sparkline.tsx` |
| **Documentation, Research & Telemetry** | `DESIGN.md`, `MOTION.md`, `DATA_VIZ.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/EditorialBentoCard.tsx`, `templates/AgentSurfaceSwitcher.tsx`, `templates/Sparkline.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check aether --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`--font-jakarta`, weights `400`, `500`, `600`) and `JetBrains_Mono` (`--font-jetbrains-mono`, weights `400`, `500`) via `next/font/google`, attach both CSS variable classes to `<html>`, and style `<body>` with `ae-root bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) token blocks and all four `@keyframes` (`aeChipIn`, `aeSurfaceGlide`, `aeOrbitalPulse`, `aeSkeletonPulse`) load intact.
3. **Install All 7 Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/OrbitalParticleCanvas.tsx`, `templates/AgentSurfaceSwitcher.tsx`, `templates/UseCaseFilterGrid.tsx`, `templates/PlanTierGrid.tsx`, `templates/EditorialBentoCard.tsx`, and `templates/Sparkline.tsx` exist in `src/components/uikit-aether/` (`npx uikits-md add aether --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install required peer package: `npm install @phosphor-icons/react` (strictly enforced by `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile runtimes (React Native) or legacy CSS-in-JS stacks that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-aether`, implement all 12 engineering contracts automatically:

1. **Dual-Mode Optical Surface Hierarchy & 100% Semantic CSS Variables**:
   Anchor light canvases on `#ffffff` (`var(--background)`) with `#f8f9fc` (`var(--card)` / `var(--surface)`) and `#eff2f7` (`var(--secondary)`) containers, and map Dark Mode seamlessly to `#121317` canvas / `#0e0f12` workspace / `#18191d` cards / `#212226` chips via semantic CSS custom properties. Never hardcode `#ffffff`, `#121317`, `#f8f9fc`, or `#3279f9` inside reusable React JSX.
2. **Procedural `<canvas>` Orbital Particle Field (`OrbitalParticleCanvas.tsx`)**:
   Back frontier hero and auth brand sections with `<OrbitalParticleCanvas />` (`radial`, `arch`, or `spectrum` radial dot-wave rings) featuring `IntersectionObserver` offscreen pause, `visibilitychange` tab pause, `ResizeObserver` DPR scaling, gentle pointer repulsion, and a calm static frame under `prefers-reduced-motion: reduce`.
3. **Calm Negative-Tracked Display Typography & Tabular Telemetry**:
   Render Hero H1 (`clamp(38px, 6.2vw, 80px)`) and Section H2 (`clamp(28px, 3.2vw, 42px)`) at `font-weight: 400–500` (`font-normal` or `font-medium`, never heavy `800`/`900` weights) with tight optical negative tracking (`-0.025em` / `-0.02em`) and `line-height: 1.03–1.08`. Render every execution duration (`Worked for 11s`), version badge (`v2.5+`), quota count, and price in `ae-mono` (`JetBrains Mono` + `tabular-nums`).
4. **Strict Pill-and-24 Geometry (`geometry: "pill-and-24"`)**:
   Use `rounded-full` (`9999px` / `.ae-pill`) on ALL action buttons, search capsules, filter chips, and announcement strips; `rounded-[24px]` (`--ae-radius-lg`) on bento cards, pricing tiers, filter sidebars, and modals; and `rounded-[16px]` (`--radius: 1rem`) on embedded workspace panes and surface selector tiles. Never use Tailwind `rounded-3xl` or sharp `0px` marketing cards.
5. **Slim Announcement Strip + Weightless Pill Header**:
   Pair a dismissible top announcement strip (`NEW` capsule + release link) with a frosted `h-16` navigation bar (`bg-[var(--ae-topbar-bg)] backdrop-blur-md`), geometric Aether prism mark left, quiet center text links, and `rounded-full` secondary outlined + `bg-[var(--primary)]` solid primary CTAs right.
6. **4-Surface Interactive Agent Switcher (`AgentSurfaceSwitcher.tsx`)**:
   Implement full `role="tablist"` / `role="tab"` keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`) across `Aether App`, `Aether CLI`, `For IDEs`, and `Aether SDK` with `.ae-surface-bar` (`aeSurfaceGlide`) active indicators and `.ae-chip-in` (`aeChipIn`) spring-settled workspace panels (including clipboard copy confirmation for SDK snippets).
7. **Faceted Use-Case Directory (`UseCaseFilterGrid.tsx`) & 4-Tier Journey Pricing (`PlanTierGrid.tsx`)**:
   Provide live-filtered `rounded-[24px]` workflow directories with left topic checkboxes, `tabular-nums` facet counts, and `aria-live="polite"` result counters; render 4-column plan grids with an active Monthly/Annual pill toggle (`aria-pressed`), luminous `.ae-sky-wash` featured rim, clearly labeled sample pricing, and wired `onSelectPlan` handlers.
8. **Research Editorial Bento Cards (`EditorialBentoCard.tsx`) & Compositor Motion**:
   Style editorial media cards with `.ae-card`, semantic atmospheric tone surfaces (`.ae-tone-blue`, `.ae-tone-slate`, `.ae-tone-mint`), `.ae-orbital-pulse` ambient halo rings (paused automatically when `[data-offscreen="true"]`), `scale-105` smooth media zoom, and trailing chevron slide. Wrap all below-the-fold sections in `<ScrollReveal delayMs={...}>` (and wrap outer `overflow-x-auto` tracks, never individual off-screen horizontal cards).
9. **Complete Keyboard, Command Palette & Overlay Discipline**:
   Wire `⌘K` / `Ctrl+K` command palettes, dialogs, and mobile drawers with `role="dialog" aria-modal="true"`, Tab focus trapping, nested `Escape` dismissal (closing only the topmost layer), body scroll locking, and focus restoration to the triggering button. Ensure Settings changes propagate observably to target screens.
10. **Full Application State Parity & Accessible Data-Viz**:
    Ship every async or data view with `.ae-skeleton` loading placeholders matching final `24px` card/row geometry, centered `rounded-[24px]` empty frames with a `Reset` / primary pill CTA, semantic error banners (`var(--destructive)` + `var(--ae-destructive-wash)` with `Retry` pill), and `role="status"` toast notifications. Bind all charts and `<Sparkline />` instances to `--chart-1`..`--chart-5` with `<table className="sr-only">` summaries.
11. **Mandatory Real Media & Multi-Path SVG Mark Rule**:
    Render verified local `<img>` assets from `/media/aether-*.webp` or `/generated/aether-*.webp` with explicit width/height and `complete === true && naturalWidth > 0`. When required raster artwork does not exist locally, invoke `image-generator` with the 6 brand-locked templates in `ASSETS.md`. Render all UI icons exclusively via `@phosphor-icons/react` and identity marks via crisp multi-path `<svg>`.
12. **Universal Skip Link, Zero Mobile Overflow & Automated CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on EVERY page targeting `<main id="main-content">`. Verify `0px` horizontal overflow at `390×844` and `1440×900`, `0` stuck `.ae-reveal` nodes, and clean exit `0` from `npx uikits-md check aether --dir .` + `npx tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Using Tailwind `rounded-3xl`, `font-extrabold`, or `font-black` utility classes (enforce `rounded-[24px]` / `rounded-[16px]` / `rounded-full` and calm `400–500` display weights per `lint.json`).
- **BANNED**: Generic purple/indigo cyber CSS blobs (`bg-gradient-to-r from-indigo-500 ...`, `bg-gradient-to-r from-purple-500 ...`) pretending to be Aether's procedural `<OrbitalParticleCanvas />`.
- **BANNED**: Generic neutral dark backgrounds (`bg-slate-900`, `bg-zinc-950`) or hardcoded light-only hex utilities (`bg-[#ffffff]`, `text-[#121317]`, `bg-[#e8f0fe]`) in reusable UI templates that break `[data-theme="dark"]` / `.dark`.
- **BANNED**: Third-party trademarks or brand assets, borrowed product copy, placeholder image URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, single-letter OAuth fallbacks, or unstyled `alert()` / `confirm()` dialogs.
- **BANNED**: Un-fallback'd `opacity: 0` scroll reveals lacking `prefers-reduced-motion`, immediate mount viewport detection, or `@media (scripting: none)` visibility.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

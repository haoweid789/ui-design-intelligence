---
name: uikit-canopy
description: Implements cohesive landing pages, developer consoles, code graphs, auth flows, forms, docs, settings, and data visualizations using the Canopy — Forest Technical design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "canopy"
  version: "2.2.0"
  category: "devtools-ai"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/canopy-hero.webp"
---

# uikit-canopy — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Canopy — Forest Technical** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route page skeletons beyond the 7 Canopy starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose mood-board inspiration. Apply every visual token, dual-mode CSS variable, motion primitive, keyboard contract, accessibility landmark, and real-media rule **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"make it responsive"*, *"wire up keyboard controls"*, or *"replace those placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/TypewriterHeading.tsx`, `templates/WireframeCanvas.tsx`, `templates/NodeGraph.tsx`, `templates/Sparkline.tsx` |
| **SaaS Dashboard / Developer Console** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/AppShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/NodeGraph.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Forms, Settings, Team & CRUD** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/AppShell.tsx`, `templates/StatusBadge.tsx` |
| **Data Visualization & Graph Explorer** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §9), `ACCESSIBILITY.md`, `tokens.css` | `templates/NodeGraph.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Documentation, API Reference & Changelog** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/TypewriterHeading.tsx`, `templates/ScrollReveal.tsx`, `templates/WireframeCanvas.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check canopy --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Geist` (`--font-geist-sans`), `Geist_Mono` (`--font-geist-mono`), and `Bricolage_Grotesque` (`--font-bricolage`) via `next/font/google`, attach all three CSS variable classes to `<html>`, and set `<body>` to `bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) blocks are loaded intact.
3. **Install All 7 Starter Primitives**:
   Ensure `templates/ScrollReveal.tsx`, `templates/TypewriterHeading.tsx`, `templates/WireframeCanvas.tsx`, `templates/AppShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, and `templates/NodeGraph.tsx` are present in `src/components/uikit-canopy/` (`npx uikits-md add canopy --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install peer packages: `npm install @phosphor-icons/react` (strictly required icon library per `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile (React Native) or projects locked into runtime CSS-in-JS themes that override CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-canopy`, implement all 12 engineering contracts automatically:

1. **Sharp Architectural Geometry & 100% Semantic CSS Variables**:
   Enforce `0px`–`2px` corner radius (`rounded-none` or `rounded-[var(--radius)]`) across cards, buttons, inputs, tables, badges, and drawers. Bind every surface, foreground, border, and accent class to semantic CSS custom properties (`bg-[var(--background)]`, `bg-[var(--app-bg)]`, `bg-[var(--card)]`, `bg-[var(--surface)]`, `text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `border-[var(--border)]`, `text-[var(--accent)]`) with zero hardcoded `#hex` utilities in React JSX so Light and Dark themes switch cleanly.
2. **Dashed Structural Grammar**:
   Divide grids, table rows, sidebars, toolbars, filter bars, and secondary containers with `1px dashed var(--border)` (`.dashed-box`, `.dashed-border-t`, `.dashed-border-b`) rather than heavy drop shadows.
3. **L-Shaped Corner-Bracket Focal Elevation**:
   Elevate active KPI cards, active FAQ items, selected table columns, CLI command strips, command palettes, modal panels, and 3D wireframe stages using `.corner-brackets-green` or `.corner-brackets-ink`.
4. **Automatic Below-the-Fold Scroll Reveals & Horizontal-Track Safety**:
   Wrap every below-the-fold heading chip, card, and panel in `<ScrollReveal delayMs={...}>` with `45ms`–`80ms` stagger across grid siblings. For horizontal scroll tracks (`overflow-x-auto`), ALWAYS wrap the **outer track** instead of individual off-screen right cards so nothing ever stalls at `opacity: 0`.
5. **Zero-CLS Typewriter + Chromatic Glitch Headings**:
   Render primary `Geist Mono` section `<h2>` headings with `<TypewriterHeading lines={[...]} />` so the full block height is reserved in normal flow (zero CLS), characters type in with a `var(--accent)` block cursor, `.h2-glitch` snaps on completion, and screen readers receive clean `<span className="sr-only">` text.
6. **Smooth CSS Grid Accordions**:
   Animate FAQs, collapsible panels, and expandable table rows with `.accordion-body[data-open="true"]` (`grid-template-rows: 0fr -> 1fr` + opacity transition), never abrupt conditional mount/unmount jumps.
7. **Reduced-Motion, No-JS & Offscreen Discipline**:
   Honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` in CSS and `window.matchMedia` in hooks. Pause offscreen ambient CSS animations via `[data-offscreen="true"]` and offscreen/hidden-tab `<canvas>` loops via `IntersectionObserver` + `visibilitychange` (built into `WireframeCanvas.tsx`).
8. **Complete Interactive & Keyboard State Wiring**:
   Wire real state for search inputs, table filters, sort controls, copy-to-clipboard buttons (confirming `"Copied"` for `1.8s`), `⌘K` / `Ctrl+K` command palettes, dialogs, and slide-over drawers. Support nested `Escape` dismissal, Tab focus trapping, focus restoration to the trigger element, and `var(--destructive)` inline validation errors.
9. **Full Application State Parity**:
   Every async or data-backed view MUST ship with styled **Loading Skeletons** (`.skeleton-shimmer` matching final geometry), **Empty States** (`.dashed-box` + wireframe/icon + primary CTA), **Error Banners** (`var(--destructive)` dashed frame + `Retry` button), and **Toast Notifications** (`role="status"`).
10. **Mandatory Real Media & Multi-Path SVG Mark Rule**:
    Every hero photo, editorial illustration, product visual, or avatar MUST render a verified local `<img>` from `/media/canopy-*.webp` or `/generated/canopy-*.webp` with explicit dimensions and `complete === true && naturalWidth > 0`. If a needed raster asset is absent from `public/`, invoke `image-generator` using the 6 brand-locked prompt templates in `ASSETS.md`. Render OAuth/SSO marks with crisp multi-path `<svg>` icons, never single text letters or raw emojis.
11. **Accessible Data Visualization Parity**:
    Bind all telemetry charts and dependency graphs to `--chart-1`..`--chart-5` (`DATA_VIZ.md`), use `font-mono tabular-nums` for every numeric axis/KPI/ID, provide keyboard focus + arrow navigation on `NodeGraph` nodes, and include a `<table className="sr-only">` summary for screen readers.
12. **Universal Skip Link, Responsive Verification & CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on EVERY page (including standalone landing pages without `AppShell`), verify zero horizontal overflow at `390×844` and `1440×900`, confirm saved Settings propagate to target views, and pass `CHECKLIST.md` + `npx uikits-md check canopy --dir .` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Rounded-pill or soft-card geometry (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) on cards, buttons, inputs, tables, or modals (only tiny `6px–8px` live status dots may be `rounded-full`).
- **BANNED**: Generic purple/indigo cyber gradients (`bg-gradient-to-r from-indigo-500 ...`) or static card drop shadows (`shadow-lg`, `shadow-xl`); communicate elevation strictly through dashed hairlines, mint surface tints, and L-shaped corner brackets.
- **BANNED**: Generic neutral dark backgrounds (`bg-slate-900`, `bg-zinc-950`, `bg-neutral-950`)—Canopy's dark canvas is strictly deep forest (`#062314` / `var(--background)` and `#041a0f` / `var(--app-bg)`).
- **BANNED**: Hardcoded light-only hex utilities (`bg-white`, `bg-[#ffffff]`, `text-[#062314]`) in reusable application templates that break `[data-theme="dark"]` / `.dark`.
- **BANNED**: Third-party trademarks or brand assets, borrowed product proof points, stock placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or unstyled browser `alert()` / `confirm()` dialogs.
- **BANNED**: Static pages missing `<ScrollReveal>`, missing hover/focus-visible states, or leaving elements stuck at `opacity: 0`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

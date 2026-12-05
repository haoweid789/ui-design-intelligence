---
name: uikit-showcase
version: "2.2.0"
description: Implements gallery-first white visual discovery hubs, designer portfolio masonry walls, color-palette shot inspectors, creative talent directories, hiring brief flows, and dark exhibition toggles using the Showcase — Masonry Gallery design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "showcase"
  version: "2.2.0"
  category: "design-gallery"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/showcase-hero.webp"
---

# uikit-showcase — Master Execution Protocol (v2.2.0)

You are building commercial designer portfolio walls, visual inspiration galleries, creative talent directories, and curated lookbooks with the **Showcase — Masonry Gallery** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when a product needs deeper billing or account forms while keeping Showcase's gallery-first visual restraint.

**GALLERY-FIRST EXECUTION MANDATE:**
Never turn this pack into a heavy bordered SaaS dashboard. Keep the page chrome pure white (`#ffffff`) with warm stone-ivory filter rails (`#f8f7f4`) and lilac-neutral thumbnail frames (`#eeedf2`) so members' artwork carries all visual saturation. Drive everyday primary actions with glossy near-black pills (`#0d0c22` with `#ffffff` ink at `19.5:1 AAA`), spend rose-crimson (`#d92b6b` with `#ffffff` ink at `4.66:1 AA`) strictly on search submit circles, appreciated heart/save toggles, and single accented editorial words, pair crisp `Plus Jakarta Sans` UI metadata with `Instrument Serif` editorial display flourishes and `JetBrains Mono` swatch hex readouts, embed bespoke studio 3D/photographic media in hero stages with locked aspect ratios (`CLS === 0`), wire all 5 registered motion profiles, and ship Dark Exhibition mode (`#0d0d12` / `#171720` / `#f5f5f9` / `#f472b6` with `#0d0d12` ink at `7.89:1 AAA`) **automatically on the very first pass**.

---

## 1. Task Routing Table

Inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in templates for the target surface:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Gallery Landing & Hero Exhibition** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/GalleryShowcaseShell.tsx`, `templates/MasonryShotGrid.tsx`, `templates/ScrollReveal.tsx` |
| **Masonry Visual Discovery & Filtering** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§3), `MOTION.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/MasonryShotGrid.tsx`, `templates/StatusBadge.tsx` |
| **Shot Inspector & 5-Swatch Palette Modal** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/ShotInspectorModal.tsx`, `templates/StatusBadge.tsx` |
| **Creative Talent Directory & Briefs** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §8–§9), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/GalleryShowcaseShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Discovery Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md` | `tokens/tokens.json` | `templates/CommandPalette.tsx` |
| **Creator Analytics & Appreciation Trends** | `DESIGN.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Settings, Preferences & Auth Modals** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9), `ACCESSIBILITY.md` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/GalleryShowcaseShell.tsx`, `templates/ScrollReveal.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check showcase --dir .` and check Light + Dark contrast |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add showcase --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/showcase.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `showcase`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700", "800"]`, variable `--font-plus-jakarta-sans`), `Instrument_Serif` (`weight: ["400"]`, style `["normal", "italic"]`, variable `--font-instrument-serif`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.sh-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Load `tokens.css` and `tokens/tailwind.css` directly below your root stylesheet import to activate Light default (`:root, [data-theme="light"], .light`) and Dark Exhibition (`[data-theme="dark"], .dark`) tokens, `.sh-pill-primary`, `.sh-pill-rose`, `.sh-panel`, and all 5 registered motion primitives.
4. **Install All 7 Starter Templates**:
   Copy `GalleryShowcaseShell.tsx`, `MasonryShotGrid.tsx`, `ShotInspectorModal.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-showcase/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Gallery-First Pure White Default + Dark Exhibition Parity**: Ground Light mode on pure `#ffffff` (`var(--background)`), set filter bars and search wells on warm stone `#f8f7f4` (`var(--surface)`), and fill empty thumbnail slots with `#eeedf2` (`var(--muted)`). Switching to `[data-theme="dark"]` shifts cleanly to `#0d0d12` obsidian wall, `#171720` surfaces, `#f5f5f9` ink, and `#f472b6` rose accent paired with `#0d0d12` dark ink (`7.89:1 AAA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw `#ffffff`, `#0d0c22`, `#d92b6b`, `bg-slate-900`, or `bg-zinc-950` in reusable template JSX. Bind every surface, border, ink, and wash to semantic variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--accent)`, `var(--border)`). (Artwork color swatches passed dynamically as data items are the only permitted data-driven color values.)
3. **Glossy Near-Black Pill Primary + Scarce Rose-Crimson Accent**: Use near-black pills (`var(--primary)` `#0d0c22`, `19.5:1 AAA` with white ink) for every primary conversion button (`Post a Brief`, `Hire Studio`, `Upload Shot`). Reserve rose-crimson (`var(--accent)` `#d92b6b`, `4.66:1 AA` with white ink) strictly for search submit circles, liked heart/save toggles, active check bullets, and a single italicized editorial word per hero.
4. **Editorial `Instrument Serif` + Crisp `Plus Jakarta Sans` + `JetBrains Mono` Swatches**: Pair `Instrument Serif` italic display accents (`clamp(40px, 5vw, 68px)`, `-0.02em` tracking) with geometric `Plus Jakarta Sans` navigation, filter chips, and one-line shot metadata (`14px / 500`), while setting hex color swatches (`#D92B6B`), aspect ratios (`4:3`), like counts, and view counters in `.sh-mono` (`tabular-nums`).
5. **Borderless `12px` Masonry Shot Tiles + Full-Pill Controls**: Keep masonry shot cards cleanly framed at `0.75rem` (`12px`) with zero heavy outer borders or heavy resting drop shadows; reserve `9999px` full-pill geometry for CTA buttons, keyword filter chips, search wells, and circular icon toggles, and `4px` (`var(--radius-xs)`) for uppercase `PRO` / `PRO+` badges.
6. **One-Line Shot Metadata & Hover Scrim Overlay**: Beneath each shot frame, render a single crisp row: 24px circular author avatar, author name (`14px`), optional compact `PRO`/`PRO+` badge, and right-aligned tabular like + view counts. Reveal title + heart/bookmark pills inside a smooth `.sh-scrim-fade` bottom gradient scrim on hover/focus-within.
7. **Interactive Shot Inspector with 5-Swatch Palette Extraction (`ShotInspectorModal.tsx`)**: Clicking any shot opens an accessible dialog (`role="dialog" aria-modal="true"`) displaying the full artwork frame, creator profile, interactive Like (`.sh-heart-bounce`) and Save toggles, project metadata, and 5 clickable color swatches that copy hex codes to clipboard with live status confirmation.
8. **Global `⌘K` Discovery Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and header search pill triggers to `<CommandPalette />` with live shot/creator/category lookup, keyboard wrap navigation (`ArrowUp`/`ArrowDown`/`Enter`), and nested `Escape` handling (clears query first, closes modal second, restores trigger focus).
9. **Bespoke Studio Media & Anti-Cartoon-SVG Mandate**: Hero exhibition showcases and real-world design shots MUST embed verified local `.webp` studio renders or photography (`fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, contrast-safe author capsule scrim). Never approximate physical products, sculptures, interiors, or garments using primitive cartoon `<svg>` polygons.
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `shot-card-lift`, `like-heart-bounce`, `filter-pill-slide`, `overlay-scrim-fade`, and `modal-scale-settle` via compositor-only `@keyframes` in `tokens.css`. Pause repeating offscreen animations with `[data-offscreen="true"]`, keep content visible under `@media (scripting: none)`, and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` across all controls (`Heart`, `BookmarkSimple`, `Eye`, `MagnifyingGlass`, `SlidersHorizontal`, `Palette`, `Sparkle`, `Copy`, `Check`, `ArrowUpRight`, `Briefcase`, `SquaresFour`). Never insert external stock placeholder URLs or bare `"Image here"` blocks.
12. **Skip Link, Independent Scroll & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to gallery</a>` and `<main id="main-content">`, style Loading/Empty/Error/Toast states, keep mobile menus closed by default, and guarantee `0px` horizontal overflow from `390px` mobile through `1440px` desktop.

---

## 4. Blueprint Recipes

- **Curated Visual Wall (`Home` + `Explore`)**: Mount `<GalleryShowcaseShell />` on `#ffffff` with a clean pill search bar, rotating serif highlight headline beside a locked-aspect studio sculpture plinth (`aspect-[4/3]`, floating author capsule), horizontal category pill strip (`Branding`, `UI Systems`, `3D & Motion`, `Typography`, `Illustration`), sort dropdown, and 3-column or 4-column `<MasonryShotGrid />` paired with `<ShotInspectorModal />`.
- **Creative Talent Directory (`Talent`)**: Pair an availability filter dropdown (`All Talent`, `Available Now`, `Booking Q2`, `Studio Teams`) with high-craft creator cards featuring mini shot reels, hourly/project rates in `.sh-mono`, verified `PRO+` status pills, and a slide-over portfolio & brief drawer.
- **Hiring Pro & Analytics (`Pricing` + `Stats`)**: Highlight creator reach and brief conversion metrics via `<Sparkline series={1..3} />` and `<StatusBadge />` inside clean soft-shadow exhibition cards on `#f8f7f4` bands.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Rose Primary Buttons Everywhere**: Do not paint every primary CTA rose-crimson; Showcase's primary conversion button is glossy near-black `#0d0c22` (or inverted ivory `#f5f5f9` in Dark mode).
- **BANNED — Cartoon SVG Clipart for Physical Art/Sculptures**: Never draw 3D objects, products, interiors, or portraits with primitive SVG polygons; use verified local `.webp` studio renders for physical hero artwork and precision geometric/typographic specimen layouts for abstract UI/type tiles.
- **BANNED — Vibecode Neon Gradients & Hardcoded `#hex` Chrome**: Never use `from-indigo-500`, `from-purple-500`, `via-purple-500`, `to-pink-500`, `rounded-3xl`, `bg-slate-900`, or hardcoded hex values in template JSX.
- **BANNED — Multi-Line Shot Metadata Clutter**: Never wrap shot attribution lines beneath thumbnails past one line or bloat thumbnail captions beyond 14px.
- **BANNED — External Placeholder URLs & Third-Party Trademarks**: Never include external placeholder URLs or third-party marketplace brands anywhere in copy or code. Use neutral studio names (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`, `Sora Atelier`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw sculptures, buildings, garments, hardware, vehicles, food, people, or cinema stills using flat `<svg>` polygons or clipart outlines. Showcase's hero centerpiece embeds verified local studio 3D sculpture media (`/images/hero-sculpture.webp` with `fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, and a high-contrast floating author credit capsule).
- **High-Craft Exhibition Specimen Cards**: For abstract typography, UI component, and geometric color-study tiles inside masonry grids, enforce clean grid ratios (`4:3` / `4:5`), specular hairline borders where needed, `font-variant-numeric: tabular-nums`, and opaque pill overlays so labels never collide with underlying shapes or edges.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

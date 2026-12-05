---
name: uikit-estate
description: Implements cohesive real estate landing pages, residential property discovery portals, interactive listing filter grids, monthly mortgage estimators, keyboard command palettes, auth flows, settings consoles, and market data-viz using the Estate — Real Estate & Property design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "estate"
  version: "2.2.0"
  category: "real-estate"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/estate-hero.webp"
---

# uikit-estate — Master Execution Protocol (v2.2.0)

You are building production residential real-estate portals, property discovery grids, brokerage consoles, and mortgage affordability tools with the **Estate — Real Estate & Property** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route layout scaffolding beyond the 7 Estate starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as a loose inspiration board. Apply Estate's crisp `#ffffff` / `#f7f7f7` / `#f2f2f2` surface ladder (`#0f1219` / `#181d29` / `#202736` in `.dark`), `#222222` charcoal ink (`#53535f` / `#6c6c6c` secondary, `#dddddd` structural hairlines, `#11828d` inline teal links), deep twilight `#1e2340` hero search containers paired with high-contrast `#00deb6` mint CTAs (`#1e2340` / `#0f1219` ink — never white text on mint), `#ff385c` bookmark coral hearts, soft `12px` (`0.75rem`) card elevations (`--es-shadow-card`), rounded pill search bars (`--es-shadow-pill`), GPU-composited spring & pan motion, and full Light/Dark parity **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix contrast on the mint button"*, *"wire up filters or dark mode"*, or *"replace placeholder photo boxes"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Property Portal & Twilight Search Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/PropertyPortalShell.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Listing Discovery, Filter Bar & Map Cards** | `DESIGN.md`, `APP_PATTERNS.md` (§1, §4, §9), `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/PropertyPortalShell.tsx`, `templates/PropertyListingFilterGrid.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Mortgage & Monthly Affordability Tool** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §9), `DATA_VIZ.md`, `MOTION.md`, `tokens.css` | `templates/MortgageCalculatorCard.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Neighborhood Command Palette (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/PropertyPortalShell.tsx` |
| **Viewing Scheduler, Forms & Saved Shortlists** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§6, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/PropertyListingFilterGrid.tsx`, `templates/StatusBadge.tsx` |
| **Buyer / Agent Auth & Account Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§7–§8), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/PropertyPortalShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Neighborhood Price Analytics & Comps** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3–§4), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/MortgageCalculatorCard.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check estate --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before authoring application views:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both CSS variable classes to `<html>`, and apply `.es-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) token scopes, `@keyframes`, `.es-listing-card`, `.es-search-pill`, `.es-reveal`, and `[data-offscreen="true"]` pause rules are loaded intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/PropertyPortalShell.tsx`, `templates/PropertyListingFilterGrid.tsx`, `templates/MortgageCalculatorCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-estate/` (`npx uikits-md add estate --platform all --out .` installs them automatically).
4. **Dependencies & Scope Boundaries**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`, enforced by `lint.json`).
   - Use `@phosphor-icons/react` exclusively (`weight="regular"` for controls, `weight="fill"` for active coral hearts, verified badges, and primary calculator emblems).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+. Not intended for native React Native apps or runtime CSS-in-JS engines that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every interface built under `uikit-estate` MUST fulfill all 12 contracts on the first pass:

1. **Marketplace Surface Ladder & Twilight Navy Anchors**:
   Anchor listing grids on `var(--background)` (`#ffffff` light / `#0f1219` dark) and `var(--surface)` (`#f7f7f7` light / `#181d29` dark), structural hairlines on `var(--border)` (`#dddddd` / `rgba(248,250,252,0.14)`), primary copy on `var(--foreground)` (`#222222` / `#f8fafc`), and hero search hubs or affordability readout banners on `var(--es-navy-hero)` (`#1e2340`).
2. **AAA Mint CTA Contrast & Semantic Coral Saves**:
   Pair dark `var(--primary-foreground)` (`#1e2340` light / `#0f1219` dark) over `var(--primary)` (`#00deb6` mint) for `>= 10.6:1` AAA readability—never place white text on mint. Reserve `var(--es-coral)` (`#ff385c`) strictly for wishlist heart fills, hot-listing markers, and the tax+HOA affordability bar segment.
3. **Rounded Card (`12px`) & Pill Search Geometry**:
   Use `0.75rem` (`12px`, `--radius`) on listing cards, panels, and dialogs; `0.5rem` (`8px`, `--radius-btn`) on CTA buttons and presets; `1.25rem` (`20px`, `--radius-hero`) on twilight hero hubs; and `9999px` (`--radius-pill`) on search bars, `Buy`/`Rent` toggles, and status badges. Elevate cards softly with `--es-shadow-card` and search pills with `--es-shadow-pill`.
4. **Mandatory `tabular-nums` Real-Estate Telemetry**:
   Enforce `font-mono tabular-nums` on every property price (`$685,000`), monthly rental (`$4,200/mo`), price-per-sq-ft (`$372/sq ft`), bed/bath spec, floor area (`1,840 sq ft`), APR (`6.25%`), and monthly P&I breakdown so listings align effortlessly across cards and tables.
5. **Interactive Property Discovery Grid (`PropertyListingFilterGrid.tsx`)**:
   Wire real state for neighborhood/title search, `All`/`Buy`/`Rent` mode tabs (`aria-pressed`), minimum bedroom selector (`1+`–`4+ Beds`), coral heart bookmarks (`aria-pressed` + `.es-heart-pop`), clipboard link copy (`"Copied"` feedback with safe fallback error reporting), and an empty state with a working `"Clear Search Filters"` CTA.
6. **Live Monthly Affordability Estimator (`MortgageCalculatorCard.tsx`)**:
   Wire interactive Home Price slider (`$250k`–`$2M`), `10%`/`20%`/`25%` down-payment presets, `15 yr`/`30 yr` loan terms, APR selectors (`5.50%`/`6.25%`/`7.00%`), live monthly total in the twilight `#1e2340` banner, and a two-segment P&I (`--chart-1`) vs. Tax+HOA (`--chart-2`) breakdown bar with `.es-bar-settle` transitions.
7. **100% Semantic CSS Variables Across Light & Dark**:
   Never hardcode `#ffffff`, `#222222`, `#1e2340`, `#00deb6`, `#ff385c`, or Tailwind neutral dark shades (`bg-zinc-950`, `bg-neutral-950`) inside reusable TSX templates—always read semantic CSS variables (`var(--background)`, `var(--card)`, `var(--surface)`, `var(--foreground)`, `var(--border)`, `var(--primary)`, `var(--es-navy-hero)`, `var(--es-coral)`) so Light and Dark modes toggle cleanly.
8. **Keyboard Command Palette (`⌘K`) & Nested Escape Hygiene**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `↑`/`↓`/`Enter`/`Esc` keyboard traversal. Give every modal, palette, and mobile navigation drawer `role="dialog"`, `aria-modal="true"`, focus restoration to the triggering button, and nested `Escape` dismissal (closing only the topmost layer first).
9. **Compositor-Only Motion, Offscreen Pause & Scroll Safety**:
   Use GPU-composited `transform`/`opacity` curves (`--ease-spring`, `--ease-snap`, `--ease-pan`), wrap below-the-fold sections in `<ScrollReveal>` (with immediate mount viewport check, passive scroll fallback, and outer-wrapper rule for horizontal rails), pause ambient shimmers under `[data-offscreen="true"]`, and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
10. **Complete 4-State Application Parity**:
    Ship every listing grid, neighborhood report, and viewing drawer with styled **Loading Skeletons** (`.es-shimmer-track`), **Empty States** (dashed card + reset CTA), **Error Banners** (`var(--destructive)` frame + `Retry`), and **Toast Notifications** (`role="status"`).
11. **Mandatory Real Media & Multi-Path SVG Mark Rule**:
    Render property photography, neighborhood covers, and agent portraits via verified local `<img>` assets from `/media/estate-*.webp` or `/generated/estate-*.webp` (`complete === true && naturalWidth > 0`, explicit dimensions). Invoke `image-generator` with the 6 Estate prompt templates in `ASSETS.md` whenever raster artwork is missing—never ship gray boxes or external stock placeholders.
12. **Universal Skip Link, Brand-Safe Copy & CLI Verification**:
    Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every route, use only neutral sample copy (`Estate`, `Northstar Homes`, `North Hill District`, `Harbor Quays`, `Meadowbrook Lane`, `example.com`), verify `0px` horizontal overflow at `390×844` and `1440×900`, and pass `npx uikits-md check estate --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: White text placed directly over `#00deb6` bright mint CTA buttons or chips (always pair `#00deb6` with `var(--primary-foreground)` `#1e2340` / `#0f1219` ink).
- **BANNED**: Hardcoding light-only hex values (`bg-white`, `bg-[#ffffff]`, `text-[#222222]`, `border-[#dddddd]`) or generic dark canvas classes (`bg-zinc-950`, `bg-neutral-950`) inside reusable templates that break `[data-theme="dark"]` / `.dark`.
- **BANNED**: `rounded-3xl` on cards/panels, heavy `shadow-2xl` drop shadows, or generic neon purple/indigo/fuchsia gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-fuchsia-500` — blocked by `lint.json`).
- **BANNED**: `filter: blur()` scroll reveals, individual `<ScrollReveal>` wrappers on cards inside horizontal `overflow-x-auto` carousels, or animations missing `prefers-reduced-motion` guards.
- **BANNED**: Third-party trademarks or brand assets, borrowed MLS/brokerage proof points, stock placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` rectangles, or unstyled browser `alert()` / `confirm()` popups.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

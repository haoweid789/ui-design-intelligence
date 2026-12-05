---
name: uikit-ledger
description: Implements high-trust fintech landing pages, payments ledgers, usage billing dashboards, interactive SDK hubs, split light/navy pricing cards, live DOM bento flow diagrams, and financial settings using the Ledger Fintech Studio design system (W3C DTCG tokens, Tailwind v4 @theme, design-tool variables, Light & Dark modes, 7 CSS-variable-first TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "ledger"
  version: "2.2.0"
  category: "fintech-api"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/ledger-hero.webp"
---

# uikit-ledger — Master Execution Protocol (v2.2.0)

You are building production UI with the **Ledger — Fintech Studio** UI Skill Pack (`tokens/` + `templates/` + architectural & governance blueprints). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**HIGH-TRUST EXECUTION MANDATE:**
Never treat this pack as loose aesthetic inspiration. Build on a **4-column dashed architectural grid** (`--ld-border-dashed`), apply deep-navy `#061b31` / `#0a2540` ink (zero pure black `#000000`), crisp `#533afd` single-voltage CTA hierarchy, an animated HTML5 `<canvas>` silk-ribbon backdrop (`MeshHeroBackdrop.tsx`), live DOM bento flow cards (`BentoFlowCard.tsx`), split light/navy pricing contrast (`SplitPricingCards.tsx`), `tabular-nums` precision, compositor-only motion (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`), and 100% CSS-variable-driven Light & Dark modes **automatically on the very first pass**. The user must never have to follow up with *"add animations"*, *"fix dark mode"*, *"align the numbers"*, or *"replace broken placeholders"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and starter templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Fintech Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/MeshHeroBackdrop.tsx`, `templates/BentoFlowCard.tsx`, `templates/SplitPricingCards.tsx`, `templates/ScrollReveal.tsx` |
| **Payments Ledger / Billing App** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `templates/LedgerAppShell.tsx`, `templates/Sparkline.tsx`, `templates/SdkCodeTabs.tsx`, `templates/ScrollReveal.tsx` |
| **Developer Docs / API Portal** | `DESIGN.md`, `APP_PATTERNS.md` (§9), `CONTENT.md`, `tokens.css` | `templates/SdkCodeTabs.tsx`, `templates/BentoFlowCard.tsx`, `templates/LedgerAppShell.tsx` |
| **Pricing & Enterprise Checkout** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9), `ASSETS.md`, `tokens.css` | `templates/SplitPricingCards.tsx`, `templates/BentoFlowCard.tsx`, `templates/LedgerAppShell.tsx` |
| **Auth, Settings & Team Billing** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§8, §10–§11), `ACCESSIBILITY.md`, `tokens.css` | `templates/LedgerAppShell.tsx`, `templates/SdkCodeTabs.tsx` |
| **Token Sync & Design-System Bridge** | `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All semantic CSS custom properties (`var(--background)`..`var(--chart-5)`) |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `ACCESSIBILITY.md`, `EVALS.md`, `lint.json` | All applicable templates verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md add ledger --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/ledger.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `ledger`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react`, `react-dom`).
2. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["300", "400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`), attach both font variables to `<html>`, and apply `.ld-root` (`font-feature-settings: "ss01" 1, "cv05" 1;`) on `<body>` using `bg-[var(--background)] text-[var(--foreground)]`.
3. **Import `tokens.css` & `tokens/tailwind.css`**:
   Import `tokens.css` and `tokens/tailwind.css` right after `@import "tailwindcss";` in `src/app/globals.css`. This activates Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) semantic bridges, architectural dashed utilities (`.ld-grid-frame`, `.ld-dashed-v`, `.ld-dashed-b`), chromatic twilight shadows, `.ld-shutter-bar`, `.ld-arrow-cta`, compositor keyframes (`ldDashFlow`, `ldCardReveal`, `ldPulseRing`), offscreen pause rules, and accessibility media queries.
4. **Install Starter Primitives**:
   Copy all 7 drop-in TSX templates into `src/components/uikit-ledger/`:
   `MeshHeroBackdrop.tsx`, `BentoFlowCard.tsx`, `SplitPricingCards.tsx`, `ScrollReveal.tsx`, `LedgerAppShell.tsx`, `SdkCodeTabs.tsx`, and `Sparkline.tsx`.
5. **When NOT to Use**:
   Do **not** use for native mobile (React Native) or legacy CSS-in-JS stacks that cannot consume CSS custom properties (`var(--...)`) or Tailwind CSS v4 utilities.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or update UI under `uikit-ledger`, all 12 engineering contracts below MUST be delivered automatically on the first pass:

1. **4-Column Dashed Architectural Grid**: Frame marketing sections inside `mx-auto max-w-[1180px]` with `1px dashed var(--ld-border-dashed)` structural rails (`.ld-grid-frame`, `.ld-dashed-v`, `.ld-dashed-b`) that adapt cleanly across Light and Dark themes.
2. **Deep Navy Ink & 100% Semantic CSS Variables (Zero Pure Black `#000000`)**: Use `var(--foreground)` (`#061b31` light / `#f6f9fc` dark), `var(--muted-foreground)` (`#50617a` light / `#b4c2d4` dark), `var(--background)`, `var(--surface)`, `var(--card)`, `var(--border)`, and `var(--ld-dark)` / `var(--ld-code-bg)` across every reusable component so `[data-theme="dark"]` / `.dark` toggles seamlessly with zero stale light-only hex overrides.
3. **Single-Voltage `#533afd` CTA & Vertical Presets**: Keep strictly ONE filled primary CTA per hero or section (`bg-[var(--primary)] text-[var(--primary-foreground)]`, `4px` radius on core/billing, `9999px` pill on payments/connect), paired with a quiet secondary link using `.ld-arrow-cta` (`+3px` chevron micro-slide on hover).
4. **Animated `<canvas>` Diagonal Silk Ribbon (`MeshHeroBackdrop.tsx`)**: Never draw hero mesh artwork with a static CSS `clip-path` polygon. Render multi-layered sweeping bezier ribbons on `<canvas>` with `devicePixelRatio <= 2`, `IntersectionObserver` + `visibilitychange` pause, bottom feather mask (`mask-image`), and a single crisp static frame under `prefers-reduced-motion: reduce`.
5. **Weight-300 Tight-Tracked Dual-Tone Display Headlines**: Style primary marketing `<h1>` headings at `clamp(34px, 4.2vw, 52px)`, `font-weight: 300`, `-0.025em` tracking, transitioning smoothly from `var(--foreground)` primary statement into `var(--muted-foreground)` supporting clause.
6. **DOM-First Workbench Trace & Waterfall Cards (`BentoFlowCard.tsx`)**: Never draw payment flows with 3 numbered `<circle>` SVG nodes (`01 → 02 → 03`) and duplicated step boxes below. Render real miniaturized software UI in HTML/DOM: API endpoint & intent header (`POST /v1/payment_intents`), focal `tabular-nums` amount + Fee/Net split strip, clickable proportional millisecond execution waterfall (with offscreen `[data-offscreen="true"]` pause), and a flush hairline signal evaluation matrix below (zero nested card-in-card boxes).
7. **Split Light/Navy Contrast & 13-Band Shutter Bar (`SplitPricingCards.tsx`)**: Contrast `var(--card)` Standard pricing cards crowned with the `4px` `.ld-shutter-bar` (`--ld-card-accent-bar`) against deep-navy `var(--ld-dark)` Custom enterprise cards with 4 stacked `var(--ld-navy-cell)` capability sub-cells and cyan `var(--accent)` CTA.
8. **Mandatory `tabular-nums` Financial Precision**: Every currency figure (`$142,890.00`), rate (`2.9% + 30¢`), percentage delta (`+18.4%`), settlement timestamp, invoice ID (`INV-2026-084`), and charge ID (`ch_3Q8x9L`) MUST apply `.ld-tabular` (`font-variant-numeric: tabular-nums`) and right-align numeric table columns.
9. **Crisp Compositor-Only Motion & Horizontal-Track Safety**: Use `--ease-snap` (`220ms–320ms`) for hovers/chevrons, `--ease-bento` (`480ms`) for `<ScrollReveal />` (`ldCardReveal` / `.ld-reveal`, zero `blur()` filter), and `--ease-accordion` (`360ms`) for `.ld-accordion-body`. Wrap outer `overflow-x-auto` tracks—never individual off-screen right cards—in `<ScrollReveal>` so zero elements stick at `opacity: 0`.
10. **Token-Driven Dark Indigo SDK Hub (`SdkCodeTabs.tsx`)**: Render multi-language developer snippets (`Node`, `Python`, `cURL`) inside `var(--ld-code-bg)` (`#1a1f36` light / `#0d1829` dark) with accessible `role="tablist"` / `role="tab"`, `aria-selected`, and live-region `"Copied"` confirmation (`2.5s`).
11. **Mandatory Real Media & `@phosphor-icons/react` Discipline**: Use `@phosphor-icons/react` (`weight="regular"`), clean multi-path inline SVGs, or verified local `<img>` assets (`/media/ledger-studio-kettle.webp`, `/media/ledger-silk-ribbon.webp`, `/generated/ledger-*.webp`) with explicit aspect ratios and `complete === true && naturalWidth > 0`. Never leave empty gray blocks or single-letter fake marks.
12. **Universal Skip Link, Full App States & Zero Mobile Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on EVERY page (including standalone landing pages), ship styled Loading Skeleton, Empty, Ruby Error (`var(--destructive)`), and Toast states for all data views, and verify zero horizontal overflow at `390×844` and `1440×900`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: PowerPoint-style 3-circle SVG flowcharts (`01 → 02 → 03` circles with wavy dashed connectors), duplicated step cards underneath a diagram, nested card-in-card borders, 4 disconnected floating KPI boxes where a unified segmented rail belongs, or flat un-sortable/un-selectable HTML tables with sparse rows or unstyled native checkboxes inheriting the wrong `color-scheme`.
- **BANNED**: Hardcoding light-only hex values (`#ffffff`, `#e3e8ee`, `#0a2540`, `#1a1f36`) or fallback hexes inside `var(...)` within reusable UI templates where `[data-theme="dark"]` / `.dark` overrides are expected.
- **BANNED**: Static `clip-path: polygon(...)` pastel CSS rectangles masquerading as kinetic fintech hero ribbons (always use `<MeshHeroBackdrop />` `<canvas>` or `/media/ledger-silk-ribbon.webp`).
- **BANNED**: Pure `#000000` ink (`text-black`, `bg-black`), generic `bg-zinc-950` dark shells, heavy flat gray drop shadows (`rgba(0,0,0,0.45)`), or sluggish `blur(8px)` scroll-reveal transitions.
- **BANNED**: `rounded-3xl`, generic rainbow gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`), or proportional jumping numerals in financial tables and pricing cards.
- **BANNED**: Placeholder media URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or single-letter fake wallet/SSO icons.
- **BANNED**: Third-party trademarks or brand assets in generated copy, sample invoices, customer logos, or templates—always use neutral names (`Ledger`, `Meridian Treasury`, `Northstar`, `Canopy`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

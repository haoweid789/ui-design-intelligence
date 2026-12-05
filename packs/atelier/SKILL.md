---
name: uikit-atelier
description: Implements severe black-on-white luxury gallery storefronts, editorial lookbooks, capsule hardware galleries, slide-over bag drawers, and private client consoles using the Atelier — Luxury Gallery design system (0px razor-sharp geometry, #f8f7f5 warm stone packshot tiles, Cormorant Garamond editorial display titles, 11px tracked uppercase labels, dual Light/Dark mode, W3C DTCG tokens, and 7 CSS-variable-driven TSX templates).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "atelier"
  version: "2.2.0"
  category: "luxury-fashion"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/atelier-hero.webp"
---

# uikit-atelier — Master Execution Protocol (v2.2.0)

You are building commercial-grade luxury storefronts, flagship hardware galleries, seasonal lookbooks, and minimalist capsule commerce interfaces with the **Atelier — Luxury Gallery** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended multi-route account workflows beyond the 7 Atelier starter templates.

**ANTI-VIBECODE MANDATE:**
Treat every visual token, 0px geometry constraint, warm packshot surface rule, dual-mode CSS variable, motion curve, keyboard contract, and real-media rule as non-negotiable on the first pass. The user must never have to ask for *"sharper corners"*, *"real animations"*, *"dark mode fixes"*, *"working drawer Escape"*, or *"replacing placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then consult the companion specs and drop-in templates for your target surface:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Campaign Landing & Flagship Lookbook** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/MaisonStorefrontShell.tsx`, `templates/LookbookPackshotGrid.tsx`, `templates/ScrollReveal.tsx`, `templates/SlideOverBagDrawer.tsx` |
| **Product Listing Grid & Edition Catalog** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§3), `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/MaisonStorefrontShell.tsx`, `templates/LookbookPackshotGrid.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Product Detail, Provenance & Bag Checkout** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §9), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/SlideOverBagDrawer.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Private Client Console & Atelier Analytics** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §5, §10), `DATA_VIZ.md`, `tokens.css` | `templates/MaisonStorefrontShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/CommandPalette.tsx` |
| **Client Authentication & Private Appointments** | `DESIGN.md`, `APP_PATTERNS.md` (§8–§9), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Monograph, Care Guide & Editorial Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §11), `CONTENT.md`, `MOTION.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/MaisonStorefrontShell.tsx` |
| **Token Export & Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates bound strictly to semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check atelier --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete these four setup actions before authoring pages or feature components:

1. **Load Google Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`), `JetBrains_Mono` (`--font-jetbrains-mono`), and `Cormorant_Garamond` (`--font-cormorant-garamond`, weights `300`, `400`, `500`, `600`, italic + roman) via `next/font/google`, attach all three variables to `<html>`, and apply `at-root bg-[var(--background)] text-[var(--foreground)] font-sans antialiased` on `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Keep both Light (`:root, [data-theme="light"], .light`) and Gallery Night Dark (`[data-theme="dark"], .dark`) token blocks intact.
3. **Install All 7 Starter Primitives**:
   Place `MaisonStorefrontShell.tsx`, `LookbookPackshotGrid.tsx`, `SlideOverBagDrawer.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` under `src/components/uikit-atelier/` (`npx uikits-md@latest add atelier --platform all --out .` automates installation).
4. **Peer Dependencies & Scope Boundaries**:
   - Install `@phosphor-icons/react` (mandated exclusively by `lint.json`).
   - Built for React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.

---

## 3. First-Pass Mandatory Execution Rules (12 Contracts)

Apply all 12 rules automatically on the first pass whenever creating or modifying UI with `uikit-atelier`:

1. **Radical 0px Razor-Sharp Geometry**:
   Every container, packshot tile, primary button, outline button, underline input, drawer, modal, badge, and swatch chip MUST use `0px` corners (`rounded-none` / `var(--radius)`). Zero pill buttons, zero rounded cards, zero circular avatars in editorial chrome.
2. **Monochrome Architectural Palette & Warm Packshot Plinths**:
   Keep the primary storefront canvas pure `#ffffff` (`var(--background)`), stage every product silhouette on `#f8f7f5` (`var(--at-packshot)` / `var(--surface)`) with zero outer borders or shadows, set ink and solid CTAs to jet `#0a0a0a` (`var(--foreground)` / `var(--primary)`), secondary text to `#6e6c68` (`var(--muted-foreground)`), and reserve warm bronze-taupe `#8a7967` (`var(--highlight)`) strictly for understated editorial accents and provenance metadata.
3. **100% Semantic CSS Variables with Gallery Night Dark Parity**:
   Bind every color, surface, border, and underline to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--at-packshot)`, `var(--at-underline)`). Never hardcode hex utilities (`bg-white`, `text-black`, `bg-[#f8f7f5]`) inside reusable templates so `[data-theme="dark"]` / `.dark` flips cleanly to `#0a0a0a` canvas, `#141413` packshot plinth, `#f8f7f5` ink, and inverted `#f8f7f5` primary CTAs.
4. **Editorial Serif vs. Micro-Uppercase Typographic Tension**:
   Pair dramatic `Cormorant Garamond` serif display titles (`.at-editorial-title`, `40px`–`72px`, tight `-0.02em` tracking, `1.04` leading) with restrained `11px` uppercase `Inter` chrome labels (`.at-micro-label`, `0.12em` tracking) and `JetBrains Mono` `tabular-nums` for prices, edition serials, and garment dimensions.
5. **Underline-Only Form Grammar**:
   Render text fields, selectors, and private-client inquiry inputs as transparent underline-only controls (`.at-input-underline`, `1px` bottom border in `var(--at-underline)`, zero box background fill, `40px` vertical spacing between fields) inside centered editorial columns (`max-w-[653px]`).
6. **Three-Zone Gallery Header & Generous Editorial Whitespace**:
   Structure top navigation as an `80px` three-zone split (collection links left, centered maison wordmark, search + bag utilities right) and separate major campaign bands by generous vertical whitespace (`80px`–`120px` desktop rhythm) with centered `653px` campaign features alternating with three-across `4:5` packshot grids.
7. **Signature Motion Choreography**:
   Implement all five signature motion profiles using compositor-safe properties: `editorial-curtain-reveal` (`.at-reveal` via `<ScrollReveal>`), `packshot-subtle-zoom` (`.at-packshot-media` slow `1.035` hover scale over `700ms`), `drawer-silk-slide` (`.at-drawer-enter` `380ms` right-edge slide), `underline-hairline-draw` (`.at-hairline-link` left-to-right `scaleX` draw), and `lookbook-crossfade` (`.at-lookbook-fade`).
8. **No-JS Visibility, Reduced-Motion & Offscreen Discipline**:
   Ensure `<ScrollReveal>` marks `html.js-ready`, checks mount viewport bounds immediately, runs a passive scroll fallback, and respects `prefers-reduced-motion: reduce` and `@media (scripting: none)`. Pause ambient plinth skeleton pulses via `[data-offscreen="true"]`. For horizontal lookbook rails, wrap the outer container in `<ScrollReveal>` rather than offscreen child cards.
9. **Complete Interactive Storefront & Keyboard Wiring**:
   Connect live category/collection filters, edition finish swatch selection, add-to-bag actions, quantity steppers, bag subtotal recalculation, `⌘K`/`Ctrl+K` catalog palette (`ArrowUp`/`ArrowDown`/`Enter`), and nested `Escape` dismissal that closes only the topmost overlay and restores focus to its trigger button.
10. **Four-State Async Parity**:
    Ship every catalog, bag, and appointment screen with `.at-skeleton-plinth` loading skeletons matching `4:5` packshot ratios, minimalist empty states with a single square-cornered recovery CTA, `var(--destructive)` hairline error banners with a retry action, and `role="status"` confirmation notices.
11. **Brand-Safe Photography & Exclusive Phosphor Iconography**:
    Import icons strictly from `@phosphor-icons/react` with `aria-hidden="true"` on decorative icons. Render verified local `<img>` assets (`/media/atelier-*.webp` or `/generated/atelier-*.webp`) with explicit `width`/`height` and `naturalWidth > 0`, or token-driven studio plinth silhouettes in starter demos. Never include third-party luxury trademarks or external placeholder image hosts.
12. **Universal Accessibility & Automated Verification Gate**:
    Render `<a href="#main-content">Skip to content</a>` as the first focusable element on every page, enforce `>= 4.5:1` contrast (with `--at-highlight-ink` for small bronze text), include `<table className="sr-only">` summaries alongside analytics charts, confirm zero overflow at `390×844` and `1440×900`, and pass `npx uikits-md check atelier --dir .` and `tsc --noEmit`.

---

## 4. Blueprint Recipes

- **Campaign-to-Packshot Storefront Rhythm**: Full-bleed or centered `653px` `4:5` campaign monograph with `Cormorant Garamond` `<h1>` and `.at-hairline-link` action → `120px` gallery break → three-column `4:5` `<LookbookPackshotGrid />` on `#f8f7f5` plinths → centered caption stack (`11px` uppercase name + `tabular-nums` price).
- **Private Bag & Allocation Checkout**: Clicking any silhouette opens `<SlideOverBagDrawer />` from the right edge (`380ms` silk slide) showing live item count, `4:5` miniature plinth, `+`/`-` quantity controls, complimentary archival packaging notice, and full-width jet `#0a0a0a` checkout bar.
- **Atelier Concierge Console**: `<MaisonStorefrontShell />` paired with `<StatusBadge />`, `<MetricCard />`, and `<Sparkline />` bound to `--chart-1..5` for edition sell-through, private appointment tracking, and seasonal allocation pacing.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: Any rounded corner utilities (`rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`)—pill buttons and soft cards destroy Atelier's architectural severity.
- **BANNED**: Heavy box shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`), card borders around packshot tiles, or boxed/filled text inputs. Separation comes from `#f8f7f5` tonal shift, `1px` hairlines, and whitespace.
- **BANNED**: Decorative multi-stop gradients (`bg-gradient-to-r`, indigo/purple/pink vibecode washes) or generic cool-gray dark canvases (`bg-slate-900`, `bg-zinc-950`) instead of gallery-night `#0a0a0a` and `#141413`.
- **BANNED**: Hardcoded light-only color utilities (`bg-white`, `text-black`, `bg-[#f8f7f5]`) inside shared templates that break dark mode.
- **BANNED**: Third-party fashion, hardware, or SaaS brand names, external stock placeholder domains, empty text placeholder blocks, or unstyled browser `alert()` dialogs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

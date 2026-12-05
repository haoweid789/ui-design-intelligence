---
name: uikit-sportline
version: "2.2.0"
description: Implements high-impact monochrome athletic retail storefronts, colossal uppercase Barlow Condensed drop campaigns, stark black pill CTAs, interactive US/EU size grids, live slide-over shopping bags, release calendars, member club tiers, and command palettes using the Sportline — Athletic Retail design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "sportline"
  version: "2.2.0"
  category: "retail-athletic"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/sportline-hero.webp"
---

# uikit-sportline — Master Execution Protocol (v2.2.0)

You are building monochrome athletic footwear flagships, seasonal drop calendars, performance apparel lookbooks, and member launch portals with the **Sportline — Athletic Retail** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) for additional form primitives while preserving Sportline's stark photography-first monochrome aesthetic.

**ATHLETIC FLAGSHIP EXECUTION MANDATE:**
Never decorate an athletic drop storefront with noisy rainbow gradients or cartoon product clipart. Ground Light galleries on pure white (`#ffffff`) and concrete plinth grey (`#f5f5f5`), command the hero with towering uppercase `Barlow Condensed` headlines (`line-height: 0.92`) paired with verified studio footwear photography (`/images/hero-runner.webp`, `fetchPriority="high"`, `object-fit: cover`, locked aspect ratio `CLS === 0`, calibrated dark gradient scrim), spend stark pure-black full-pill CTAs (`#111111` with `#ffffff` ink at `19.0:1 AAA`) for primary actions (`Add to Bag`, `Reserve Drop`), reserve drop-alert crimson (`#dc2626` with `#ffffff` ink at `4.83:1 AA`) strictly for live countdown/drop tags, render interactive `US` / `EU` size selector grids (`0.25rem` tiles) wired directly to a slide-over bag count & live subtotal, set countdowns, gram weights, stack heights, SKUs, and prices in `JetBrains Mono` (`tabular-nums`), and ship Obsidian Dark mode (`#0a0a0a` / `#161616` / `#ffffff` inverted pill at `19.7:1 AAA`) **on the first pass**.

---

## 1. Task Routing Table

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates |
| :--- | :--- | :--- | :--- |
| **Seasonal Drop Hero & Lookbook Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/DropCountdownHeroCard.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Storefront Header, Bag Counter & Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/AthleticDropShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Footwear Drops, US/EU Size Grid & Bag** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/SizeGridBagPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Launch Calendar & Tech Spec Drawer** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` Drop Search Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/AthleticDropShell.tsx` |
| **Settings (US/EU Sizing, Countdown, Theme)** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/AthleticDropShell.tsx`, `templates/StatusBadge.tsx` |
| **Member Club Pricing & Pack Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Pre-Flight Verification Gate** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check sportline --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add sportline --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/sportline.json`
   - MCP: call `get_ui_kit_skill` and `get_ui_kit_file` for `sportline`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`, variable `--font-barlow-condensed`), `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Activates monochrome Light (`#ffffff` / `#f5f5f5` / `#111111` / `#dc2626`) + Obsidian Dark (`#0a0a0a` / `#161616` / `#ffffff`), `.sp2-display`, `.sp2-mono`, all 5 motion keyframes, offscreen pause, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `AthleticDropShell.tsx`, `DropCountdownHeroCard.tsx`, `SizeGridBagPanel.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-sportline/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Monochrome Gallery Polarity + Obsidian Dark Parity**: Keep Light mode stark white (`#ffffff`), soft concrete plinths (`#f5f5f5`), and absolute near-black (`#111111`, `19.0:1 AAA`). Dark mode inverts cleanly to `#0a0a0a` canvas, `#161616` plinths, and `#ffffff` inverted primary pills (`19.7:1 AAA` with `#0a0a0a` ink).
2. **100% Semantic CSS Variables in Templates**: Never hardcode `#ffffff`, `#111111`, `#dc2626`, or `bg-zinc-950` in reusable TSX templates; bind strictly to `var(--background)`, `var(--surface)`, `var(--primary)`, `var(--highlight)`.
3. **Monumental Uppercase `Barlow Condensed` Display**: Set hero campaign headlines in `Barlow Condensed` `800`, uppercase, tight `0.92` line-height, paired with crisp `Inter` body prose and `JetBrains Mono` (`tabular-nums`) for sizes, prices, gram weights, and countdown clocks.
4. **Bespoke Studio Footwear Photography (ZERO Clipart Shoes!)**: Hero footwear stages MUST embed verified local `.webp` studio photography (`/images/hero-runner.webp`) with `fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio` (`CLS === 0`), and contrast-safe dark scrims for overlaid copy. NEVER draw shoes, jerseys, or athletes with `<svg>` polygons!
5. **Stark Black Full-Pill CTAs + Crisp `0.25rem` (`4px`) Plinths**: Keep primary buttons (`Add to Bag`, `Reserve Drop`) full-pill (`9999px`) in `--primary`, while keeping product plinth tiles, size chips, and inputs crisp at `4px` (`var(--radius)`).
6. **Sparse Drop-Alert Crimson (`#dc2626`)**: Reserve `#dc2626` (`--highlight`, `4.83:1 AA` with white) exclusively for live drop badges, low-stock alerts, and active timer indicators.
7. **Interactive US/EU Size Grid & Slide-Over Bag (`SizeGridBagPanel.tsx`)**: Selecting a size chip snaps crisply (`.sp2-size-snap`), switches live between `US` and `EU` scales from Settings, and clicking `Add to Bag` increments header bag count and live subtotal immediately.
8. **Global `⌘K` Drop Search & Nested Escape (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K`, wrap arrow navigation, and honor nested `Escape` (clear search first, close dialog second, restore focus).
9. **All 5 Registered Motion Profiles + Offscreen Pause**: Implement `headline-impact-slam`, `drop-tile-zoom`, `size-chip-snap`, `pill-black-press`, and `bag-drawer-glide`. Pause repeating timers/pulses offscreen (`[data-offscreen="true"]`) and honor `prefers-reduced-motion: reduce`.
10. **Tabular Telemetry & Locale Grouping**: Format prices (`$245`), bag subtotals (`$1,240`), drop allocations (`1,500 pairs`), stack heights (`39 mm`), and weights (`184 g`) in `.sp2-mono` with `.toLocaleString("en-US")`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use verified exports (`Bag`, `Sneaker`, `Timer`, `Flame`, `Lightning`, `CheckCircle`, `Plus`, `Minus`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `Trash`).
12. **Skip Link, Live Settings Propagation & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>`, connect Settings (`Size system US/EU`, `Show drop countdown badges`, `Dark mode`) directly to Drops & Releases, and verify `0px` horizontal overflow from `390px` to `1440px`.

---

## 4. Blueprint Recipes

- **Campaign Drop Hero**: Full-bleed dark-scrim hero frame embedding `/images/hero-runner.webp` (`fetchPriority="high"`, `16/10` aspect ratio), monumental uppercase `Barlow Condensed` lockup (`STRIDE CARBON 01`), live tabular drop timer strip (`02:14:38`), and stark pill CTAs (`Shop Live Drops` + `Inspect Spec Sheet`).
- **Footwear Drops & Size Grid (`Drops`)**: Filterable performance footwear & apparel grid (`Running`, `Track`, `Trail`, `Apparel`) with interactive `US`/`EU` size selector tiles and live slide-over bag drawer showing quantity controls and subtotal.
- **Launch Calendar (`Releases`)**: Searchable release schedule filtered by sport via custom keyboard Select (`All sports`, `Marathon`, `Track`, `Trail`, `Training`) opening a technical cushioning/mass spec drawer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Cartoon Clipart Shoe / Apparel SVGs**: Physical retail goods MUST use real studio `.webp` photography (`/images/hero-runner.webp`).
- **BANNED — Hardcoded `#hex` Colors in Reusable TSX**: Use semantic CSS variables exclusively.
- **BANNED — Vibecode Gradients & Puffy Card Bubbles**: Never apply `from-indigo-500`, `to-pink-500`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
- **BANNED — Third-Party Athletic Brands**: Never mention third-party sportswear trademarks. Use neutral silhouettes (`Stride Carbon 01`, `Tempo Knit Pro`, `Apex Trail GTX`, `Kestrel Track Spike`, `Vesper Wind Shell`).

## Hero Card & Visual Craft Mandate

- **Mandatory Studio Photography for Physical Retail Subjects**: Embed `/images/hero-runner.webp` via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio` for `CLS === 0`, contrast-safe dark scrim for legible campaign headlines, descriptive `alt`). NEVER approximate footwear with primitive `<svg>` polygons.
- **Precision Technical Telemetry**: Spec comparison charts and foam energy-return graphs MUST use opaque `rx="4"` pill labels, `tabular-nums`, and crisp `1px` rules with zero text collisions.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

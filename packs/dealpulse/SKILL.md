---
name: uikit-dealpulse
version: "2.2.0"
description: Implements high-density community deals aggregators, hot/cold temperature vote pills, verified savings streams, live flash-drop ticker rails, price-alert trackers, merchant verified plans, settings, and command palettes using the Dealpulse — Community Deals design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "dealpulse"
  version: "2.2.0"
  category: "ecommerce-deals"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/dealpulse-hero.webp"
---

# uikit-dealpulse — Master Execution Protocol (v2.2.0)

You are building high-density community deal feeds, crowd-voted discount boards, coupon aggregators, and live price-drop trackers with the **Dealpulse — Community Deals** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) for additional form primitives while preserving Dealpulse's crisp white card feed, accessible vivid green action pills, and hot/cold temperature voting grammar.

**COMMUNITY DEALS EXECUTION MANDATE:**
Never waste vertical space on bloated marketing fluff when deal hunters scan 20 offers per minute. Ground Light feeds on cool slate-grey (`#f2f4f7`), stack crisp white vote cards (`#ffffff`, `1px solid #dce1ea`, `8px` radius), anchor headlines in bold `Space Grotesk` + `Inter` (`#151922`, `15.6:1 AAA`), spend accessible vivid green (`#15803d` with `#ffffff` ink at `5.14:1 AA`) for ONE decisive pill action per deal card (`Go to Deal`, `Post Deal`), drive community consensus with interactive **Hot (`+10°` `#c81e3f` crimson) / Cold (`-10°` `#1d4ed8` cobalt)** temperature bars, set every temperature reading (`+412°`), sale price (`$189`), MSRP strikethrough (`$319`), and `%` savings (`-41%`) in `JetBrains Mono` (`tabular-nums`), configure all 5 motion profiles, and ship Dark Slate mode (`#0d1017` / `#161b26` / `#f1f5f9` / `#22c55e` with `#081a0e` ink at `8.9:1 AAA`) **on the first pass**.

---

## 1. Task Routing Table

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates |
| :--- | :--- | :--- | :--- |
| **Deals Home & Hero Deal-Hunter Workbench** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/DealVoteFeedCard.tsx`, `templates/LiveTickerRail.tsx` |
| **Feed Shell, Category Bar & Search Pill** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/DealsFeedShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive Hot/Cold Deal Vote Board** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §9), `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/DealVoteFeedCard.tsx`, `templates/StatusBadge.tsx`, `templates/LiveTickerRail.tsx` |
| **Price Alerts & Historical Sparkline Drawer** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` Deal Search Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/DealsFeedShell.tsx` |
| **Settings, Sort Order & Expired Toggle** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/DealsFeedShell.tsx`, `templates/StatusBadge.tsx` |
| **Merchant Verified Plans & Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Pre-Flight Compliance Gate** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check dealpulse --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add dealpulse --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/dealpulse.json`
   - MCP: call `get_ui_kit_skill` and `get_ui_kit_file` for `dealpulse`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Space_Grotesk` (`weight: ["500", "600", "700"]`, variable `--font-space-grotesk`), `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Activates Light default (`#f2f4f7` / `#ffffff` / `#15803d`) + Dark Slate (`#0d1017` / `#161b26` / `#22c55e` with `#081a0e` dark ink), all 5 motion keyframes, offscreen pause, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `DealsFeedShell.tsx`, `DealVoteFeedCard.tsx`, `LiveTickerRail.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-dealpulse/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Cool-Grey Feed + Pure White Vote Cards + Dark Slate Parity**: Ground Light feeds on `#f2f4f7` (`--background`) so `#ffffff` (`--surface` / `--card`) deal rows stand out cleanly with `1px solid #dce1ea`. Dark mode shifts to `#0d1017` ground, `#161b26` cards, `#f1f5f9` ink, and `#22c55e` primary paired with `#081a0e` ink (`8.9:1 AAA`).
2. **100% Semantic CSS Variables in Templates**: Zero hardcoded `#hex` fills in reusable TSX templates; bind every vote control, badge wash, price tag, and card edge to `var(--background)`, `var(--surface)`, `var(--primary)`, `var(--dp-hot)`, `var(--dp-cold)`.
3. **Interactive Hot/Cold Temperature Voting (`DealVoteFeedCard.tsx`)**: Every deal card renders a compact pill vote bar (`-10°` Cold / `+412°` / `+10°` Hot) that mutates temperature live, reclassifies badge polarity (`Hot >= 250°`, `Warm >= 100°`, `Cold < 0°`), and triggers `.dp-vote-pop`.
4. **Vivid Action Green Pill Discipline**: Spend `--primary` (`#15803d` Light `5.14:1 AA` / `#22c55e` Dark `#081a0e` ink `8.9:1 AAA`) on the primary deal CTA (`Go to Deal`, `Post Deal`, `Track Price`). Keep secondary buttons crisp neutral pill outlines.
5. **High-Density Price & Savings Lockup**: Display Sale Price (`$189`), struck MSRP (`$319`), and `%` Discount pill (`-41%`) side-by-side in `.dp-mono` (`tabular-nums`) with `.toLocaleString("en-US")` formatting.
6. **Live Promo Ticker Rail (`LiveTickerRail.tsx`)**: Pair the main feed with a structured sidebar ticker rail showing active flash drops, countdown stock warnings, and voucher codes with one-click copy feedback.
7. **Post Deal Form & Validation**: Allow community members to post a live deal (Title, Merchant, Sale Price, MSRP, Category) inserting immediately at the top of the feed with `.dp-row-insert`.
8. **Global `⌘K` Deal Search & Nested Escape (`CommandPalette.tsx`)**: Support `Cmd/Ctrl+K`, arrow-key wrapping, and nested `Escape` (clear query first, close dialog second, restore focus).
9. **All 5 Registered Motion Profiles + Offscreen Pause**: Implement `vote-temp-pop`, `deal-row-insert`, `badge-hot-pulse`, `filter-pill-snap`, and `drawer-fast-open`. Pause `.dp-hot-pulse` offscreen via `[data-offscreen="true"]` and honor `prefers-reduced-motion: reduce`.
10. **Strict Hero Card & Precision SVG Craft**: Build a flagship deal-hunter Hero Workbench Card with specular hairline framing, live interactive Hot/Cold temperature vote meter, tabular savings math, and collision-free SVG price-history curves with opaque `rx="4"` pill labels — NEVER clipart cartoon shopping bags or boxes!
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use verified `@phosphor-icons/react` exports (`Flame`, `ThermometerCold`, `Tag`, `TrendDown`, `BellRinging`, `Plus`, `CheckCircle`, `Clock`, `Copy`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`).
12. **Skip Link, Live Settings Propagation & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>`, connect Settings (`Sort Hottest/Newest`, `Hide expired deals`, `Default category`, `Dark mode`) directly to Feed & Alerts, and verify `0px` horizontal overflow from `390px` to `1440px`.

---

## 4. Blueprint Recipes

- **Hero Deal-Hunter Workbench**: Asymmetric hero pairing a bold `Space Grotesk` headline + live category bar on the left with an elevated **Flagship Deal Vote & Price-Drop Card** on the right featuring live `+10°/-10°` voting, verified `-41%` savings readout, and an interactive 30-day SVG price-drop curve with opaque `rx="4"` target price pills.
- **High-Density Deals Board (`Feed`)**: 2-column layout (`DealVoteFeedCard` stack + `LiveTickerRail`), instant sort (`Hottest`/`Newest`), category chips, expired-deal toggle, and Post Deal modal.
- **Tracked Price Alerts (`Alerts`)**: Searchable alert ledger filtered via custom keyboard Select (`Electronics`, `Audio`, `Home`, `Travel`) with a slide-over price-history sparkline inspector.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in Templates**: Use semantic CSS variables exclusively.
- **BANNED — Low-Contrast Bright Neon Green Buttons with White Text**: Always use calibrated `#15803d` (`5.14:1 AA`) in Light mode and `#22c55e` with `#081a0e` dark ink (`8.9:1 AAA`) in Dark mode.
- **BANNED — Clipart Shopping Cart / Gift Box SVGs**: Never draw physical retail goods with flat `<svg>` polygons.
- **BANNED — Vibecode Gradients & Puffy Radii**: Never use `from-indigo-500`, `to-pink-500`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
- **BANNED — External Stock Placeholders & Third-Party Trademarks**: Use neutral merchant names (`Northstar Gear`, `Kestrel Audio`, `Vesper Home`, `Arbor Tech`, `Helios Optics`, `Cinder Outdoor`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never illustrate products or hardware using primitive `<svg>` polygons.
- **High-Craft Technical Hero Cards & Precision SVGs**: Hero deal cards and price-history charts MUST feature specular hairline framing, labeled coordinate grids, `tabular-nums`, opaque `rx="4"` pill callouts with ZERO text-on-line or text-on-text collisions, and real interactive Hot/Cold voting.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

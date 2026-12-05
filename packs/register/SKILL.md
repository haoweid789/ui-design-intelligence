---
name: uikit-register
version: "2.2.0"
description: Implements modern omni-commerce and point-of-sale platforms, quick-tap checkout registers, numeric payment keypads, countertop hardware comparison matrices, daily sales ledgers, shift closeout summaries, store settings, and merchant command palettes using the Register — Point of Sale design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "register"
  version: "2.2.0"
  category: "commerce-pos"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/register-hero.webp"
---

# uikit-register — Master Execution Protocol (v2.2.0)

You are building commercial merchant point-of-sale, countertop checkout, and omni-commerce interfaces with the **Register — Point of Sale** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional back-office forms or enterprise table primitives while preserving Register's editorial commerce identity.

**COUNTERTOP COMMERCE EXECUTION MANDATE:**
Never treat this pack as a generic SaaS dashboard. Ground every default Light screen on pure gallery white (`#ffffff`), separate hardware tiles and keypad trays on flat neutral studio grey (`#f5f5f5`) with crisp `1px` hairlines (`#d9d9d9`) instead of blurry drop shadows, set monumental display statements (`>= 36px`) in high-contrast `Cormorant Garamond` with tight negative tracking (`-0.03em`), keep all UI chrome and register buttons in crisp `Plus Jakarta Sans`, render EVERY price, tax total, tip amount, receipt number, and SKU in tabular `JetBrains Mono`, spend filled register cobalt (`#005ad9` with `#ffffff` ink at `6.06:1 AA+`) on pill-shaped primary CTAs (`9999px`), distinguish secondary actions with sharper `5px` cobalt-outlined controls (`.rg-btn-outline`), anchor page bottoms with a deep obsidian (`#0d0d0f`) footer band, wire all 5 registered motion primitives, and guarantee full Obsidian Dark mode (`#0e0e10` / `#18181c` / `#f5f5f7` / `#2563eb`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Omni-Commerce Landing & Hardware Store** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/HardwareBundleGrid.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Merchant POS Console Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/PosCommerceShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive Checkout Terminal & Keypad** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/RegisterKeypadPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Hardware Bundles & Transparent Rates** | `DESIGN.md`, `APP_PATTERNS.md` (§7, §11), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/HardwareBundleGrid.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Merchant Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/PosCommerceShell.tsx` |
| **Daily Sales Ledger, Receipts & Shift Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§5, §8–§10), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/PosCommerceShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Merchant SDK Docs & Onboarding Guides** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Counter Sales & Deposit Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` (`RegisterMetricCard`) |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check register --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add register --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/register.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `register`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Cormorant_Garamond` (`weight: ["400", "500", "600"]`, variable `--font-cormorant-garamond`), `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700"]`, variable `--font-plus-jakarta-sans`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.rg-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-register.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Light default (`:root, [data-theme="light"], .light`) and Dark companion (`[data-theme="dark"], .dark`) bridges, `.rg-card`, `.rg-card-studio`, `.rg-card-featured`, `.rg-btn-primary`, `.rg-btn-dark`, `.rg-btn-outline`, `.rg-input-inverse`, all 6 compositor keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `PosCommerceShell.tsx`, `RegisterKeypadPanel.tsx`, `HardwareBundleGrid.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-register/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-register` MUST satisfy all 12 rules on the first pass:

1. **Gallery-White Default + Obsidian Dark Parity**: Ground Light mode on pure white (`#ffffff` `var(--background)`), step hardware tiles and trays onto `#f5f5f5` (`var(--surface)`), set primary ink to `#121212` (`18.73:1 AAA`), and anchor footers in `#0d0d0f`. Switching to `[data-theme="dark"]` / `.dark` shifts cleanly to `#0e0e10` canvas, `#18181c` cards, `#f5f5f7` ivory ink (`17.71:1 AAA`), and `#2563eb` cobalt CTAs (`5.17:1 AA` with white ink) with zero contrast regressions.
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write `#ffffff`, `#f5f5f5`, `#121212`, `#005ad9`, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every fill, border, text color, status wash, and chart stroke strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--accent)`, `var(--rg-*-wash)`).
3. **Single-Accent Cobalt Pill + Shape-Coded Hierarchy**: Spend filled Register Cobalt (`--primary`: `#005ad9` light `6.06:1 AA+`; `#2563eb` dark `5.17:1 AA`) in pill geometry (`9999px`) on primary actions (`Charge`, `Open Terminal`, `Select Bundle`). Pair companion hero actions with jet dark pills (`.rg-btn-dark`) and differentiate subordinate secondary actions with sharper `5px` (`--radius-sm`) cobalt-outlined controls (`.rg-btn-outline`).
4. **Strict Dual-Voice Typography (`Cormorant Garamond` + `Plus Jakarta Sans` + `JetBrains Mono`)**: Reserve `Cormorant Garamond` exclusively for monumental display titles (`>= 36px`, tight `-0.03em` tracking, `1.02` line-height). Never render display serif below `36px`. Set all navigation, catalog tiles, buttons, and body copy in `Plus Jakarta Sans` (`15–16px / 1.5`), and lock EVERY monetary total, tax line, tip percentage, SKU, receipt ID, and card fee (`2.6% + 10¢`) to `.rg-mono` (`JetBrains Mono` + `tabular-nums`).
5. **Brightness-Step Flat Elevation (No Blurry Card Drop Shadows)**: Establish depth through brightness contrast (`#ffffff` card against `#f5f5f5` studio band) and crisp `1px` hairlines (`var(--border)`). Differentiate recommended pricing or hardware tiers with a `2px solid var(--rg-featured-border)` outline on pure white rather than tinted card fills or heavy `shadow-2xl` blurs.
6. **Three-Tone Editorial Page Rhythm**: Structure storefront and marketing flows in deliberate polarity alternation: crisp gallery hero & interactive countertop workbench → white/studio feature and hardware comparison bands → deep obsidian (`#0d0d0f`) merchant CTA & multi-column footer anchor featuring `.rg-input-inverse` dark form inputs.
7. **Live Interactive Checkout Terminal (`RegisterKeypadPanel.tsx`)**: Support switching between a quick-tap item library and numeric custom-amount keypad, live quantity adjustments, dynamic sales tax calculation, selectable gratuity presets (`0%`, `15%`, `18%`, `20%`), tactile `.rg-keypad-pop` detents, and `.rg-receipt-rise` approved receipt generation.
8. **Transparent Hardware & Rate Matrix (`HardwareBundleGrid.tsx`)**: Pair one-time purchase vs. 24-month financing toggles with card-present fee transparency (`2.5% + 10¢` / `2.6% + 10¢`), featured 2px cobalt-bordered bundle cards, and clear selection confirmation state.
9. **Global `⌘K` Merchant Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and header search buttons to `<CommandPalette />` with wrap keyboard navigation (`ArrowUp`/`ArrowDown`), `Enter` activation, and nested `Escape` (first press clears active query via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `keypad-detent-pop`, `receipt-slide-up`, `serif-hero-fade`, `pill-cta-lift`, and `drawer-crisp-open` (plus `.rg-status-dot` / `.rg-skeleton` pulses) via compositor-only `@keyframes` in `tokens.css`. Pause repeating animations offscreen via `[data-offscreen="true"]`, guarantee No-JS visibility (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Import icons exclusively from `@phosphor-icons/react` (`Storefront`, `CashRegister`, `CreditCard`, `ContactlessPayment`, `Receipt`, `DeviceTablet`, `Printer`, `Barcode`, `Tag`, `ShieldCheck`, `WifiHigh`, `Clock`, `CheckCircle`, `XCircle`). Never embed external stock placeholder URLs or cartoon hardware clipart SVGs.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, keep mobile drawers closed by default with `Escape` focus restoration, format all totals with `.toLocaleString("en-US")`, and verify `0px` horizontal overflow across `390px`, `768px`, and `1440px`.

---

## 4. Blueprint Recipes

- **Flagship Countertop POS Terminal**: Mount `<PosCommerceShell />` for `Northstar Roasters (REG-02)` with 4-up `<RegisterMetricCard />` KPIs (`Gross Sales $1,846.40`, `Tickets 42`, `Average Order $43.96`, `Tips Collected $248.10`) alongside `<Sparkline series={1} />`, full `<RegisterKeypadPanel />`, and global `<CommandPalette />`.
- **Omni-Commerce Storefront & Hardware Catalog**: Lead with a high-contrast `Cormorant Garamond` headline paired with a live interactive Countertop POS Register Workbench Hero Card, followed by `<HardwareBundleGrid />` with one-time/24-month financing toggle, FAQ accordion rows separated by `1px` hairlines, and a `#0d0d0f` obsidian newsletter + footer anchor.
- **Daily Sales Ledger & Shift Closeout**: Combine searchable transaction rows with custom keyboard payment-method filters (`All`, `Tap to Pay`, `EMV Chip`, `Cash`, `Refunded`), slide-over digital receipt drawers (`.rg-drawer-open`), and live tax/SKU preferences synced from Settings.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in JSX/TSX**: Never embed `#ffffff`, `#f5f5f5`, `#121212`, `#005ad9`, `bg-slate-900`, or `bg-zinc-950` inside reusable component code; bind strictly to semantic CSS variables.
- **BANNED — Multi-Accent Clutter or Tinted Featured Pricing Cards**: Never introduce competing primary button hues or color-flooded pricing backgrounds; featured tiers stay on white with a crisp `2px` cobalt border.
- **BANNED — Editorial Serif Below 36px**: Never apply `Cormorant Garamond` to small badges, buttons, table cells, or dense body copy where fine hairlines lose clarity.
- **BANNED — Cartoon Clipart Hardware SVGs or Vibecode Gradients**: Never draw flat cartoon readers/buildings with primitive `<svg>` polygons, and never use `from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
- **BANNED — Proportional Shifting Currency & Third-Party Trademarks**: Every dollar figure, fee percentage, SKU, and receipt total MUST use `.rg-mono` (`tabular-nums`). Never reference third-party commerce/payment brand names or external stock placeholder URLs; use neutral original merchants (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw countertop card readers, retail interiors, buildings, garments, or food items using flat `<svg>` polygons or outline clipart. Physical subjects use verified bespoke local `.webp` studio media (`fetchPriority="high"`, locked aspect ratio for `CLS === 0`, contrast-safe scrims) or clean interactive software workbenches.
- **High-Craft Countertop Workbench Hero Card**: Build the Hero centerpiece as an interactive Countertop POS Register Workbench Card with crisp hairline framing (`inset 0 1px 0` specular highlight on dark surfaces, crisp `1px` border on light surfaces), live quick-tap item/checkout controls, labeled hourly sales sparkline with opaque SVG label pills (`rx="4"`) preventing any text-on-line collision, and `font-variant-numeric: tabular-nums`.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

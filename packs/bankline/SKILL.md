---
name: uikit-bankline
version: "2.2.0"
description: Implements high-trust institutional consumer banking portals, checking/savings balance decks, instant transfer forms, APY yield calculators, statement ledgers, account tier comparisons, regulatory disclosure bands, and banking command palettes using the Bankline — Consumer Bank design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "bankline"
  version: "2.2.0"
  category: "fintech-banking"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/bankline-hero.webp"
---

# uikit-bankline — Master Execution Protocol (v2.2.0)

You are building commercial consumer retail banking, checking/savings management, and household financial portals with the **Bankline — Consumer Bank** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application needs additional enterprise form primitives while preserving Bankline's two-color institutional banking grammar.

**INSTITUTIONAL CONSUMER BANKING EXECUTION MANDATE:**
Never style this pack as a generic neon SaaS dashboard. Ground every default Light screen on pure white (`#ffffff`) and ice-slate tiles (`#f3f6fa`), separate actions strictly by commercial consequence — **Trust Blue** (`#0b5ed7` with `#ffffff` ink at `5.84:1 AA`) for navigation, sign-in, transfers, persona tabs, and full-bleed institutional bands, and **Account-Opening Forest Green** (`#0f7b4c` with `#ffffff` ink at `5.31:1 AA`) exclusively for "Open an account" / deposit-commit CTAs — set every prose and display register in a single `Inter` family (spanning airy `300` display to `600`/`700` product headings) paired with `JetBrains Mono` (`tabular-nums`) for all currency balances and routing figures, enforce modest `4px–8px` corner radii (`0.375rem` signature cards, `0px` full-bleed bands and disclosure rules), wire all 5 registered motion primitives, and guarantee crisp Dark mode (`#0b111c` / `#131c2e` / `#f1f5f9` / `#60a5fa` / `#34d399`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Retail Banking Landing & Product Grid** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/AccountBalancesDeck.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Consumer Banking Portal Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/BankingPortalShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Checking, Savings & Card Balance Deck** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2, §10), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/AccountBalancesDeck.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Instant Domestic Transfer & Bill Pay** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §9–§10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/QuickTransferFormCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Banking Action Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/BankingPortalShell.tsx` |
| **Settings, Privacy Masking & Auth** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §8–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/BankingPortalShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Statement Ledgers & Spend Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3–§4), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/AccountBalancesDeck.tsx` |
| **Account Disclosures, Rates & Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check bankline --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add bankline --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/bankline.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `bankline`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["300", "400", "500", "600", "700"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.bk-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-bankline.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Light default (`:root, [data-theme="light"], .light`) and Dark companion (`[data-theme="dark"], .dark`) bridges, `.bk-card`, `.bk-card-featured`, `.bk-hero-band`, `.bk-btn-primary`, `.bk-btn-open`, `.bk-input-underline`, all 6 compositor keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `BankingPortalShell.tsx`, `AccountBalancesDeck.tsx`, `QuickTransferFormCard.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-bankline/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-bankline` MUST satisfy all 12 rules on the first pass:

1. **Institutional White Default + Midnight Dark Parity**: Ground Light mode on `#ffffff` (`var(--background)`), set account rails and statement groups on `#f3f6fa` (`var(--surface)`), and frame white cards with `1px solid #d0dbe8` hairlines. Switching to `[data-theme="dark"]` / `.dark` shifts cleanly to `#0b111c` canvas, `#131c2e` surfaces, `#f1f5f9` ink, `#60a5fa` trust blue (with `#0b111c` ink `7.43:1 AAA`), and `#34d399` open-account emerald (with `#0b111c` ink `9.83:1 AAA`).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write `#ffffff`, `#0b5ed7`, `#0f7b4c`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every surface, border, ink, status wash, and chart series strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--bk-*-wash)`).
3. **Strict Two-Color Banking Action Grammar**: Use **Trust Blue** (`.bk-btn-primary`, `var(--primary)`) for navigation, sign-in, transfers, and full-bleed hero/callout bands. Reserve **Account-Opening Forest Green** (`.bk-btn-open`, `var(--highlight)`) strictly for legally consequential account-opening or deposit commitment CTAs (`Open an account`, `Apply for savings`, `Commit deposit`). Never mix green onto routine navigation links.
4. **Single-Family `Inter` Weight Hierarchy + `JetBrains Mono` Tabular Balances**: Carry visual hierarchy through `Inter` weight (`300` airy hero display, `400` prose, `600` buttons/product titles, `700` compact callouts and uppercase eyebrows) rather than decorative serifs. Format EVERY balance (`$18,420.50`), APY (`4.35%`), routing code, account mask (`•••• 4812`), and transfer receipt ID in `.bk-mono` (`JetBrains Mono` + `tabular-nums`) with `.toLocaleString("en-US")`.
5. **Modest `4px–8px` Radius Discipline (`0.375rem` Signature)**: Keep account cards at `6px` (`var(--radius)`), open-green and outline buttons at `4px` (`var(--radius-xs)`), primary trust-blue buttons at `5px` (`var(--radius-sm)`), modals at `8px` (`var(--radius-lg)`), and full-bleed hero bands, persona tabs, underline inputs, and disclosure rules at `0px`. Never apply `rounded-2xl` or `rounded-3xl`.
6. **Full-Bleed Trust-Blue Rhythm (Zero Decorative Gradients)**: Create page rhythm with crisp alternating white canvas and flat full-bleed trust-blue bands (`.bk-hero-band`) rather than mesh blurs or neon gradients. Cards rely on crisp `1px` hairlines and a single restrained drop shadow (`var(--bk-shadow-card)`).
7. **Interactive Account Balance Deck & APY Yield Calculator (`AccountBalancesDeck.tsx`)**: Render checking, high-yield savings, and rewards card tiles with live account masking (`•••• 4812` vs full suffix), real-time APY interest projection, and 5-series `<Sparkline />` cashflow curves.
8. **Validated Domestic Transfer Card (`QuickTransferFormCard.tsx`)**: Provide real source account selection, verified recipient list, underline-styled amount input with insufficient-funds and daily-limit validation, instant live balance recalculation, and `.bk-transfer-pop` confirmation receipt with reference number.
9. **Global `⌘K` Banking Command Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to `<CommandPalette />` for rapid jumps to accounts, transfers, statements, card locks, and disclosures, with wrap-around arrow navigation and nested `Escape` (clears query first via `stopPropagation()`, closes and restores focus second).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `balance-count-settle`, `card-hover-elevate`, `transfer-confirm-pop`, `tab-bar-glide`, and `alert-slide-in` (plus `.bk-skeleton` shimmer) via compositor-only `@keyframes`. Pause repeating animations offscreen via `[data-offscreen="true"]`, keep content visible without JS (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
11. **Regulator-Conscious Disclosures & Verified `@phosphor-icons/react` Iconography**: Treat `.bk-disclosure` legal blocks, deposit protection badges (`Member Deposit Protection · Equal Housing Lender`), and fee tables as authentic banking surfaces. Import icons exclusively from `@phosphor-icons/react` (`Bank`, `CreditCard`, `PiggyBank`, `ArrowsLeftRight`, `ShieldCheck`, `LockSimple`, `Receipt`, `Eye`, `EyeSlash`, `CheckCircle`, `WarningCircle`).
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship complete Loading/Empty/Error/Toast states, default mobile sidebars closed with focus restoration, and guarantee `0px` horizontal overflow at `390×844` and `1440×900`.

---

## 4. Blueprint Recipes

- **Consumer Banking Dashboard**: Mount `<BankingPortalShell />` with persona tabs (`Personal | Business | Wealth`), 3-card `<AccountBalancesDeck />` (`Total Checking •••• 4812`, `Premier Savings •••• 9104`, `Sapphire Reserve Card •••• 3319` -> wait, use neutral `Platinum Rewards Card •••• 3319`), interactive `<QuickTransferFormCard />`, recent statement ledger, and `<CommandPalette />`.
- **Retail Product Comparison & APY Landing**: Open with a full-bleed `.bk-hero-band` carrying airy `Inter 300` display copy, an account-opening green CTA (`.bk-btn-open`), and an interactive Balance & APY Estimator Hero Card framed with specular hairlines, followed by 3-column checking/savings product cards and a ruled `.bk-disclosure` footer.
- **Statements & Spend Analytics Ledger**: Pair searchable transaction rows with an accessible account filter dropdown, category spend bars (`Housing`, `Groceries`, `Utilities`, `Transit`, `Savings`), `<Sparkline />` 12-month net flow, and a slide-over receipt inspector drawer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in JSX/TSX**: Never embed `#0b5ed7`, `#0f7b4c`, `#ffffff`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` inside reusable component files; bind strictly to CSS variables.
- **BANNED — Flattening the Two-Color Action Grammar**: Never use `.bk-btn-open` green for routine navigation or "Learn more" links, and never turn account-opening CTAs into neon gradients.
- **BANNED — Puffy Card Radii or Multi-Layer Neon Shadows**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`. Bankline's restraint lives in `4px–8px` corners and flat single-layer drop shadows.
- **BANNED — Vibecode Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, `from-fuchsia-500`, or `to-pink-500` — enforced by `lint.json`.
- **BANNED — Unformatted or Shifting Currency Figures**: Never render raw `$18420.5` or proportional numerals in ledgers; always format via `.toLocaleString("en-US", { minimumFractionDigits: 2 })` inside `.bk-mono`.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty placeholder boxes, or real bank/fintech brand names anywhere in copy, schemas, or templates. Use neutral original entities (`Bankline`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Clearwater`, `Alder`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw bank buildings, coins, physical credit cards with cartoon art, houses, or people using flat `<svg>` polygons or outline clipart. Real-world photography MUST use verified local `.webp` studio assets (`fetchPriority="high"`, locked `aspect-ratio` for `CLS === 0`, contrast-safe scrims).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering balance decks, APY yield curves, or cashflow charts inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.12)` on dark cards or crisp `1px` layered hairline borders on light cards), labeled coordinate grids/axes, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with curve lines or neighboring text. Never leave the right half of a Hero empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

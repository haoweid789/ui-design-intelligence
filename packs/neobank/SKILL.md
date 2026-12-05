---
name: uikit-neobank
version: "2.2.0"
description: Implements sleek dark digital banking cockpits, brushed metallic card showcases, multi-currency FX conversion desks, instant card freeze controls, cross-border transfer ledgers, metal tier subscription grids, and global command palettes using the Neobank — Metal Banking design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "neobank"
  version: "2.2.0"
  category: "fintech-neobank"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/neobank-hero.webp"
---

# uikit-neobank — Master Execution Protocol (v2.2.0)

You are building commercial multi-currency digital banking, brushed metal card management, and cross-border FX treasury interfaces with the **Neobank — Metal Banking** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or layout primitives while preserving Neobank's midnight-slate identity.

**METAL BANKING EXECUTION MANDATE:**
Never treat this pack as a generic dark admin dashboard. Ground every default Dark screen on midnight slate (`#0b0d12`), elevate wallet tiles and FX workbenches on frosted slate (`#151923`) framed by `1px` structural hairlines (`#23293a`) and specular top-edge highlights (`inset 0 1px 0 rgba(255,255,255,0.14)` on hero cards), set editorial display headlines in tightly tracked `Plus Jakarta Sans` (`-0.035em` display tracking), reserve royal cobalt (`#2563eb` with `#ffffff` ink at `5.17:1 AA`) or inverted high-contrast white pills (`#f5f7fb` with `#0b0d12` ink at `18.12:1 AAA`) for one primary pill CTA per section, highlight yield APY and settled transfers with emerald (`#10b981` at `8.18:1 AAA`), enforce `0.75rem` (`12px`) tile geometry with sharp `9999px` full-pill action buttons, wire all 5 registered motion primitives, and guarantee Gallery-White Light mode (`#f5f7fa` / `#ffffff` / `#0e1118` / `#1d4ed8`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Neobank Product Landing & Metal Plans** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/MetalCardShowcase.tsx`, `templates/FxRateConverterCard.tsx`, `templates/StatusBadge.tsx` |
| **Digital Banking Cockpit Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/NeobankAppShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Multi-Currency FX Desk & Vaults** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/FxRateConverterCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Brushed Metal Card & Freeze Controls** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§3, §9), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/MetalCardShowcase.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Global `⌘K` Banking Command Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/NeobankAppShell.tsx` |
| **Settings, Limits, Auth & Transfers** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/NeobankAppShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Treasury API Docs & Webhooks** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/FxRateConverterCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **FX Spread & Yield Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` (`BalanceMetricCard`) |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check neobank --dir .` and verify Dark + Light parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add neobank --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/neobank.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `neobank`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700", "800"]`, variable `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.nb-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-neobank.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Dark default (`:root, [data-theme="dark"], .dark`) and Light companion (`[data-theme="light"], .light`) bridges, `.nb-stage`, `.nb-panel`, `.nb-panel-featured`, `.nb-metal-card`, `.nb-btn-primary`, `.nb-btn-contrast`, all 6 compositor keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `NeobankAppShell.tsx`, `FxRateConverterCard.tsx`, `MetalCardShowcase.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-neobank/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-neobank` MUST satisfy all 12 rules on the first pass:

1. **Midnight-Slate Default + Gallery-White Light Parity**: Ground Dark mode on `#0b0d12` (`var(--background)`), recess sidebar rails and code/receipt decks to `#07090d` (`var(--app-bg)`), and elevate interactive banking tiles to `#151923` (`var(--surface)` / `var(--card)`). Switching to `[data-theme="light"]` / `.light` shifts cleanly to `#f5f7fa` canvas, `#ffffff` pure white surfaces, `#0e1118` obsidian ink, and `#1d4ed8` primary cobalt with zero contrast breaks.
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write `#0b0d12`, `#151923`, `#2563eb`, `#10b981`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every surface, hairline border, text fill, and wash strictly to semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--nb-*-wash)`).
3. **Disciplined Cobalt & High-Contrast Pill Action Hierarchy**: Every interactive CTA button uses sharp full-pill geometry (`9999px`). Spend filled royal cobalt (`--primary`: `#2563eb` dark with `#ffffff` ink `5.17:1 AA`; `#1d4ed8` light with `#ffffff` ink `6.70:1 AA+`) or inverted contrast white pill (`.nb-btn-contrast`) on ONE primary action per band or toolbar (`Convert Now`, `Order Metal Card`, `Send Transfer`). Pair secondary actions with `1.5px` pill outlines (`.nb-btn-outline`).
4. **Tightly Tracked `Plus Jakarta Sans` Display + `JetBrains Mono` Tabular Balances**: Style hero display headings in `Plus Jakarta Sans` `700`/`800` (`clamp(38px, 5vw, 72px)`, `-0.035em` tracking, `1.04` line-height), body copy at `15px–16px / 1.5`, and EVERY currency balance (`$48,920.40`), FX mid-market quote (`1 USD = 0.9184 EUR`), card last-4 (`•••• 8419`), IBAN, spread bps, and fee in `.nb-mono` (`JetBrains Mono` + `tabular-nums`) formatted with `.toLocaleString("en-US")`.
5. **Disciplined `0.75rem` (`12px`) Card Geometry + Full-Pill Action Controls**: Keep banking panels, inputs, and list sheets at `0.75rem` (`var(--radius)`), raised workbenches at `1rem` (`var(--radius-lg)`), physical metal card frames at `1.25rem` (`var(--radius-card)`), and every button/tab/status chip at `9999px` (`var(--radius-pill)`). Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl` utility classes.
6. **Interactive Brushed-Metal Card & Freeze Controls (`MetalCardShowcase.tsx`)**: Render a tactile `1.586:1` aspect brushed-metal card with specular top-edge lighting, finish switching (Obsidian Titanium, Brushed Slate, Warm Bronze), animated offscreen-paused sheen sweep (`.nb-metal-sheen`), instant `Freeze Card` lock switch toggling active/frozen state + translucent lock scrim, contactless/online spend switches, and privacy-masked PAN reveal.
7. **Live Multi-Currency FX Converter (`FxRateConverterCard.tsx`)**: Provide instant real-time conversion across `USD`, `EUR`, `GBP`, and `JPY`, one-click currency swap, live `.nb-fx-tick` rate refresh feedback, optional interbank spread breakdown (governed by Settings), balance validation, and live conversion confirmation updating target balances.
8. **Yield Emerald & Semantic Transfer Statuses (`StatusBadge.tsx`)**: Surface account settlement states (`settled`, `active`, `converting`, `frozen`, `pending`, `declined`) via `<StatusBadge />` and `<BalanceMetricCard />` pairing emerald (`#10b981` dark / `#047857` light) for yields and settlements, amber (`#f59e0b`) for frozen cards or weekend FX windows, and rose (`#fb7185`) for declined authorizations.
9. **Global `⌘K` Banking Command Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and header triggers to `<CommandPalette />` with `ArrowUp`/`ArrowDown` wrap navigation, `Enter` activation, and nested `Escape` (first press clears active query via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `metal-card-shimmer`, `fx-rate-tick`, `pill-press-spring`, `sheet-rise-smooth`, and `badge-glow-settle` (plus `.nb-skeleton` / `.nb-live-dot` pulses) via compositor-only `@keyframes` in `tokens.css`. Pause repeating animations offscreen via `[data-offscreen="true"]`, guarantee No-JS visibility (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively across navigation, wallets, cards, security locks, and FX tools (`CreditCard`, `Wallet`, `Vault`, `ArrowsLeftRight`, `Lock`, `LockOpen`, `ShieldCheck`, `Globe`, `TrendUp`, `CheckCircle`, `Warning`, `Copy`, `Key`). Never insert external stock placeholder URLs or bare empty media blocks.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship styled Loading/Empty/Error/Toast states, default mobile sidebars closed with dialog focus restoration, and verify `0px` horizontal overflow at `390×844` and `1440×900`.

---

## 4. Blueprint Recipes

- **Metal Banking Cockpit**: Mount `<NeobankAppShell />` anchored on `#0b0d12` midnight slate with consolidated home-currency liquidity header, 4-up `<BalanceMetricCard />` strip (`Total Liquidity $128,490.50`, `USD Vault $64,200.00`, `EUR Vault €38,450.00`, `Savings Yield 4.75% APY`) paired with `<Sparkline series={1..4} />`, interactive `<MetalCardShowcase />` + `<FxRateConverterCard />`, and global `<CommandPalette />`.
- **Two-Mode Marketing & Subscription Landing**: Open on a `#0b0d12` dark storytelling hero with inverted white pill CTA and interactive brushed-metal card + live FX converter hero workbench, alternate to clean `#f5f7fa` light-band security & fee comparison rows, return to dark `#0b0d12` for the 4-tier Metal subscription grid (with `#2563eb` cobalt featured Metal card), and close on a midnight-slate regulatory footer.
- **Cross-Border Treasury Ledger**: Pair searchable transfer rows with custom keyboard currency Select (`USD`, `EUR`, `GBP`, `JPY`), rail badges (`SEPA Instant`, `SWIFT gpi`, `Faster Rails`), and a slide-over settlement trace drawer with copyable tracking IDs.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Literals in JSX/TSX**: Never embed `#0b0d12`, `#151923`, `#2563eb`, `#10b981`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` directly in reusable component files; use semantic CSS variables for Dark ↔ Light parity.
- **BANNED — Puffy Cards or Generic Neon Gradients**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, `from-indigo-500`, `from-purple-500`, `via-purple-500`, `from-fuchsia-500`, or `to-pink-500` — enforced by `lint.json`.
- **BANNED — Unformatted or Shifting Financial Numerals**: Never render `$128490.5` without `.toLocaleString("en-US")` or proportional shifting digits. Every currency amount, FX rate, spread bps, and fee MUST use `.nb-mono` (`tabular-nums`).
- **BANNED — Low-Contrast Text on Emerald/Cobalt Fills**: Never put light text on `#10b981` emerald fills (always use `#051c13` dark ink for `7.86:1 AAA`) and use `#2563eb` (not lighter sky blues) for white-text cobalt CTA pills (`5.17:1 AA`).
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, empty media boxes, or third-party bank/card brand names anywhere in copy, schemas, or templates. Use neutral original entities (`Neobank`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering brushed-metal card stages, FX rate charts, liquidity graphs, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

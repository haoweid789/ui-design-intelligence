---
name: uikit-vault
description: Implements institutional crypto exchanges, spot and perpetual trading terminals, orderbook depth panels, custody dashboards, liquidity desks, command switchers, fee tier matrices, and auth/settings workflows using the Vault — Crypto Exchange design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "vault"
  version: "2.2.0"
  category: "crypto-trading"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/vault-hero.webp"
---

# uikit-vault — Master Execution Protocol (v2.2.0)

You are building production UI with the **Vault — Crypto Exchange** UI Skill Pack (`tokens/` + `templates/` + architectural and governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**TRADING-FLOOR EXECUTION MANDATE:**
Never soften this system into bubbly consumer crypto cards or neon rainbow gradients. Construct a high-density institutional trading terminal anchored on `#0b0e11` slate-black canvas and `#161a1e` module panes partitioned by crisp `1px solid #2b3139` hairlines and `0.25rem` (`4px`) corners, set bright `#eaecef` primary ink and `#848e9c` muted metadata with `JetBrains Mono` + `tabular-nums` across every tick, spread, size, and custody balance, ration `#f0b90b` bullion-gold (`#c99400` in light mode) exclusively to primary CTAs and focal highlights ALWAYS paired with `#0b0e11` dark ink (`10.74:1` AAA dark / `7.11:1` AAA light — NEVER white ink on gold), restrict `#0ecb81` bid-green and `#f6465d` ask-red strictly to price direction, orderbook depth bars, and explicit Buy/Sell execution controls, and ship all 5 compositor-only motion profiles (`depth-bar-scale`, `price-tick-flash`, `order-fill-toast`, `book-row-snap`, `ticket-tab-shift`) with full Dark & Light mode parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always read `DESIGN.md` and `tokens.css` first, then load the companion specification files and templates matching the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Exchange Marketing Landing & Reserves** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/OrderBookDepthPanel.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Spot & Perpetual Trading Terminal** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ExchangeTerminalShell.tsx`, `templates/OrderBookDepthPanel.tsx`, `templates/SpotTradeTicket.tsx`, `templates/CommandPalette.tsx` |
| **Liquidity Depth & Market Watchlist** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `DATA_VIZ.md`, `CONTENT.md`, `tokens.css` | `templates/OrderBookDepthPanel.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Zero-Latency Order Ticket & Execution** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §9), `MOTION.md`, `tokens.css` | `templates/SpotTradeTicket.tsx`, `templates/StatusBadge.tsx`, `templates/ExchangeTerminalShell.tsx` |
| **Custody Vaults & Proof-of-Reserves** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§2–§4, §10), `tokens.css` | `templates/ExchangeTerminalShell.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Fee Tiers, API Docs, Auth & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§11), `ACCESSIBILITY.md`, `tokens.css` | `templates/ExchangeTerminalShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Design-Token & Pipeline Sync** | `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All semantic CSS custom properties (`var(--background)`..`var(--chart-5)`) |
| **Final Pre-Flight Verification** | `CHECKLIST.md`, `ACCESSIBILITY.md`, `EVALS.md`, `lint.json` | All 7 templates verified against zero errors |

---

## 2. Bootstrap Procedure (Step 0)

1. **Install Pack Assets**:
   - CLI: `npx uikits-md@latest add vault --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/vault.json`
   - Peer dependencies: `npm install @phosphor-icons/react` (with `react`, `react-dom`).
2. **Load Fonts in Root Layout**:
   - Load `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`).
   - Apply `.vt-root` on `<body>` using `bg-[var(--background)] text-[var(--foreground)]`.
3. **Import Stylesheets**:
   - Import `tokens.css` and `tokens/tailwind.css` directly after `@import "tailwindcss";` in your root stylesheet so Dark default (`:root, [data-theme="dark"], .dark`), Light transactional mode (`[data-theme="light"], .light`), `.vt-*` module primitives, keyframes, reduced-motion overrides, and `forced-colors` rules activate globally.
4. **Install Starter Templates**:
   - Copy all 7 templates into `src/components/uikit-vault/`: `ExchangeTerminalShell.tsx`, `OrderBookDepthPanel.tsx`, `SpotTradeTicket.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.

---

## 3. First-Pass Mandatory Execution Rules (12 Concrete Contracts)

Every interface authored with `uikit-vault` MUST satisfy all 12 contracts on the first pass:

1. **Bullion Gold AAA Dark-Ink Lock**: Always pair `var(--primary)` (`#f0b90b` dark / `#c99400` light) backgrounds with `var(--primary-foreground)` (`#0b0e11` — `10.74:1` AAA dark / `7.11:1` AAA light). Never render white or light-gray text over bullion gold, and use `var(--vt-gold-ink)` (`#f0b90b` dark / `#8a6400` light, `5.38:1` AA) for gold links and inline labels on light surfaces.
2. **Strict Trading-Direction Semantics**: Restrict `var(--vt-bid)` (`#0ecb81` dark / `#057a4b` light) and `var(--vt-ask)` (`#f6465d` dark / `#c92a42` light) exclusively to Buy/Long actions, Sell/Short actions, price deltas, PnL figures, and orderbook depth washes (`var(--vt-bid-wash)` / `var(--vt-ask-wash)`). Never paint entire marketing cards or generic neutral actions in bid green or ask red.
3. **Trading-Floor Slate Depth via Color Steps (Zero Heavy Shadows)**: Separate terminal modules using stepped slate tones (`#0b0e11` canvas -> `#161a1e` module -> `#1e2329` elevated well -> `#2b3139` hairline) rather than blurry drop shadows (`shadow-2xl`) or glassmorphism backdrops. Reserve `var(--vt-shadow-overlay)` strictly for command switchers, dialogs, and order confirmation overlays.
4. **Crisp `0.25rem` (`4px`) Terminal Geometry**: Keep modules, inputs, tabs, and action buttons locked to `var(--radius)` (`0.25rem` / `4px`) and modal overlays to `var(--radius-md)` (`0.375rem` / `6px`). Never use oversized `rounded-xl`, `rounded-2xl`, or `rounded-3xl` containers that erode trading-desk precision.
5. **100% CSS-Variable Dual-Mode Parity**: Never hardcode `#hex` values in JSX `className` or `style` props. Consume `var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--border)`, and `var(--vt-*)` variables so Dark trading surfaces (`#0b0e11` / `#161a1e`) and Light transactional custody screens (`#fafafa` / `#ffffff`) switch cleanly with zero washed-out elements.
6. **Mandatory `JetBrains Mono` + `tabular-nums` Everywhere**: Apply `.vt-tabular` (`font-mono tabular-nums`) and right-alignment to every bid/ask price, spread, 24h change, lot quantity, funding rate, basis point fee, custody balance, and order ID so live tick updates never cause horizontal column jitter.
7. **Bidirectional Orderbook-to-Ticket Linkage**: Clicking any price row in `<OrderBookDepthPanel />` MUST populate the limit price field in `<SpotTradeTicket />`, trigger a subtle tick highlight, and recalculate estimated order notional and maker/taker fee immediately.
8. **Zero-Latency Ticket Controls & Execution Receipt**: Support `Buy` / `Sell` side toggle, `Limit` / `Market` / `Stop-Limit` order-type tabs (with `.vt-tab-shift`), `25% / 50% / 75% / 100%` allocation presets, client-side validation, and an accessible `aria-live="polite"` execution fill toast (`.vt-fill-toast`) upon submission.
9. **Compositor-Only Motion & Offscreen Pause**: Implement all 5 signature profiles (`depth-bar-scale`, `price-tick-flash`, `order-fill-toast`, `book-row-snap`, `ticket-tab-shift`) exclusively via `transform` and `opacity`. Pause ambient beacons via `[data-offscreen="true"]`, keep content visible without JS via `html.js-ready .vt-reveal`, and neutralize all motion under `@media (prefers-reduced-motion: reduce)`.
10. **Colorblind-Safe Directional Encoding**: Never rely on green/red hue alone. Always pair positive/negative market moves and status badges with directional icons (`TrendUp` / `TrendDown` / `CheckCircle` / `Warning`), explicit signs (`+` / `-`), and textual labels (`BID`, `ASK`, `FILLED`, `PARTIAL`).
11. **Verified `@phosphor-icons/react` & Brand-Safe Institutional Entities**: Import icons solely from `@phosphor-icons/react` (`weight="regular"` default, `weight="fill"` for active indicators). Use neutral original entities (`Northstar Prime`, `Kestrel Custody`, `Vesper Liquidity`, `Arbor Clearing`, `Helios Markets`, `Cinder Labs`) and RFC 2606 domains (`example.com`).
12. **Keyboard Mastery, Skip Link & Complete States**: Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, support `⌘K` / `Ctrl+K` pair switching with `ArrowUp`/`ArrowDown`/`Enter`, ensure nested `Escape` closes only the topmost overlay, and ship styled Loading, Empty, Disconnected/Error (`var(--destructive)`), and Execution Toast states.

---

## 4. Blueprint Recipes (Quick Reference)

- **Institutional Spot Terminal**: `<ExchangeTerminalShell />` top ticker bar (pair selector, mark price, 24h delta, funding countdown, `⌘K` switcher, Light/Dark toggle) -> 12-column dense `4px`-gap grid housing price-action chart module + `<OrderBookDepthPanel />` + `<SpotTradeTicket />` + open orders blotter.
- **Custody & Proof-of-Reserves Dashboard**: Clean Light (`data-theme="light"`) or Dark mode 4-up KPI strip (`Net Equity`, `Cold Vault Allocation`, `24h Realized PnL`, `Reserve Ratio 104.2%`) with `<Sparkline />` + Merkle attestation table with `<StatusBadge />`.
- **Exchange Marketing Landing**: Dark `#0b0e11` slate hero (`56px` weight-700 tight headline, bullion-gold primary CTA + subtle slate secondary button) flanked by a live interactive `<OrderBookDepthPanel />`, followed by a 5-column live markets board, tiered maker/taker fee matrix, and high-contrast closing footer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: White text (`#ffffff`) on `#f0b90b` or `#c99400` bullion-gold backgrounds — ALWAYS pair with `#0b0e11` (`var(--primary-foreground)`).
- **BANNED**: Raw `#f0b90b` yellow text rendered on light `#ffffff` or `#fafafa` canvases (fails WCAG contrast). Use `var(--vt-gold-ink)` (`#8a6400`, `5.38:1` AA) in light mode.
- **BANNED**: Oversized `rounded-xl`, `rounded-2xl`, or `rounded-3xl` panels, heavy `shadow-2xl` blurs, `blur-3xl` glow orbs, or generic indigo/purple/pink rainbow gradients (`from-indigo-500`, `from-purple-500`, `from-violet-600`, `from-fuchsia-500`).
- **BANNED**: Pure `#000000` (`bg-black`, `text-black`) canvases or hardcoded `#hex` color strings in TSX components.
- **BANNED**: Proportional jumping numerals in orderbooks, price tickers, spreads, balances, or fee tables.
- **BANNED**: External placeholder image URLs, empty gray image placeholders, or any third-party exchange/brand names, trademarks, or external design-audit attribution links.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

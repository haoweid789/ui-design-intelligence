---
name: uikit-tally
description: Implements monochrome corporate spend management portals, virtual card issuance consoles, treasury yield dashboards, expense policy ledgers, command palettes, pricing matrices, and auth/settings workflows using the Tally — Corporate Spend design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "tally"
  version: "2.2.0"
  category: "fintech-spend"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/tally-hero.webp"
---

# uikit-tally — Master Execution Protocol (v2.2.0)

You are building production UI with the **Tally — Corporate Spend** UI Skill Pack (`tokens/` + `templates/` + architectural and governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**CORPORATE SPEND EXECUTION MANDATE:**
Never dilute this system into generic multi-color SaaS chrome. Build a quiet, near-monochrome ledger interface on `#ffffff` canvas and `#f4f2f0` warm stone surfaces divided by razor-clean `#dfdddb` hairlines, set headlines in calm regular-weight (`400`) two-tone typography (`var(--foreground)` lead clause + `var(--muted-foreground)` continuation), ration signature `#d9f018` acid-lime (`#e4f222` dark) strictly to primary actions and featured borders ALWAYS paired with `#0c0a08` dark ink (`15.46:1` AAA light / `16.02:1` AAA dark — NEVER white text on lime), pair secondary actions in `#1a1919` charcoal pills with `#ffffff` ink, enforce `JetBrains Mono` + `tabular-nums` across every dollar figure and card digit, and deliver compositor-only motion (`ledger-row-snap`, `policy-bar-fill`, `card-metallic-tilt`, `sheet-crisp-reveal`, `approval-check-pop`) plus full Light & Dark parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always read `DESIGN.md` and `tokens.css` first, then load the companion specification files and templates matching the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Corporate Spend Marketing Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/VirtualCardWidget.tsx`, `templates/SpendPolicyLedger.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Treasury & Spend Workspace Shell** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/TreasuryAppShell.tsx`, `templates/CommandPalette.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Expense Approval Queue & Ledger** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `DATA_VIZ.md`, `CONTENT.md`, `tokens.css` | `templates/SpendPolicyLedger.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Virtual Cards & Spend Controls** | `DESIGN.md`, `APP_PATTERNS.md` (§4, §9), `MOTION.md`, `tokens.css` | `templates/VirtualCardWidget.tsx`, `templates/StatusBadge.tsx`, `templates/TreasuryAppShell.tsx` |
| **Treasury Yield & Cash Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§2–§3), `tokens.css` | `templates/Sparkline.tsx`, `templates/SpendPolicyLedger.tsx`, `templates/TreasuryAppShell.tsx` |
| **Pricing, Auth, Docs & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§11), `ACCESSIBILITY.md`, `tokens.css` | `templates/TreasuryAppShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Design-Token & Pipeline Sync** | `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All semantic CSS custom properties (`var(--background)`..`var(--chart-5)`) |
| **Final Pre-Flight Verification** | `CHECKLIST.md`, `ACCESSIBILITY.md`, `EVALS.md`, `lint.json` | All 7 templates verified against zero errors |

---

## 2. Bootstrap Procedure (Step 0)

1. **Install Pack Assets**:
   - CLI: `npx uikits-md@latest add tally --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/tally.json`
   - Peer dependencies: `npm install @phosphor-icons/react` (with `react`, `react-dom`).
2. **Load Fonts in Root Layout**:
   - Load `Inter` (`weight: ["400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`).
   - Apply `.tl-root` on `<body>` using `bg-[var(--background)] text-[var(--foreground)]`.
3. **Import Stylesheets**:
   - Import `tokens.css` and `tokens/tailwind.css` directly after `@import "tailwindcss";` in your root stylesheet so Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) tokens, `.tl-*` surfaces, keyframes, reduced-motion overrides, and `forced-colors` rules activate globally.
4. **Install Starter Templates**:
   - Copy all 7 templates into `src/components/uikit-tally/`: `TreasuryAppShell.tsx`, `SpendPolicyLedger.tsx`, `VirtualCardWidget.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx`.

---

## 3. First-Pass Mandatory Execution Rules (12 Concrete Contracts)

Every UI built with `uikit-tally` MUST satisfy all 12 rules on the first pass:

1. **Acid-Lime Rationing & AAA Dark Ink Lock**: Use `var(--primary)` (`#d9f018` light / `#e4f222` dark) strictly for ONE primary action per viewport band, active policy fill segments, or a `3px` featured pricing tier border. ALWAYS pair with `var(--primary-foreground)` (`#0c0a08`, `15.46:1` light / `16.02:1` dark AAA). Never render white text or icons over acid-lime, and never use raw acid-lime as body text on white.
2. **Charcoal Secondary Pill Pairing**: Pair every acid-lime primary CTA with a `#1a1919` (`var(--tl-charcoal)`) charcoal pill button (`rounded-full`, `#ffffff` ink, `17.54:1` AAA) or a warm stone `#f4f2f0` (`var(--surface)`) soft button — never two competing acid-lime buttons side by side.
3. **Warm Stone Tonal Elevation (Zero Heavy Shadows)**: Separate panels and feature tiles by placing warm stone `var(--surface)` (`#f4f2f0`) cards with `1px solid var(--border)` (`#dfdddb`) on white `var(--background)` (`#ffffff`) — never heavy drop shadows (`shadow-2xl`). Reserve `var(--tl-shadow-sheet)` strictly for floating dialogs, command palettes, and slide-over detail sheets.
4. **Two-Tone Regular-Weight Display Headlines**: Style hero and section headlines at weight `400` (`font-normal`) with tight display line-height (`1.0` at `64px`, `1.04` at `48px`). Build hierarchy through scale and a two-tone split: primary statement in `var(--foreground)`, supporting continuation in `var(--muted-foreground)` inside the same heading block.
5. **100% CSS-Variable Dual-Mode Discipline**: Never hardcode `#hex` colors inside JSX classNames or inline styles. Consume `var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--secondary)`, `var(--border)`, and status wash variables so Light (`#ffffff` / `#f4f2f0`) and Dark (`#0e0e0d` / `#181816`) themes toggle instantaneously with zero stale overrides.
6. **Mandatory `tabular-nums` Financial Precision**: Apply `font-mono tabular-nums` (`.tl-tabular`) and right-alignment to every monetary amount (`$48,250.00`), treasury APY (`4.85%`), utilization ratio (`74%`), card suffix (`•••• 4821`), transaction ID (`TXN-2026-904`), and timestamp across ledgers, cards, and summaries.
7. **Consistent Geometry Ladder**: Apply `var(--radius-btn)` (`0.375rem` / `6px`) to primary buttons, inputs, and sidebar rows; `var(--radius-md)` (`0.5rem` / `8px`) to hero CTAs and pricing tiers; `var(--radius-card)` (`0.75rem` / `12px`) to stone feature cards, virtual cards, and CTA banners; and `var(--radius-pill)` (`9999px`) to charcoal secondary pills and status tags.
8. **Charcoal Bookend Framing on Marketing Surfaces**: Anchor standalone marketing pages with a `40px` `var(--tl-charcoal)` announcement bar at top and a dark `var(--tl-charcoal)` multi-column footer at bottom, keeping the core workflow canvas clean monochrome white and warm stone.
9. **Live Interactive Spend Controls**: Wire every spend policy filter, approval toggle, virtual card freeze/unfreeze switch, monthly limit slider, and `⌘K` command search to observable state updates (`SpendPolicyLedger.tsx`, `VirtualCardWidget.tsx`, `CommandPalette.tsx`) with accessible `aria-live` feedback.
10. **Compositor-Only Motion & Reduced-Motion Compliance**: Implement all 5 signature motion profiles (`ledger-row-snap`, `policy-bar-fill`, `card-metallic-tilt`, `sheet-crisp-reveal`, `approval-check-pop`) using only `transform` and `opacity`. Pause ambient specular card sheen via `[data-offscreen="true"]`, keep content visible without JS via `html.js-ready .tl-reveal`, and neutralize all transitions under `@media (prefers-reduced-motion: reduce)`.
11. **Verified `@phosphor-icons/react` & Brand-Safe Media**: Use exclusively `@phosphor-icons/react` (`weight="regular"` default, `weight="fill"` for status indicators). Use neutral original entities (`Northstar Labs`, `Kestrel Cloud`, `Vesper Logistics`, `Arbor Bio`, `Helios Freight`, `Cinder Works`) and RFC 2606 domains (`example.com`).
12. **Skip Link, Nested Escape & Full App States**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every page. Ensure nested `Escape` closes only the topmost overlay (`stopPropagation`), restore focus to triggers on dismissal, and ship styled Loading, Empty, Error (`var(--destructive)`), and Toast states for every data table.

---

## 4. Blueprint Recipes (Quick Reference)

- **Hero Split (Landing)**: `64px` weight-400 two-tone headline + inline email-capture container (`12px` radius, `4px` inner padding, `52px` acid-lime CTA) + live `<VirtualCardWidget />` paired with real-time policy enforcement preview.
- **Treasury Workspace**: `<TreasuryAppShell />` sticky header (`⌘K` trigger, entity selector, theme toggle) + 3-card warm-stone KPI strip (`Operating Cash`, `Treasury Yield 4.85%`, `Monthly Card Spend` with `<Sparkline />`) + `<SpendPolicyLedger />` filterable approval table.
- **Featured Pricing Tier**: Keep the featured pricing card on white `var(--card)` with a `3px solid var(--primary)` outline and an acid-lime top tier tab (`#0c0a08` ink) rather than inverting the entire card to neon lime.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: White text (`#ffffff`) or light-gray text on `#d9f018` / `#e4f222` acid-lime backgrounds — ALWAYS use `#0c0a08` (`var(--primary-foreground)`).
- **BANNED**: Acid-lime `#d9f018` used as text color on white `#ffffff` or stone `#f4f2f0` (fails WCAG at `1.28:1`). Use `var(--tl-olive-ink)` (`#596e00`, `5.75:1` AA) for tinted ink or icons on light surfaces.
- **BANNED**: Heavy bold (`700`/`800`/`900`) headlines, decorative serif display mixes, or pure `#000000` (`bg-black`, `text-black`) and generic `bg-zinc-950` dark shells.
- **BANNED**: Oversized `rounded-3xl`, generic rainbow gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-violet-600`, `from-fuchsia-500`), or heavy blurry `shadow-2xl` elevation.
- **BANNED**: Proportional jumping numerals in currency tables, card numbers, or utilization meters.
- **BANNED**: External placeholder image services, empty gray mock-image frames, or any third-party brand names, trademarks, or unattributed external analysis links.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

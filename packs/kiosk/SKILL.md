---
name: uikit-kiosk
description: Implements cohesive editorial storefronts, express checkout flows, merchant order fulfillment queues, command palettes, auth screens, settings consoles, and commerce analytics using the Kiosk — Commerce Platform design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, Obsidian-Teal Dark & Express Checkout Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "kiosk"
  version: "2.2.0"
  category: "ecommerce-platform"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/kiosk-hero.webp"
---

# uikit-kiosk — Master Execution Protocol (v2.2.0)

You are building production commerce interfaces with the **Kiosk — Commerce Platform** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route page skeletons beyond the 7 Kiosk starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose visual inspiration. Apply the obsidian-teal editorial noir (`#02090a` / `#061a1c` / `290.7deg` gradient `#061a1c -> #0d3a2d`), glowing mint `#5fd5b6` and lime `#95bf47` conversion highlights, lightweight `300`-weight tight-tracked hero display headlines (`-1.92px` / `-0.02em`), crisp `#ffffff` / `#008060` Light Express Checkout parity, compositor-only spring/expo motion, accessible keyboard contracts, and verified local media **automatically on the very first pass**. The user must NEVER have to follow up with *"fix dark/light contrast"*, *"wire up checkout math"*, *"add motion"*, *"fix keyboard escape"*, or *"replace placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Editorial Storefront & Express Checkout** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Merchant Console & Order Fulfillment** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/MerchantConsoleShell.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Command Palette & Store Quick Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/MerchantConsoleShell.tsx` |
| **Merchant Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Products, Discounts, Forms & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/MerchantConsoleShell.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/StatusBadge.tsx` |
| **Commerce Telemetry & GMV Analytics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §9), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check kiosk --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before writing feature pages or commerce widgets:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["300", "400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`, attach both font variables to `<html>`, and apply `.kk-root` (`bg-[var(--background)] text-[var(--foreground)] font-sans antialiased`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Dark Obsidian-Teal (`:root`, `[data-theme="dark"]`, `.dark`) and Light Express Checkout (`[data-theme="light"]`, `.light`) variable blocks are loaded intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/MerchantConsoleShell.tsx`, `templates/StorefrontConversionCard.tsx`, `templates/MerchantOrderFulfillment.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-kiosk/` (`npx uikits-md add kiosk --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install peer dependencies: `npm install @phosphor-icons/react` (strictly enforced by `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Always use `@phosphor-icons/react` (`weight="regular"`, `weight="bold"`, or `weight="fill"` for active confirmation indicators). Do **not** mix multiple icon libraries or use raw ASCII glyphs.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or upgrade UI under `uikit-kiosk`, implement all 12 engineering contracts automatically on the first pass:

1. **Obsidian-Teal Editorial & Light Express Checkout Duality**:
   Anchor dark marketing stages and merchant shells on `#02090a` (`--background`), `#010708` (`--app-bg`), `#061a1c` (`--surface`), `#041e18` (`--kk-surface-emerald`), and `--kk-teal-gradient` (`linear-gradient(290.7deg, #061a1c 58.79%, #0d3a2d 100%)`), paired seamlessly with `[data-theme="light"]` / `.light` (`#ffffff`, `#f8f9fa`, `#f4f4f5`, `#008060`) express checkout and customer account parity.
2. **100% Semantic CSS-Variable Binding (Zero Hardcoded Hexes in UI JSX)**:
   Bind every layout container, card, input, button, badge, border, and sparkline strictly to semantic CSS variables (`bg-[var(--background)]`, `bg-[var(--surface)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `border-[var(--border)]`, `bg-[var(--primary)]`, `text-[var(--primary-foreground)]`, `text-[var(--accent)]`, `var(--chart-1)`..`var(--chart-5)`) without redundant `#hex` fallbacks so Dark ↔ Light switching works immediately.
3. **Mint & Emerald WCAG Contrast Discipline**:
   ALWAYS pair dark `#02090a` ink over `#5fd5b6` mint buttons (`11.2:1` AAA) in dark surfaces, and crisp `#ffffff` ink over `#008060` emerald buttons (`4.9:1` AA) in light surfaces. Pair solid dark-mode destructive fills (`#ef4444`) with `#02090a` ink (`5.3:1` AA) and light-mode destructive fills (`#dc2626`) with `#ffffff` ink (`4.8:1` AA).
4. **Lightweight `300`-Weight Display & `tabular-nums` Commerce Telemetry**:
   Render Hero H1 up to `96px` weight `300` (`-1.92px` / `-0.02em` tracking, `103.68px` line-height), Pricing H1 at `64px` weight `330`–`400`, Section H2 at `56px` weight `300`–`330` (`-1.68px` tracking), and EVERY currency amount, order ID (`#KSK-4092`), SKU count, conversion rate (`98.7%`), and latency readout (`310 ms`) in `font-mono tabular-nums`.
5. **Rounded Precision Geometry (`--radius: 0.5rem`)**:
   Follow Kiosk's disciplined rounded hierarchy: `4px` (`--radius-sm`) micro badges/kbd tags, `8px` (`--radius: 0.5rem`) checkout inputs/steppers/controls, `12px` (`--radius-card`) product and conversion cards, `16px` (`--radius-panel`) media trays and modals, and `9999px` (`rounded-full`) pill CTAs and status filter chips. Never use bloated `rounded-2xl` / `rounded-3xl` utility classes blocked by `lint.json`.
6. **Interactive Express Checkout & Conversion Pair (`StorefrontConversionCard.tsx`)**:
   Wire live quantity `-`/`+` steppers, `KIOSK20` (`-20%`) promo code form validation, real-time subtotal/discount/total calculation, and `aria-live="polite"` Express Pay order confirmation (`Order #KSK-4092 Confirmed`), paired side-by-side with the `.kk-teal-card` conversion telemetry panel (`98.7%`, `+15.4%`, `310 ms`).
7. **Batch Merchant Fulfillment Queue (`MerchantOrderFulfillment.tsx`)**:
   Provide interactive `aria-pressed` status pills (`All`, `Unfulfilled`, `Ready`, `Shipped`), labeled per-row selection checkboxes (`aria-label="Select order ..."`), live filtered counts (`aria-live="polite"`), and a working batch `Dispatch Labels` trigger transitioning selected orders to `Shipped`.
8. **Keyboard Command Palette (`⌘K`) & Accessible Drawer Discipline**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with live query filtering and nested `Escape` capture; equip `<MerchantConsoleShell />` with an immediate `<a href="#main-content">` skip link, `aria-current="page"` active tabs, and a mobile `role="dialog" aria-modal="true"` drawer with focus trapping, body scroll lock, and focus restoration on close.
9. **Compositor-Only Spring, Expo & Scroll-Reveal Motion (`MOTION.md`)**:
   Use `cubic-bezier(0.175, 0.885, 0.32, 1.275)` (`--ease-spring`) for pill buttons, `cubic-bezier(0.76, 0, 0.24, 1)` (`--ease-expo`) for drawers and `.kk-reveal` reveals, and `cubic-bezier(0.26, 1, 0.48, 1)` (`--ease-slide`) for CTA arrow micro-slides. Wrap below-the-fold sections in `<ScrollReveal>` (wrapping outer `overflow-x-auto` rails, never individual off-screen right cards), pause offscreen ambient loops via `[data-offscreen="true"]`, and honor `prefers-reduced-motion: reduce` and `@media (scripting: none)`.
10. **Full 4-State Application Parity**:
    Every async merchant view MUST ship with styled **Loading Skeletons** (`.kk-skeleton` matching card/row layout), **Empty States** (icon + `"All orders fulfilled"` / `"No matching orders"` + reset CTA), **Payment/Gateway Error Banners** (`var(--destructive)` border + wash + `Retry` button), and **Toast Notifications** (`role="status"`).
11. **Mandatory Real Media & Strict `@phosphor-icons/react` Hygiene**:
    Render storefront photography, POS terminals, and lookbook items from verified local `/media/kiosk-*.webp` or `/generated/kiosk-*.webp` assets (`complete === true && naturalWidth > 0`, explicit dimensions, `fetchPriority="high"` above fold, `loading="lazy" decoding="async"` below fold). Use `@phosphor-icons/react` (`Storefront`, `Package`, `Truck`, `CreditCard`, `Tag`, `ShieldCheck`, `Receipt`) for all UI controls.
12. **Brand-Safe Copy, Settings Propagation & Automated CLI Gate**:
    Use `Kiosk`, `Northstar Apparel`, `Meridian Goods`, `#KSK-4092`, `KIOSK20`, and RFC 2606 domains (`example.com`) exclusively. Confirm saved Settings (checkout theme mode, currency formatting, default express promo) visibly update target views, verify `0px` horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md`, `npx uikits-md check kiosk --dir .`, and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#02090a`, `#061a1c`, `#ffffff`, `#5fd5b6`, or Tailwind color utilities (`bg-emerald-500`, `text-amber-400`, `bg-slate-900`, `bg-zinc-950`) inside shared React templates instead of semantic CSS variables (`var(--...)`).
- **BANNED**: Placing `#ffffff` text directly over bright `#5fd5b6` mint or `#95bf47` lime buttons (always pair `#02090a` dark obsidian ink).
- **BANNED**: `rounded-2xl` / `rounded-3xl` utility classes or generic indigo/purple gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`) blocked by `lint.json`.
- **BANNED**: `filter: blur()` transitions on scroll reveals, unpaused offscreen marquees, or wrapping individual cards inside an `overflow-x-auto` track in `<ScrollReveal>`.
- **BANNED**: Clickable `<div>` order rows or filter chips without native `<button type="button">` / `<input type="checkbox">` semantics.
- **BANNED**: Third-party trademarks or brand assets, stock placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or unstyled browser `alert()` / `confirm()` dialogs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

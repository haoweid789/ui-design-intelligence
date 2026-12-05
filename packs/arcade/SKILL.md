---
name: uikit-arcade
description: Implements cohesive neo-brutalist creator storefronts, interactive digital download catalogs, creator payout ledgers, command palettes, auth flows, settings consoles, and revenue data-viz using the Arcade — Creator Commerce design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "arcade"
  version: "2.2.0"
  category: "ecommerce-creators"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/arcade-hero.webp"
---

# uikit-arcade — Master Execution Protocol (v2.2.0)

You are building production creator-commerce web interfaces with the **Arcade — Creator Commerce** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route page skeletons beyond the 7 Arcade starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose mood-board inspiration. Apply the crisp `#ffffff` storefront canvas and `#f4f4f0` warm-paper surfaces (`#141413` / `#1f1f1d` in `.dark`), bold `2px solid var(--border)` structural outlines, zero-blur hard offset shadows (`--ar-shadow-card` `4px 4px 0` and `--ar-shadow-pill` `2px 2px 0`), high-energy pop swatches (`#ff90e8` bubblegum pink, `#ffc900` sunshine yellow, `#f1f333` acid yellow, `#23a094` mint teal, `#dc341e` crimson), `"ss04", "ss11"` OpenType styling, tactile key-press motion, keyboard-accessible overlays, and real local media **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"make buttons feel tactile"*, *"wire up keyboard controls"*, or *"replace placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Storefront Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/BrutalistProductCard.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Creator Dashboard & Payouts** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CreatorStoreShell.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Digital Product Catalog & Checkout** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §4, §9), `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/BrutalistProductCard.tsx`, `templates/CreatorStoreShell.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette & Global Search (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/CreatorStoreShell.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7), `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Forms, Payout Settings & Store Admin** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CreatorStoreShell.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/StatusBadge.tsx` |
| **Revenue Analytics & Data-Viz** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §9), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/StatusBadge.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check arcade --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700", "900"]`, `--font-inter`) and `Space_Mono` (`weight: ["400", "700"]`, `--font-space-mono`) via `next/font/google`, attach both CSS variable classes to `<html>`, and attach `.ar-root` (`"ss04" 1, "ss11" 1`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) blocks are loaded intact so `--background`, `--surface`, `--card`, `--primary`, `--highlight`, `--ar-acid`, `--ar-shadow-card`, `.ar-bubble`, `.ar-marquee-track`, and `.ar-reveal` resolve automatically.
3. **Install All 7 Starter Primitives**:
   Ensure `templates/CreatorStoreShell.tsx`, `templates/BrutalistProductCard.tsx`, `templates/CreatorPayoutLedger.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` are present in `src/components/uikit-arcade/` (`npx uikits-md add arcade --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install peer packages: `npm install @phosphor-icons/react` (strictly required icon library per `lint.json`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`) with `aria-hidden="true"` on decorative icons adjacent to labels.
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile (React Native) or projects locked into runtime CSS-in-JS themes that override CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-arcade`, implement all 12 engineering contracts automatically:

1. **Neo-Brutalist Paper & Pop Palette with 100% Semantic CSS Variables**:
   Anchor storefronts on `--background` (`#ffffff` light / `#141413` dark) and warm paper `--surface` / `--card` (`#f4f4f0` light / `#1f1f1d` dark) punctuated by `--accent` (`#ff90e8` bubblegum pink), `--highlight` (`#ffc900` sunshine yellow), `--ar-acid` (`#f1f333` acid yellow), `--success` (`#23a094` / `#34d399` mint), and `--destructive` (`#dc341e` / `#f87171` crimson). Bind every non-canvas React UI surface to semantic CSS custom properties with zero hardcoded `#hex` utilities so Light ↔ Dark switching is instant and spotless.
2. **Hard `2px` Borders & Zero-Blur Offset Shadows**:
   Never use blurred gray drop shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`) or glassmorphism (`backdrop-blur-xl`). Frame cards, panels, modals, and drawers with `border-2 border-[var(--border)]` and solid offset shadows (`shadow-[var(--ar-shadow-card)]` `4px 4px 0 #000000` in Light, `4px 4px 0 #ff90e8` in Dark) and buttons/badges with `shadow-[var(--ar-shadow-pill)]`.
3. **High-Contrast Black Ink Over Every Pop Fill**:
   Always pair `--primary` / `--accent` (`#ff90e8`, `10.41:1` AAA), `--highlight` (`#ffc900`, `13.61:1` AAA), `--ar-acid` (`#f1f333`, `17.61:1` AAA), and `--success` (`#23a094`, `6.53:1` AA / `#34d399`, `10.92:1` AAA) with `#000000` ink via `var(--primary-foreground)`, `var(--highlight-foreground)`, and `var(--success-foreground)`. Never render white text over pink, yellow, acid, or mint fills.
4. **Sharp Neo-Brutalist Radius Discipline (`--radius: 0.25rem`)**:
   Use `rounded-[var(--radius)]` (`4px`) for buttons, inputs, and status badges, `rounded-[var(--radius-card)]` (`6px`) for product cards, ledgers, and modals, `.ar-bubble` (`24px 24px 24px 4px`) for creator quote bubbles, and `rounded-full` strictly for category filter pills and compact tags. Never apply `rounded-xl`, `rounded-2xl`, or `rounded-3xl` to rectangular UI panels.
5. **Giant Lightweight Display & Tabular Numeric Pricing**:
   Render marketing Hero H1 at `clamp(42px, 6vw, 96px)` weight `400` (`-0.4px` tracking), creator earnings milestones up to `192px` weight `500`, and EVERY product price (`$29`), rating (`4.9`), unit count (`1,420`), fee deduction (`-$763`), and net payout (`$6,863.00`) in `font-mono tabular-nums`.
6. **Interactive Storefront Catalog (`templates/BrutalistProductCard.tsx`)**:
   Ship working category filter pills (`All`, `Icons`, `Templates`, `Audio` with `aria-pressed`), live search input with an empty-state dashed panel and one-click `"Reset Filters"` action, pop swatch header strips, and a live `Buy Now` → `In Bag` toggle synced to a yellow `aria-live="polite"` shopping-bag counter.
7. **Creator Earnings & 10% Platform Fee Ledger (`templates/CreatorPayoutLedger.tsx`)**:
   Wire `7d` / `30d` / `All` timeframe filters (`aria-pressed`) that dynamically recalculate gross revenue, 10% platform fee, and net 90% creator payout in `font-mono tabular-nums`, ending with a tactile `Request Payout` CTA transitioning to mint confirmation state.
8. **Tactile Press Motion, Pausable Marquee & Zero-Blur Scroll Reveals**:
   Apply `.ar-btn-primary` press stamps (`-1px,-1px` hover lift, `+1px,+1px` active depress in `140ms cubic-bezier(0.4, 0, 0.2, 1)`), `.ar-card-interactive` hover pop, `.ar-marquee-track` (paused on hover/focus and `[data-offscreen="true"]`), and `<ScrollReveal />` (`.ar-reveal`, zero `blur()`). For horizontal `overflow-x-auto` rails, ALWAYS wrap the **outer rail** in `<ScrollReveal>`, never individual off-screen cards.
9. **Keyboard-First Command Palette (`⌘K`), Mobile Drawer & Nested Escape**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` navigation and `e.stopPropagation()` on `Escape`. Ensure `<CreatorStoreShell />` opens its mobile drawer with `role="dialog"`, `aria-modal="true"`, `aria-current="page"` on active links, `Escape` dismissal, and focus restoration to the menu button.
10. **Complete 4-State Application Parity**:
    Implement crisp **Loading Skeletons** (`.ar-skeleton` bordered blocks), **Empty States** (dashed `border-2 border-dashed border-[var(--border)]` card + primary pink CTA), **Error Banners** (`border-[var(--destructive)] bg-[var(--destructive-wash)]` + `Retry` button), and **Toast Notifications** (`role="status"`).
11. **Mandatory Real Local Media & Multi-Path SVG Provider Marks**:
    Render every digital product cover, creator mascot, or studio avatar as a verified local `<img>` from `/media/arcade-*.webp` or `/generated/arcade-*.webp` with explicit dimensions and `complete === true && naturalWidth > 0`. If a needed asset is missing, generate it using the 6 brand-locked prompts in `ASSETS.md`. Render payment/SSO marks with crisp multi-path `<svg>` icons, never single text letters or stock placeholder URLs.
12. **Universal Skip Link, Brand Safety & Automated CLI Gate**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page, use neutral creator names (`Arcade`, `@studio_north`, `@dev_atelier`, `@grid_lab`, `@type_foundry`, `example.com`) exclusively, verify zero horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md` + `npx uikits-md check arcade --dir .` + `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Soft blurred box shadows (`shadow-lg`, `shadow-xl`, `shadow-2xl`) or frosted glass (`backdrop-blur-xl`) on neo-brutalist surfaces—always use solid zero-blur offset shadows (`var(--ar-shadow-card)` / `var(--ar-shadow-pill)`).
- **BANNED**: Over-rounded generic card geometry (`rounded-xl`, `rounded-2xl`, `rounded-3xl`) on cards, buttons, inputs, tables, or modals (blocked by `lint.json`).
- **BANNED**: White text on `#ff90e8` pink, `#ffc900` sunshine yellow, `#f1f333` acid yellow, or `#23a094` mint—always pair bright pop fills with `#000000` ink (`var(--primary-foreground)` / `var(--highlight-foreground)` / `var(--success-foreground)`).
- **BANNED**: Generic dark-mode slates (`bg-slate-900`, `bg-zinc-950`) or purple/indigo cyber gradients (`bg-gradient-to-r from-indigo-500`)—Arcade's dark canvas is strictly charcoal paper `#141413` (`var(--background)`) with `#1f1f1d` cards and `#ff90e8` pink offset shadows.
- **BANNED**: Hardcoded `#hex` utilities in non-canvas TSX templates (`bg-[#ffc900]`, `text-[#000000]`, `border-[#000000]`) or redundant hex fallbacks inside `var(...)` that break `[data-theme="dark"]` / `.dark`.
- **BANNED**: `filter: blur()` scroll reveals, static pages stuck at `opacity: 0`, stock placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` boxes, or third-party trademarks or brand assets anywhere in UI, fixtures, or docs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

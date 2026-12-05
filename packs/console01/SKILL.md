---
name: uikit-console01
version: "2.2.0"
description: Implements Y2K 2001 console-chrome gaming portals, cartridge libraries, memory-card slot trackers, strategy guide archives, club pass storefronts, auth flows, and command palettes using the Console01 — Y2K Chrome Web design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "console01"
  version: "2.2.0"
  category: "retro-y2k"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/console01-hero.webp"
---

# uikit-console01 — Master Execution Protocol (v2.2.0)

You are building nostalgic 2001-era console-chrome gaming portals, cartridge vaults, and retro hardware web dashboards with the **Console01 — Y2K Chrome Web** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application needs additional enterprise form primitives while preserving Console01's beveled periwinkle-metal and amber-LED faceplate identity.

**Y2K CONSOLE-CHROME EXECUTION MANDATE:**
Never flatten this system into generic dark-mode SaaS cards. Anchor every default Dark screen on deep halftone carbon-indigo (`#151724`), cast every panel as a brushed-periwinkle beveled metal plate (`#23283d` with `inset 1px 1px 0 rgba(242,245,255,0.18), inset -1px -1px 0 rgba(8,10,18,0.72)`), set uppercase display titles in condensed bold `Barlow Condensed`, drive primary hardware switches with glowing amber LED `#f59e0b` ALWAYS paired with deep dark `#120d00` ink (`9.9:1 AAA`), trace PCB circuit telemetry in periwinkle `#818cf8` and signal cyan `#38bdf8` with opaque `rx="4"` hardware pills, enforce `0.25rem` (`4px`) mechanical geometry with `translateY(1px)` inverted-bevel detent press physics, and guarantee crisp Brushed-Chrome Light mode (`#dce1f2` / `#eef1fa` / `#151724` / `#b45309`) parity on the first pass.

---

## 1. Task Routing Table

Inspect `DESIGN.md` and `tokens.css` first, then load companion specs and starter templates matching the active user task:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Y2K Portal Landing & Circuit Hero** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ChromePortalShell.tsx`, `templates/CircuitStatusHud.tsx`, `templates/ScrollReveal.tsx` |
| **Interactive Cartridge Shelf & Memory Slots** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/BevelCartridgeGrid.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Circuit Telemetry & System Diagnostics** | `DESIGN.md`, `DATA_VIZ.md`, `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/CircuitStatusHud.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` Cheat & Cartridge Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/ChromePortalShell.tsx` |
| **Faceplate Settings, Auth & Club Pass** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/ChromePortalShell.tsx`, `templates/StatusBadge.tsx` |
| **Portal Docs & Hardware Specs** | `DESIGN.md`, `APP_PATTERNS.md` (§6, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ChromePortalShell.tsx`, `templates/Sparkline.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check console01 --dir .` and verify Dark + Light parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add console01 --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/console01.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `console01`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Barlow_Condensed` (`weight: ["500", "600", "700", "800"]`, variable `--font-barlow-condensed`), `Space_Grotesk` (`weight: ["400", "500", "600", "700"]`, variable `--font-space-grotesk`), and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.c1-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-console01.tokens.css`) and `tokens/tailwind.css` directly below your base stylesheet. This activates Dark default (`:root, [data-theme="dark"], .dark`) and Brushed-Chrome Light (`[data-theme="light"], .light`) themes, `.c1-bevel-panel`, `.c1-halftone`, `.c1-btn-bevel`, all 5 registered keyframes, offscreen pause rules, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `ChromePortalShell.tsx`, `BevelCartridgeGrid.tsx`, `CircuitStatusHud.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-console01/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Carbon-Indigo Halftone Default + Brushed-Chrome Light Parity**: Ground Dark mode on `#151724` (`var(--background)`) accented by subtle dot halftone grids (`.c1-halftone`), elevate metal faceplates to `#23283d` (`var(--surface)`), and recess HUD readouts to `#191c2c`. Switching to `[data-theme="light"]` transitions smoothly to brushed chrome `#dce1f2`, `#eef1fa` plates, `#151724` ink (`13.6:1 AAA`), and `#b45309` deep amber (`5.02:1 AA` with white ink).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never write raw `#151724`, `#23283d`, `#f59e0b`, `bg-black`, or `bg-zinc-950` inside reusable component JSX. Bind every fill, bevel edge, LED dot, and readout strictly to semantic CSS variables.
3. **Tactile Embossed Bevel Plates (`.c1-bevel-panel` & `.c1-btn-bevel`)**: Every major panel and hardware control carries a directional light/dark bevel (`inset 1px 1px 0 var(--c1-bevel-light), inset -1px -1px 0 var(--c1-bevel-dark)`) that inverts on `:active` with `translateY(1px)` detent compression.
4. **Glowing Amber LED Primary Paired Strictly with Dark Ink**: On Dark mode, `#f59e0b` amber primary switches ALWAYS use `#120d00` deep dark ink (`9.9:1 AAA`). Never put white text on `#f59e0b`. On Light mode, switch primary fill to `#b45309` paired with `#ffffff` ink (`5.02:1 AA`).
5. **Condensed Display (`Barlow Condensed`) + Technical UI (`Space Grotesk`) + Tabular `JetBrains Mono`**: Style faceplate titles in uppercase `Barlow Condensed` (`700–800`), body and controls in `Space Grotesk`, and EVERY memory block readout (`4 / 16 BLK`), review score (`9.6 / 10`), frame rate (`60 FPS`), player count (`1–4P`), and cartridge code (`C01-048`) in `.c1-mono` (`tabular-nums`).
6. **Crisp 4px Hardware Geometry**: Keep panels, buttons, cartridge slots, and inputs at `0.25rem` (`4px`, `var(--radius)`). Reserve `9999px` strictly for circular LED indicator dots and compact directional badges—never `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
7. **Precision Circuit-Board Hero HUD (`CircuitStatusHud.tsx`)**: Render crisp orthogonal PCB traces in `#818cf8` and `#38bdf8` framed inside a beveled dark viewport with opaque `rx="4"` hardware status pills (`64-BIT BUS`, `128 KB SRAM`, `60 FPS`) and ZERO text-on-line or text-on-text collisions. Never draw cartoon gamepads or characters with primitive SVG polygons.
8. **Interactive Cartridge Shelf & Memory Card Meter (`BevelCartridgeGrid.tsx`)**: Support genre filtering, cartridge selection showing release code/players/score/blocks, and live `Save to Memory Card` toggles that visually fill or free individual slots on a 16-block Memory Card HUD.
9. **Global `⌘K` Portal Command Palette (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to an accessible modal (`role="dialog" aria-modal="true"`) searching cartridges, strategy guides, and screens with `ArrowUp`/`ArrowDown` navigation, `Enter` launch, and nested `Escape` (first clears query, second closes modal and restores trigger focus).
10. **All 5 Registered Y2K Motion Primitives + Offscreen Pause + No-JS Safety**: Implement `bevel-press-detent`, `amber-led-blink`, `circuit-trace-flow`, `cartridge-slot-slide`, and `marquee-pixel-scroll` in `tokens.css`. Pause repeating animations offscreen via `[data-offscreen="true"]`, ensure No-JS visibility (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively (`GameController`, `Cpu`, `Circuitry`, `FloppyDisk`, `Lightning`, `Trophy`, `BookOpen`, `SlidersHorizontal`, `MagnifyingGlass`, `CheckCircle`, `WarningCircle`, `TerminalWindow`, `Sparkle`). Zero external placeholder URLs.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`, `<main id="main-content">`, styled Loading/Empty/Error/Toast states, mobile-collapsed controls, and `0px` horizontal overflow across `390px`, `720px–1080px`, and `1280px–1440px`.

---

## 4. Blueprint Recipes

- **Y2K Console Faceplate Portal**: Mount `<ChromePortalShell />` with carbon-halftone top bar, glowing amber active indicator, split Circuit Hero (`<CircuitStatusHud />` + featured cartridge quick-bay), 4-column cartridge shelf, and brushed-chrome footer.
- **Memory Card & Cartridge Vault**: Pair `<BevelCartridgeGrid />` beside a live 16-block Memory Card Slot inspector and release-history `<Sparkline />` telemetry strip.
- **Strategy Guide & Code Archive**: Combine searchable table rows, capture-phase `Escape` custom `Select` genre filter, and a slide-over strategy reader displaying controller button combos in `.c1-mono`.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — White Ink on Bright Amber (`#f59e0b`)**: Fails WCAG AA (`2.1:1`). Always pair `#f59e0b` with `#120d00` dark ink (`9.9:1 AAA`).
- **BANNED — Cartoon Gamepad / Character Clipart SVGs**: Never draw controllers, CRT TVs, or characters with flat cartoon SVG shapes. Use precision schematic PCB traces with opaque `rx="4"` pills and verified `@phosphor-icons/react` glyphs.
- **BANNED — Hardcoded `#hex` Colors in Reusable TSX**: Use semantic CSS variables exclusively for Dark ↔ Light chrome parity.
- **BANNED — Vibecode Multi-Stop Neon Gradients**: Never apply `from-indigo-500`, `from-purple-500`, `via-purple-500`, `from-fuchsia-500`, or `to-pink-500`.
- **BANNED — Third-Party Console Trademarks & External Placeholder URLs**: Never include real console manufacturers, copyrighted mascots, or placeholder media domains. Use neutral original entities (`Console01 Interactive`, `C01-X System`, `Starlight Rally 2001`, `Vesper Mecha Zero`, `Northstar Tactics DX`, `console01.example.com`).

## Hero Card & Visual Craft Mandate

- **Precision Hardware Circuit HUD**: Every SVG PCB trace and coordinate readout MUST sit inside a specular beveled frame (`inset 1px 1px 0 var(--c1-bevel-light)`), use opaque `rx="4"` backdrop pills behind every node label so ZERO text touches circuit lines or overlaps sibling text, apply `font-variant-numeric: tabular-nums` + `.toLocaleString("en-US")`, and pause repeating trace pulses offscreen via `IntersectionObserver`.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

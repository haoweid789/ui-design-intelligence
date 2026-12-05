---
name: uikit-obsidian
description: Implements cohesive dark-first and dual-mode landing pages, 3-pane SaaS workspaces, command palettes, hairline-divided 4-column pricing tables, monochrome editorial customer grids, auth flows, settings, data visualization, and issue triage consoles using the Obsidian Precision Workspace design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, Light & Dark modes, 7 semantic TSX templates, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "obsidian"
  version: "2.2.0"
  category: "saas-workspace"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/obsidian-hero.webp"
---

# uikit-obsidian — Master Execution Protocol (v2.2.0)

You are building production UI with the **Obsidian — Precision Workspace** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) when a project requires the full 27-component and 6-page-recipe skeleton.

**PRECISION EXECUTION MANDATE:**
Never treat this skill pack as loose dark-mode inspiration. Apply the 4-step obsidian luminance ladder (`#08090a` -> `#0f1011` -> `#141516` -> `#191a1b`), `1px inset` moonlit hairlines, `Inter` `"cv01"`/`"ss03"` weight `510` (`-0.022em` display tracking), `#d0d6e0` metallic silver secondary ink, `#5e6ad2` precision indigo focal restraint, compositor-only motion (`obReveal`, `obCmdkPop`, `obBeamSweep`), keyboard workflows (`⌘K`, `J`/`K`, `C`, `Esc`), and semantic Light & Dark theme parity **automatically on the very first pass**. The user must never have to follow up with *"wire the animations"*, *"fix light mode"*, *"add keyboard shortcuts"*, *"make it responsive"*, or *"replace broken placeholders"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specification files and starter templates for the target surface:

| User Task | Required Spec Files | Machine Tokens & Rules | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/PricingColumns.tsx`, `templates/CustomerEditorialGrid.tsx`, `templates/IssueBadge.tsx` |
| **SaaS Workspace / Triage Console** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§6, §9–§11), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/WorkspaceShell.tsx`, `templates/CommandPalette.tsx`, `templates/IssueBadge.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Command Palette & Keyboard Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/WorkspaceShell.tsx` |
| **Pricing & Enterprise Plans** | `DESIGN.md`, `APP_PATTERNS.md` (§8–§9), `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/PricingColumns.tsx`, `templates/ScrollReveal.tsx` |
| **Customer Stories & Case Studies** | `DESIGN.md`, `APP_PATTERNS.md` (§9), `ASSETS.md`, `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/CustomerEditorialGrid.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ACCESSIBILITY.md`, `ASSETS.md`, `tokens.css` | `tokens/tailwind.css` | `templates/ScrollReveal.tsx` |
| **Settings, Billing & CRUD Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§6, §8, §10–§11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/WorkspaceShell.tsx`, `templates/PricingColumns.tsx`, `templates/IssueBadge.tsx` |
| **Telemetry & Cycle Data-Viz** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/IssueBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Verify all active templates and run `npx uikits-md check obsidian --dir .` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Typography in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.ob-root` (`font-feature-settings: "cv01" 1, "ss03" 1;`) on `<body>` using semantic surfaces (`bg-[var(--background)] text-[var(--foreground)]`).
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (or `uikit-obsidian.tokens.css`) and `tokens/tailwind.css` directly after `@import "tailwindcss";` in `src/app/globals.css`. This activates the default dark obsidian theme (`:root, [data-theme="dark"], .dark`), the complete light theme (`[data-theme="light"], .light`), the semantic Tailwind v4 `@theme` bridge, and the compositor keyframes (`obReveal`, `obCmdkPop`, `obBeamSweep`, `obSkeletonShimmer`).
3. **Install All 7 Starter Primitives**:
   Copy `templates/WorkspaceShell.tsx`, `templates/CommandPalette.tsx`, `templates/PricingColumns.tsx`, `templates/CustomerEditorialGrid.tsx`, `templates/IssueBadge.tsx`, `templates/Sparkline.tsx`, and `templates/ScrollReveal.tsx` into `src/components/uikit-obsidian/` (installed automatically via `npx uikits-md add obsidian --platform all --out .`).
4. **Peer Dependencies & Scope Boundaries**:
   - Required peer packages: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Theme switching: toggle `data-theme="light"` / `.light` and `data-theme="dark"` / `.dark` on `<html>` (or any scoped preview container). Every template reads CSS custom properties without hardcoded hex fallbacks so switching is instantaneous.
   - Do **not** apply this kit to native mobile runtimes (React Native) or legacy CSS-in-JS stacks that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every screen, flow, or component built under `uikit-obsidian` MUST satisfy all 12 rules automatically:

1. **Flat Obsidian Void + Restrained Stage Sheen**: Anchor dark marketing and app screens on `#08090a` (`var(--background)`) with `.ob-stage-glow` (`rgba(255, 255, 255, 0.04)` top radial sheen). Never paint neon purple or multi-color glowing orbs behind hero headlines.
2. **Four-Step Luminance Ladder & Inset Hairlines**: Express visual hierarchy through stepped neutral luminance (`#08090a` -> `#0f1011` -> `#141516` -> `#191a1b` in dark mode; `#fafafa` -> `#ffffff` -> `#f4f4f6` -> `#eceef2` in light mode) paired with `1px solid var(--border)` and `--ob-inset-hairline`, never heavy elevation drop shadows on static cards.
3. **100% Semantic CSS Variable Dual-Mode Parity**: Every layout, shell, card, table, modal, badge, chart, and template MUST read `var(--background)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--secondary)`, `var(--muted)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--input)`, `var(--accent)`, `var(--primary)`, `var(--destructive)`, and `var(--chart-1)`–`var(--chart-5)` with zero hardcoded hex literals or redundant hex fallbacks inside `var(...)`.
4. **Strict Marketing vs. Workspace CTA Restraint**: Marketing heroes lead with a high-contrast primary pill (`bg-[var(--primary)] text-[var(--primary-foreground)]`, `#f7f8f8` on `#08090a` in dark mode) paired with a neutral secondary pill (`bg-[var(--muted)]` / `--ob-surface-pill`). Active SaaS workspaces reserve indigo (`var(--accent)`, `#5e6ad2`) strictly for **one** primary action per view (`New issue`) plus active focus rings and switches.
5. **Machined Inter Weight `510`, `-0.022em` Tracking & Metallic Silver Ink**: Apply `Inter` with `"cv01", "ss03"`, weight `500`/`510` (`clamp(38px, 5vw, 64px)` H1, `clamp(28px, 3.2vw, 48px)` H2), tight negative display tracking (`-0.022em`), and `.ob-silver-text` (`#ffffff` -> `#d0d6e0` in dark; `#111214` -> `#3f434a` in light). Avoid heavy `800`/`900` display weights.
6. **Hairline-Divided 4-Column Pricing (`PricingColumns.tsx`)**: Present plans in an unboxed 4-column `divide-x` hairline grid (`Free`, `Team`, `Scale`, `Enterprise`) featuring an accessible `role="switch"` `Billed yearly` indigo toggle, `font-mono tabular-nums` figures, and a single highlighted tier primary pill CTA.
7. **Editorial Case-Study Grid (`CustomerEditorialGrid.tsx`)**: Render customer proof inside a filterable 3-column `16:9` grid with accessible `role="tablist"` category filters, token-driven editorial stage cards, and `.ob-arrow-cta` `+3px` chevron micro-slides on hover.
8. **Global `⌘K` Command Palette & Keyboard Triage**: Wire `Cmd+K` / `Ctrl+K` (plus header search trigger) to open `<CommandPalette />` with `.ob-cmdk-pop` entrance, `ArrowUp`/`ArrowDown` selection, `Enter` execution, `Esc` dismissal with focus restoration, and `J`/`K`/`C` queue navigation (never hijacking active `<input>`, `<textarea>`, or `[contenteditable]` fields).
9. **Tabular Numerals Across All Telemetry**: Apply `font-mono tabular-nums` to issue keys (`NOR-412`, `ENG-884`), cycle completion percentages, latencies (`14 ms`), pricing figures (`$11`, `$19`), counters, and timestamps so columns never jitter on update.
10. **Compositor-Only Micro-Motion, Offscreen Pause & Zero Stuck Reveals**: Use strictly compositor properties (`transform`, `opacity`, `background-color`) via `obReveal`, `obCmdkPop`, `obBeamSweep`, `.ob-row-hover` (`140ms`), and `.ob-arrow-cta` (`200ms`). Wrap below-the-fold sections in `<ScrollReveal />` (never individual cards inside horizontal `overflow-x-auto` tracks), pause offscreen ambient beams with `[data-offscreen="true"]`, and disable all motion under `prefers-reduced-motion: reduce`.
11. **Complete Application State Parity**: Every data-driven surface MUST implement styled **Loading** (`.ob-skeleton` matching `40px` row rhythm), **Empty** (centered calm icon, `Inbox zero achieved`, and `Create issue` CTA), **Error** (`var(--destructive)` subtle tint + hairline border + single `Retry sync` button), and **Toast** notifications (`role="status"`).
12. **Verified Media, `@phosphor-icons/react`, Skip Link & Responsive Gate**: Use `@phosphor-icons/react` (`weight="regular"`) for UI controls, real local `<img>` assets (`/media/obsidian-glass-stage.webp` or `/generated/obsidian-*.webp` with `complete && naturalWidth > 0`) for visual stages, `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` on every page, and verify `0px` horizontal overflow at both `1440×900` desktop and `390×844` mobile.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED — Hardcoded Dark-Only Hexes in Templates**: Never write `#08090a`, `#0f1011`, `#141516`, `#191a1b`, `border-white/[0.08]`, or `#hex` fallbacks inside `var(...)` within reusable components that promise `[data-theme="light"]` / `.light` parity.
- **BANNED — Vibecode Glows & Sluggish Blur Reveals**: Never place `blur-3xl` purple/indigo ambient blobs behind heroes, rainbow gradient buttons (`bg-gradient-to-r from-indigo-500`, `from-purple-500`), or sluggish `filter: blur(8px)` scroll reveals.
- **BANNED — Soft Pill Cards & Heavy Drop Shadows**: Never use `rounded-3xl`, `rounded-2xl`, or `shadow-xl` on static page cards (blocked by `lint.json`). Maintain crisp `4px`/`6px`/`8px` container geometry and reserve `shadow-2xl` exclusively for floating dialogs and command palettes.
- **BANNED — Fake Placeholders & Text-Letter Logos**: Never insert external placeholder services (`placeholder.com`, `picsum.photos`), bare `"Image here"` gray rectangles, CSS gradient boxes pretending to be photography, or single-letter text characters in place of real SVG brand/SSO marks.
- **BANNED — Third-Party Trademarks or Brand Assets**: Never include third-party trademarks, company names, copyrighted product UIs, or borrowed metrics anywhere in generated copy, templates, or media paths. Always use neutral original identities (`Obsidian`, `Northstar`, `Meridian`, `Canopy`, `Vertex`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

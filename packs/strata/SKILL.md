---
name: uikit-strata
description: Implements cohesive landing pages, Postgres-first cloud database studios, SQL schema explorers, Row Level Security policy builders, command palettes, auth flows, settings consoles, and telemetry dashboards using the Strata — Database Studio design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "strata"
  version: "2.2.0"
  category: "devtools-database"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/strata-hero.webp"
---

# uikit-strata — Master Execution Protocol (v2.2.0)

You are building production developer platforms and database consoles with the **Strata — Database Studio** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route page skeletons beyond the 7 Strata starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as a loose visual suggestion. Apply the Postgres-first dual-luminance system (`#fcfcfc` / `#f4f5f4` light studio ↔ `#121212` / `#1c1c1c` obsidian dark studio), contrast-safe `#168053` / `#3ecf8e` emerald action tokens, `inset 0 0 0 1px` panel hairlines (`--st-inset-hairline`), `.st-dot-banner` emerald dot-grid strips, `Manrope` display typography paired with `Inter` UI and `JetBrains Mono` SQL (`tabular-nums`), compositor-only Expo motion, keyboard shortcuts, accessibility landmarks, and real local media **automatically on the very first pass**. The user must NEVER have to follow up with *"fix dark mode"*, *"add motion"*, *"wire up Cmd+K"*, *"make RLS interactive"*, or *"replace placeholder media"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Platform Landing Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/SqlSchemaExplorer.tsx` |
| **Database Studio & SQL Console** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4, §9), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/DatabaseStudioShell.tsx`, `templates/SqlSchemaExplorer.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Auth & Row Level Security (RLS)** | `DESIGN.md`, `APP_PATTERNS.md` (§7, §9), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/RlsPolicyMatrix.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Telemetry, Pool & Query Metrics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §4, §10), `ACCESSIBILITY.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Command Palette, Drawers & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §5, §6, §8, §11), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/DatabaseStudioShell.tsx`, `templates/StatusBadge.tsx` |
| **Documentation, SQL Guides & API Ref** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/SqlSchemaExplorer.tsx`, `templates/RlsPolicyMatrix.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against 100% semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check strata --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature routes or views:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Manrope` (`--font-manrope`, weights `500`, `600`, `700`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, attach all three font variable classes to `<html>`, and apply `.st-db-root` on `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) semantic token scopes, `--st-inset-hairline`, `.st-dot-banner`, `.st-bento-card`, and all `@keyframes` (`stFadeRise`, `stSweep`, `stEmeraldPulse`, `stSkeletonPulse`) are active.
3. **Install All 7 Starter Primitives**:
   Copy `templates/DatabaseStudioShell.tsx`, `templates/SqlSchemaExplorer.tsx`, `templates/RlsPolicyMatrix.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-strata/` (`npx uikits-md add strata --platform all --out .` automates this step).
4. **Peer Dependencies & Scope Boundaries**:
   - Install `@phosphor-icons/react` (`npm install @phosphor-icons/react`) — required icon library enforced by `lint.json`.
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile (React Native) or runtime CSS-in-JS stacks that strip CSS custom properties.

---

## 3. The 12-Point Automatic First-Pass Contract

Every interface created or upgraded with `uikit-strata` MUST satisfy all 12 contracts on the first pass:

1. **Dual-Luminance Light ↔ Obsidian Dark Semantic Binding**:
   Anchor light documentation/studio surfaces on `#fcfcfc` / `#f4f5f4` (`#171717` ink) and obsidian SQL studio surfaces on `#121212` / `#1c1c1c` (`#ededed` ink). Bind 100% of surfaces, cards, popovers, inputs, badges, and borders to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--border)`) with ZERO hardcoded `#hex` classes in JSX.
2. **Contrast-Safe Emerald Action Discipline**:
   Use `#168053` (`--primary` / `--accent`) with `#ffffff` ink (**5.0:1 AA**) in Light mode and `#3ecf8e` with `#091811` dark pine ink (**9.6:1 AAA**) in Dark mode. NEVER place white text on `#3ecf8e`. Reserve `.st-dot-banner` and `--accent-wash` strictly for high-signal studio strips, active badges, and primary triggers.
3. **Inset Hairline & Rounded Studio Geometry (`--radius: 0.5rem`)**:
   Frame bento modules, schema inspectors, and policy builders with `1px solid var(--border)` plus `--st-inset-hairline` across Strata's exact radius ladder: `6px` (`--radius-sm`) action buttons/pills, `8px` (`--radius`) inputs/toolbars, `10.67px` (`--radius-card`) schema/policy cards, `15px` (`--radius-bento`) bento containers, and `21.33px` (`--radius-pill`) command chips.
4. **Manrope Display + Inter UI + JetBrains Mono SQL**:
   Render marketing H1 (`46px` desktop / `32px` mobile, weight `500`, tracking `-0.03em`) and subpage H1 (`34px`) in `Manrope`, UI chrome and prose in `Inter`, and every SQL statement, table identifier, DDL clause, row count, latency metric, and UUID in `JetBrains Mono` with `tabular-nums`.
5. **Interactive SQL Schema Explorer (`SqlSchemaExplorer.tsx`)**:
   Provide table switching (`public.users`, `public.projects`, `public.api_keys`), **Rows ↔ Schema** toggle exposing column types and constraints (`PRIMARY KEY`, `UNIQUE NOT NULL`, `FK`), editable SQL query input, `.st-query-sweep` execution feedback, and tabular execution timing.
6. **Interactive Postgres RLS Policy Matrix (`RlsPolicyMatrix.tsx`)**:
   Wire Postgres roles (`authenticated`, `anon`, `service_role`), CRUD operations (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), and ownership predicate (`auth.uid() = owner_id` vs `Public Access`) to live `CREATE POLICY` DDL (`USING` / `WITH CHECK`) inside a `--st-code-bg` terminal block with clipboard copy feedback (`"Copied"` for `1.8s`).
7. **Keyboard Command Palette (`⌘K`) & Focus-Trapped Mobile Drawer**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` with `ArrowUp`/`ArrowDown`/`Enter` traversal and `Escape` dismissal. Give `<DatabaseStudioShell />` mobile navigation `role="dialog"`, `aria-modal="true"`, `Tab` focus trapping, body scroll lock, `Escape` dismissal, and focus restoration to the menu toggle.
8. **Compositor-Only Expo Motion & Offscreen Pause**:
   Use `<ScrollReveal />` (`.st-db-reveal`, `420ms` `--ease-expo`, zero `blur()`) on below-the-fold sections—wrapping outer `overflow-x-auto` rails rather than individual off-screen right cards. Pause looping `.st-query-sweep`, `.st-emerald-pulse`, and `.st-skeleton-shimmer` animations under `[data-offscreen="true"]` and honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
9. **Complete Four-State Application Parity**:
   Every async query view, table browser, or telemetry screen MUST ship with styled **Ready**, **Loading Skeleton** (`.st-skeleton-shimmer` matching table/card dimensions), **Empty State** (`"No rows match query"` + primary `Reset SQL` or `Create table` CTA), **Error Banner** (`var(--destructive)` frame + concrete Postgres error code + `Retry`), and **Toast** (`role="status"`).
10. **Mandatory Real Local Media & Multi-Path SVG Marks**:
    Render real verified local `<img>` assets from `/media/strata-*.webp` or `/generated/strata-*.webp` (`complete === true && naturalWidth > 0`) for hero artwork, feature spotlights, empty states, and avatars—invoking `image-generator` with `ASSETS.md` prompts when absent. Use `@phosphor-icons/react` exclusively for UI icons (`14px`–`24px`) and multi-path `<svg>` marks for SSO/CLI providers.
11. **Accessible Telemetry & Data Visualization Parity**:
    Bind all charts and `<Sparkline />` instances to `--chart-1`..`--chart-5` (`DATA_VIZ.md`), label SVGs with `role="img"` and descriptive `aria-label`, format all axis/KPI values in `font-mono tabular-nums`, and provide semantic `<th>` headers or `sr-only` summaries for tabular metrics.
12. **Universal Skip Link, Settings Propagation & CLI Gate**:
    Render `<a href="#main-content">` as the first focusable element on every route, verify saved Settings (project name, Postgres region, pool limit, theme mode) update live target screens, verify zero horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md` + `npx uikits-md check strata --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding light-only (`#fcfcfc`, `bg-white`, `text-[#171717]`) or dark-only (`#121212`, `bg-zinc-900`) colors inside reusable JSX templates instead of semantic CSS variables.
- **BANNED**: Placing white text (`#ffffff`) on bright `#3ecf8e` emerald fills (fails WCAG AA contrast; pair `#3ecf8e` strictly with `#091811` dark ink).
- **BANNED**: Blue-tinted dark backgrounds (`bg-slate-900`, `bg-indigo-950`), purple/indigo cyber gradients (`bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-fuchsia-500`), bloated `rounded-3xl` containers, or glowing neon `blur-3xl` blobs behind SQL blocks (enforced by `lint.json`).
- **BANNED**: Sluggish `filter: blur()` scroll reveals or wrapping individual cards inside an `overflow-x-auto` track with `<ScrollReveal>`.
- **BANNED**: ASCII glyphs (`▾`, `›`, `●`) or raw emojis in place of `@phosphor-icons/react`, single-letter OAuth badges, stock placeholder URLs (`placeholder.com`, `picsum.photos`), or bare `"Image here"` blocks.
- **BANNED**: Third-party trademarks or brand assets, borrowed vendor proof points, or unstyled browser `alert()` / `confirm()` dialogs.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

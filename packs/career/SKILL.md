---
name: uikit-career
description: Implements warm off-white productivity workspaces, personal task checklists, project milestone boards, AI job-match score cards, interview pipelines, command palettes, hiring scorecards, auth flows, settings consoles, and progress analytics using the Career — Tasks & Hiring design system (W3C DTCG tokens, Tailwind CSS v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "career"
  version: "2.2.0"
  category: "productivity-tasks"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/career-hero.webp"
---

# uikit-career — Master Execution Protocol (v2.2.0)

You are building production task managers, project checklists, and AI career or hiring trackers with the **Career — Tasks & Hiring** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + architectural and governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended enterprise form controls or multi-route layout scaffolding beyond the 7 Career starter templates.

**WARM PAPER EXECUTION MANDATE:**
Never treat this pack as loose inspiration. Anchor every light view on warm off-white paper (`#faf8f5`), floating pure white task and role cards (`#ffffff`), subtle warm stone rails (`#f5f2ec` / `#f3efe9`), deep warm charcoal ink (`#1c1917`), tactile terracotta-coral primary actions (`#d93829` with white ink at `4.62:1 AA` and a pressable `#f7b5a8` underside lip), crisp charcoal committed pills (`#1c1917` with `#faf8f5` ink), and spring-emerald match score rings (`#059669` highlight with `#047857` ink on `#ecfdf5` mint wash). Pair `Plus Jakarta Sans` confident headlines and calm checklist copy with `JetBrains Mono` tabular compensation bands, priority codes, and match percentages, animate checkboxes, cards, filters, rings, and toasts via compositor-only curves, and deliver complete Dark mode (`#141210` / `#1f1c19` / `#f5f3ef` / `#f87171` / `#34d399`) parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always inspect `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Productivity & Hiring Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `APP_PATTERNS.md` (§1, §7, §11), `tokens.css` | `templates/ScrollReveal.tsx`, `templates/PriorityTaskList.tsx`, `templates/MatchScoreCard.tsx`, `templates/StatusBadge.tsx` |
| **Daily Task Board & Workspace Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §3), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/TaskBoardShell.tsx`, `templates/PriorityTaskList.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **AI Career Match Feed & Shortlist** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §4), `MOTION.md`, `CONTENT.md`, `tokens.css` | `templates/MatchScoreCard.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Quick Capture & Command Palette (`⌘K`)** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §9), `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/TaskBoardShell.tsx`, `templates/PriorityTaskList.tsx` |
| **Hiring Pipeline Activity & Detail View** | `DESIGN.md`, `APP_PATTERNS.md` (§3, §4, §10), `DATA_VIZ.md`, `tokens.css` | `templates/MatchScoreCard.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Preferences, Auth, Pricing & Docs** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§9), `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/TaskBoardShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Sync & Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates bound strictly to semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check career --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before authoring application routes:

1. **Install Pack & Icon Dependency**:
   - CLI: `npx uikits-md add career --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/career.json`
   - Peer dependencies: `npm install @phosphor-icons/react` (alongside `react` and `react-dom`, enforced by `lint.json`).
2. **Attach Fonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700"]`, `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both variable classes to `<html>`, and apply `.cr-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
3. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` directly below `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) token scopes, all 6 `@keyframes`, `.cr-card`, `.cr-btn-tactile`, `.cr-btn-pill`, `.cr-reveal`, and `[data-offscreen="true"]` pause rules are present.
4. **Copy All 7 Starter Primitives**:
   Place `templates/TaskBoardShell.tsx`, `templates/PriorityTaskList.tsx`, `templates/MatchScoreCard.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-career/`.

---

## 3. Twelve Mandatory First-Pass Rules

Every interface built under `uikit-career` MUST satisfy all 12 engineering contracts on the very first pass:

1. **Warm Paper Ground & Pure White Card Ladder**:
   Paint page backgrounds with `var(--background)` (`#faf8f5` light / `#141210` dark), sidebar rails with `var(--app-bg)` (`#f5f2ec` / `#191613`), elevated task sheets and match cards with `var(--card)` (`#ffffff` / `#1f1c19`), and primary ink with `var(--foreground)` (`#1c1917` / `#f5f3ef`). Never paint light pages pure `#ffffff` end-to-end or use pure `#000000` (`bg-black` / `text-black`).
2. **Dual Action Hierarchy (Tactile Coral vs. Crisp Charcoal Pill)**:
   Use `var(--primary)` (`#d93829` light with `#ffffff` ink; `#f87171` dark with `#141210` ink) with `.cr-btn-tactile` (`--cr-accent-lip`) for the primary daily action (`"Add Task"`, `"Start Free"`), and `.cr-btn-pill` (`--cr-pill-ink` charcoal fill with `--cr-pill-fg` bone ink) for committed navigation and hiring actions (`"Apply Now"`, `"Review Shortlist"`).
3. **Spring-Emerald Match Score Discipline (`#059669`)**:
   Reserve `var(--highlight)` (`#059669` light / `#34d399` dark) and `var(--cr-highlight-wash)` (`#ecfdf5`) strictly for AI job-match score rings (`MatchScoreCard.tsx`), skill-overlap badges, completion counters, and verified fit signals—never flood full page headers with saturated green. Pair small text on mint washes with `var(--cr-highlight-ink)` (`#047857`, `5.21:1 AA`).
4. **Rounded `0.5rem` (`8px`) Card & Full-Pill Control Geometry**:
   Apply `--radius` (`0.5rem` / `8px`) to task sheets, match cards, tactile buttons, and form panels; `--radius-sm` (`6px`) to inputs and sidebar rows; `--radius-lg` (`12px`) to modal dialogs; and `9999px` (`rounded-full`) to filter pills, status badges, checkboxes, and committed action pills. Never use `rounded-2xl`, `rounded-3xl`, or heavy `shadow-2xl`.
5. **100% Semantic CSS Variables (Zero Hardcoded Hex in JSX)**:
   Never write raw `#hex` utilities (`bg-[#faf8f5]`, `text-[#1c1917]`, `bg-zinc-950`, `bg-neutral-950`) inside reusable TSX templates or style props. Bind every fill, ink, border, ring, and chart series to CSS custom properties so `[data-theme="light"]` and `[data-theme="dark"]` switch seamlessly.
6. **Tabular Numerals Across All Telemetry**:
   Apply `font-mono cr-tabular` (`font-variant-numeric: tabular-nums`) to match percentages (`94%`), salary bands (`$165k–$195k`), priority tags (`P1`–`P3`), task completion ratios (`7/10`), due dates (`Dec 06`), and sparkline deltas so columns stay rock-solid during live updates.
7. **Interactive Priority Task Checklist (`PriorityTaskList.tsx`)**:
   Connect live quick-add task capture, priority selector (`P1` / `P2` / `P3`), filter pills (`All`, `Today`, `Hiring`, `Completed`), animated spring checkbox toggles (`.cr-checkbox-pop`), task removal, live completion progress readout, and a styled empty state with a working filter reset button.
8. **Interactive AI Role Match Card (`MatchScoreCard.tsx`)**:
   Render an accessible circular SVG match-score ring (`progress-ring-ease` via `stroke-dashoffset`), skill-overlap pill breakdown (`Matched` vs. `Growth` skills), compensation and work-model tags, bookmark save toggle (`aria-pressed`), safe link copy feedback, and a crisp charcoal `"Track Application"` / `"Applied"` pill toggle.
9. **Collapsible Left Workspace Shell & `⌘K` Palette**:
   Structure workspaces in `TaskBoardShell.tsx` with a calm `256px` left navigation rail (`Today`, `Upcoming`, `Hiring Tracker`, `Interviews`, `Saved Roles`), independent scrolling panes, an accessible mobile `role="dialog"` drawer (`aria-modal="true"`), and global `Cmd/Ctrl+K` binding to `CommandPalette.tsx` with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` navigation and nested `Escape` focus restoration.
10. **Compositor-Only Motion, Offscreen Pause & Reduced Motion**:
    Animate exclusively `transform`, `opacity`, and SVG `stroke-dashoffset` across all five registered profiles (`checkbox-spring-pop`, `card-paper-lift`, `filter-pill-glide`, `progress-ring-ease`, `toast-slide-up`). Gate `<ScrollReveal>` behind `html.js-ready` with immediate mount viewport check and passive scroll fallback, pause ambient skeletons via `[data-offscreen="true"]`, and obey `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)`.
11. **Exclusive `@phosphor-icons/react` Iconography & Real Media**:
    Import verified symbols exclusively from `@phosphor-icons/react` (`ListChecks`, `Briefcase`, `CalendarCheck`, `Flag`, `Check`, `BookmarkSimple`, `MagnifyingGlass`, `Sparkle`, `SlidersHorizontal`, `Sun`, `Moon`). Provide descriptive `alt` text on local raster images or procedural SVG gauges—never use external stock placeholder URLs or bare empty image-slot text.
12. **Universal Skip Link, 4-State Completeness & Brand Hygiene**:
    Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page, ship styled Loading (`.cr-skeleton`), Empty, Error (`role="alert"`), and Toast (`role="status"`) views, use neutral entities (`Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `example.com`), and pass `npx uikits-md check career --dir .` + `tsc --noEmit`.

---

## 4. Quick Blueprint Recipes

- **Career & Task Workspace**: `TaskBoardShell` + compact greeting header (`"Today · 6 tasks · 3 active interviews"`) + 4-up metric strip with `<Sparkline />` + 2-column desktop split pairing `<PriorityTaskList />` (left `1.15fr`) with ranked `<MatchScoreCard />` recommendations (right `0.85fr`).
- **Editorial Productivity Landing**: Warm `#faf8f5` hero with crisp `Plus Jakarta Sans` H1 (`52px`, `-0.025em`), tactile coral CTA (`.cr-btn-tactile`) beside charcoal pill secondary CTA (`.cr-btn-pill`), floating white workspace preview card, dark charcoal (`--cr-band-dark`) role-pipeline band with `#34d399` emerald badges, mint-washed feature rows, and warm `--cr-peach-band` closing CTA + footer.
- **Candidate / Application Detail Drawer**: Independently scrollable right pane displaying role header, `<MatchScoreCard />` ring summary, highlighted interview takeaways wrapped in `.cr-mark` butter strokes, checklist of interview prep subtasks, and sticky `"Log Interview Note"` action footer.
- **Settings & Preferences Console**: 2-column layout with vertical rail (`Profile`, `Daily Capacity`, `Match Threshold`, `Notifications`) where saving minimum match threshold (`80%` → `90%`) or daily task goal (`5` → `8`) visibly updates target badges and workspace filters immediately.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: Painting light mode page canvases pure `#ffffff` everywhere (always anchor the page on `#faf8f5` warm paper so pure `#ffffff` cards float cleanly).
- **BANNED**: Hardcoding `#hex` fills or generic dark neutral utilities (`bg-zinc-950`, `bg-neutral-950`, `bg-black`, `text-black`) inside reusable TSX templates—always bind semantic `var(--...)` variables.
- **BANNED**: Oversized `rounded-2xl`, `rounded-3xl`, heavy `shadow-2xl`, or neon purple/indigo/fuchsia gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500` — blocked by `lint.json`).
- **BANNED**: White small text over `#059669` light emerald chips (`3.77:1` fails small-text AA); always pair `#059669` with `#1c1917` charcoal ink (`4.64:1 AA`) or use `#047857` (`--cr-highlight-ink`) over `#ecfdf5` mint wash (`5.21:1 AA`).
- **BANNED**: `filter: blur()` scroll reveals, individual `<ScrollReveal>` wrappers on horizontally scrolled cards inside `overflow-x-auto` containers, or animations without `prefers-reduced-motion` guards.
- **BANNED**: Any third-party trademarks, company names, external stock placeholder URLs, bare empty image-slot labels, or native browser `alert()` / `confirm()` popups.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

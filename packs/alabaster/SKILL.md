---
name: uikit-alabaster
description: Implements warm editorial AI workspaces, split Chat + Live Artifact studios, Cmd+K editorial command palettes, long-form reading surfaces, onboarding auth cards, data-viz, and quiet enterprise tooling using the Alabaster Warm Editorial design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates including CommandPalette & Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "alabaster"
  version: "2.2.0"
  category: "ai-editorial"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/alabaster-hero.webp"
---

# uikit-alabaster — Master Execution Protocol (v2.2.0)

You are building UI with the **Alabaster — Warm Editorial** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**CALM PAPER MANDATE:**
Never treat this pack as loose aesthetic inspiration. Build distraction-free, human-centric interfaces anchored on warm alabaster paper (`#faf9f5`), oat bands (`#f5f4ed`), parchment surfaces (`#f0eee6`), charcoal typography (`#141413`), `Newsreader` editorial serif headlines, muted terracotta action accents (`#d97757`), and interactive Split Chat + Live Artifact + `⌘K` Command Palette workflows **automatically on the very first pass**. The user must never have to follow up with *"add animations"*, *"support dark mode"*, *"fix mobile drawers"*, or *"replace broken placeholders"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and starter templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Product Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/EditorialCallout.tsx`, `templates/ResearchSplitEditorial.tsx` |
| **AI Chat + Live Artifact App** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2, §9), `MOTION.md`, `tokens.css` | `templates/ChatArtifactShell.tsx`, `templates/PromptComposer.tsx`, `templates/CommandPalette.tsx` |
| **Analytics / Eval Dashboards** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `DATA_VIZ.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/EditorialCallout.tsx`, `templates/ScrollReveal.tsx` |
| **Auth / Workspace Onboarding** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7), `ASSETS.md`, `tokens.css` | `templates/EditorialCallout.tsx`, `templates/ScrollReveal.tsx` |
| **Docs, Forms & Preferences** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§6, §8, §11), `ACCESSIBILITY.md`, `tokens.css` | `templates/EditorialCallout.tsx`, `templates/PromptComposer.tsx`, `templates/CommandPalette.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | All 7 templates verified across Light & Dark modes before handoff |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Newsreader` (`--font-newsreader` editorial display), `Inter` (`--font-inter` UI sans), and `JetBrains_Mono` (`--font-jetbrains-mono` technical mono) via `next/font/google` and attach all three font variable classes to `<html>`. Graceful Georgia / system-ui / ui-monospace fallbacks are built into `tokens.css`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Copy `tokens.css` contents into `src/app/globals.css` (or import `uikit-alabaster.tokens.css` and `tokens/tailwind.css` directly) immediately after `@import "tailwindcss";`. This registers both Light (`:root, [data-theme="light"], .light`) and Warm Obsidian Dark (`[data-theme="dark"], .dark`) token trees, semantic callout variables, and compositor `@keyframes` (`alPaperRise`, `alDrawerSlide`, `alHaloPulse`, `alSkeletonPulse`).
3. **Install All 7 Starter Primitives**:
   Copy `templates/ScrollReveal.tsx`, `templates/ChatArtifactShell.tsx`, `templates/PromptComposer.tsx`, `templates/EditorialCallout.tsx`, `templates/ResearchSplitEditorial.tsx`, `templates/Sparkline.tsx`, and `templates/CommandPalette.tsx` into `src/components/uikit-alabaster/` (the `uikits-md add alabaster` CLI command installs them automatically).
4. **Dependencies & When NOT to Use**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Do **not** use for native mobile (React Native), neon arcade games, or ultra-dense dark-only high-frequency trading terminals where warm editorial pacing conflicts with sub-millisecond visual alerts.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or modify UI under `uikit-alabaster`, all 12 behaviors below MUST be implemented automatically:

1. **Warm Paper Ground & Full Semantic Variables**: Bind `<body>`, shells, cards, and inputs exclusively to semantic CSS variables (`bg-[var(--background)]`, `bg-[var(--surface)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `border-[var(--border)]`)—never hardcode `#ffffff` or `#faf9f5` inside TSX—so Light (`#faf9f5`) and Warm Obsidian Dark (`#1a1917`) switch seamlessly. Reserve `--card` (`#ffffff` in light mode) for inner elevated composers, modals, and live artifact viewers.
2. **Serif Display + Clean Sans Pairing**: Render display `<h1>`/`<h2>` (`clamp(34px, 4.8vw, 64px)`, regular `400`–`500`, `-0.02em` tracking) in `Newsreader` (`.al-display`) alongside legible `Inter` body prose (`15px`–`16px`, `line-height: 1.65`, `max-w-[68ch]`) and `JetBrains Mono` (`tabular-nums`) for metrics, dates, shortcuts, and artifact versions.
3. **Charcoal & Terracotta Action Discipline**: On editorial landing heroes and onboarding forms (`example.com`), use solid `--primary` (`#141413` light / `#f5f3ec` dark) for primary CTAs (`Start reading`, `Continue with email`); inside active workspaces, reserve terracotta `--accent` (`#d97757` light / `#e08868` dark) for `New chat`, composer Send arrows, active indicators, and key focal highlights.
4. **Split Chat + Live Artifact + `⌘K` Command Palette**: Pair the collapsible `--surface` chat history sidebar (`ChatArtifactShell.tsx`), `<= 68ch` conversational thread, bottom `rounded-[18px]` `PromptComposer`, slide-in right-hand Live Artifact viewer (`v2 · Live` + working Copy button), and global `Cmd/Ctrl+K` `CommandPalette.tsx` for quick prompts and document jumps.
5. **50/50 Editorial Onboarding & Publication Index**: Structure auth/onboarding with a centered serif headline + `rounded-[18px]` card beside a warm editorial desk photograph (`/media/alabaster-editorial-desk.webp`); pair research/editorial highlights with `ResearchSplitEditorial.tsx` (`1px` hairline rules and `tabular-nums` publication dates).
6. **Soft Stone Hairlines & Organic Radii**: Connect surfaces via `1px solid var(--border)` (`#dedcd1` light / `#3a3832` dark) and comfortable `8px`–`18px` radii (`--radius-sm` `8px`, `--radius-md` `12px`, cards `14px`, composer `18px`) without boxy harsh shadows (`shadow-2xl` and `rounded-3xl` are banned).
7. **Calm Non-Jarring Editorial Feedback**: Communicate informational notes, verified citations, and gentle attention notices using semantic callout tokens via `EditorialCallout.tsx` (`info` slate blue `#6a9bcc`, `verified` sage olive `#788c5d`, `terracotta` `#d97757`) that invert cleanly in dark mode.
8. **Keyboard-First Navigation & Terracotta Halos**: Wire `Cmd/Ctrl+K` to open `CommandPalette`, `ArrowUp`/`ArrowDown` + `Enter` to select items, `Enter` to submit `PromptComposer` (`Shift+Enter` for newline), and nested `Escape` to close palette, mobile drawer, or artifact panel cleanly with `2px solid var(--focus-ring)` focus indicators.
9. **Compositor-Only Calm Motion & Offscreen Pause**: Apply `ScrollReveal.tsx` (`480ms cubic-bezier(0.165, 0.84, 0.44, 1)`, zero `blur()`), `.al-paper-rise` on dialogs, `.al-drawer-slide` on right-hand drawers, `.al-halo-pulse` on live status dots, and `.al-arrow-cta` (`220ms`) on link chevrons. Never wrap individual cards inside `overflow-x-auto` tracks in `<ScrollReveal>`, pause offscreen ambient pulses via `[data-offscreen="true"]`, and honor `prefers-reduced-motion: reduce`.
10. **Complete App State Parity**: Ship every async and workspace surface with styled warm parchment `.al-skeleton` loading skeletons, calm Empty Thread starter cards, inline validation errors (`var(--destructive)`), retryable error banners, and quiet bottom-right toast notifications.
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects an editorial photograph, hero desk study (`/media/alabaster-editorial-desk.webp`), avatar, spot illustration, or OAuth identity logo, supply a real verified `<img>` pointing to `public/media/alabaster-*` or `public/generated/alabaster-*`, or an official multi-path `<svg>` mark. If a required raster visual does not exist yet in `public/`, invoke your image-generation tool automatically using `ASSETS.md` prompts before finishing.
12. **Universal Skip Link, Accessible Data-Viz & Responsive Verification**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page, pair every `<Sparkline>` with its built-in `<table className="sr-only">` fallback, verify zero horizontal overflow at `390×844` and `1440×900`, and pass every check in `CHECKLIST.md` + `npx uikits-md check alabaster --dir .`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Pure-black `#000000` (`bg-black`), cold blue-gray dark shells (`bg-slate-950`), neon purple/indigo gradients (`from-indigo-500`), or hyper-saturated cyberpunk glows.
- **BANNED**: `rounded-3xl`, `shadow-2xl` on static cards, or unstyled browser dialogs (`alert()`, `confirm()`, `prompt()`).
- **BANNED**: Edge-to-edge full-screen unreadable prose exceeding `72ch` column width, or hardcoded `#hex` colors inside non-canvas TSX components that break Dark Mode.
- **BANNED**: Fake CSS gradient boxes masquerading as editorial photos, empty `"Image here"` blocks, stock placeholder URLs (`placeholder.com`, `picsum.photos`), raw single-character OAuth placeholders (`"G"`, `"A"`, `"✳"`), or any third-party trademarks or brand assets.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

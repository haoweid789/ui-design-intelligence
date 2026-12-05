---
name: uikit-slidecraft
description: Implements AI presentation studios, interactive slide outline editors, theme gradient switchers, live pitch decks, share analytics tables, pricing grids, auth screens, and settings consoles using the Slidecraft — AI Decks design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Dark/Light mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "slidecraft"
  version: "2.2.0"
  category: "creative-decks"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/slidecraft-hero.webp"
---

# uikit-slidecraft — Master Execution Protocol (v2.2.0)

You are building production AI presentation builders, visual storytelling decks, outline editors, and audience share-link portals with the **Slidecraft — AI Decks** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route scaffolding beyond the 7 Slidecraft starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose visual inspiration. Apply Slidecraft's starry twilight-navy `#0c1024` canvas and `#161c3a` soft `16px` (`1rem`) deck cards (`#f7f9ff` / `#ffffff` in Light sky-paper mode), luminous `#38bdf8` sky primary pills ALWAYS paired with deep `#081521` midnight ink (`8.60:1` AAA — never white text on `#38bdf8`), `#a78bfa` lavender AI callouts, Plus Jakarta Sans display headlines with tight negative tracking, specular top-edge hairlines, GPU-composited glide motion, and full Dark/Light parity **automatically on the very first pass**. The user must never have to follow up with *"fix button contrast"*, *"wire up slide switching"*, *"add dark/light mode"*, or *"make the hero interactive"*.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md`, `tokens.css`, and `lint.json` first, then load the companion specifications and drop-in templates for the target surface:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Deck Studio Landing & Interactive Hero Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/DeckCanvasShell.tsx`, `templates/ThemeGradientPicker.tsx`, `templates/ScrollReveal.tsx`, `templates/StatusBadge.tsx` |
| **Slide Outline Editor & Live Canvas** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/DeckCanvasShell.tsx`, `templates/SlideOutlineStage.tsx`, `templates/ThemeGradientPicker.tsx`, `templates/CommandPalette.tsx` |
| **Deck Library & Viewer Share Analytics** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `DATA_VIZ.md`, `CONTENT.md`, `tokens.css` | `templates/DeckCanvasShell.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Command Palette (`⌘K`) & Keyboard Flows** | `DESIGN.md`, `ACCESSIBILITY.md`, `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/DeckCanvasShell.tsx` |
| **Pricing Plans, Auth & Studio Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§9), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/DeckCanvasShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check slidecraft --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700", "800"]`, `--font-plus-jakarta-sans`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`) via `next/font/google`, attach both CSS variable classes to `<html>`, and apply `.sc-root bg-[var(--background)] text-[var(--foreground)] antialiased` to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Preserve both Dark (`:root, [data-theme="dark"], .dark`) and Light (`[data-theme="light"], .light`) scopes, compositor keyframes, `.sc-reveal`, and `[data-offscreen="true"]` pause guards.
3. **Install All 7 Starter Primitives**:
   Copy `DeckCanvasShell.tsx`, `SlideOutlineStage.tsx`, `ThemeGradientPicker.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-slidecraft/`.
4. **Dependencies & Scope**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react`.
   - Use `@phosphor-icons/react` exclusively (`weight="regular"` for toolbar tools, `weight="fill"` for active theme swatches, status badges, and star ratings).

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Twilight-to-Sky Surface Architecture**:
   Ground dark studios on `var(--background)` (`#0c1024`) with `var(--surface)` (`#161c3a`) deck cards, specular top hairlines (`var(--sc-shadow-card)`), and subtle radial sky glow (`var(--sc-sky-horizon)`). In Light sky-paper mode, switch cleanly to `#f7f9ff` canvas and `#ffffff` crisp cards.
2. **AAA Luminous Sky Contrast Discipline**:
   ALWAYS pair `var(--primary)` (`#38bdf8` in dark mode) with `var(--primary-foreground)` (`#081521` midnight ink = `8.60:1` AAA). Never place white text on `#38bdf8`. In Light mode, switch `--primary` to `#0369a1` with `#ffffff` ink (`5.93:1` AA).
3. **16px Rounded Deck Geometry & Pill Actions**:
   Apply `1rem` (`16px`, `--radius`) to slide cards and stage frames, `0.5rem` (`8px`) to outline thumbnails and inputs, and `9999px` (`--radius-pill`) to primary CTAs, layout tabs, and filter pills.
4. **Tight Display Tracking & `tabular-nums` Telemetry**:
   Use `Plus Jakarta Sans` at `-0.025em` to `-0.03em` tracking for deck titles and hero statements; enforce `font-mono tabular-nums` on slide counts (`01 / 05`), completion percentages, dwell seconds, and pricing figures formatted with `.toLocaleString("en-US")`.
5. **Interactive Slide Outline Stage (`SlideOutlineStage.tsx`)**:
   Ship working multi-slide selection, layout switching (`Hero`, `Split Metrics`, `Timeline`, `Quote`), inline slide title editing, speaker-note visibility toggle, and 16:9 / 4:3 stage aspect controls.
6. **Live Theme Gradient Switcher (`ThemeGradientPicker.tsx`)**:
   Provide selectable sky-palette themes (`Twilight`, `Dawn`, `Nebula`, `Ice`) bound strictly to CSS variables (`var(--sc-deck-gradient-*)`) with `aria-pressed` states and instant stage preview updates.
7. **100% Semantic CSS Variables Across Dark & Light**:
   Never hardcode hex literals (`#0c1024`, `#38bdf8`, `#ffffff`) or generic dark classes (`bg-zinc-950`, `bg-neutral-950`) in reusable TSX templates—consume semantic `var(--*)` variables everywhere.
8. **Keyboard Command Palette (`⌘K`) & Capture-Phase Escape**:
   Bind `Cmd+K` / `Ctrl+K` to `<CommandPalette />` (`role="dialog" aria-modal="true"`) with `↑`/`↓`/`Enter`/`Esc` traversal and nested Escape handling so dropdowns close before modals.
9. **Compositor-Only Motion & Offscreen Pause**:
   Animate only `transform` and `opacity` using `--sc-ease-glide`, `--sc-ease-snap`, and `--sc-ease-lift`. Wrap below-fold sections in `<ScrollReveal>` (with immediate viewport check), pause ambient sky drift under `[data-offscreen="true"]`, and honor `prefers-reduced-motion: reduce` and `scripting: none`.
10. **Complete 4-State Application Coverage**:
    Every deck library, share drawer, and slide editor ships Loading skeletons, Empty states with filter reset buttons, Error banners with Retry actions, and accessible `role="status"` confirmation toasts.
11. **Hero Card & Technical SVG Craft**:
    Never draw real-world objects with clipart `<svg>` polygons. Build interactive slide-stage hero cards with specular hairline frames, labeled coordinate axes, opaque rounded pill badges (`rx="6"`) that never collide with curves or neighboring labels, and live controls.
12. **Skip Link, Brand-Safe Copy & Automated Verification**:
    Render a skip-to-content anchor first on every route, use neutral original deck scenarios (`Northstar Studio`, `Kestrel Cloud`, `Arbor Health`, `Helios Energy`, `example.com`), verify `0px` horizontal overflow from `390px` to `1440px`, and pass `uikits-md check slidecraft` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: White text on `#38bdf8` luminous sky buttons, badges, or active tabs (always use `var(--primary-foreground)` `#081521` in dark mode).
- **BANNED**: Hardcoded hex values or `bg-zinc-950` / `bg-neutral-950` inside reusable TSX templates.
- **BANNED**: Generic neon purple-to-pink vibecode gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `from-pink-500`) or `rounded-3xl` panels.
- **BANNED**: Unlabeled or colliding SVG chart labels, empty right-half hero areas, or animations lacking `prefers-reduced-motion` and offscreen pause guards.
- **BANNED**: Any third-party presentation company names, external stock placeholder URLs, empty image placeholder rectangles, or unstyled browser `alert()` dialogs.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

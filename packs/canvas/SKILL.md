---
name: uikit-canvas
description: Implements cohesive landing pages, multiplayer design studios, interactive token & Auto-Layout inspectors, command palettes, auth flows, forms, docs, settings, and data visualizations using the Canvas — Multiplayer Studio design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "canvas"
  version: "2.2.0"
  category: "design-tools"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/canvas-hero.webp"
---

# uikit-canvas — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Canvas — Multiplayer Studio** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + empirical subpage and governance specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application needs extended form primitives or multi-route page skeletons beyond the 7 Canvas starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose mood-board inspiration. Apply the crisp `#ffffff` / `#fafafa` marketing studio ↔ `#1e1e1e` / `#252526` / `#2c2c2c` dark design tool duality, ambient violet+lime mesh wash (`--cv-mesh-ambient`), `400`-weight `-0.02em` tightly kerned hero headlines (`"kern" 1`), `inset 0 0 0 1px` frames (`--cv-inset-frame`), `0 24px 70px` stage shadows (`--cv-shadow-stage`), multiplayer artboards (`MultiplayerStage.tsx`), Auto-Layout token inspectors (`TokenInspectorPanel.tsx`), compositor-only glide motion, keyboard shortcuts, accessibility landmarks, and verified real media **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"wire up ⌘K"*, *"make it responsive"*, or *"replace those placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Gallery Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/MultiplayerStage.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Multiplayer Canvas Editor** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2, §9), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StudioCanvasShell.tsx`, `templates/MultiplayerStage.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Auto-Layout & Token Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9), `DATA_VIZ.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/TokenInspectorPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Command Palette & Navigation** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§2, §6), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StudioCanvasShell.tsx`, `templates/CommandPalette.tsx` |
| **Team Libraries, Tables & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§6, §8, §10–§11), `CONTENT.md`, `DATA_VIZ.md`, `tokens.css` | `templates/StudioCanvasShell.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§7), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check canvas --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup actions before authoring feature components:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600"]`, `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, `--font-jetbrains-mono`) via `next/font/google`. Attach both CSS variable classes to `<html>` and apply `.cv-root` (`font-feature-settings: "kern" 1`, `bg-[var(--background)]`, `text-[var(--foreground)]`, `antialiased`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility mapping) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) scopes are loaded intact.
3. **Install All 7 Starter Primitives**:
   Copy `templates/StudioCanvasShell.tsx`, `templates/MultiplayerStage.tsx`, `templates/TokenInspectorPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-canvas/` (`npx uikits-md add canvas --platform all --out .` installs them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install peer packages: `npm install @phosphor-icons/react` (strictly enforced by `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"` / `weight="fill"`), marking decorative icons adjacent to labels with `aria-hidden="true"`.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you build or update UI under `uikit-canvas`, enforce all 12 engineering contracts automatically:

1. **Crisp Studio Duality & 100% Semantic CSS Variables**:
   Anchor marketing galleries on Light mode (`#ffffff` / `#fafafa` + `--cv-mesh-ambient`) and design workspace shells on Dark studio surfaces (`#1e1e1e` / `#252526` / `#2c2c2c`) via semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--accent)`, `var(--highlight)`). Zero hardcoded `#hex` utilities or redundant `#hex` fallbacks inside reusable React UI templates.
2. **Multiplayer Cursor, Selection & Status Semantics**:
   Reserve `--accent` (`#0d99ff`) for active selection outlines, tool toggles, and focus rings; `--highlight` (`#a259ff`) for collaborator cursor badges and component variants; `--success` (`#14ae5c` / `#34d399`) for published token states; and `--destructive` (`#f24e1e` / `#ff6b4a`) for sync conflicts and destructive warnings. Pair small Light-mode labels with `--accent-ink`, `--highlight-ink`, `--success-ink`, `--warning-ink`, and `--destructive-ink` for verified WCAG 2.2 AA contrast.
3. **Weight `400` Editorial Display & Optical Kerning (`"kern" 1`)**:
   Render primary hero `<h1>` at `clamp(38px, 5vw, 72px)` (`86px` on pricing hero tiers) at weight `400` with `-0.02em` (`-1.44px`) tracking, paired with `14px` `+0.5px`-tracked eyebrows and `JetBrains Mono` `tabular-nums` coordinates (`X`, `Y`, `W × H`, `gap`, `radius`).
4. **Inset Hairlines, Layered Elevation & Disciplined Radii**:
   Frame studio artboards with `--cv-inset-frame` (`inset 0 0 0 1px`) and `--cv-shadow-stage` (`0 24px 70px`), floating tool docks with `--cv-shadow-dock`, and panels with disciplined radii (`4px` default `--radius` chips/badges, `8px` buttons/inputs, `12px` studio panels/docks, `16px` floating artboards, `9999px` exclusively for collaborator cursor pills and swatch dots).
5. **Interactive Multiplayer Stage (`MultiplayerStage.tsx`)**:
   Wire real state for tool switching (`Move`, `Frame`, `Pen`, `Comment` with `aria-pressed`), artboard preset selection (`Hero Frame`, `Pricing Card`, `Token Sheet`), corner-radius range inspection, and gently drifting collaborator cursors that pause automatically when offscreen (`data-offscreen="true"`).
6. **Interactive Auto-Layout & Token Inspector (`TokenInspectorPanel.tsx`)**:
   Wire real state for Row/Column axis toggles (`aria-pressed`), Item Gap range (`4px`–`24px`), Corner Radius range (`0px`–`24px`), and semantic fill-token swatches (`--accent`, `--highlight`, `--success`, `--destructive`) updating a live bounded frame in real time.
7. **Keyboard Command Palette (`⌘K`) & Accessible Navigation Shell**:
   Bind `Cmd+K` / `Ctrl+K` globally to `<CommandPalette />` with `ArrowUp`/`ArrowDown` highlight traversal, `Enter` execution, and `Escape` dismissal. In `<StudioCanvasShell />`, expose `aria-current="page"` on active views and render mobile nav in `role="dialog" aria-modal="true"` with body scroll lock, `Escape` close, and focus restoration to the menu toggle.
8. **Compositor-Only Glide Motion & Horizontal-Track Safety**:
   Use `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-glide`), `cvFadeRise`, `cvCursorGlide`, `cvPromptPop`, and `cvSelectionMarch` exclusively on GPU-composited properties (`transform`, `opacity`, `stroke-dashoffset`). Wrap below-the-fold sections in `<ScrollReveal delayMs={...}>` and ALWAYS wrap the **outer** `overflow-x-auto` track container rather than individual off-screen right cards so zero elements remain stuck at `opacity: 0`.
9. **Offscreen Pause, Reduced Motion & No-JS Safety**:
   Honor `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `@media (forced-colors: active)` in CSS and `window.matchMedia` in hooks. Pause ambient cursor float, selection marquee, and skeleton shimmer loops whenever `[data-offscreen="true"]` is set.
10. **Complete 4-State Application Parity**:
    Ship every studio and data surface with styled **Ready**, **Loading Skeleton** (`.cv-skeleton-shimmer` matching final geometry), **Empty Layer State** (`"No layers on page"` + `+ New Frame` CTA), **Sync Error Banner** (`var(--destructive)` wash + concrete code + `Retry`), and **Toast Notifications** (`role="status" aria-live="polite"`).
11. **Verified Local Media, Live DOM Artboards & Multi-Path SVG Marks**:
    Prefer live bounded DOM/SVG artboards for UI previews and verified local `<img>` assets from `/media/canvas-*.webp` or `/generated/canvas-*.webp` (`complete === true && naturalWidth > 0`) for editorial visuals. Never ship gray boxes, stock placeholder URLs, or single-letter OAuth icons.
12. **Universal Skip Link, Settings Propagation & Pre-Flight Gate**:
    Render `<a href="#main-content">` as the first focusable control on every route (including standalone landing pages), ensure saved Settings preferences update live across target workspace views, verify zero horizontal overflow at `390×844` and `1440×900`, and pass `CHECKLIST.md` + `npx uikits-md check canvas --dir .` + `tsc --noEmit`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#ffffff`, `#1e1e1e`, `#0d99ff`, `#a259ff`, or `text-white` inside reusable application templates without semantic CSS variable indirection for Light ↔ Dark parity.
- **BANNED**: Heavy `800`/`900` weights (`font-extrabold`, `font-black`) on hero headlines—preserve Canvas's signature weight `400` `-0.02em` tightly kerned display voice.
- **BANNED**: `rounded-3xl`, generic indigo/purple cyber gradients (`bg-gradient-to-r from-indigo-500`), or generic neutral darks (`bg-slate-900`, `bg-zinc-950`)—all explicitly blocked by `lint.json`.
- **BANNED**: `filter: blur()` scroll reveals or unpaused infinite ambient animations offscreen.
- **BANNED**: Third-party trademarks or brand assets, borrowed product proof points, stock placeholder URLs (`placeholder.com`, `picsum.photos`), bare `"Image here"` blocks, or ASCII tool icons (`->`, `x`).
- **BANNED**: Unstyled browser `alert()` / `confirm()` dialogs, dead settings forms whose saved state has no effect, or elements left stuck at `opacity: 0`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

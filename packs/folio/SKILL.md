---
name: uikit-folio
description: Implements cohesive landing pages, collaborative block workspaces, slash-command editors, relational database table/board views, command palettes, auth flows, forms, docs, settings, and data visualizations using the Folio — Block Workspace design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Light/Dark mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "folio"
  version: "2.2.0"
  category: "productivity-docs"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/folio-hero.webp"
---

# uikit-folio — Master Execution Protocol (v2.2.0)

You are building production web interfaces with the **Folio — Block Workspace** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form primitives or multi-route page skeletons beyond the 7 Folio starter templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose mood-board inspiration. Apply the warm paper and stone luminance hierarchy (`#ffffff` / `#f7f6f3` / `#f6f5f4` in Light; `#191918` / `#242423` / `#20201f` in Dark), contextual pastel callout washes (`--fl-tint-blue`, `--fl-tint-amber`, `--fl-tint-pink`, `--fl-tint-green`), `"lnum" 1, "locl" 0, "ss01" 1` OpenType typography, whisper multi-stop card elevation (`--fl-shadow-card`), interactive slash-command block editing (`BlockSlashEditor.tsx`), relational database table/board rollups (`DatabaseRollupView.tsx`), keyboard controls (`⌘K`, `/`, `Esc`), reduced-motion safety, and verified local media **automatically on the very first pass**. The user must NEVER have to follow up with *"add animations"*, *"fix dark mode"*, *"wire up keyboard shortcuts"*, *"make it responsive"*, or *"replace placeholder boxes"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the surface you are building:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Marketing / Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/BlockSlashEditor.tsx`, `templates/DatabaseRollupView.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Block Editor / Document Canvas** | `DESIGN.md`, `APP_PATTERNS.md` (§1, §9), `MOTION.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/BlockWorkspaceShell.tsx`, `templates/BlockSlashEditor.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Relational Database & Board** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §9), `DATA_VIZ.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/DatabaseRollupView.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/ScrollReveal.tsx` |
| **Command Palette & Quick Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/CommandPalette.tsx`, `templates/BlockWorkspaceShell.tsx` |
| **Auth (`/login`, `/signup`, `/magic-link`)** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7), `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Settings, Team, Forms & Modals** | `DESIGN.md`, `APP_PATTERNS.md` (§5–§6, §8, §10–§11), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/BlockWorkspaceShell.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check folio --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

Complete all four setup steps before writing feature routes or blocks:

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`weight: ["400", "500", "600", "700"]`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`, attach both variable classes to `<html>`, and apply `.fl-root` (`font-feature-settings: "lnum" 1, "locl" 0, "ss01" 1; background-color: var(--background); color: var(--foreground);`) to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (and `tokens/tailwind.css` for Tailwind v4 `@theme` utility classes) immediately after `@import "tailwindcss";` in `src/app/globals.css`. Verify both Light (`:root`, `[data-theme="light"]`, `.light`) and Dark (`[data-theme="dark"]`, `.dark`) semantic token scopes, contextual pastel tint tokens (`--fl-tint-*`), whisper shadows, and compositor-only motion classes activate cleanly.
3. **Install All 7 Starter Primitives**:
   Ensure `templates/BlockWorkspaceShell.tsx`, `templates/BlockSlashEditor.tsx`, `templates/DatabaseRollupView.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` are installed in `src/components/uikit-folio/` (`npx uikits-md add folio --platform all --out .` copies them automatically).
4. **Peer Dependencies & Scope Boundaries**:
   - Install peer dependencies: `npm install @phosphor-icons/react` (strictly required icon library per `lint.json`).
   - Compatible with React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.
   - Do **not** use for native mobile (React Native) or runtime CSS-in-JS stacks that prevent CSS custom property cascading for `[data-theme="dark"]` / `.dark`.

---

## 3. The 12-Point Automatic First-Pass Contract

Every time you create or update UI under `uikit-folio`, enforce all 12 contracts automatically:

1. **Warm Paper & Stone Hierarchy with 100% Semantic CSS Variables**:
   Anchor reading canvases on `var(--background)` (`#ffffff` Light / `#191918` Dark), workspace chrome on `var(--surface)` (`#f6f5f4` / `#20201f`), warm secondary strips on `var(--app-bg)` (`#f7f6f3` / `#242423`), and metadata on `var(--muted-foreground)` (`#6f6e69` / `#a6a5a0`). Never hardcode `#hex` utilities or redundant `#hex` fallbacks inside reusable TSX templates.
2. **Contextual Pastel Tint Pairings**:
   Differentiate callout blocks, database status pills, and category tags using semantic tint triads (`--fl-tint-blue` / `--fl-tint-blue-ink` / `--fl-tint-blue-border`, `--fl-tint-amber`, `--fl-tint-pink`, `--fl-tint-green`) so Light pastels and Dark jewel washes maintain verified AA legibility automatically.
3. **Editorial Radius Discipline (`0.375rem` Default) & Whisper Elevation**:
   Enforce `--radius: 0.375rem` (`6px`) on buttons, inputs, block rows, and nav tabs, `12px` (`0.75rem`) on cards and database containers, and `9999px` strictly on compact status/filter pills. Communicate resting depth with `1px solid var(--border)` + `--fl-shadow-card`, reserving `--fl-shadow-popover` exclusively for floating slash menus, dialogs, and `<CommandPalette />`.
4. **OpenType Typography & Tabular Figures**:
   Render Hero Display H1 at `clamp(38px, 5vw, 80px)` weight `500` with `"lnum" 1, "locl" 0, "ss01" 1` and tight negative tracking (`-0.02em`). Enforce `font-mono tabular-nums` on every database point sum, page count, completion ratio, latency figure, and timestamp.
5. **Interactive Slash Block Editing (`BlockSlashEditor.tsx`)**:
   Wire `/` or `+ Insert Block` to open a spring-animated `<ul role="listbox">` (`.fl-pop-in`) supporting callouts, checkable to-do rows (`role="checkbox"`, live `completed/total` ratio), and monospace code snippets, closing cleanly on `Escape`.
6. **Relational Database Table ↔ Kanban Parity (`DatabaseRollupView.tsx`)**:
   Share identical mutable row state across Table and Board modes with live status filtering, click-to-cycle status pills, inline item creation, and a persistent `COUNT` / `SUM POINTS` monospace rollup footer.
7. **Keyboard Command Palette (`⌘K`) & Drawer Focus Management**:
   Bind `Cmd/Ctrl+K` to open `<CommandPalette />` with `ArrowUp`/`ArrowDown` selection, `Enter` execution, and nested `Escape` dismissal. Give mobile drawers `role="dialog"`, `aria-modal="true"`, body scroll lock, backdrop dismissal, and focus restoration to the menu toggle.
8. **Compositor-Only Motion & Horizontal-Track Safety**:
   Use `--ease-spring` (`180ms`) for slash menus, `--ease-snappy` (`200ms`) for `.fl-arrow-cta` `+3px` chevron slides, `--ease-drawer` (`260ms`) for collapsible sidebars and `.fl-accordion-body` toggle blocks, and `<ScrollReveal delayMs={idx * 65}>` for below-the-fold sections. For horizontal scroll rails (`overflow-x-auto`), always wrap the **outer track** in `<ScrollReveal>` so off-screen right cards never stall at `opacity: 0`.
9. **Offscreen Pause, Reduced Motion & No-JS Fallback**:
   Honor `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` in `tokens.css` and `window.matchMedia` inside `ScrollReveal.tsx`. Mark offscreen ambient blocks (`fl-caret`, `fl-skeleton`) with `data-offscreen="true"` so animations pause cleanly offscreen.
10. **Complete 4-State App & Settings Propagation**:
    Every async or database view MUST provide **Ready**, **Loading Skeleton** (`.fl-skeleton` matching row geometry), **Empty State** (dashed `var(--border)` frame + Phosphor icon + primary CTA), **Error Banner** (`var(--destructive-wash)` + `Retry`), and **Toast** (`role="status"`). Saved workspace preferences in Settings must visibly update target views (workspace name, sidebar density, default database view, or theme mode).
11. **Mandatory Real Media & Icon Discipline**:
    Render editorial covers, spot illustrations, and avatars as verified local `<img>` assets from `/media/folio-*.webp` or `/generated/folio-*.webp` (`complete === true && naturalWidth > 0`, invoking `image-generator` with `ASSETS.md` prompts when absent). Use `@phosphor-icons/react` exclusively for UI controls and crisp multi-path `<svg>` marks for OAuth/SSO buttons.
12. **Universal Skip Link, Brand Safety & CLI Gate**:
    Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` as the first focusable element on every page, verify zero overflow at `390×844` and `1440×900`, ensure zero third-party trademarks appear anywhere, and pass `CHECKLIST.md`, `npx uikits-md check folio --dir .`, and `tsc --noEmit` before handoff.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding `#ffffff`, `#f7f6f3`, `#191918`, raw Tailwind palette classes (`bg-emerald-500`, `bg-slate-900`, `bg-zinc-950`), or `#hex` fallbacks inside `var(...)` in reusable React templates—doing so breaks Light ↔ Dark semantic parity.
- **BANNED**: Sluggish `filter: blur()` transitions inside scroll reveals, slash menus, or popover entrances—keep every animation strictly GPU-composited (`transform`, `opacity`).
- **BANNED**: `rounded-3xl`, heavy drop shadows (`shadow-xl`, `shadow-2xl`), `backdrop-blur-3xl`, or glowing purple/indigo gradients (`bg-gradient-to-r from-indigo-500`, `bg-gradient-to-r from-purple-500`) behind document typography.
- **BANNED**: Third-party trademarks or brand assets, borrowed product copy, external placeholder-image hosts, bare `"Image here"` rectangles, raw ASCII UI arrows (`▾`, `›`, `->`), or unstyled `alert()` / `confirm()` dialogs.
- **BANNED**: Static pages missing `<ScrollReveal>`, missing `:focus-visible` outlines, or leaving below-the-fold cards stuck at `opacity: 0`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

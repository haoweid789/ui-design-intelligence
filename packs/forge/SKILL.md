---
name: uikit-forge
description: Implements tactile dark-first and dual-mode AI code editors, interactive patch diff queues, block-based developer terminals, multi-pane IDE workbenches, command palettes, developer marketing pages, SDK docs, settings consoles, auth flows, and engineering telemetry dashboards using the Forge — AI Code IDE design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "forge"
  version: "2.2.0"
  category: "devtools-ide"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/forge-hero.webp"
---

# uikit-forge — Master Execution Protocol (v2.2.0)

You are building production developer-tool interfaces with the **Forge — AI Code IDE** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) when a project needs the broader 27-component and 6-page-recipe web skeleton.

**FIRST-PASS PRECISION MANDATE:**
Never treat this pack as a generic dark developer theme. Apply the warm obsidian surface ladder (`#111113` canvas -> `#141417` editor gutter -> `#18181c` elevated pane -> `#1f1f25` raised dialog), crisp `rgba(255, 255, 255, 0.09)` split-pane hairlines, `Inter` calm editorial display headings (`weight 400–500`, tight negative tracking) paired with ubiquitous `JetBrains Mono` (`tabular-nums`) code and terminal blocks, `#f59e0b` warm amber focal actions (always paired with `#111113` obsidian ink for `8.78:1 AAA`), `#38bdf8` sky syntax highlights, semantic emerald `#22c55e` / rose `#f43f5e` diff washes, compositor-only motion, keyboard-first flows (`⌘K`, `J`/`K`, nested `Esc`), and full Light warm code paper (`#f7f7f5`) parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Read `DESIGN.md` and `tokens.css` first, then load the companion specification files and starter templates matching the active surface:

| User Task | Required Spec Files | Machine Tokens & Rules | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Developer Tool Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/PatchDiffViewer.tsx`, `templates/BlockTerminalPanel.tsx`, `templates/StatusBadge.tsx` |
| **AI Code IDE Workbench & Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§5), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/IdeWorkbenchShell.tsx`, `templates/PatchDiffViewer.tsx`, `templates/BlockTerminalPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive Patch Diff & Code Review** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/PatchDiffViewer.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Block Command Terminal & CI Runner** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/BlockTerminalPanel.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Command Palette & Keyboard Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/IdeWorkbenchShell.tsx` |
| **SDK / API Documentation Portal** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/BlockTerminalPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Pricing, Auth, Settings & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/IdeWorkbenchShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Agent Velocity & Build Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check forge --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both font variables to `<html>` and apply `.fg-root` on `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (or `uikit-forge.tokens.css`) and `tokens/tailwind.css` directly below `@import "tailwindcss";` in `src/app/globals.css`. This activates the default warm obsidian dark palette (`:root, [data-theme="dark"], .dark`), warm code paper light palette (`[data-theme="light"], .light`), Tailwind v4 `@theme` bindings, and all 6 compositor keyframes.
3. **Install All 7 Starter Templates**:
   Run `npx uikits-md@latest add forge --platform all --out .` (or copy `templates/*.tsx` into `src/components/uikit-forge/`). Install `@phosphor-icons/react` as the sole UI icon dependency.
4. **Theme Polarity Switching**:
   Toggle `data-theme="light"` / `.light` and `data-theme="dark"` / `.dark` on `<html>` or an isolated workbench preview frame. Every template consumes semantic CSS variables exclusively so polarity switches instantaneously without layout shifts.

---

## 3. First-Pass Mandatory Execution Rules (12-Point Contract)

1. **Warm Obsidian Canvas & Recessed Gutter Architecture**: Anchor dark screens on `#111113` (`var(--background)`), ground activity rails in `#0c0c0e` (`var(--app-bg)`), set file trees and line-number gutters to `#141417` (`var(--fg-gutter)`), and elevate active panes to `#18181c` (`var(--surface)`). Light mode switches smoothly to `#f7f7f5` warm code paper, `#f1f1ed` gutter, and `#ffffff` panes.
2. **Hairline Split Dividers Instead of Heavy Drop Shadows**: Separate workbench panes, diff headers, and terminal blocks with crisp `1px solid var(--border)` (`rgba(255, 255, 255, 0.09)` dark; `rgba(20, 20, 22, 0.11)` light). Reserve shadows strictly for floating overlays (`--fg-shadow-palette`) and subtle pane rims (`--fg-shadow-pane`).
3. **High-Contrast Warm Amber Focal Discipline**: Reserve warm amber (`var(--primary)` — `#f59e0b` dark, `#b45309` light) strictly for primary workbench actions (`Apply Patch`, `Run Agent`, `Commit Queue`), active tab indicator bars, and `2px` `:focus-visible` keyboard rings. ALWAYS pair dark `#f59e0b` with `#111113` (`--primary-foreground`, `8.78:1 AAA`) — NEVER white text on `#f59e0b`.
4. **Sky Syntax Highlight & Semantic Diff Washes**: Use sky (`var(--highlight)` — `#38bdf8` dark, `#0369a1` light) for syntax identifiers, active Git branches, and symbol links. Encode patch additions with `--diff-add-wash` + `--fg-diff-add-ink` (`#22c55e` / `#4ade80`) and removals with `--diff-remove-wash` + `--fg-diff-remove-ink` (`#f43f5e` / `#fb7185`), always paired with `+` / `-` signifiers so diffs remain colorblind-safe.
5. **100% Semantic CSS Variable Templates (Zero Hardcoded Hexes)**: Never embed `#hex` literals or dark-only utility colors (`bg-slate-900`, `bg-indigo-600`, `text-white`) inside reusable TSX templates. Reference `var(--background)`, `var(--surface)`, `var(--fg-gutter)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--highlight)`, `var(--border)`, and semantic wash tokens exclusively.
6. **Developer-Dialect Corner Geometry (`0.5rem` Base)**: Use `8px` (`var(--radius)`) on IDE panes, terminal blocks, and command palettes; `6px` (`var(--radius-btn)`) on buttons, tabs, inputs, and explorer rows; `4px` (`var(--radius-xs)`) on `<kbd>` keycaps and hunk badges; and `9999px` (`var(--radius-pill)`) exclusively on compact agent stage pills. Never use `rounded-2xl` or `rounded-3xl` bubbles.
7. **Calm Editorial Headlines + Ubiquitous Monospace Code**: Render hero display headings in `Inter` weight `400`–`500` with tight negative tracking (`-0.025em` to `-0.03em`) — never heavy `800`/`900` weights. Render every code line, diff hunk, terminal command, file path, exit code, and telemetry figure in `JetBrains Mono` (`font-mono tabular-nums`).
8. **Interactive Patch Diff Queue (`PatchDiffViewer.tsx`)**: Support per-hunk `Accept` / `Reject` actions, `Accept All` / `Reset Queue` toolbar controls, unified vs. context view toggles, live `+added / -removed` line tallies, and `fgDiffHunkHighlight` arrival cues.
9. **Block-Based Command Terminal (`BlockTerminalPanel.tsx`)**: Group every command invocation into an inspectable block card containing working directory, Git branch, prompt command, exit code badge (`0` emerald / non-zero rose), execution duration (`tabular-nums`), stdout/stderr lines, one-click copy, interactive re-run, and live command input appending with `fgTerminalBlockAppend`.
10. **Global `⌘K` Command Palette & Keyboard Ergonomics**: Connect `Cmd+K` / `Ctrl+K` (and header search trigger) to `<CommandPalette />` with `.fg-palette-open` entrance, `ArrowUp`/`ArrowDown` selection, `Enter` execution, and nested `Escape` (first clears non-empty filter query, second closes modal and restores trigger focus). Never hijack keys while typing inside `<input>` or `<textarea>`.
11. **Compositor-Only Motion, Offscreen Pause & Reduced Motion**: Animate strictly `transform` and `opacity` via the 5 registered motion profiles (`diff-hunk-highlight`, `terminal-block-append`, `tab-indicator-glide`, `agent-cursor-blink`, `palette-crisp-open`). Pause offscreen ambient blinking carets and skeletons via `[data-offscreen="true"]`, keep `.fg-reveal` visible without JS (`@media (scripting: none)`), and honor `prefers-reduced-motion: reduce`.
12. **Complete App States, Skip Link & Verified `@phosphor-icons/react`**: Deliver styled **Loading** (`.fg-skeleton` matching diff/block height), **Empty** (clear guidance + recovery CTA), and **Error** (`role="alert"` rose wash + retry action) states on every dynamic pane. Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and use `@phosphor-icons/react` exclusively.

---

## 4. Blueprint Recipes

- **Split AI Editor + Diff Review Workbench**: Compose `<IdeWorkbenchShell />` with explorer sidebar, open file tabs (`.fg-tab[data-active="true"]`), central `<PatchDiffViewer />`, bottom docked `<BlockTerminalPanel />`, and global `<CommandPalette />`.
- **Developer Landing Hero**: Stack calm weight-400 `Inter` hero display copy over a live interactive two-pane IDE frame showing an active agent patch diff side-by-side with a passing test terminal block, wrapped in `<ScrollReveal />`.
- **Agent Telemetry Strip**: Combine 3–4 compact `.fg-pane` metric cards showing patch acceptance rate, median apply latency, test pass velocity, and inline `<Sparkline />` plots bound to `--chart-1`..`--chart-5`.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded Hex Colors in JSX/TSX**: Never write `#111113`, `#18181c`, `#f59e0b`, `bg-slate-900`, or `border-white/10` directly inside template components.
- **BANNED — White Text on `#f59e0b` Amber**: White text on `#f59e0b` fails WCAG AA (`2.14:1`). Always use `var(--primary-foreground)` (`#111113` in dark mode, `8.78:1 AAA`; `#ffffff` on `#b45309` in light mode, `5.02:1 AA`).
- **BANNED — Vibecode Neon Gradients & Heavy Blurs**: Never use `bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `blur-3xl` glow orbs, or `shadow-2xl` on static cards (enforced by `lint.json`).
- **BANNED — Oversized Soft Bubbles**: Never apply `rounded-2xl` or `rounded-3xl` to code panes, terminal blocks, or IDE cards. Stay within `4px` / `6px` / `8px` (`12px` max for outer hero frames).
- **BANNED — Placeholder Media or Third-Party Marks**: Never include placeholder image URLs, bare gray boxes, or third-party company/product names. Use neutral identities (`Forge`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

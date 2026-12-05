---
name: uikit-agentops
version: "2.2.0"
description: Implements void-black terminal-native AI agent frameworks, live CLI execution cockpits, multi-agent supervisor steppers (Plan -> Tool Call -> Guardrail -> Output), structured JSON tool-call logs, trace inspection drawers, token-budget monitors, and command palettes using the Agentops — Terminal Agents design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "agentops"
  version: "2.2.0"
  category: "devtools-agents"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/agentops-hero.webp"
---

# uikit-agentops — Master Execution Protocol (v2.2.0)

You are building commercial terminal-native AI agent engineering tools, autonomous CLI supervisors, and tool-call policy consoles with the **Agentops — Terminal Agents** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an application requires additional enterprise forms or standard layout primitives while preserving Agentops's void-black hairline precision.

**TERMINAL AGENT COCKPIT EXECUTION MANDATE:**
Never treat this pack as a generic soft-rounded SaaS template. Ground every default Dark screen on void-black (`#070a09`), elevate hairline-framed terminal panes on `#0f1513` with specular top-edge hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`) and `1px` pine-slate borders (`#1e2d27`), set headings and CLI traces in crisp `JetBrains Mono` paired with documentation-calm `Inter` body copy, spend electric emerald (`#10b981` ALWAYS paired with `#041b12` dark ink at `8.53:1 AAA`) and active stream mint (`#34d399` with `#041b12` dark ink at `11.42:1 AAA`) strictly for primary actions, live execution nodes, and status pills, enforce tight `0.25rem` (`4px`) interactive corners (`0.375rem` terminal panes), render collision-free SVG latency sparklines with opaque `rx="4"` pill labels, wire all 5 registered CLI motion primitives, and guarantee crisp Sage-Paper Light mode (`#f5f8f6` / `#ffffff` / `#0c1713` / `#047857` with `#ffffff` ink at `5.48:1 AA`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and starter templates matching the active user request:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Terminal Agent Landing & Pricing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/LiveAgentStreamPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **CLI Supervisor Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/TerminalAgentShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Live Streaming Execution Cockpit** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `APP_PATTERNS.md` (§1–§2), `tokens.css` | `tokens/tokens.json` | `templates/LiveAgentStreamPanel.tsx`, `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Tool-Call Policy & Guardrail Matrix** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/ToolCallPolicyMatrix.tsx`, `templates/StatusBadge.tsx` |
| **Global `⌘K` CLI Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/TerminalAgentShell.tsx` |
| **Settings, Verbosity, Auth & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/TerminalAgentShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **CLI Reference Docs & SDK Guides** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/LiveAgentStreamPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Tool Latency & Token Budget Charts** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check agentops --dir .` and verify Dark + Light parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add agentops --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/agentops.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `agentops`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["400", "500", "600", "700"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600", "700"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.ao-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-agentops.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This enables Dark default (`:root, [data-theme="dark"], .dark`) and Light companion (`[data-theme="light"], .light`) bridges, `.ao-pane`, `.ao-card`, `.ao-btn-primary`, all 5 compositor keyframes, offscreen animation pause, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `TerminalAgentShell.tsx`, `LiveAgentStreamPanel.tsx`, `ToolCallPolicyMatrix.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-agentops/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface built under `uikit-agentops` MUST satisfy all 12 rules on the first pass:

1. **Void-Black Default + Sage-Paper Light Parity**: Ground Dark mode on `#070a09` (`var(--background)`), recess raw JSON wells and rails to `#040706` (`var(--app-bg)`), and elevate terminal panes to `#0f1513` (`var(--surface)` / `var(--card)`). Switching to `[data-theme="light"]` / `.light` shifts cleanly to `#f5f8f6` canvas, `#ffffff` pure white panes, `#0c1713` pine-charcoal ink, and `#047857` forest emerald primary (`5.48:1 AA` with `#ffffff` ink).
2. **100% Semantic CSS Variables (Zero Hardcoded `#hex` in TSX)**: Never embed `#070a09`, `#0f1513`, `#10b981`, `#34d399`, `bg-black`, `bg-slate-900`, or `bg-zinc-950` inside reusable template JSX. Bind every pane, border, log accent, and semantic badge to CSS variables (`var(--background)`, `var(--surface)`, `var(--foreground)`, `var(--primary)`, `var(--highlight)`, `var(--ao-*-wash)`).
3. **AAA Emerald Contrast Discipline**: NEVER set white text on `#10b981` or `#34d399` in Dark mode. Always pair `#10b981` (`--primary`) and `#34d399` (`--highlight`) fills with `#041b12` (`--primary-foreground` / `--highlight-foreground`) dark ink (`8.53:1 AAA` and `11.42:1 AAA`). In Light mode, `--primary` deepens to `#047857` with `#ffffff` white ink (`5.48:1 AA`).
4. **Terminal-Native `JetBrains Mono` Display + `Inter` Documentation Prose**: Render headlines, section labels, ASCII bracket markers (`[+]`, `[~]`, `[x]`), command inputs, JSON payloads, latencies (`42 ms`), and token counters (`14,280 tok`) in `JetBrains Mono` (`tabular-nums`), paired with calm `Inter` (`15px / 1.55`) for explanatory descriptions.
5. **Tight `0.25rem` (`4px`) Interactive Geometry**: Keep buttons, inputs, tabs, and code chips crisp at `0.25rem` (`var(--radius)`), terminal cockpit frames at `0.375rem` (`var(--radius-md)`), and reserve `9999px` full pills exclusively for live execution status badges and telemetry pulse dots — never `rounded-2xl` / `rounded-3xl` bubbles.
6. **Specular Hairline Terminal Cockpit (`LiveAgentStreamPanel.tsx`)**: Frame the flagship terminal cockpit with `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 14px 36px rgba(0, 0, 0, 0.56)`, interactive `Run / Pause / Step / Reset` controls, live streaming lines with `.ao-line-append`, blinking block caret (`.ao-caret`), and a collision-free SVG latency sparkline with opaque `rx="4"` pill labels.
7. **Multi-Agent Supervisor Stepper & Guardrail Matrix (`ToolCallPolicyMatrix.tsx`)**: Expose an interactive `Plan -> Tool Call -> Guardrail -> Output` pipeline with inspectable structured JSON payloads, live `Kill` and `Retry` actions, and toggleable tool policy guardrails (`Allow`, `Prompt`, `Deny`).
8. **Tabular Token Budgets & Strict Numeric Formatting**: Format every token count, request counter, and latency metric with `.ao-mono` (`tabular-nums`) and `.toLocaleString("en-US")` (e.g., `18,420 / 64,000 tok`, `42 ms p50`).
9. **Global `⌘K` CLI Palette & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` to `<CommandPalette />` with live instant command filtering, `ArrowUp`/`ArrowDown` wrap navigation, `Enter` activation, and nested `Escape` (first press clears query via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Profiles + Offscreen Pause + No-JS Safety**: Implement `terminal-line-append`, `emerald-cursor-blink`, `tool-node-pulse`, `pane-crisp-reveal`, and `log-filter-snap` via compositor-only `@keyframes` in `tokens.css`. Respect `[data-offscreen="true"]`, `@media (scripting: none)`, and `@media (prefers-reduced-motion: reduce)`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use `@phosphor-icons/react` exclusively (`TerminalWindow`, `Terminal`, `Cpu`, `ShieldCheck`, `Play`, `Pause`, `SkipForward`, `ArrowsClockwise`, `Lightning`, `Code`, `GitBranch`, `Wrench`, `CheckCircle`, `WarningCircle`, `X`, `Copy`). Never include external stock placeholder URLs or clipart SVGs.
12. **Skip Link, Independent Scroll Panes & Zero Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, default mobile sidebars closed with focus restoration, and guarantee `0px` horizontal overflow from `390px` to `1440px`.

---

## 4. Blueprint Recipes

- **Flagship Terminal Cockpit Hero**: Pair a calm `JetBrains Mono` headline + `[+]` ASCII feature bullets on void-black `#070a09` with a specular `.ao-pane` terminal cockpit running a live streaming multi-agent command, interactive `Run / Pause / Step` controls, tool-call latency strip (`tabular-nums`), and collision-free SVG latency sparkline with opaque `rx="4"` pills.
- **Supervisor Execution Workbench**: Mount `<TerminalAgentShell />` with an interactive `Plan -> Tool Call -> Guardrail -> Output` stage pipeline, live JSON payload inspector reacting to `Compact / Verbose` Settings, optional Token Budget bar controlled by Settings, and `<ToolCallPolicyMatrix />` guardrail controls.
- **Traces Archive & Execution Drawer**: Pair a searchable session ledger with a custom keyboard status dropdown (`All`, `Completed`, `Running`, `Blocked`, `Retried`), empty state reset button, and slide-over Execution Trace Drawer displaying per-step timings, JSON args/results, and `"Replay in Supervisor"`.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — White Text on `#10b981` / `#34d399` in Dark Mode**: Never pair `#ffffff` over `#10b981` (`2.54:1` fail!). Always use `#041b12` dark ink (`8.53:1 AAA`) on Dark emerald fills and `#047857` with `#ffffff` (`5.48:1 AA`) in Light mode.
- **BANNED — Hardcoded `#hex` Literals in JSX/TSX**: Never embed raw hex strings or `bg-black` / `bg-slate-900` / `bg-zinc-950` classes directly in reusable templates; bind all colors to semantic CSS variables.
- **BANNED — Puffy Cards or Vibecode Gradients**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop purple/indigo/pink gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`).
- **BANNED — SVG Label Collisions**: Never place bare SVG `<text>` directly over sparkline strokes or gridlines; every plotted callout badge MUST sit inside an opaque `rx="4"` pill with verified coordinate clearance.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never include external stock placeholder URLs, bare empty media blocks, or third-party company/framework names anywhere in copy, schemas, or templates. Use neutral original entities (`Agentops`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw server racks, laptops, robots, or buildings using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, contrast-safe scrims).
- **High-Craft Technical Terminal Hero Cards & Precision SVGs**: Every terminal cockpit Hero Card MUST feature subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255, 255, 255, 0.14)` on dark panes), crisp coordinate grids, `font-variant-numeric: tabular-nums`, interactive Run/Pause/Step execution controls, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER overlap lines or neighboring figures.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

---
name: uikit-orchestra
description: Implements dark-first and dual-mode multi-agent orchestration consoles, live tool-call DAG graphs, monospaced hierarchical trace waterfall workbenches, OAuth tool connector matrices, command palettes, developer marketing sites, pricing calculators, SDK documentation, settings consoles, auth flows, and observability telemetry using the Orchestra — Agent Graph design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, Dark & Light modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
version: "2.2.0"
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "orchestra"
  version: "2.2.0"
  category: "ai-agents"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/orchestra-hero.webp"
---

# uikit-orchestra — Master Execution Protocol (v2.2.0)

You are building production agent-infrastructure interfaces with the **Orchestra — Agent Graph** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance specifications). Pair with `registry/backbone/` (`uikit-backbone`) when a project needs the broader 27-component and 6-page-recipe web skeleton.

**FIRST-PASS PRECISION MANDATE:**
Never treat this pack as a generic dark developer template. Apply the void slate-black ground (`#090d12`) and elevated deck ladder (`#06090d` -> `#0c121a` -> `#111822` -> `#172130`), razor-sharp `rgba(237, 242, 247, 0.10)` hairlines, ultra-light `Inter` display headlines (`weight 200–300`, tight `-0.03em` tracking) paired with ubiquitous `JetBrains Mono` (`tabular-nums`) for every control, nav label, trace tree, latency span, and payload, `#38bdf8` ice-blue primary actions (ALWAYS paired with `#07131c` dark ink for `8.76:1 AAA`), `#10b981` emerald active-step highlights, all 5 calibrated motion behaviors, keyboard-first orchestration flows (`⌘K`, nested `Esc`), and full ice-paper Light mode (`#f7fafc`) parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Read `DESIGN.md` and `tokens.css` first, then load the companion specification files and starter templates matching the active surface:

| User Task | Required Spec Files | Machine Tokens & Rules | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Agent Platform Landing Page** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/TraceWaterfallPanel.tsx`, `templates/ToolConnectorMatrix.tsx`, `templates/StatusBadge.tsx` |
| **Agent Graph Orchestration Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/AgentGraphShell.tsx`, `templates/TraceWaterfallPanel.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Trace Tree & Span Waterfall** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/TraceWaterfallPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Tool Connector & Action Hub** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/ToolConnectorMatrix.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Command Palette & Keyboard Search** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/AgentGraphShell.tsx` |
| **SDK / API Documentation Portal** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/TraceWaterfallPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Pricing, Auth, Settings & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/AgentGraphShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Latency, Token & Eval Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Gate)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check orchestra --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Load Fonts in `src/app/layout.tsx`**:
   Import `Inter` (`weight: ["200", "300", "400", "500", "600"]`, variable `--font-inter`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.oc-root` on `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` (or `uikit-orchestra.tokens.css`) and `tokens/tailwind.css` immediately below `@import "tailwindcss";` in `src/app/globals.css`. This registers the default void slate-black dark theme (`:root, [data-theme="dark"], .dark`), the ice-paper light theme (`[data-theme="light"], .light`), Tailwind v4 `@theme` bindings, and all 6 keyframes.
3. **Install All 7 Starter Templates**:
   Run `npx uikits-md@latest add orchestra --platform all --out .` (or copy `templates/*.tsx` into `src/components/uikit-orchestra/`). Install `@phosphor-icons/react` as the exclusive UI icon package.
4. **Instant Dual-Mode Polarity Switching**:
   Toggle `data-theme="light"` / `.light` and `data-theme="dark"` / `.dark` on `<html>` or an isolated workbench preview container. Every template consumes semantic CSS custom properties exclusively so switching polarity requires zero overrides.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Void Slate-Black Ground & Stepped Deck Architecture**: Anchor dark screens on `#090d12` (`var(--background)`), ground outer navigation rails in `#06090d` (`var(--app-bg)`), render trace gutters and log wells in `#0c121a` (`var(--oc-gutter)`), and lift interactive decks to `#111822` (`var(--surface)`). Light mode switches to `#f7fafc` ice paper, `#f0f5fa` gutter, and `#ffffff` decks.
2. **Hairline Framing Over Heavy Shadows**: Separate graph decks, trace rows, and connector tiles with crisp `1px solid var(--border)` (`rgba(237, 242, 247, 0.10)` dark; `rgba(15, 23, 42, 0.11)` light). Reserve elevation shadows exclusively for floating drawers and command palettes (`--oc-shadow-drawer`).
3. **Ice-Blue AAA Primary Contrast Discipline**: Pair dark `#38bdf8` (`var(--primary)`) exclusively with `#07131c` (`var(--primary-foreground)`, `8.76:1 AAA`) — NEVER white text on `#38bdf8`. In Light mode, reserve `#0284c7` (`var(--accent)`) for focus rings, edges, and graphical bars (`4.10:1 UI AA`) and step button fills / inline links to `#0369a1` (`var(--primary)`, `5.93:1 AA` with `#ffffff`).
4. **Emerald Active-Step Signifier**: Reserve emerald (`var(--highlight)` — `#10b981` dark, `#047857` light) strictly for active running agent nodes (`.oc-node-ring`), verified sandbox badges, and passing guardrail evaluations so live state stands apart from ice-blue actions.
5. **Ultra-Light Display + Ubiquitous Monospace Controls**: Set hero headlines in `Inter` weight `200` (`clamp(40px, 5.2vw, 72px)`, `-0.03em` tracking) and section headings in weight `300`. Set every button, nav link, eyebrow tag, span ID, latency metric, and payload snippet in `JetBrains Mono` (`font-mono tabular-nums`).
6. **100% Semantic CSS Variable Templates (Zero Hardcoded Hexes)**: Never place `#hex` literals or dark-only utility classes (`bg-slate-900`, `bg-indigo-600`, `text-white`) inside reusable TSX templates. Bind strictly to `var(--background)`, `var(--surface)`, `var(--oc-gutter)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--border)`, and semantic wash variables.
7. **Precision `0.375rem` (`6px`) Control-Room Geometry**: Use `6px` (`var(--radius)`) for buttons, inputs, and decks; `4px` (`var(--radius-xs)`) for span bars, badges, and keycaps; `8px` (`var(--radius-lg)`) for connector cards and command palettes; and `9999px` strictly for tiny status dots and stage pills. Never use `rounded-2xl` or `rounded-3xl`.
8. **DOM-First Execution Node Graph & Synchronized Trace Waterfall (`TraceWaterfallPanel.tsx`)**: Render interactive agent execution topologies as real HTML/DOM `<button>` node cards in a responsive CSS grid (`4-col -> 2-col @ 820px -> 1-col @ 520px`) with a `3px` top stage accent bar, step index + role kicker (`01 · DAG ROUTER`, `>= 11px` mono), semibold node title (`>= 12.5px`), mono tool identifier (`>= 11px`), semantic status LED (`.oc-node-ring` on active), proportional latency/token share micro-bar, `tabular-nums` telemetry, upstream/active/downstream relation highlighting, and dedicated hop-latency connector gutters (`+24ms`, `+34ms`, `+118ms` + hairline `.oc-trace-edge` flow track) synchronized with expandable parent-child spans, span-kind filters (`PLAN`, `LLM`, `TOOL`, `EVAL`), aligned latency rulers, `.oc-span-bar` expansion bars, click-to-inspect payload drawers (`.oc-drawer-slide`), and live-appendable stream logs (`.oc-log-line`).
9. **Interactive Tool Connector Matrix (`ToolConnectorMatrix.tsx`)**: Display scoped sandbox connectors with auth mode (`OAuth 2.1`, `Scoped Key`, `mTLS`), p95 latency (`tabular-nums`), category tabs (`role="tablist"`), search filter, live bind/unbind toggle (`aria-pressed`), and a DOM-first router-to-sandbox topology header connected by a dedicated hairline `.oc-trace-edge` gutter (zero `<svg><rect><text>` boxes).
10. **Global `⌘K` Command Palette & Nested Escape (`CommandPalette.tsx`)**: Bind `Cmd+K` / `Ctrl+K` and header search buttons to `<CommandPalette />` with `.oc-drawer-slide` entrance, `ArrowUp`/`ArrowDown` selection, `Enter` activation, and nested `Escape` (first clears non-empty filter query, second closes modal and restores trigger focus).
11. **Five Registered Motion Behaviors, Offscreen Pause & Reduced Motion**: Implement `trace-edge-flow`, `span-bar-expand`, `node-ring-pulse`, `drawer-crisp-slide`, and `log-line-append` cleanly via `tokens.css`. Pause offscreen ambient dashes/rings/skeletons with `[data-offscreen="true"]`, keep `.oc-reveal` visible without JS (`@media (scripting: none)`), and disable all motion under `prefers-reduced-motion: reduce`.
12. **Complete App States, Skip Link & Verified `@phosphor-icons/react`**: Ship styled **Loading** (`.oc-skeleton`), **Empty** (guidance + primary dispatch CTA), and **Error** (`role="alert"` rose wash + reconnect action) states on every dynamic surface. Include `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and use `@phosphor-icons/react` exclusively.

---

## 4. Blueprint Recipes

- **Multi-Agent Control Console**: Compose `<AgentGraphShell />` with an environment switcher (`prod`/`stage`), central `<TraceWaterfallPanel />`, tabbed `<ToolConnectorMatrix />`, inline `<Sparkline />` telemetry cards, and global `<CommandPalette />`.
- **Developer Landing Hero**: Pair a `weight 200` ice-white display headline over `.oc-stage-sheen` with a full-width interactive `.oc-deck` housing a DOM-first 4-stage execution node graph (`4-col -> 2-col @ 820px -> 1-col @ 520px`, `Pause flow` / `Step node`, dedicated hop-latency connector gutters, and a flush bottom live I/O JSON & guardrail bar), alternating cleanly between `#090d12` dark bands and `#f7fafc` ice-paper product bands.
- **Observability KPI Strip**: Arrange 4 hairline `.oc-deck` metric cards (`p95 Graph Latency`, `Eval Pass Rate`, `Tool Success`, `Token Budget`) with `font-mono tabular-nums` figures and `<Sparkline series={1..4} />`.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded Hex Colors in JSX/TSX**: Never write `#090d12`, `#111822`, `#38bdf8`, `bg-slate-900`, or `border-white/10` directly inside template files.
- **BANNED — White Text on Dark `#38bdf8` Ice Blue**: White text on `#38bdf8` fails WCAG AA (`2.13:1`). Always use `var(--primary-foreground)` (`#07131c` dark, `8.76:1 AAA`; `#ffffff` on `#0369a1` light, `5.93:1 AA`).
- **BANNED — Vibecode Gradients & Blurred Blobs**: Never use `bg-gradient-to-r from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `blur-3xl` glow orbs, or `shadow-2xl` on static cards (enforced by `lint.json`).
- **BANNED — Oversized Soft Bubbles**: Never apply `rounded-2xl` or `rounded-3xl` to trace panes, connector cards, or workspace decks. Stay within `4px` / `6px` / `8px` (`12px` max on outer hero frames).
- **BANNED — `<svg><rect><text>` Node Cards & Line-Over-Text Collisions**: Never render agent node cards, node labels, span IDs, or latency metrics as `<svg><rect><text>` boxes (where text shrinks unacceptably on narrow screens), and never draw connector lines across text or cards. Every graph node MUST be a real HTML/DOM `<button>` or `<div>` card (`>= 12.5px` semibold title, `>= 11px` mono IDs/metrics), with directional connectors and `.oc-trace-edge` hairlines confined strictly to dedicated grid or flex gutters.
- **BANNED — External Stock Placeholder URLs & Third-Party Marks**: Never insert external stock placeholder URLs, bare gray image boxes, or third-party company/product names. Use original neutral identities (`Orchestra`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Meridian`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **DOM-First Execution Topologies & Precision Telemetry**: Render multi-agent execution graphs and topology hero decks as crisp HTML/DOM interactive node cards (`<button>` / `<div>`) inside responsive CSS grids (`4-col -> 2-col @ 820px -> 1-col @ 520px`) with subtle specular top-edge hairlines (`inset 0 1px 0 rgba(237,242,247,0.14)` on dark active cards), CSS dot-matrix canvas framing, `font-variant-numeric: tabular-nums`, proportional latency/token share micro-bars, upstream/downstream relation highlighting, and dedicated connector gutters for hop-latency badges and `.oc-trace-edge` flow hairlines so edges NEVER collide with text or cards. Reserve inline `<svg>` strictly for tiny hairline edge tracks, sparklines (`templates/Sparkline.tsx`), and geometric icons—never for node boxes or text cards.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Node Cards & Product Visuals (Zero Slide-Style Circle or SVG-Box Diagrams)**: Never depict agent pipelines or workflows with numbered `01 → 02 → 03` `<circle>` SVGs, `<svg><rect><text>` node boxes, or wavy dashed connectors crossing text. Render real miniaturized software UI in HTML/DOM: interactive `<button>` node cards with `>= 12.5px` semibold titles, `>= 11px` mono tool IDs and metrics, semantic status LEDs, proportional micro-bars, dedicated hop-latency connector gutters, and a flush hairline live I/O JSON & guardrail bar below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

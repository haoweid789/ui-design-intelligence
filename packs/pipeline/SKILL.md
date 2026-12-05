---
name: uikit-pipeline
version: "2.2.0"
description: Implements warm-ivory no-code workflow automation studios, webhook trigger canvases, tactile vertical step connectors, JSON payload mappers, live test-run trace logs, pricing tiers, auth forms, settings, and command palettes using the Pipeline — Automation Studio design system (W3C DTCG tokens, Tailwind CSS v4 @theme bridge, Figma variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "pipeline"
  version: "2.2.0"
  category: "saas-automation"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/pipeline-hero.webp"
---

# uikit-pipeline — Master Execution Protocol (v2.2.0)

You are building commercial workflow automation builders, event routing studios, webhook ingestion monitors, and payload mapping consoles with the **Pipeline — Automation Studio** UI Skill Pack (`tokens/` + `templates/` + empirical screen & governance specs). Pair with `registry/backbone/` (`uikit-backbone`) when an app needs additional standard form primitives while preserving Pipeline's warm-ivory and vermilion craft.

**AUTOMATION STUDIO EXECUTION MANDATE:**
Never ship a cold, sterile blue SaaS scaffold. Ground every default Light screen on warm ivory (`#fffdf9`), organize workflow rails and card groups on warm parchment (`#f7f3eb`), elevate individual trigger/action step cards on crisp white (`#ffffff`) with `1px` warm borders (`#e5dfd2`), render headlines and labels in `Plus Jakarta Sans` with espresso ink (`#201e1a`, `16.4:1 AAA`), reserve accessible vermilion (`#d94300` with `#ffffff` ink at `4.64:1 AA`) for ONE primary trigger/run CTA per band, pair secondary actions with charcoal slate (`#1f2937`), trace step dependencies with vertical SVG/HTML connectors (`--pp-connector`), set every millisecond latency, HTTP code, run ID, and JSON payload key in `JetBrains Mono` (`tabular-nums`), enforce `0.5rem` (`8px`) step-card geometry, wire all 5 registered motion profiles, and maintain warm-obsidian Dark mode (`#141210` / `#1f1c18` / `#faf7f2` / `#fb923c` with `#141210` dark ink at `8.5:1 AAA`) **on the first pass**.

---

## 1. Task Routing Table

Read `DESIGN.md` and `tokens.css` first, then load companion docs and templates for the requested surface:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates |
| :--- | :--- | :--- | :--- |
| **Automation Product Landing & Hero Workbench** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/WorkflowStepCanvas.tsx`, `templates/StatusBadge.tsx` |
| **Workflow Studio Shell & Sidebar Navigation** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `lint.json` | `templates/AutomationStudioShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx` |
| **Interactive Step Canvas & Payload Mapper** | `DESIGN.md`, `APP_PATTERNS.md` (§2, §4, §9), `MOTION.md`, `tokens.css` | `tokens/tokens.json` | `templates/WorkflowStepCanvas.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Task Run History & Retry Audit Log** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4, §10), `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/TriggerRunLogTable.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Global `⌘K` Automation Command Palette** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/AutomationStudioShell.tsx` |
| **Settings, Retry Policies, Auth & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/AutomationStudioShell.tsx`, `templates/StatusBadge.tsx` |
| **Webhook Docs, SDK Quickstart & Pricing** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, `templates/Sparkline.tsx` |
| **Pre-Flight Quality & Accessibility Gate** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check pipeline --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add pipeline --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/pipeline.json`
   - MCP: call `get_ui_kit_skill` and `get_ui_kit_file` for `pipeline`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Plus_Jakarta_Sans` (`weight: ["400", "500", "600", "700", "800"]`, variable `--font-plus-jakarta`) and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach both variables to `<html>` and apply `.pp-root` to `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-pipeline.tokens.css`) and `tokens/tailwind.css` in your root stylesheet to activate Light default + Dark companion tokens, `.pp-canvas-dots`, `.pp-mono`, all 5 motion keyframes, offscreen pause, and reduced-motion safeguards.
4. **Install All 7 Starter Templates**:
   Copy `AutomationStudioShell.tsx`, `WorkflowStepCanvas.tsx`, `TriggerRunLogTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-pipeline/`.

---

## 3. The 12 Mandatory First-Pass Rules

1. **Warm Ivory Default + Obsidian Dark Parity**: Ground Light mode on `#fffdf9` (`var(--background)`), frame step builders on `#f7f3eb` (`var(--surface)`), and lift step cards to `#ffffff` (`var(--card)`). Switching to `[data-theme="dark"]` / `.dark` transitions to `#141210` obsidian, `#1f1c18` cards, `#faf7f2` ink, and `#fb923c` primary with `#141210` dark foreground (`8.5:1 AAA`).
2. **100% Semantic CSS Variables in Templates**: Never hardcode `#fffdf9`, `#d94300`, `#201e1a`, `bg-orange-500`, or `bg-zinc-950` inside reusable template JSX. Bind every fill, stroke, text color, and wash to CSS variables (`var(--background)`, `var(--surface)`, `var(--card)`, `var(--primary)`, `var(--pp-vermilion-wash)`).
3. **Single Vermilion CTA Discipline**: Spend `#d94300` (`--primary`) on ONE decisive trigger action per toolbar or band (`Run Test`, `Publish Flow`, `Create Trigger`). Pair secondary controls with charcoal slate (`--highlight`: `#1f2937`) or parchment outlined buttons.
4. **Plus Jakarta Sans + JetBrains Mono Pairing**: Set display headings in `Plus Jakarta Sans` (`700–800`, `-0.03em` tracking, `1.08` line-height), body prose at `15–16px / 1.55`, and EVERY run ID (`RUN-8421`), HTTP status (`200 OK`, `429`), latency (`42 ms`), payload key (`{{trigger.customer_email}}`), and task count in `.pp-mono` (`tabular-nums`).
5. **Tactile `0.5rem` (`8px`) Step-Card Geometry**: Keep step cards, CTAs, and drawers at `0.5rem` (`var(--radius)`), inputs at `6px` (`--radius-sm`), key badges at `4px` (`--radius-xs`), and canvas frames at `12px` (`--radius-lg`). Reserve `9999px` pills strictly for step connector `+` ports, toggle switches, and live status dots.
6. **Live Tactile Step Connectors (`WorkflowStepCanvas.tsx`)**: Connect every trigger, transform, filter, and action card vertically with hairline solid/dashed connectors (`--pp-connector`), animated vermilion pulse sweeps during test execution (`.pp-run-sweep`), step toggle switches, inline condition editors, and expandable JSON payload drawers.
7. **Interactive Task History & Payload Inspector (`TriggerRunLogTable.tsx`)**: Provide instant search by run ID/workflow/event, status filtering (`All`, `Succeeded`, `Retried 429`, `Halted`, `Failed`), step-by-step latency breakdown, and slide-over JSON input/output inspection.
8. **Global `⌘K` Workflow Palette & Nested Escape (`CommandPalette.tsx`)**: Support `Cmd/Ctrl+K`, arrow-key wrapping, quick-jump across screens/workflows/connectors, and nested `Escape` (clear query first, close dialog second, restore trigger focus).
9. **All 5 Registered Motion Profiles + Offscreen Pause**: Implement `step-connector-draw`, `trigger-card-pop`, `run-pulse-sweep`, `payload-expand`, and `toast-crisp-rise` via compositor-only CSS transforms/opacity/stroke-dashoffset. Pause repeating sweeps offscreen via `[data-offscreen="true"]` and honor `prefers-reduced-motion: reduce`.
10. **Strict Hero Card & Precision SVG Craft**: Render interactive workflow telemetry and connector topology inside crisp framed hero workbench cards with specular top hairlines, opaque node label pills (ZERO overlapping SVG text!), `tabular-nums`, and live Test Run execution — never flat cartoon clipart illustrations.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use verified `@phosphor-icons/react` exports (`Lightning`, `GitBranch`, `Funnel`, `BellRinging`, `Play`, `ArrowsClockwise`, `Code`, `CheckCircle`, `WarningCircle`, `XCircle`, `SlidersHorizontal`, `MagnifyingGlass`, `PaperPlaneTilt`). Never embed external stock placeholder URLs or bare empty image boxes.
12. **Skip Link, Settings Propagation & Zero Overflow**: Ship `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>`, ensure Settings controls visibly mutate target screens (e.g., show step latency ms, auto-retry on 429, default history status filter), and guarantee `0px` horizontal overflow at `390px` through `1440px`.

---

## 4. Blueprint Recipes

- **Hero Automation Workbench**: Split warm-ivory hero pairing a tight `Plus Jakarta Sans` headline + `Run Test` vermilion CTA on the left with a live 4-step workflow stage (`Webhook -> Enrich -> Route -> Notify`) on a subtle dot-grid parchment frame on the right. Clicking `Run Test` animates each connector and illuminates live step latency pills (`18 ms`, `64 ms`, `11 ms`, `29 ms`).
- **Studio Builder Workspace**: Three-pane automation console (`AutomationStudioShell` + `WorkflowStepCanvas` + right Payload & Condition Inspector) allowing operators to enable/disable steps, edit route filter expressions, run live test payloads, and inspect appended JSON output.
- **Task Run History & Retry Queue**: Dense parchment-and-white `TriggerRunLogTable` paired with `Sparkline` task throughput charts, instant run search, status dropdown filter, and JSON trace drawer.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Colors in Reusable TSX**: Always use semantic CSS variables (`var(--background)`, `var(--primary)`, `var(--pp-vermilion-wash)`).
- **BANNED — Vibecode Neon Gradients & Puffy Bubbles**: Never use `from-indigo-500`, `from-purple-500`, `via-purple-500`, `to-pink-500`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.
- **BANNED — Clipart SVG Illustrations or Unlabeled Connectors**: Never draw cartoon office scenes or overlapping SVG node text. Every SVG badge sits inside an opaque rounded backdrop pill with crisp spacing.
- **BANNED — Proportional Shifting Numerals**: All latency timings, run counts, HTTP status codes, and pricing figures MUST use `.pp-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Use neutral original names (`Pipeline`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).

## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw physical environments, hardware, or people using flat `<svg>` polygons. Use real local `.webp` assets when photographic imagery is needed.
- **High-Craft Technical Hero Cards & Precision SVGs**: Workflow diagrams and telemetry hero cards MUST feature crisp framing (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.9)` on light cards, `inset 0 1px 0 rgba(255,255,255,0.12)` on dark cards), dot-grid canvases, `tabular-nums`, opaque rounded label pills (`rx="4"`) with ZERO text-on-line or text-on-text collisions, and real interactive test-run state.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

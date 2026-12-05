---
name: uikit-harbor
version: "2.2.0"
description: Implements warm off-white container runtime platforms, OCI image registries, layer-size breakdown inspectors, build cache gauges, multi-container Compose stack panels, alternating charcoal and engineering-blue contrast bands, command palettes, runtime settings, developer docs, pricing tiers, and auth flows using the Harbor — Container Platform design system (W3C DTCG tokens, CSS v4 @theme bridge, design variables JSON, Light & Dark modes, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and WCAG 2.2 AA governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, CSS v4 @theme, TypeScript 5+"
metadata:
  id: "harbor"
  version: "2.2.0"
  category: "devtools-containers"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  wcag: "2.2 AA"
  preview: "/previews/harbor-hero.webp"
---

# uikit-harbor — Master Execution Protocol (v2.2.0)

You are building production container runtime software, OCI image registries, build cache dashboards, and local stack orchestrators with the **Harbor — Container Platform** UI Skill Pack (`tokens/` + `templates/` + empirical subpage & governance blueprints). Pair with `registry/backbone/` (`uikit-backbone`) when a project needs broader enterprise form controls or standard web layout scaffolding.

**CONTAINER PLATFORM EXECUTION MANDATE:**
Never treat this pack as a generic developer skin. Ground every Light-mode screen on warm off-white (`#faf9f7`) with crisp pure white (`#ffffff`) inspector cards, warm oat (`#f3f1ec`) secondary bands, near-black charcoal (`#141923` / `#0f172a`) contrast terminal bands, saturated engineering blue (`#1d63ed` with `#ffffff` ink at `5.17:1 AA`) reserved strictly for primary actions and the proof band, `Space Grotesk` display headlines (`400` weight, tight negative tracking) paired with `Inter` UI prose and `JetBrains Mono` (`tabular-nums`) for OCI layer sizes, SHA256 digests, build cache gauges, and CLI commands, all 5 registered motion behaviors, and full deep-slate Dark mode (`#0d1117` / `#151b24` / `#f1f5f9` / `#3b82f6`) parity **automatically on the very first pass**.

---

## 1. Task Routing Table

Always inspect `DESIGN.md` and `tokens.css` first, then load the companion specs and drop-in starter templates matching the active user task:

| User Task | Required Spec Files | Machine Tokens & Lint | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- | :--- |
| **Container Platform Marketing & Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ScrollReveal.tsx`, `templates/ImageLayerInspector.tsx`, `templates/ComposeStackPanel.tsx`, `templates/StatusBadge.tsx` |
| **Container Runtime Hub & Shell** | `DESIGN.md`, `APP_PATTERNS.md` (§1–§4), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css`, `lint.json` | `templates/ContainerHubShell.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **OCI Image Layer & Build Cache Inspector** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4, §10), `MOTION.md`, `DATA_VIZ.md`, `tokens.css` | `tokens/tokens.json` | `templates/ImageLayerInspector.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Local Compose Stack Orchestrator** | `DESIGN.md`, `APP_PATTERNS.md` (§2–§4, §10), `MOTION.md`, `CONTENT.md`, `tokens.css` | `tokens/tokens.json` | `templates/ComposeStackPanel.tsx`, `templates/StatusBadge.tsx`, `templates/CommandPalette.tsx` |
| **Global `⌘K` Runtime Launcher** | `DESIGN.md`, `APP_PATTERNS.md` (§2), `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json` | `templates/CommandPalette.tsx`, `templates/ContainerHubShell.tsx` |
| **Registry Settings, RBAC, Auth & Forms** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §7–§9, §11), `ACCESSIBILITY.md`, `tokens.css` | `tokens/tokens.json`, `tokens/figma-variables.json` | `templates/ContainerHubShell.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **CLI Reference Docs & Pricing Tiers** | `DESIGN.md`, `APP_PATTERNS.md` (§6–§7, §11), `CONTENT.md`, `tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` | `templates/ImageLayerInspector.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Build Cache & Runtime Telemetry** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md` (§3, §10), `tokens.css` | `tokens/tokens.json` | `templates/Sparkline.tsx`, `templates/ImageLayerInspector.tsx`, `templates/StatusBadge.tsx` |
| **Any UI Task (Pre-Flight Verification)** | `CHECKLIST.md`, `EVALS.md`, `ACCESSIBILITY.md` | `lint.json`, `meta.json` | Run `npx uikits-md check harbor --dir .` and verify Light + Dark parity |

---

## 2. Step-0 Bootstrap Procedure

1. **Install via CLI, Registry, or MCP**:
   - CLI: `npx uikits-md@latest add harbor --platform all --out .`
   - Registry: `npx shadcn@latest add https://uikits.tech/r/harbor.json`
   - MCP: invoke `get_ui_kit_skill` and `get_ui_kit_file` for `harbor`.
   - Peer dependencies: `npm install @phosphor-icons/react` (plus `react` and `react-dom`).
2. **Load Fonts in `src/app/layout.tsx`**:
   Import `Space_Grotesk` (`weight: ["300", "400", "500", "600", "700"]`, variable `--font-space-grotesk`), `Inter` (`weight: ["400", "500", "600"]`, variable `--font-inter`), and `JetBrains_Mono` (`weight: ["400", "500", "600"]`, variable `--font-jetbrains-mono`) via `next/font/google`. Attach all three variables to `<html>` and apply `.hb-root` on `<body>`.
3. **Import `tokens.css` and `tokens/tailwind.css`**:
   Import `tokens.css` (or `uikit-harbor.tokens.css`) and `tokens/tailwind.css` directly below your root stylesheet import. This activates Light (`:root, [data-theme="light"], .light`) and Dark (`[data-theme="dark"], .dark`) semantic bridges, alternating charcoal/oat/blue band utilities (`.hb-band-charcoal`, `.hb-band-oat`, `.hb-band-blue`), terminal surfaces (`.hb-terminal`), all 6 compositor keyframes, offscreen pauses, and reduced-motion rules.
4. **Install All 7 Starter Templates**:
   Copy `ContainerHubShell.tsx`, `ImageLayerInspector.tsx`, `ComposeStackPanel.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` into `src/components/uikit-harbor/`.

---

## 3. The 12 Mandatory First-Pass Rules

Every surface authored under `uikit-harbor` MUST satisfy all 12 rules on the initial pass:

1. **Warm Off-White Ground + Alternating Charcoal & Engineering-Blue Bands**: Ground Light mode on `#faf9f7` (`var(--background)`), alternate warm oat (`#f3f1ec` / `.hb-band-oat`), near-black charcoal (`#141923` / `.hb-band-charcoal`), and saturated engineering blue (`#1d63ed` / `.hb-band-blue`) with stacked rounded band tops (`var(--hb-radius-band)`). Lift inspector cards to crisp `#ffffff` (`var(--surface)`). Dark mode transitions cleanly to `#0d1117` canvas, `#151b24` cards, `#f1f5f9` ink, and `#3b82f6` accent.
2. **100% Semantic CSS Variables (Zero Hardcoded Hex in TSX)**: Never write `#faf9f7`, `#ffffff`, `#141923`, `#1d63ed`, `bg-black`, `text-black`, or `bg-zinc-950` inside reusable template JSX. Bind every fill, hairline border, text tone, and badge wash strictly to CSS custom properties (`var(--background)`, `var(--surface)`, `var(--hb-charcoal)`, `var(--foreground)`, `var(--primary)`, `var(--border)`, `var(--hb-*-wash)`).
3. **Single Engineering-Blue Primary Paired with Crisp Rectangular Outlines**: Spend saturated engineering blue (`--primary`: `#1d63ed` light with `#ffffff` ink `5.17:1 AA`; `#3b82f6` dark with `#0d1117` ink `5.15:1 AA`) strictly on ONE filled CTA per action cluster (`Pull Image`, `Compose Up`, `Build & Push`). Pair it with a matched-height outlined control (`.hb-btn-outline` on light, `.hb-btn-outline-dark` on charcoal) at compact `4px` (`0.25rem`) button corners.
4. **Hairline Architecture Over Heavy Shadows**: Frame layer tables, service rows, pricing tiers, and form rows with `1px solid var(--border)` (`#d7d5cf` light; `#263040` dark). Keep card elevation flat (`--hb-shadow-card`), reserving `--hb-shadow-nav` for floating navigation bars and `--hb-shadow-panel` strictly for drawers and command palettes.
5. **Disciplined `0.5rem` Card Geometry + `0.25rem` Control Precision**: Use `0.5rem` (`var(--radius)`) on inspector cards, terminals, and navigation bars, `0.25rem` (`var(--radius-sm)`) on buttons, chips, and code blocks, `0.75rem` (`var(--radius-lg)`) on stat/compute rows, and `.hb-band-*` CSS classes for stacked section tops. Never apply `rounded-2xl`, `rounded-3xl`, or `shadow-2xl` in JSX.
6. **Three-Voice Engineering Typography (`Space Grotesk` + `Inter` + `JetBrains Mono`)**: Set display headlines in `Space Grotesk` weight `400` with tight negative tracking (`-0.03em`) and oversized telemetry figures in weight `300` (`.hb-stat-figure`). Set body prose, tables, and button copy in `Inter`. Set every OCI layer size (`42.8 MB`), SHA256 digest (`sha256:9f4b...`), port mapping (`8080:8080`), build cache ratio (`94.2%`), eyebrow tag, and CLI command in `.hb-mono` (`JetBrains Mono` + `tabular-nums`).
7. **Interactive OCI Image Layer & Build Cache Inspector (`ImageLayerInspector.tsx`)**: Include switchable OCI image tags, multi-arch selector (`linux/arm64`, `linux/amd64`), horizontal build cache hit-rate gauge, per-layer `.hb-layer-bar` (`layer-bar-stack`) proportional size bars, cached/rebuilt indicators, one-click SHA256 & pull command copy with `.hb-copy-confirm` (`cmd-copy-confirm`) + polite live-region announcement, slide-open layer detail inspector (`.hb-panel-open`), and Loading/Empty/Error states.
8. **Live Compose Stack Orchestrator (`ComposeStackPanel.tsx`)**: Render multi-container Compose stacks (`api-gateway`, `postgres-primary`, `valkey-cache`, `telemetry-worker`, `edge-proxy`) with `<StatusBadge />` (`container-status-pulse`), port maps, tabular CPU/RAM metrics, interactive Start / Stop / Restart controls, copyable CLI chip (`harbor compose up -d --build`), and an expandable live container log inspector drawer (`.hb-panel-open`).
9. **Global `⌘K` Runtime Launcher & Nested `Escape` (`CommandPalette.tsx`)**: Bind `Cmd/Ctrl+K` and header Jump triggers to `<CommandPalette />` with `.hb-panel-open` entrance, `ArrowUp`/`ArrowDown` selection, `Enter` execution, and nested `Escape` (first press clears non-empty query via `stopPropagation()`, second press closes modal and restores trigger focus).
10. **All 5 Registered Motion Behaviors, Offscreen Pause & No-JS Safety**: Implement `layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, and `panel-crisp-open` cleanly in `tokens.css`. Pause repeating animations (`.hb-status-pulse`, `.hb-skeleton`) offscreen via `[data-offscreen="true"]`, keep `.hb-reveal` visible without JS (`@media (scripting: none)`), and disable all motion under `prefers-reduced-motion: reduce`.
11. **Verified `@phosphor-icons/react` Exclusive Iconography**: Use verified `@phosphor-icons/react` exports exclusively (`Cube`, `Stack`, `TerminalWindow`, `HardDrives`, `Package`, `Play`, `Stop`, `ArrowsClockwise`, `Copy`, `Check`, `CheckCircle`, `Warning`, `XCircle`, `Gauge`, `Cpu`, `Network`, `ShieldCheck`, `GearSix`). Never use external stock placeholder URLs or empty gray boxes.
12. **Skip Link, Independently Scrollable Workspace & Zero Mobile Overflow**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">` on every route, ship complete Loading/Empty/Error/Toast states, collapse the runtime sidebar cleanly below `1024px`, and verify `0px` horizontal overflow at `390×844` and `1440×900`.

---

## 4. Blueprint Recipes

- **Container Runtime Control Plane**: Mount `<ContainerHubShell />` with `local-engine` / `staging-eu` / `prod-us` context selector, 4-up hairline KPI cards (`Running Containers`, `Build Cache Hit Rate`, `Local Image Footprint`, `Pull Throughput`) paired with `<Sparkline series={1..4} />`, stacked `<ImageLayerInspector />` and `<ComposeStackPanel />`, and global `<CommandPalette />`.
- **Alternating-Band Platform Landing**: Lead with a charcoal `.hb-band-charcoal` runtime hero (`Space Grotesk` `72px` headline + copyable `harbor run` chip), transition into a warm off-white 3-up seamless pillar row (`Isolated Runtime`, `Signed Supply Chain`, `Remote Build Cache`), follow with an oat feature stack and saturated engineering-blue `.hb-band-blue` proof band with inset `#144fc4` stat cards, then close with a charcoal download/OS switcher band and rounded-top charcoal footer.
- **Image Supply-Chain & Cache Audit View**: Combine `<ImageLayerInspector />` with a right-side `.hb-panel-open` layer manifest drawer showing SBOM package counts, instruction diffs, and one-click cache pruning.

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED — Hardcoded `#hex` Colors in JSX/TSX**: Never embed `#faf9f7`, `#ffffff`, `#141923`, `#1d63ed`, `bg-black`, `text-black`, or `bg-zinc-950` directly in reusable component templates where Light ↔ Dark semantic tokens belong.
- **BANNED — White Ink on Dark `#3b82f6` Accent**: Pure white text on `#3b82f6` fails WCAG AA normal-text contrast (`3.68:1`). Always pair dark-mode `#3b82f6` fills with `var(--primary-foreground)` (`#0d1117`, `5.15:1 AA`).
- **BANNED — Vibecode Gradients & Oversized Soft Bubbles**: Never apply `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop neon gradients (`from-indigo-500`, `from-purple-500`, `from-fuchsia-500`, `to-pink-500`) — enforced by `lint.json`.
- **BANNED — Proportional Jumping Layer & Telemetry Numerals**: Every image size (`148.4 MB`), cache ratio (`94.2%`), port mapping, CPU %, memory usage, and build duration MUST use `.hb-mono` (`tabular-nums`).
- **BANNED — External Stock Placeholder URLs & Third-Party Trademarks**: Never insert external stock placeholder URLs, bare placeholder boxes, or third-party vendor names in copy, manifests, or templates. Use original neutral entities (`Harbor`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`example.com`).
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **DOM-First Node Graphs & Topology Cards**: Never render topology, ontology, DAG, module-bundle, or entity-relation graphs as `<svg><rect><text>` boxes with tiny unreadable SVG text or diagonal dashed lines slicing through labels. Structure graphs as tiered HTML/DOM interactive node cards (`>=12.5px` titles, `>=11px` mono IDs, semantic status LED, inline latency/throughput/weight micro-bar, upstream/downstream highlighting) with any connector lines confined strictly to dedicated column gutters.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.

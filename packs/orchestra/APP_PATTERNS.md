# APP_PATTERNS.md — Orchestra Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every surface of a multi-agent engineering product—from developer marketing bands to live trace waterfalls, tool connector hubs, settings consoles that mutate target workspace behavior, SDK docs, pricing calculators, authentication flows, and system feedback states—MUST follow these **11 Orchestra blueprints** driven exclusively by semantic CSS custom properties (`var(--background)`, `var(--surface)`, `var(--oc-gutter)`, `var(--popover)`, `var(--secondary)`, `var(--muted)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--destructive)`, `var(--border)`, `var(--input)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing Page (`/` — Alternating Dark Void & Ice-Paper Bands)

- **Top Navigation (`64px` sticky)**: `bg-[var(--oc-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]` housing the Orchestra `Graph` mark left, 4 mono nav links (`Graphs`, `Traces`, `Connectors`, `Docs`, `Pricing`), and right action pair (`Sign in` `.oc-btn-outline` + `Deploy Agent` `.oc-btn-primary` in `#38bdf8` with `#07131c` AAA ink).
- **Hero Stage (`bg-[var(--background)] oc-stage-sheen py-20 lg:py-24`)**:
  - Eyebrow: `oc-mono text-[11px] uppercase tracking-[0.1em] text-[var(--oc-ice-strong)]` (`MULTI-AGENT RUNTIME · V2.2`).
  - Headline: `oc-display text-[clamp(40px,5.2vw,72px)]` ultra-light weight-200 `Inter` (`Orchestrate every tool call in full sight`).
  - Subtitle: `text-[17px] font-light text-[var(--oc-ink-secondary)] max-w-2xl`.
  - Dual CTAs: `.oc-btn-primary px-5 py-2.5 text-xs` (`Start building`) + `.oc-btn-outline px-5 py-2.5 text-xs` (`Inspect live trace`).
  - Hero Showcase Anchor: Full-width `.oc-deck` frame embedding a **DOM-first Interactive Agent Execution Graph** (never `<svg><rect><text>` boxes):
    - Top bar with trace pill (`trc_9f4a21c`), graph title (`support-triage-router · Live Execution Graph`), and interactive `Pause flow` + `Step node` controls.
    - Responsive CSS dot-matrix stage with a 4-column node grid (`minmax(0, 1fr)` cards separated by dedicated connector gutters) collapsing cleanly to 2 columns at `@container (max-width: 820px)` (with a full-span row-bridge connector strip) and 1 column at `@container (max-width: 520px)` with `0px` horizontal overflow.
    - Each node is a real HTML/DOM `<button>` card featuring a `3px` top stage accent bar, step index + role tag (`01 · DAG ROUTER`, `>= 11px` mono), semantic status LED (pulsing emerald `.oc-node-ring` when active), crisp semibold title (`>= 12.5px`), mono tool identifier (`planner.route_intent`, `>= 11px`), proportional latency/token share micro-bar, `tabular-nums` telemetry footer (`28 ms · 496 tok`), and upstream/active/downstream relation highlighting.
    - Dedicated hop-latency connector gutters (`+24ms`, `+34ms`, `+118ms`) carry opaque pills cleanly separated from hairline `.oc-trace-edge` directional tracks so no line ever crosses text or cards.
    - Flush bottom live I/O JSON & guardrail verification strip (`ShieldCheck` policy verdict, structured JSON preview, and `Inspect in Traces` CTA).
- **Alternating Feature & Connector Bands**: Step below-the-fold capability grids and `<ToolConnectorMatrix />` inside `<ScrollReveal delayMs={0..165}>` (alternating dark `#090d12` bands with optional `.light` `#f7fafc` ice-paper product spotlight sections).

---

## 2. Agent Graph Orchestration Workspace (`templates/AgentGraphShell.tsx`)

- **Shell Structure**: Mount `<AgentGraphShell />` (`min-h-screen flex bg-[var(--background)]`) with first-focusable `<a href="#main-content">Skip to content</a>`, `240px` left rail (`bg-[var(--app-bg)] border-r border-[var(--border)]`), collapsible `< 1024px` mobile drawer (`role="dialog" aria-modal="true"`, `Esc` + focus restoration), `48px` sticky context topbar, and optional `340px` right inspector.
- **KPI Telemetry Strip**: 4-column hairline deck grid (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3`) rendering `p95 Graph Latency`, `Eval Pass Rate`, `Tool Success`, and `Active Runs` in `oc-mono text-[28px] tabular-nums` paired with `<Sparkline series={1..4} />`.
- **Command Palette (`⌘K`)**: Wire global `Cmd/Ctrl+K` and header search trigger to `<CommandPalette />` (`.oc-drawer-slide`, `ArrowUp`/`ArrowDown`, `Enter`, nested `Escape` clearing query before closing).

---

## 3. List & Live Activity Feed (`/traces` — Filterable Run Queue)

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--oc-gutter)] px-4 py-2.5` with status tabs (`All`, `Running`, `Retrying`, `Failed`), environment pill (`prod` / `stage`), and mono search input (`Search trace ID, graph, or tool...`).
- **Activity Rows**: `oc-deck overflow-x-auto` containing `44px` `.oc-row-interactive` rows displaying:
  - Trace ID (`trc_9f4a21c`, `oc-mono text-xs text-[var(--oc-ice-strong)]`),
  - Graph name (`support-triage-router`),
  - `<StatusBadge status="..." compact />`,
  - Span count + token tally (`6 spans · 1,592 tok`, `tabular-nums`),
  - Total latency (`142 ms`, `tabular-nums`), and timestamp (`12s ago`).
- **Pagination Bar**: `border-t border-[var(--border)] px-4 py-2.5 oc-mono text-[11px] tabular-nums` with `Prev` / `Next` `.oc-btn-outline` buttons.

---

## 4. Trace Detail & Waterfall Inspector (`/traces/[id]` — `templates/TraceWaterfallPanel.tsx`)

- **Header Strip**: Breadcrumb (`Traces / trc_9f4a21c`), `<StatusBadge />`, `Replay from checkpoint` `.oc-btn-outline`, and `Export OTLP` action.
- **Synchronized Execution Graph & Waterfall Split**: Embed `<TraceWaterfallPanel />` pairing the DOM-first interactive execution node graph strip (4→2→1 responsive `<button>` node cards with dedicated hop-latency `.oc-trace-edge` gutters and `Step node` stepping) with the synchronized collapsible span tree (`PLAN`, `LLM`, `TOOL`, `EVAL` filter tabs), `.oc-span-bar` latency bars, and the `.oc-drawer-slide` detail inspector showing structured JSON payloads and live-appendable `.oc-log-line` event streams. Clicking any execution node card selects its linked span row (and vice versa).

---

## 5. Workspace Settings Affecting Target Screens (`/settings`)

- **Two-Column Settings Grid**: Left sub-navigation (`w-48 shrink-0`: `General`, `Runtime & Retries`, `Tool Policies`, `API Keys`, `Billing`) + right stacked `.oc-deck p-6` forms.
- **Observable Cross-Screen Persistence**: Saving settings MUST propagate live to target workspace screens:
  - Updating **Workspace Name** or **Default Environment (`prod` / `stage`)** updates `<AgentGraphShell />` header and rail immediately.
  - Adjusting **Latency Budget Warning Threshold (`ms`)** re-evaluates warning status indicators in `/traces` and `<TraceWaterfallPanel />`.
  - Toggling **Theme Polarity (`Dark` / `Light`)** updates `data-theme` across every mounted deck, waterfall bar, and sparkline without page reload.
  - Toggling **Strict PII Guardrail Policy** updates connector badge state in `<ToolConnectorMatrix />`.
- **Danger Zone**: `rounded-[var(--radius)] border p-5` tinted with `var(--oc-rose-wash)` and `var(--oc-rose-border)`, requiring exact workspace slug entry before enabling the destructive button (`bg-[var(--destructive)] text-[var(--destructive-foreground)]`).

---

## 6. SDK & API Documentation Portal (`/docs`)

- **Three-Column Docs Layout**: Sticky `220px` left chapter tree (`Quickstart`, `Graph DSL`, `Tool Sandboxes`, `Trace Export`, `Guardrails`), centered `max-w-[740px]` narrative column (`Inter` 15px / 1.65 leading), and `200px` right `"On this page"` anchor rail (`aria-current="location"`).
- **Executable Code Decks**: `oc-deck overflow-hidden` blocks with language tabs (`TypeScript`, `Python`, `CLI`), one-click `Copy` button showing `"Copied"` for `1.8s`, and `bg-[var(--background)] oc-mono text-xs` code wells.

---

## 7. Pricing & Trace Volume Calculator (`/pricing`)

- **Equal-Footprint Tier Grid**: 3-column `.oc-deck` tier layout (`Developer $0`, `Team $49/seat`, `Enterprise Custom`) with monthly/annual `role="switch"` toggle (`tabular-nums`), hairline feature checkmarks (`CheckCircle` in `var(--highlight)`), and full-width `.oc-btn-primary` / `.oc-btn-outline` CTAs.
- **Interactive Trace Volume Estimator**: `.oc-deck p-6` holding a `Traces / month` range slider (`accent-[var(--primary)]`), seat stepper (`-` / `+` buttons around `tabular-nums` count), and sticky summary bar (`bg-[var(--oc-surface-raised)] border border-[var(--oc-ice-border)]`) showing live calculated monthly total.

---

## 8. Authentication Flows (`/login`, `/signup`, `/sso`)

- **Centered Control-Room Stage**: `min-h-screen flex items-center justify-center bg-[var(--background)] oc-stage-sheen px-4`.
- **Auth Deck (`max-w-[400px] w-full oc-deck p-6 space-y-5`)**:
  - Orchestra `Graph` emblem (`28×28`, `bg-[var(--primary)] text-[var(--primary-foreground)]`), calm weight-300 `Inter` title (`Sign in to Orchestra`).
  - Enterprise SSO & Passkey buttons (`.oc-btn-outline w-full py-2.5 text-xs`) using `@phosphor-icons/react` (`ShieldCheck`, `Key`) — zero single-letter text badges.
  - Hairline divider (`or continue with work email`) + email/password inputs + full-width `.oc-btn-primary` CTA.

---

## 9. Create / Edit Agent Graph & Connector Form (`/graphs/new`)

- **Form Structure**: Two-column split—left configuration deck (`Graph Name`, `Planner Model`, `Max Retry Attempts`, `Latency Budget (ms)`, `Bound Tool Connectors` multi-toggle checkboxes) and right live JSON/YAML topology preview card.
- **Validation Contract**:
  - Label: `block mb-1.5 oc-mono text-[11px] uppercase tracking-[0.06em] text-[var(--foreground)]`.
  - Input / Select / Textarea: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--oc-gutter)] px-3 py-2 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--accent)]`.
  - Error State: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby` + `oc-mono text-[11px] text-[var(--oc-rose-ink)]` inline message.

---

## 10. Loading Skeletons, Empty States, Errors & Toasts

- **Loading**: Match final layout geometry using `.oc-skeleton` bars inside `.oc-deck` rows (pausing when `[data-offscreen="true"]`).
- **Empty**: Centered `TreeStructure` or `Plugs` icon (`32×32`, `opacity-60`), concise title (`No trace spans captured yet`), one-line guidance, and a single `.oc-btn-primary` recovery button (`Dispatch test run`).
- **Error**: `role="alert"` banner tinted with `var(--oc-rose-wash)` and `var(--oc-rose-border)`, monospace error code (`HTTP 503`), and single `.oc-btn-outline` `Reconnect stream` control.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[360px] w-full` (`role="status" aria-live="polite"`) hosting `.oc-drawer-slide` elevated decks with status dot (`var(--highlight)` / `var(--warning)` / `var(--destructive)`), message, optional `Undo` action, and `X` close button.

---

## 11. Global Control-Room Footer

- **Layout**: `border-t border-[var(--border)] bg-[var(--app-bg)] py-14` inside `max-w-[1240px] mx-auto px-5 lg:px-8`.
- **Grid**: 4 link columns (`Platform`, `Observability`, `Developers`, `Company`) in `oc-mono text-xs text-[var(--muted-foreground)]` paired with a release-notes subscription form (`input` + `.oc-btn-primary` `Subscribe`), live system status pill (`<StatusBadge status="running" label="All Regions Operational" compact />`), and bottom copyright bar referencing `example.com`.

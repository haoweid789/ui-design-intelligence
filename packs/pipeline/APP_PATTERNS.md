# APP_PATTERNS.md — Pipeline — Automation Studio (11-Screen Architecture, v2.2.0)

Every screen in a **Pipeline — Automation Studio** application shares one coherent operational workflow: **Northstar Operations** automating incoming billing webhooks (`Webhook -> Enrich -> Route -> Notify`), auditing task runs, managing `429` auto-retry rules, and documenting webhook endpoints.

---

## §1. Landing & Flagship Hero Workbench
- **Navigation**: Warm ivory header (`#fffdf9`, `1px solid var(--border)`), Pipeline geometric mark + wordmark, 6 screen links (`Home`, `Builder`, `History`, `Pricing`, `Settings`, `Docs`), `⌘K` Command button, theme toggle (`Light`/`Dark`), and one vermilion `Run Test` / `Open Builder` CTA. Responsive `@container (max-width: 1160px)` clean 2-row header or drawer nav with `0px` overlap across `390px–1440px`.
- **Hero Section**: Asymmetric 2-column layout (`1fr 1.08fr`). Left column: eyebrow badge (`AUTOMATION ENGINE v2.2`), bold `-0.035em` `Plus Jakarta Sans` H1, concise value statement, single vermilion CTA (`Launch Builder`), secondary charcoal outline button (`Inspect Run History`), and 3-metric tabular strip (`99.98% delivery`, `122 ms median flow`, `480,200 monthly tasks`). Right column: **Live Interactive 4-Step Hero Workbench Card** on `.pp-canvas-dots` parchment bed where clicking `Run Test` steps through `01 Webhook -> 02 Enrich -> 03 Route -> 04 Notify` with live latency pills and JSON summary output.
- **How It Works & Template Strip**: 3-step workflow narrative (`Capture event -> Transform & route -> Audit every retry`) and 4 parchment blueprint cards (`Invoice Escalation`, `Lead Qualification`, `Support Triage`, `Nightly Sync`).

## §2. Workspace — Interactive Workflow Builder (`Builder`)
- **Canvas + Inspector Split**: Left/center dot-grid parchment canvas (`WorkflowStepCanvas`) hosting vertical step cards joined by tactile connectors; right inspector pane displaying selected step configuration, editable route filter condition (`amount_usd >= 2500`), payload field mapper tokens (`{{webhook.account_name}}`, `{{enrich.tier}}`), and live JSON output pane.
- **Observable Controls**: Toggle any step On/Off (disabled step dims to `0.55` opacity, connector turns dashed, latency recalculates); edit route condition expression live; click **Trigger Test Run** to execute all enabled steps sequentially and append a new timestamped execution record directly into the **History** log!

## §3. Activity / List — Task Run History (`History`)
- **Toolbar**: Instant search input (filter by Run ID, workflow name, webhook event, or customer domain), custom keyboard Select for status (`All statuses`, `Succeeded`, `Retried 429`, `Halted`, `Failed`), live result counter (`tabular-nums`), and `Reset filters` action.
- **Data Table (`TriggerRunLogTable`)**: Clean white surface framed by `1px solid var(--border)` showing Run ID (`.pp-mono`), Workflow, Trigger Event, Step Count, Total Latency (toggleable via Settings), Retry Badge, Status pill, and `Inspect` action.
- **Empty State**: Styled parchment empty panel when search/filter yields 0 hits with a one-click `Clear search & filters` button.

## §4. Detail — Step Payload & Execution Trace Drawer
- **Slide-Over / Inline Inspector**: Triggered from any row in `History` or step in `Builder`. Displays Run ID, HTTP status (`200 OK` / `429 -> 200`), per-step execution timeline with proportional latency bars, formatted Input/Output JSON payloads on dark espresso code surface (`--pp-code-bg`), copy payload button with clipboard feedback, and `Replay in Builder` action that preserves list context on close.

## §5. Settings — Execution Policies & Display Preferences
- **Target-Screen Scoped Controls** (all visibly mutate target screens on Save or live draft preview with explicit Save / Reset Defaults confirmation toast `.pp-toast-rise`):
  - **Builder & History Display**: Toggle `Show step latency (ms)` (hides/reveals millisecond pills on Builder cards and History latency column).
  - **Runtime Guardrail**: Toggle `Auto-retry on HTTP 429` (changes how simulated test runs handle rate-limited steps and surfaces retry badge in Builder & History).
  - **History Default Filter**: Custom Select (`All`, `Succeeded`, `Retried 429`, `Halted`, `Failed`) setting the default active status filter in `History`.
  - **Theme Polarity**: Switch between Warm Ivory Light and Warm Obsidian Dark mode immediately.

## §6. Docs / Help — Webhook Reference & Quickstart
- **Two-Column Reference**: Quickstart install snippets (`npx uikits-md@latest add pipeline`, `npx shadcn@latest add https://uikits.tech/r/pipeline.json`), signed webhook HMAC header verification snippet, copy buttons with explicit error fallback if `navigator.clipboard` fails, token swatch preview, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## §7. Pricing — Task Volume Tiers
- **Billing Toggle**: Monthly / Annual (`Save 20%`) segmented switch updating all prices live (`.toLocaleString("en-US")`, `tabular-nums`).
- **3-Column Tier Grid**: `Starter` (parchment card), `Operations` (featured charcoal contrast card `#1f2937` with vermilion CTA and `#fffdf9` typography), and `Enterprise` (white hairline card with dedicated throughput SLA).

## §8. Auth — Workspace Sign-In & Webhook API Key Access
- **Centered Warm Ivory Card**: Explicit `<label>` bindings, email + workspace slug validation (`ops@northstar.example.com`), inline error summary with `role="alert"`, simulated confirmation notice explicitly labeled as preview-only, and clear focus rings.

## §9. Create / Edit Form — New Trigger / Condition Rule Modal
- **Structured Form**: Step name, connector selector (custom Select), condition operator (`>=`, `contains`, `equals`), threshold value, live validation preventing empty expressions, Save button appending the rule into active Builder state, and Cancel/Escape restoring focus.

## §10. Empty, Loading & Error States
- **Loading**: `.pp-skeleton` warm parchment shimmer matching step-card geometry (static surface under `prefers-reduced-motion`).
- **Error**: Crimson-bordered inline alert card with HTTP status code (`502 Upstream Timeout`), retry button, and dead-letter queue link.
- **Empty**: Centered dashed parchment well with Phosphor icon, concise explanation, and primary recovery CTA.

## §11. Footer
- **Charcoal Slate Band (`#1f2937` in Light, `#0f0d0b` in Dark)**: Pipeline brand lockup + version badge (`v2.2.0`), navigation across all 6 preview screens, direct pack resource links, sample-data disclosure, and `Back to top` button.

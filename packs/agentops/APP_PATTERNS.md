# APP_PATTERNS.md — Agentops (`uikit-agentops` v2.2.0)

Full blueprints for all 11 production screens sharing one coherent sample workflow: launching a terminal agent task, supervising `Plan -> Tool Call -> Guardrail -> Output` with inspectable JSON payloads and `Kill / Retry` controls, auditing session traces, and tuning log verbosity and token budget bars.

---

## 1. Landing Page with Flagship Terminal Cockpit Hero
- **Header**: Sticky terminal navigation (`agentops` monospace mark + version badge, primary screen tabs, `⌘K` palette button, Dark/Light mode switcher). Inside narrow drawers (`<= 1160px`), wraps cleanly into Row 1 (`Brand ... Utilities`) and Row 2 (scrollable `.ao-nav`) with zero overlapping controls.
- **Hero Stage**: Split layout with `JetBrains Mono` display headline, `[+]` ASCII feature checklist, and primary emerald `4px` CTA (`.ao-btn-primary` `"Open Supervisor"`) + outline `"Inspect Traces"` alongside the **Flagship Terminal Cockpit Hero Card** (`.ao-pane`):
  - Specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`).
  - Live streaming agent execution lines (`[PLAN]`, `[TOOL]`, `[GUARD]`, `[OUT]`) with interactive **Run / Pause / Step / Reset** buttons and offscreen pause.
  - Tool-call latency strip (`tabular-nums`, `.toLocaleString("en-US")`): `p50 42 ms`, `p95 118 ms`, `14,280 tok`, `0 retries`.
  - Collision-free SVG latency sparkline with dashed coordinate gridlines and opaque `rx="4"` pill callouts (`p50 42 ms`, `p95 118 ms`) spaced well clear of every stroke.
- **3-Step Agent Pipeline**: `[01] Plan DAG` → `[02] Execute Sandboxed Tools` → `[03] Verify Guardrails & Emit Trace`.
- **Token Swatch Bar**: Clickable void/pane/emerald swatches with contrast annotations and copy feedback.

## 2. Supervisor (Primary Workspace)
- **Task Runner Bar**: Select target agent runbook (`Migrate billing schema`, `Audit IAM drift`, `Patch auth webhook`), trigger **Run Task**, **Step**, **Kill** (halts mid-run with `Blocked` status), or **Retry** (restarts from failed/killed stage).
- **Interactive 4-Stage Stepper (`Plan -> Tool Call -> Guardrail -> Output`)**: Clicking any completed or active stage focuses its structured JSON payload below.
- **Structured JSON Log Inspector**: Displays raw tool arguments, guardrail policy verdict, latency ms, and exit status — switches live between `Compact` (key fields only) and `Verbose` (full headers, AST diffs, and policy hashes) based on `Settings`.
- **Live Token Budget Bar**: Visible whenever `Show token budget bar` is enabled in `Settings`, rendering tabular token usage (`18,420 / 64,000 tok` with `.toLocaleString("en-US")`) and cost estimate.
- Completed or killed supervisor runs automatically prepend into the **Traces** ledger.

## 3. Traces (Activity / Searchable Session Ledger)
- **Filter Bar**: Instant search input (Session ID `#AO-742`, task prompt, tool name) + custom keyboard `Select` status filter (`All`, `Completed`, `Running`, `Blocked`, `Retried`) + live result counter.
- **Trace Rows**: Session ID, agent task title, tool count, status pill, tabular latency (`ms`), token total (`.toLocaleString("en-US")`), and `Inspect trace` button.
- **Empty State**: Crisp hairline block with `TerminalWindow` icon and `"Reset filters"` action.

## 4. Execution Trace Inspector (Detail Drawer)
- Slides from right (`--ao-shadow-drawer`) with `Escape` close and trigger focus return.
- Shows per-stage breakdown (`Plan`, `Tool Call`, `Guardrail`, `Output`), structured JSON logs obeying `Compact / Verbose` from `Settings`, token budget bar (when enabled), copyable CLI replay command (`npx agentops replay #AO-742`), and `"Replay in Supervisor"` button loading that session into the Supervisor workspace.

## 5. Settings (Live Cross-Screen Propagation)
- Grouped by target screen with explicit preview-session persistence notice:
  - **Log Verbosity (`Compact` / `Verbose`)**: Immediately expands or condenses JSON inspection payloads in Hero, Supervisor, and Traces Drawer.
  - **Token Budget Bar (`Show` / `Hide`)**: Toggles the live token-cap progress bar across Supervisor and Execution Trace Drawer.
  - **Appearance (`Void Dark` / `Sage Light`)**: Flips `[data-theme="dark"]` ↔ `[data-theme="light"]` cleanly with AA/AAA contrast preserved.
  - **Default Traces Status Filter**: Pre-filters the Traces table on save.
  - Includes `Save settings` toast confirmation and `Reset defaults`.

## 6. Docs & CLI Reference
- Quickstart CLI & shadcn registry copy boxes (`npx uikits-md@latest add agentops`, `npx shadcn@latest add https://uikits.tech/r/agentops.json`) with clipboard fallback messaging.
- Agentops CLI flag matrix (`--supervisor`, `--sandbox=strict`, `--max-tokens`), 7-template API directory, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing & Concurrency Tiers
- Monthly / Annual billing toggle updating tabular monthly USD totals (`Local CLI $0`, `Team $39`, `Cluster $149`) with `.toLocaleString("en-US")` trace retention limits (`25,000`, `500,000`, `5,000,000` spans/mo) and an emerald-framed `Team` tier.

## 8. Authentication (CLI Token Sign-In)
- Centered hairline `.ao-pane` (`max-width: 420px`) supporting scoped personal token login or email/password verification, inline validation errors, and clear simulated-auth disclosure.

## 9. Create / Edit Policy Rule Form
- Labeled form for Tool Pattern (`fs.write`, `sql.query`, `http.post`), Policy Mode (`Allow` / `Prompt` / `Deny`), Max Latency SLA (`ms`), validation checks, Save/Cancel controls, and immediate addition to `<ToolCallPolicyMatrix />`.

## 10. Empty, Loading, Error & Toast States
- **Loading**: Crisp blinking block caret + skeleton rows honoring `prefers-reduced-motion`.
- **Empty**: Clear reset filter action.
- **Error**: Crimson-bordered `role="alert"` pane explaining the blocked guardrail or non-zero exit code with one-click `Retry stage`.
- **Toast**: Bottom-right `role="status" aria-live="polite"` emerald-bordered confirmation for completed runs, copied commands, and saved preferences.

## 11. Global Footer
- Anchored hairline footer showing `agentops` monospace mark, version (`v2.2.0`), quick screen navigation (`Home`, `Supervisor`, `Traces`, `Pricing`, `Settings`, `Docs`), links to `Install Pack` & `Skill Files`, and `Back to top` control.

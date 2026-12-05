# APP_PATTERNS.md — Bedrock — Carbon Infra (v2.2.0)

Bedrock structures a complete enterprise declarative infrastructure-as-code control plane around one coherent sample workflow: **reviewing a production declarative plan (`+4 add / ~2 change / -0 destroy`), scanning live cloud resources for configuration drift, approving zero-destruction applies, and inspecting multi-cloud workspace state JSON**.

---

## §1. Landing Page (Carbon Grid + Flagship Hero Plan Diff Workbench)

- **Architectural Top Bar (`48px`)**: Flat white bar with `1px` bottom hairline, Bedrock square emblem left, 6 section links (`Home`, `Plans`, `State`, `Pricing`, `Settings`, `Docs`), `⌘K` palette button, Light/Dark carbon toggle, and ONE engineering-blue (`#0f62fe`) primary CTA. Adapts cleanly across `1160px` (2-row drawer header), `640px` (mobile toggle), and `520px` (compact utility strip) with zero collisions.
- **Flagship Hero Workbench Card**:
  - Left column: Sentence-case operational eyebrow, authoritative weight-300 `Inter` display headline, concise architectural summary, 4-up structured carbon grid KPI tiles (`1,248 Managed Resources`, `+4 / ~2 / -0 Pending Plan`, `0 Drift Locks`, `99.98% Policy Pass`), and primary/secondary CTAs.
  - Right column: Inverted dark `#161616` carbon **Declarative Plan Diff Workbench** showing workspace run `run-9418`, animated `+4 add / ~2 change / -0 destroy` bars (`.bd-plan-bar`), `IBM Plex Mono` resource diff lines, collision-free SVG convergence telemetry with opaque `0px` label backdrop, and live **Approve Plan** / **Drift Check** buttons that update plan state immediately.
- **Layered `#f4f4f4` Workflow Band**: 3 architectural grid columns (`01 Author Modules`, `02 Verify Plan & Policy`, `03 Converge State`), FAQ accordions, and inverted `#161616` carbon footer.

## §2. Workspace (`Plans` — Declarative Module Plan Diff)

- **Workspace Selector Tabs**: Joined `0px` architectural tabs with `2px` engineering-blue active bottom border (`kestrel-prod-net`, `northstar-core-k8s`, `vesper-edge-iam`).
- **Interactive Plan Controls**:
  - **Approve Plan** button: Applies pending `+ add` and `~ change` operations live, increments converged resource totals, updates workspace status to `Converged`, and appends an execution entry to `State`.
  - **Drift Check** button: Scans active providers, flags simulated out-of-band drift on a resource (`~ ingress_cidr_blocks`), and surfaces a strict drift banner when enabled in `Settings`.
  - **Resource Address Visibility**: Reflects live `Settings` toggle (`Show resource addresses`) so operators can switch between full `module.vpc.net_subnet.core[0]` paths and concise module titles.

## §3. Activity / List (`State` — Multi-Cloud Workspace State Ledger)

- **Controls**: Live keyword search filtering by state serial (`ST-884`), workspace slug, module version, or resource address; custom keyboard Select dropdown filtering by provider (`All Providers`, `kestrel-cloud`, `northstar-edge`, `vesper-net`) with capture-phase `Escape`.
- **Dense Architectural Table**: `1px` grid rows displaying Serial ID, Workspace & Module, Provider, Managed Resources (`tabular-nums`), Drift Status Badge, and `Inspect JSON ->` trigger.
- **Empty & Reset State**: `1px` framed empty block with `Reset Filters` action whenever no workspace matches.

## §4. Detail Drawer / Inspector (JSON State Snapshot)

- Clicking any workspace row slides open a rigid `0px` inspector drawer (`drawer-rigid-slide`) showing serialized state JSON in dark `#161616` carbon code viewport, SHA-256 lock digest, last apply timestamp, Copy JSON button with clipboard feedback, and direct link to jump into `Plans`.
- Pressing `Escape` closes the drawer cleanly and restores focus.

## §5. Settings (Live Preview Propagation)

- Grouped by target screen with draft buffer, **Save Settings** confirmation banner, and **Reset Defaults**:
  - **Plans Display**: Toggle `Show resource addresses` (`module.vpc.net_subnet.core[0]` paths on `Home` and `Plans`).
  - **Governance**: Toggle `Strict drift alerts` (displays high-visibility drift warning header on `Plans` and `State` whenever drifted resources exist).
  - **Theme Mode**: Toggle `Light Grid (#ffffff)` vs `Dark Carbon (#161616)` across all screens.
  - **State Default**: Choose initial provider filter on `State` (`All Providers`, `kestrel-cloud`, `northstar-edge`, `vesper-net`).
- Explicitly states preferences remain strictly local to the active preview session.

## §6. Docs & Declarative CLI Reference

- Structured developer reference presenting `bedrock` CLI workflow commands (`bedrock plan --out=plan.bin`, `bedrock apply plan.bin`, `npx uikits-md@latest add bedrock`), copy triggers with explicit clipboard error fallback, WCAG 2.2 AA palette swatch table, and links back to the install and file explorer anchors.

## §7. Pricing & Enterprise Resource Tiers

- Three-column `0px` architectural grid comparing `Team Core`, `Platform Scale`, and `Sovereign Enterprise` tiers plus interactive managed-resource volume slider (`100` to `10,000` resources) updating formatted monthly cost (`.toLocaleString("en-US")`) live.

## §8. Auth (Simulated Enterprise SSO)

- Structured `0px` bottom-ruled form fields (`Corporate email`, `Workspace organization slug`, `SSO Provider`) with inline validation, accessible error summary, and explicit local-simulation notice.

## §9. Create / Edit Form (Queue Custom Plan Run)

- Inline form on `Plans` letting platform engineers register a new declarative module change (`Module path`, `Provider`, `Action type: Add / Change`), inserting the new resource diff directly into the active plan workbench.

## §10. Empty, Loading, Error & Toast States

- **Loading**: Sharp `0px` horizontal progress track (`plan-bar-expand`) labeled `Acquiring remote state lock...`.
- **Empty**: Clean `#f4f4f4` grid tile explaining active query/provider filter with one `Reset Filters` button.
- **Error**: `2px` crimson left-bar banner (`ERR_STATE_LOCKED`) with retry control.
- **Toast**: Bottom-right dark carbon notification (`role="status" aria-live="polite"`) confirming plan applies, drift scans, copies, and saved settings.

## §11. Footer

- Full-bleed `#161616` carbon enterprise footer with crisp `#f4f4f4` section headings, `#c6c6c6` links across 3 columns (`Platform`, `Screens`, `Registry`), version marker (`v2.2.0`), and `Back to top` control.

# Telecom — Global Carrier · Application Screen Patterns (v2.2.0)

All 11 application screens share one coherent carrier workflow: **evaluating 5G/fiber capacity on the Landing page -> configuring a multi-line 5G + Fiber bundle in Plans -> verifying regional cell tower SLAs in Network -> adjusting billing cycle, latency telemetry, and default region in Settings -> provisioning via Docs & Business SLA**.

---

## §1. Landing Page (`Home`)

- **Top Carrier Chrome**: `52px` sticky `#121216` charcoal navigation bar (`Telecom Global` signal mark, 6 routes, `⌘K` search button, Light/Dark toggle, Install CTA). At `<= 1160px` (50% preview drawer), transitions to a zero-overlap 2-row header; at `<= 640px`, collapses navigation into a crisp `0px` mobile drawer.
- **Signal-Red Chapter Hero**: Bold `#d9001b` (Light) / `#18181d` with `#f43f5e` top accent bar (Dark) chapter band featuring:
  - Left column: Uppercase mono eyebrow (`GLOBAL 5G STANDALONE CORE`), monumental `Barlow Condensed` 800 display headline (`EVERY NODE. CONNECTED.`), weight-300 `Inter` lead copy, and `0px` primary/outline CTAs (`Configure 5G Plan`, `Inspect Tower SLA`).
  - Right column: **Flagship 5G Throughput & Latency Telemetry Hero Card** (`#121216` dark frame, specular `inset 0 1px 0 rgba(255,255,255,0.14)` hairline, 4 live region tabs, precision SVG coordinate grid with opaque `0px` label pills and zero text overlap).
- **Workflow Chapter (`#ffffff`)**: 3 numbered deployment steps (`01 Select 5G + Fiber Bundle`, `02 Audit Regional Tower SLA`, `03 Activate eSIM & Dedicated Core`) bound to the exact same dataset.
- **Live 5G Speed & Coverage Strip (`#f4f4f6`)**: 4 regional throughput cards with calibrated `.tc-signal-bar` meters and p95 latency indicators.
- **Design System Snapshot + Carrier FAQ Accordion**: Palette chips, type specimens, and 4 expandable FAQ items (`tc-accordion-open`).

## §2. Plans Configurator Workspace (`Plans`)

- **Interactive Controls**:
  - **Lines Stepper**: `1` to `6` active 5G lines (`-` / `+` 0px buttons + direct numeric buttons) unlocking multi-line discounts (`10%` at 3+ lines, `18%` at 5+ lines).
  - **Data & Fiber Tier**: 3 selectable `0px` cards (`Essential 50GB 5G` $45/line, `Unlimited Ultra 5G` $65/line, `Ultra 5G + 2 Gbps Fiber` $95/line).
  - **Add-Ons**: `Global Roaming (140+ countries)` (`+$18/line`) and `Dedicated Low-Latency Slice` (`+$25/mo` flat).
- **Live Bill Ledger (`#121216` charcoal panel)**: Recalculates monthly total, annual billing discount (`-15%` when Annual is selected in Settings), effective per-line rate, total downlink ceiling, and lets the operator stage a sample provisioning order or reset to defaults.

## §3. Regional Network Coverage & SLA Matrix (`Network` — List / Activity)

- **Toolbar**: Text search (site ID, metro corridor, spectrum notes), custom keyboard `TelecomSelect` region filter (`All Regions`, `North America`, `Western Europe`, `East Asia`, `Nordic Core`), and status filter buttons (`All`, `Optimal`, `Degraded`, `Maintenance`).
- **Tabular Matrix**: Columns for `Site ID`, `Metro & Corridor`, `Region`, `Spectrum`, `Peak Downlink`, conditional `p95 Latency` (controlled live by Settings), `30d SLA`, and `StatusBadge`.
- **Empty State**: Displays exact active filter summary and a one-click `Reset Filters` `0px` button.

## §4. Tower & Incident Detail Drawer

- Clicking any matrix row opens a right-anchored `0px` inspection drawer (`role="dialog"`, `aria-modal="true"`, capture-phase `Escape`).
- Displays tower identity, radio bands (`n77 C-Band + n258 mmWave`), fiber backhaul link (`100G DWDM`), 30-day sparkline (`<Sparkline />`), timestamped incident/maintenance log, an interactive **Run Link Diagnostics** button updating verified status live, and a direct CTA to configure a `Plans` bundle for that region.

## §5. Settings (Observable Cross-Screen Impact)

Grouped cleanly by target screen with draft state, **Save Changes** confirmation toast, **Reset Defaults**, and explicit session-only persistence notice:
- **Plans & Pricing**: Billing cycle (`Monthly` vs `Annual -15%`) — immediately recalculates prices in `Plans` and `Business SLA`.
- **Network & Telemetry**: `Show latency ms` toggle — shows/hides p95 latency readouts in `Home` hero card and `Network` table; `Default region` selector — sets the active regional filter in `Network` and default telemetry region in `Home`.
- **Global Appearance**: `Light` vs `Dark` theme mode switching the entire token tree seamlessly.

## §6. Carrier API & Provisioning Docs (`Docs`)

- Quickstart CLI (`npx uikits-md@latest add telecom --platform all --out .`) and shadcn registry install (`npx shadcn@latest add https://uikits.tech/r/telecom.json`) blocks with real copy confirmation and explicit clipboard failure notice.
- Token reference table, 7-template architecture map, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## §7. Business SLA Pricing (`Business SLA`)

- 3 `0px` enterprise connectivity tiers (`Metro 5G Teams`, polarity-flipped charcoal `Carrier Core Dedicated` featured tier, `Global Sovereign Network`) synchronized with the Settings Monthly/Annual billing cycle.
- SLA credit schedule table (`99.95%` / `99.99%` / `99.999%` uptime tiers, response windows, dedicated optical failover).

## §8. Enterprise Account Auth

- Clean `0px` two-column sign-in card on `#f4f4f6` surface: `#ffffff` form panel left (Enterprise Account ID / Work Email + Passkey or SSO button with inline validation & simulated auth banner), `#121216` charcoal security SLA guarantees right.

## §9. SIM & Circuit Provisioning Form (Create / Edit)

- Structured `0px` form for requesting new eSIM allocations or fiber handoffs: Circuit Label, Region (`TelecomSelect`), Line Quantity (`1–50`), Roaming Policy toggle, inline field validation, saving state, Cancel, and live insertion into the active provisioning queue.

## §10. Empty, Loading & Error States

- **Loading**: Sharp `0px` `--tc-panel-inset` skeleton rows with subtle opacity pulse (disabled under reduced motion).
- **Empty**: Crisp `1px` framed panel stating the active filter criteria + primary `Reset Filters` button.
- **Error / Retry**: Signal-red left `3px` accent border alert with diagnostic error code (`ERR-SLA-503`) and immediate `Retry Telemetry Poll` action.

## §11. Global Carrier Footer

- Full-bleed `#121216` charcoal chapter band (`border-top: 3px solid var(--primary)`) containing `Telecom Global` mark + pack version badge, screen navigation links, resource links (`Install pack`, `Skill files`), network compliance note (`RFC 2606 example.com sample telemetry`), and a **Back to top** action.

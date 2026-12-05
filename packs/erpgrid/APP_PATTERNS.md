# Erpgrid — Enterprise Suite — Application Screen Blueprints (v2.2.0)

Every blueprint builds on warm neutral `#f8f7f5`, pure `#ffffff` application frames, `0.25rem` (`4px`) radii, charcoal primary controls, flat cobalt structural bands, sparse crimson alerts, and verified `@phosphor-icons/react` icons.

## 1. Landing & Flagship Executive Finance/Supply Frame Blueprint
- **Quiet Application-Frame Header**: White top chrome (`#ffffff` light / `#161514` dark) separated by `1px solid var(--border)` with entity badge, 6 routes (`Home`, `Ledger`, `Audits`, `Pricing`, `Settings`, `Docs`), `⌘K` palette button, and Light/Dark switch. Zero overlapping controls across `390px–1280px` via clean 2-row reflow below `1160px`.
- **Flagship Hero Split**: Left column states operational close discipline (`"Close every global entity on day three with one unified ledger frame"`) with charcoal primary CTA (`Open Procurement Ledger`) and cobalt-outlined secondary action (`Inspect Audit Trail`). Right column renders the interactive **Executive Finance & Supply Frame Hero Card**:
  - Flat cobalt header band (`#0a6ed1`) with live entity switcher (`Consolidated`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`).
  - Dual radial SVG Close-Readiness & Supply Fill-Rate gauges (`tabular-nums`, zero text collisions).
  - Multi-week Cash & Procurement SVG coordinate chart with labeled rules and opaque `rx="4"` pill callouts.
  - Live KPI footer reflecting committed spend, pending approvals, and crimson exception count synced directly with `Ledger`.
- **Workflow, Palette & FAQ**: 3-step period-close workflow (`Requisition -> Approve -> Post & Audit`), clean palette contrast swatch list, FAQ accordion, and Install CTA.

## 2. Workspace — Procurement Ledger (`Ledger`)
- **Live KPI Bar**: 4 white tiles (`Committed Spend`, `Pending Approval`, `Policy Holds`, `Budget Utilization %`) recalculating instantaneously on every row action.
- **Interactive PO Approval Table**: Purchase orders (`PO-8401`–`PO-8408`) with vendor, entity, optional `GL Account` column (`GL 6120-04`, toggled via Settings), cost center, `.toLocaleString("en-US")` amount, `<StatusBadge />`, and live `Approve` (charcoal) / `Hold` (crimson outline) / `Reset` buttons.
- **Create Purchase Order Form**: Collapsible inline form with vendor, entity, GL code, cost center, and amount validation; submitting appends a real pending PO to the table AND logs a matching entry in `Audits`.
- **Cost-Center Allocation Strip**: Real-time utilization bars across `Infrastructure`, `Manufacturing`, `Supply Logistics`, and `Corporate Ops` driven by active approved PO totals.
- **Settings Propagation**: Obeys `Row Density` (`Standard` / `Compact`), `Show GL Account Codes`, and `Default Entity`.

## 3. Activity — Compliance & Journal Audit Log (`Audits`)
- **Filter Toolbar**: Live search by Journal ID (`JRN-9041`), GL account, controller, or description; custom keyboard `ErpgridSelect` Entity filter seeded from Settings' `Default entity`; Status chips (`All`, `Posted`, `Pending Review`, `Exception`); match count.
- **Dense Audit Table**: Displays Journal ID, timestamp, entity, optional GL account code (respecting Settings), debit/credit total, controller, `<StatusBadge />`, and `Inspect` action.
- **Empty State**: Clean hairline well explaining zero matches with one `Reset filters` button.

## 4. Detail — Steady Audit Trail Drawer
- **Trigger & Animation**: Selecting any journal row opens a right-edge drawer (`.ep-drawer-open`, `role="dialog" aria-modal="true"`).
- **Contents**: Balanced Debit / Credit posting table (`tabular-nums`), SOX control verification hash, approver chain, policy exception note (if held), and `Open Entity in Ledger` jump button.
- **Dismissal**: Close button, backdrop click, or `Escape` restores focus to the triggering audit row while preserving filters.

## 5. Settings Panel (Live Propagation)
- **Target-Screen Grouping**:
  1. *Ledger & Audits*: Row Density (`Standard` vs `Compact`) — visibly tightens vertical cell padding across tables.
  2. *Ledger & Audits*: Show GL Account Codes (`GL 6120-04`) — visibly adds or hides the GL Code column on both `Ledger` and `Audits`.
  3. *Ledger & Audits*: Default Entity (`ErpgridSelect`) — seeds the active entity filter across `Ledger` and `Audits`.
  4. *Global Application Frame*: Surface Theme (`Warm Light` vs `Dark Charcoal`).
- **Draft & Save Lifecycle**: Explicit draft state, `Save settings` charcoal CTA with live session confirmation banner, and `Restore defaults`.

## 6. Documentation & Integration Guide (`Docs`)
- **Quickstart Commands**: Copyable CLI (`npx uikits-md@latest add erpgrid --platform all --out .`), registry add, and compliance check commands with real clipboard success AND explicit fallback error notice when clipboard access is blocked.
- **27-File Manifest**: Grid inventory of included specs, tokens, and templates with standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing — Enterprise Suite Licensing (`Pricing`)
- **3 Frame Tiers**: `Core Financials`, `Global Suite` (featured flat-cobalt top band), and `Sovereign Cloud`.
- **Interactive Seat & Entity Calculator**: Adjust active legal entities (`2–25`) and controller seats (`25–250`) to recalculate annual license investment in real time via `.toLocaleString("en-US")`.

## 8. Authentication — Enterprise Controller Sign-In (`Auth`)
- **Frame Card Auth**: Centered `#ffffff` application frame on `#f8f7f5` canvas with flat cobalt top rule, corporate SSO identifier field (`controller@northstar.example.com`), MFA hardware key button, accessible error validation, and simulated-session note.

## 9. Create / Edit Purchase Order Form
- **Validated Intake**: Vendor name, legal entity select, GL code pattern check (`GL ####-##`), cost center, USD amount (`> 0`), Save appending immediately into the `Ledger` table, and Cancel resetting errors cleanly.

## 10. Loading, Empty & Error States
- **Loading**: Subtle `0.25rem` warm-stone table skeleton bars without flashy glow.
- **Empty**: Explicit filter criteria summary with single `Reset filters` control.
- **Error / Retry**: Sparse `#c73828` crimson left-border alert bar with `Retry sync` action.

## 11. Application-Frame Footer
- **Consistent Anchor**: Warm-neutral `#f1efec` (dark `#0c0c0b`) footer band with `Erpgrid Cloud` version tag, 6-screen jump buttons, standard internal documentation & resource links (`/docs`, `/settings`), RFC 2606 support (`controllers@erpgrid.example.com`), and `Back to top` button.

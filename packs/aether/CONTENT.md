# CONTENT.md — Aether Voice, Microcopy & Brand-Safe Fixtures (v2.2.0)

Aether copywriting blends **weightless architectural clarity** with **falsifiable systems engineering precision**. Every headline invites momentum without hyperbole, and every product card pairs clear human intent with concrete runtime telemetry.

---

## 1. Editorial Voice & Microcopy Guidelines

- **Calm Optimism Over Hype**: Anchor hero headlines in expansive, concise language (*"Give your ideas room to take flight"*, *"Build across every surface"*) paired with verifiable engineering verbs (`inspect`, `orchestrate`, `verify`, `patch`, `ship`). Avoid buzzword inflation (`revolutionary`, `magical`, `game-changing`, `10x`).
- **Specific Action Labels**: Pill CTAs state the exact outcome (`Get started`, `Copy snippet`, `Reset all filters`, `Retry sync`, `Deploy agent`). Avoid vague `Submit` or `Click here` labels.
- **Scannable Hierarchy**:
  - Announcement strip: `NEW` capsule + single-line release highlight + `Read post`.
  - Card headings: 2–5 calm medium-weight words (`Frontend Development`, `Design Token Synthesis`, `Frontier Ultra`).
  - Card summaries: 1–2 direct sentences (~14–26 words) stating mechanism and verified result.

---

## 2. Numeric, Telemetry & Runtime Formatting

Render all quantitative and runtime strings with `ae-mono` (`JetBrains Mono` + `tabular-nums`):
- **Execution Durations**: Compact unit suffixes (`Worked for 11s`, `exit 0 · 8.4s`, `1.12s`, `42 ms p95`).
- **Pricing & Quotas**: Always clearly label sample pricing (`Example plans and prices`) and format consistently (`$0/mo`, `$18/mo`, `$120/mo`, `Custom`, `5-hour refreshed quotas`).
- **Badges & Counts**: Version chips (`v2.5+`, `ae · v1.2+`, `6 IDEs`), facet counts (`12`), and test verification ratios (`18/18 tests passed`).
- **Code & Paths**: Wrap service names, file paths, and status codes in inline chips (`checkout-service`, `src/validators/promo.ts`, `400 Bad Request`).

---

## 3. UI State Copy Templates

| UI State | Aether Copy Pattern |
| :--- | :--- |
| **Empty Search Results** | Heading: `No matching workflows found` · Body: `Clear your topic selection or adjust your search query.` · Pill CTA: `Reset all filters` |
| **Validation Error** | `Workspace slug must use lowercase letters, numbers, or hyphens (e.g., checkout-service).` |
| **Quota / Sync Error** | `QUOTA_WINDOW_LIMIT (429): 5-hour sandbox allowance reached. Resets in 18m.` · Action: `Retry sync` |
| **Destructive Confirm** | `Revoking workspace northstar/checkout-service invalidates 4 active CLI tokens and stops scheduled runs. Type northstar/checkout-service to confirm.` |
| **Clipboard Feedback** | Toggle `Copy snippet` → `Copied` for `2.5s` inside `aria-live="polite"`; on permission denial show `Copy failed`. |

---

## 4. Brand-Safe Entities & Overflow Hygiene

- **Approved Sample Names**: `Aether`, `Orbital Studio`, `Horizon App`, `Apex-4 Neon`, `Helios-4 Carbon`, `Northstar`, `Meridian`, `checkout-service`, `PromoValidator`.
- **Approved Sample Domains & Emails**: `example.com`, `console.example.com`, `ops@example.com` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party trademarks, company names, proprietary editor brand lists, or borrowed benchmarks anywhere in UI templates, docs, or sample fixtures.
- **Responsive Truncation**: Apply `min-w-0` and `truncate` to breadcrumbs, long workflow titles, and CLI output bars (`overflow-x-auto` on `<pre>`) so narrow `390px` viewports stay at `0px` horizontal page overflow.

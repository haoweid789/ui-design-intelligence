# APP_PATTERNS.md — Newswire 11-Screen Architecture Blueprints (v2.2.0)

Every Newswire application is structured around one coherent editorial workflow: **monitoring breaking global dispatches, triaging desk updates on the Live Wire, inspecting archived Editions, saving stories, and tuning reading preferences**.

---

## 1. Landing / Front Page Broadsheet

- **Breaking Live Strip**: Full-width crimson alert ribbon (`var(--nw-live)` / `var(--nw-live-ink)`) carrying a pulsing `LIVE` badge, seamless marquee wire updates (pauses on hover/offscreen), and a direct jump to the Live Wire workspace.
- **Flagship Hero Broadsheet + Telemetry Centerpiece**:
  - Left column: Masthead desk eyebrow with `8px` amber bar, `Instrument Serif` flagship lead headline, concise 2-line summary deck, UTC dateline + bureau code (`NW-GVA-04 · 14:22 UTC`), primary `"Open Live Wire"` CTA, and `"Save Lead"` toggle.
  - Right column: Interactive **Live Bureau Dispatch Telemetry Card** with layered specular hairline framing, desk lens switcher (`Global Wire`, `Markets`, `Climate`, `Policy`), collision-free 24-hour UTC dispatch velocity SVG chart with opaque rounded label pills (`rx="4"`), and live correspondent bureau status table (`tabular-nums`).
- **3-Column Dense Broadsheet Grid**: Secondary front-page stories (2 columns divided by `1px` hairlines) + Right Rail (`Most Read 01–05` index box on `var(--surface)` + Daily Briefing email capsule).
- **Editorial Workflow Strip & FAQ**: Explains wire verification (`File -> Cross-Check -> Publish`), showcases real token swatches, and links to installation and documentation.

---

## 2. Workspace — Live Wire Desk

- **Toolbar**: Region/desk filter pills (`All`, `World`, `Economy`, `Tech`, `Climate`), search input, Saved Stories counter badge (`tabular-nums`), and `"Post Desk Flash"` simulated editor drawer trigger.
- **Minute-by-Minute Wire Stream**: Chronological feed anchored by a continuous `1px` vertical rail (`var(--nw-rail)`), pulsing crimson beacons on updates under 15 minutes old, `JetBrains Mono` timestamps, correspondent bylines, bookmark toggles, and click-to-open slide-over reader.
- **Persistent Context**: Active filters, headline size preference (Standard vs Large from Settings), and saved story state remain consistent across view switches.

---

## 3. List / Activity — Daily Editions Archive

- **Controls**: Keyword search (matches edition ID, headline, bureau, or correspondent), custom keyboard `Select` desk filter (`All Desks`, `World`, `Economy`, `Tech`, `Climate`, `Policy`) with capture-phase `Escape`, and live result count (`Showing 8 of 12 editions`).
- **Archive Table / List**: High-density hairline rows displaying monospace Edition ID (`ED-2026-338`), publication UTC date, desk badge, lead headline, verified dispatch count, and `"Open Dossier"` trigger.
- **Empty State**: Crisp bordered frame explaining the active filter mismatch with a one-click `"Reset Archive Filters"` button.

---

## 4. Detail — Slide-Over Article Reader & Correspondent Dossier

- **Article Reader Drawer**: Opens from right (`max-width: 580px`) with `nwDrawerSlide` entrance, `role="dialog" aria-modal="true"`, `Escape` close restoring focus to the invoking story row, desk eyebrow, `Instrument Serif` headline, UTC dateline, full multi-paragraph report, verified primary-source log, and Save/Copy Link controls.
- **Correspondent Dossier**: Displays bureau city, beat coverage, verified stories filed (`tabular-nums`), recent dispatches, and a direct `"Filter Wire by Bureau"` action.

---

## 5. Settings — Newsroom & Reader Preferences

- **Target-Screen Grouping**:
  1. *Reading Typography* (Affects Front Page & Live Wire): Headline size (`Standard` / `Large`), Theme polarity (`Paper Light` / `Night Press Dark`).
  2. *Broadcast Chrome* (Affects Header & Front Page): Toggle Breaking Live Wire ticker visibility.
  3. *Archive Defaults* (Affects Editions): Default desk filter (`All Desks`, `World`, `Economy`, `Tech`, `Climate`, `Policy`).
- **Draft & Persistence Lifecycle**: Changes stage into local draft state with explicit `"Save Preferences"` (with accessible live-region toast confirmation) and `"Reset to Defaults"` controls, explicitly labeled as preview-session preferences with zero external tracking transmission.

---

## 6. Docs & Integration Guide

- **Quickstart**: Copyable CLI (`npx uikits-md add newswire --platform all --out .`) and shadcn registry (`npx shadcn@latest add https://uikits.tech/r/newswire.json`) commands with clipboard confirmation AND graceful error fallback if clipboard API is denied.
- **Live Inventory**: Displays exact pack version, 27-file contract, 7 starter templates, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## 7. Pricing — Reader & Newsroom Subscriptions

- **Billing Cadence Toggle**: `Monthly` vs `Annual (Save 20%)` updating tabular pricing figures cleanly.
- **3 Flat Editorial Tiers**:
  - *Digital Reader* (`$12/mo` or `$9/mo` annual): Unlimited dispatches, Daily Briefing, Saved reading list.
  - *Newsroom Pro* (Featured polarity-inverted `#111111` card in light mode, `#f2f2f2` in dark mode): Full Live Wire API feed, Bureau Dossiers, Archive CSV export, breaking alerts.
  - *Institutional Desk* (Custom seat licensing): Multi-seat bureau access, dedicated wire webhooks, SLA audit trails.

---

## 8. Authentication — Subscriber & Correspondent Sign-In

- **Clean Flat Card**: Centered `max-width: 420px` card on `var(--surface)` with `2px` ink top rule, accessible `<label>` elements, inline email/code validation, clear error banner (`var(--nw-live-wash)`), and explicit note when running in preview simulation mode.

---

## 9. Create / Edit Form — Desk Flash Filing Composer

- **Fields**: Headline (required, max 120 chars with live counter), Desk select (`World`, `Economy`, `Tech`, `Climate`), Priority (`Standard`, `Developing`, `Breaking`), Bureau code (`NW-LDN-02`), and Dispatch summary.
- **Feedback**: Inline validation on missing fields, optimistic prepend to the Live Wire timeline upon submit, `"Cancel"` discarding draft cleanly, and accessible announcement in an `aria-live="polite"` status bar.

---

## 10. Empty, Loading & Error States

- **Loading Skeleton**: Flat hairline-divided neutral bars (`var(--surface)`) preserving exact headline and timestamp geometry (`CLS === 0`), pulsing subtly only when motion is enabled.
- **Empty Filter State**: Clear explanation (`No dispatches match "climate" in Tech`), result count `0`, and primary `"Clear Filters"` button.
- **Wire Connection Error**: Bordered crimson alert box (`var(--nw-live-border)` / `var(--nw-live-wash)`) stating the failed feed check with a working `"Retry Wire Sync"` button.

---

## 11. Shared Editorial Footer

- **Structure**: `2px solid var(--nw-rule-ink)` top divider, Newswire masthead wordmark + amber emblem block + pack version pill, 3 concise link columns (Desks, Reader Tools, Resources), direct back-to-top button, and brand-safe copyright notice.

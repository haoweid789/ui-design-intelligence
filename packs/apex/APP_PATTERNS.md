# APP_PATTERNS.md — Apex — Aerospace & Mobility (v2.2.0)

Every screen recipe below shares one coherent aerospace & mobility sample workflow: **Northstar Orbital** (heavy-lift reusable launch vehicles) and **Kestrel Mobility** (high-voltage endurance electric flagships), using RFC 2606 domains (`telemetry.example.com`, `flight@example.com`).

---

## 1. Landing / Mission Showcase (`/`)

- **Structure**:
  1. **Floating Overlay Topbar (`64px`)**: Transparent over cinema hero transitioning to `var(--ax-topbar-bg)` with `1px` bottom hairline on scroll. Left: condensed geometric brand mark + `NORTHSTAR APEX`. Center: 4 uppercase mono links (`VEHICLES`, `MISSIONS`, `TELEMETRY`, `CONFIGURATOR`). Right: `⌘K` search button + theme toggle + single `.ax-ghost-btn` (`RESERVE`).
  2. **Cinema Hero Band (`min-h-[82vh]`)**: Full-bleed cinema-black ground (`var(--background)`) overlaid with subtle `40px` `.ax-telemetry-grid` lines, procedural orbital arc or dark studio silhouette, bottom-left `.ax-eyebrow` (`FLIGHT NST-14 · PAD 39B · NOMINAL`), `76px` uppercase `Barlow Condensed` `<h1>`, concise 2-line mission brief, and max 2 CTAs (`.ax-ghost-btn` + `.ax-crimson-btn`).
  3. **4-Column Telemetry Strip**: Flush `1px` hairline-divided KPI cells (`PEAK THRUST`, `LEO PAYLOAD`, `0–100 KM/H`, `TURNAROUND`) with `.ax-counter-roll` values and `.ax-spec-bar-fill` meters.
  4. **Interactive Trajectory & Configurator Stage**: Embedded `<OrbitalTrajectoryCanvas />` paired with `<TelemetrySpecConfigurator />` inside `<ScrollReveal>`.
  5. **Mission Manifest Teaser + Cinema Footer**.

---

## 2. AppShell / Telemetry Workspace (`/console`)

- **Template**: `templates/MissionShowcaseShell.tsx`.
- **Layout**:
  - Universal skip link (`#main-content`) as first focusable control.
  - Collapsible left mission rail (`248px` expanded / `64px` collapsed on desktop; full-height slide-over focus-trapped drawer on `< 1024px`).
  - Sticky `56px` telemetry topbar displaying live mission status badge (`GO FOR LAUNCH`), active unit regime (`METRIC` / `IMPERIAL`), `⌘K` Command Palette button, and Cinema-Black / Daylight Hangar theme switch.
  - Main scrollable workspace on `var(--background)` containing modular hairline panels on `var(--surface)`.

---

## 3. List / Mission Manifest + Search, Filter & Sort (`/missions`)

- **Controls**:
  - Top hairline toolbar: live text search input (`Search flight ID, vehicle, or orbit...`), phase filter tabs (`ALL`, `ACTIVE`, `SCHEDULED`, `HOLD`, `COMPLETED`), and sortable column headers (`WINDOW UTC`, `PAYLOAD MASS`, `APOGEE`).
  - Active filter indicator bar showing result count in `font-mono tabular-nums` and a one-click `CLEAR FILTERS` ghost button.
- **Row Anatomy**:
  - `1px` bottom border hairline rows (zero zebra fill clutter). Columns: Flight ID (`NST-14`), Vehicle (`Kestrel Heavy`), Trajectory (`LEO 540 KM`), Payload (`22,800 KG`), Launch Window (`2026-12-18 04:20 UTC`), `<StatusBadge />`, and `INSPECT` action opening the Detail View.

---

## 4. Detail View — Flight & Vehicle Telemetry Inspector (`/missions/[id]`)

- **Header**: Breadcrumb (`MANIFEST / NST-14`), uppercase `Barlow Condensed` flight title, `<StatusBadge />`, copyable telemetry stream URI (`wss://telemetry.example.com/nst-14` with `1.8s` `"COPIED"` confirmation), and `EXPORT CSV` hairline button.
- **Body**:
  - Top full-width `<OrbitalTrajectoryCanvas />` showing live ascent/MECO/SECO/landing waypoints with interactive phase scrubbing.
  - 3-up telemetry `<Sparkline />` strip (`CHAMBER PRESSURE`, `DYNAMIC PRESSURE MAX-Q`, `BATTERY BUS VOLTAGE`).
  - Accordion subsystem log (`.ax-accordion-body`) expanding propulsion, avionics, and thermal checks smoothly without layout jumps.

---

## 5. Settings Affecting Target Screens (`/settings`)

Settings MUST visibly mutate target screens across the application:
- **Measurement Units (`METRIC` km/kg/kN vs `IMPERIAL` mi/lb/lbf)**: Persisted to state/storage; immediately recalculates and rolls counters in `TelemetrySpecConfigurator`, `OrbitalTrajectoryCanvas`, and Manifest tables.
- **Telemetry Refresh Cadence (`10 HZ LIVE` / `1 HZ CONSERVATIVE` / `PAUSED`)**: Controls simulation tick frequency on trajectory and sparkline telemetry views.
- **Display Mode (`CINEMA DARK` / `DAYLIGHT HANGAR`)**: Toggles `[data-theme="dark"]` vs `[data-theme="light"]` across the entire shell and all SVG/Canvas tokens.
- **Alert Thresholds & Save Confirmation**: Hairline form with explicit `SAVE CONFIGURATION` button (`.ax-crimson-btn`), inline validation, and `role="status"` toast confirming propagation.

---

## 6. Docs & Flight Telemetry API Reference (`/docs`)

- **Layout**: 3-column engineering dossier (left collapsible section nav, center `68ch` reading column on `Inter` `15px`, right sticky `ON THIS PAGE` anchor rail).
- **Code Blocks**: Sharp `0px` container on `var(--app-bg)` with `1px solid var(--border)`, language eyebrow (`REST · JSON`, `TELEMETRY · WS`), `JetBrains Mono` syntax, and copy button confirming `"COPIED"` for `1.8s`.
- **Callouts**: Hairline left-bordered blocks (`2px solid var(--accent)` for critical abort constraints; `2px solid var(--ax-cyan)` for orbital math notes).

---

## 7. Pricing / Mission Allocation & Vehicle Reservation (`/reservations`)

- **Grid**: 3 sharp hairline columns (`RIDESHARE SLOT`, `DEDICATED LAUNCH`, `FLEET TELEMETRY`).
- **Hierarchy**: Only the recommended tier uses a `1px solid var(--ax-crimson-border)` top accent rule (`2px`) and `.ax-crimson-btn`; sibling tiers use `.ax-ghost-btn`.
- **Billing / Deposit Toggle**: Sharp segmented switch (`DEPOSIT ALLOCATION` vs `FULL MISSION CHARTER`) rolling prices cleanly with `tabular-nums`.

---

## 8. Auth & Operator Clearance (`/auth`)

- **Split Cinema Layout**:
  - Left (`55%` on desktop): Cinema-black orbital reticle canvas with live telemetry checksum and mission security notice.
  - Right (`45%`): Austere `#101116` panel (`max-w-md`) with crisp `0px` inputs (`OPERATOR EMAIL`, `CLEARANCE PASSCODE`), inline `var(--ax-crimson-text)` validation messages (`aria-invalid` + `aria-describedby`), primary `.ax-crimson-btn` (`AUTHENTICATE`), and secondary `.ax-ghost-btn` (`HARDWARE SECURITY KEY`) with crisp multi-path SVG mark.

---

## 9. Create / Edit Form — Vehicle & Payload Configurator (`/configure`)

- **Template**: `templates/TelemetrySpecConfigurator.tsx`.
- **Workflow**:
  - Select base chassis/vehicle trim (`Kestrel GT-R`, `Kestrel Endurance`, `Northstar Heavy`).
  - Toggle propulsion, aerodynamic, and avionics modules with live weight/range/cost/acceleration recalculation.
  - Animated `.ax-spec-bar-fill` calibration bars compare selected spec against baseline.
  - Inline validation on payload mass limits (`> 100%` triggers sparse crimson warning banner and disables invalid submission with clear corrective guidance).

---

## 10. Empty, Loading, Error & Toast States

- **Loading Skeleton**: Sharp `0px` `.ax-skeleton` rectangles matching exact final card, table row, and chart aspect ratios (`aria-busy="true"`, `aria-live="polite"`).
- **Empty State**: Hairline `.ax-module` container centered with `@phosphor-icons/react` `Compass` or `MagnifyingGlass` icon, concise mono headline (`NO MATCHING FLIGHT TELEMETRY`), helpful one-line explanation, and a single `.ax-ghost-btn` (`RESET FILTERS`).
- **Error Banner**: `1px solid var(--ax-crimson-border)` container on `var(--ax-crimson-wash)` with `Warning` icon, actionable fault code (`ERR_DOWNLINK_TIMEOUT`), and `RETRY STREAM` button (`role="alert"`).
- **Toast Notification**: Fixed bottom-right sharp module (`max-w-sm`) with left `2px` status bar (`--success`, `--warning`, or `--accent`), `role="status"`, `aria-live="polite"`, and dismiss button (`Escape`-compatible).

---

## 11. Cinema Footer

- **Surface**: `var(--app-bg)` separated by `1px solid var(--border)` top hairline, generous `64px` vertical padding.
- **Columns**: 5-column desktop grid (Brand & Live Range Status Beacon, Vehicles, Missions, Engineering Docs, Legal/Compliance) collapsing to `2-up` on tablet and `1-up` on mobile.
- **Bottom Strip**: Copyright for your organization (`© 2026 Northstar Mobility`), RFC 2606 contact (`flight@example.com`), and sharp operational status readout (`ALL LAUNCH RANGES NOMINAL`).

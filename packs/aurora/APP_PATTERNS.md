# Aurora — Electric Mobility — Application Patterns (v2.2.0)

Complete 11-screen architectural reference for **Aurora Mobility** centered on one unified electric flagship workflow: inspecting **Aurora GT-E**, configuring battery/aero trims, reserving a delivery slot, and exploring 350kW fast-charge corridors.

---

## 1. Radical-Subtraction Showroom (`Home`)

- **Sticky Architectural Header**: Obsidian `#0a0b10` top bar with `Aurora` wordmark, 6 screen links (`Home`, `Configurator`, `Deliveries`, `Lease & Reserve`, `Settings`, `Docs`), `⌘K` search button, theme switch, and `0px` amber `Configure` CTA. Wraps cleanly to a 2-row zero-overlap layout at `<= 1160px` drawer widths and tightens at `<= 520px`.
- **Studio EV Hero Stage**: Full-width locked `16:9` showcase rendering `/images/hero-ev.webp` (`fetchPriority="high"`, `CLS === 0`), optional subtle aurora stage glow (toggled via Settings), calibrated bottom scrim, `Space Grotesk` headline (`Aurora GT-E`), tabular KPI strip (`WLTP Range`, `0–100`, `Peak Charge`), and `0px` solid amber + ghost white CTA pair.
- **Quick Trim Preview Strip**: 3 sharp `0px` cards (`Standard RWD`, `Long Range AWD`, `Performance Dual`) deep-linking straight into `Configurator`.

## 2. Live EV Configurator (`Configurator` / Workspace)

- **Vehicle Stage & Live Telemetry**: Locked `16:9` studio preview with selected paint finish swatch tag, dynamic range bar (`.au-range-calibrate`), charging speed meter (`kW`), and real-time conversion between `km` and `mi` governed by Settings.
- **Interactive Trim, Wheel & Paint Selectors**:
  - Trim: `Standard RWD ($54,900)`, `Long Range AWD ($64,900)`, `Performance Dual ($74,900)`
  - Wheel Aero: `19" Aero Blade (+0 / max range)` vs `21" Forged Turbine (+$2,400 / −32 km range)`
  - Paint Finish: `Midnight Slate (Included)`, `Glacier Quartz (+$1,200)`, `Solar Bronze (+$1,600)`, `Obsidian Matte (+$2,800)`
- **Instant Reserve Action**: Appends the configured build directly to the `Deliveries` reservation & hub ledger!

## 3. Reservations & Fast-Charge Hubs (`Deliveries` / Activity)

- **Search & Region Filter**: Searchable directory of regional 350kW fast-charge hubs and customer build allocations paired with custom keyboard `AuroraSelect` region filter (`All Regions`, `North Europe`, `Central EU`, `North America`, `Asia-Pacific`), result counter, and empty-state reset.
- **Hub / Allocation Rows**: Displays hub/order ID, region, stall availability or build status `StatusBadge`, peak power (`350 kW`), and `Inspect Spec` drawer button.

## 4. Station & Build Spec Drawer (`Detail`)

- Sharp `0px` slide-over drawer showing peak voltage (`800V`), stall count (`16 / 18 open`), estimated 10–80% charge time (`17 min`), coordinates, or build specification breakdown while preserving list filters.

## 5. Showroom Preferences (`Settings`)

- **Target-Screen Controls** with explicit Save Preferences + Restore Defaults + session confirmation banner:
  - **Distance & Speed Units (`Configurator` & `Home`)**: `Metric (km · km/h)` vs `Imperial (mi · mph)` — recalculates every WLTP range and speed figure live!
  - **Show Aurora Stage Glow (`Home` & `Configurator`)**: Toggles the ambient horizon aurora ribbon effect.
  - **Default Region Filter (`Deliveries`)**: Custom `AuroraSelect` applied directly to `Deliveries`.
  - **Daylight Showroom Theme (`Global`)**: Toggles `#0a0b10` dark showroom vs `#fafafa` daylight showroom.

## 6. Quickstart & Token Specs (`Docs`)

- Copyable CLI & shadcn registry commands, verified WCAG contrast matrix, `0px` geometry rule summary, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Financing & Reservation Tiers (`Lease & Reserve`)

- Interactive Cash / 36-Month Lease toggle across `Standard RWD`, `Long Range AWD`, and `Performance Dual`, tabular monthly estimates (`.toLocaleString("en-US")`), and an 800V 10–80% charging curve sparkline panel.

## 8. Owner Account Sign-In (`Auth`)

- Sharp `0px` modal dialog with labeled email/passcode fields, inline validation, simulated sign-in confirmation, and `Escape` dismissal.

## 9. Direct Build Reservation (`Create / Edit`)

- Inline reservation trigger inside `Configurator` generating a timestamped order ID (`AU-8421`) inserted at the top of `Deliveries`.

## 10. Loading, Empty, Error & Toast States

- **Loading**: Sharp `0px` `#141620` skeleton placeholders preserving `16:9` aspect (`CLS === 0`).
- **Empty**: Clean centered `0px` bordered box with `Reset Region Filter` CTA.
- **Error**: `role="alert"` crimson wash banner with `Retry Telemetry`.
- **Toast**: Bottom-right sharp amber/obsidian banner (`Reserved Aurora GT-E Performance`, `Switched units to Imperial mi`) announced via `aria-live="polite"`.

## 11. Global Footer

- Crisp `1px` top hairline, Aurora mark & version badge, all 6 screen links, standard internal documentation & resource links (`/docs`, `/settings`), and `Back to top` button.

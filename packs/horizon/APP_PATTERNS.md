# APP_PATTERNS.md — Horizon 11-Screen Product & Telemetry Blueprints (v2.2.0)

Every Horizon surface shares one coherent sample workflow: a cinematography director evaluating aerial cinema platforms (`Kestrel 4 Cine`, `Vesper 3 Pro`, `Arbor Mini Air`), calibrating optical and wind specs, verifying flight controller firmware, configuring a studio kit with Care Plans, and tuning unit/display preferences.

---

## 1. Landing Page & Flagship Hero Stage

- **Header (`64px` desktop, 2-row container-responsive in drawers)**: Left `Horizon Optics` geometric reticle mark + wordmark; center scrollable navigation (`Home`, `Specs`, `Firmware`, `Care Plans`, `Settings`, `Docs`); right `⌘K` search pill + Light/Dark studio toggle.
- **Hero Centerpiece**: Full-bleed locked-aspect (`16 / 8.5`) stage rendering `/images/hero-drone.webp` (`fetchPriority="high"`, `CLS === 0`), calibrated `--hz-scrim`, top-left live GNSS/optical status badge, bottom-left `Space Grotesk` headline (`Kestrel 4 Cine — 8K Full-Frame Aerial Optics`) + `#0066cc` primary pill CTA (`Compare Cinema Rigs`) + crisp ghost pill (`View Firmware`), and bottom-right translucent specular flight telemetry box (46 min endurance, 4/3 & Full-Frame sensor, 15 km OcuLink range, Level 6 wind hold).
- **3-Column Studio Product Plinths**: `#f5f6f8` tiles (`8px` radius) presenting `Kestrel 4 Cine`, `Vesper 3 Pro`, and `Arbor Mini Air` with warm amber tier eyebrows (`Flagship`, `Dual-Tele`, `Sub-249g`), 3-metric inline bars, and pill CTAs.
- **3-Step Workflow Strip**: `Select Airframe -> Calibrate Optics & Wind -> Verify Flight Firmware`.
- **Token Swatch Bar & FAQ Accordion**: Accessible swatch table with contrast ratios + 4 product/installation FAQs.

---

## 2. Workspace — Multi-Rig Optical & Gimbal Comparator (`Specs`)

- **Interactive Rig Cards**: Side-by-side comparison across `Kestrel 4 Cine`, `Vesper 3 Pro`, and `Arbor Mini Air` with active highlight selection.
- **Calibrated Telemetry Bars**: Proportional `hzSpecCalibrate` bars comparing Flight Time (`46 min` / `41 min` / `34 min`), Sensor Area, Max Wind Resistance (`15 m/s` vs `33.6 mph` driven by Settings unit system), Max Bitrate (`420 Mbps` / `200 Mbps` / `150 Mbps` toggled by Settings RAW bitrate flag), and Transmission Range (`15 km` / `12 km` / `10 km`).
- **Live Bundle Configurator**: Select base airframe or studio bundle (`Standard Kit`, `Cine Creator Combo`, `Dual-Operator Rig`) updating itemized accessories, gross takeoff weight (`g` / `oz`), and `.toLocaleString("en-US")` total price instantaneously.

---

## 3. List / Activity — Firmware & Flight Controller Releases (`Firmware`)

- **Search & Custom Filter Bar**: Instant text search across release ID (`FW-4082`), aircraft model, or changelog note + custom keyboard-accessible `<HorizonSelect />` filtering by aircraft (`All Models`, `Kestrel 4 Cine`, `Vesper 3 Pro`, `Arbor Mini Air`, `Helios 6K`).
- **Result Count & Empty Reset**: Displays `Showing X of Y releases` in `tabular-nums`, plus a clean empty state with `"Reset filters"` pill when zero entries match.
- **Release Rows**: Release ID (`JetBrains Mono`), aircraft badge, release channel (`Stable`, `Cinema Beta`, `Mandatory Safety`), SHA-256 checksum preview, and file size (`MB`).

---

## 4. Detail Drawer / Inspector — Firmware Release Dossier

- Triggered from any Firmware row without losing scroll or filter context.
- Displays release ID, target aircraft, build date, SHA-256 verification hash with copy trigger, optical/gimbal/flight-controller bulleted release notes, pre-flight battery threshold (`>= 50%`), and a direct `"Open in Rig Comparator"` jump button.
- Closes cleanly via Close button, backdrop click, or `Escape` key (returning focus to the triggering row).

---

## 5. Settings — Studio Preferences (Observable Cross-Screen Effect)

- Grouped by target screen (`Comparator & Telemetry`, `Firmware Portal`, `Studio Theme`) with clear session-lifecycle notice (`Saved in preview session; zero external transmission`).
- Controls:
  1. **Measurement Units (`Metric` / `Imperial`)**: Converts wind resistance (`m/s` <-> `mph`), transmission range (`km` <-> `mi`), altitude (`m` <-> `ft`), and takeoff weight (`g` <-> `oz`) across Home & Specs.
  2. **Show RAW Bitrate & Codec Specs (`On` / `Off`)**: Reveals or hides the 12-bit RAW bitrate calibration row and cinema codec tags inside Specs & Home telemetry.
  3. **Default Firmware Model Filter**: Sets the default filter applied when opening Firmware.
  4. **Studio Surface Mode (`Light Showroom` / `Dark Cinema Bay`)**: Switches `[data-theme]` across every screen.
- Draft state with explicit `Save Preferences` button (showing toast confirmation) and `Restore Defaults`.

---

## 6. Docs & Quickstart

- CLI (`npx uikits-md add horizon --platform all --out .`) and shadcn registry (`npx shadcn@latest add https://uikits.tech/r/horizon.json`) copy blocks with clipboard confirmation and graceful error feedback if `navigator.clipboard` is unavailable.
- Token architecture table, template reference list, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## 7. Pricing — Horizon Care Plans & Fleet Protection

- 3 clear studio tiers (`Care Essential`, `Care Cinema Pro` featured, `Fleet Mission SLA`) with annual/2-year toggle, tabular pricing, replacement fee matrix, flyaway coverage metrics, and direct plan selection confirmation.

---

## 8. Auth — Operator & Fleet Registration (Simulated)

- Clean centered `0.5rem` card on `#f5f6f8` surface with explicit email (`operator@northstar-cinema.example.com`), serial number validation (`HZ-K4C-XXXX`), inline error messages linked via `aria-describedby`, and clear disclosure that verification is simulated locally.

---

## 9. Create / Edit Form — Flight Log & Lens Calibration Entry

- Validated form allowing operators to log a new gimbal calibration profile (Rig model, ND filter stop `ND4`–`ND64`, ambient wind, notes), with inline field validation, Save/Cancel states, and immediate insertion into the active session log.

---

## 10. Empty, Loading & Error States

- **Loading Skeleton**: Neutral `#eef1f5` (`--muted`) pulsing bands matching exact card heights to avoid layout shift.
- **Empty State**: Clean optical reticle icon (`@phosphor-icons/react`), concise cause statement, and single `"Reset filters"` pill CTA.
- **Error State**: Crisp `var(--destructive)` (`#c41e3a`) left border rule, plain-language remediation message, and `"Retry calibration"` button.

---

## 11. Global Obsidian Footer

- Anchored in `--hz-studio-dark` (`#14171c`) with crisp `#f2f5f9` headings and `#a6b2c2` muted links (`>= 7.1:1`).
- Columns: Brand identity + kit version, Screen shortcuts (`Home`, `Specs`, `Firmware`, `Care Plans`, `Settings`, `Docs`), Documentation routes (`/docs/tokens`, `/docs/components`), and a `"Back to top"` anchor button.

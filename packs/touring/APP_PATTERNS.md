# Touring — German Motorsport — Application Patterns (v2.2.0)

Complete 11-screen architectural reference for **Touring Motorsport** unified around commissioning **Touring RS-640**, calibrating track hardware in the **Atelier**, and verifying lap telemetry across **Track Days**.

---

## 1. Sculptural Motorsport Showcase (`Home`)

- **Sticky `2px` Header**: Satin-graphite `#0c0e12` bar with tri-tone emblem, 6 navigation links (`Home`, `Atelier`, `Track Days`, `Commissions`, `Settings`, `Docs`), `⌘K` search button, theme switch, and motorsport-cobalt `Configure` CTA. Cleanly adapts to a 2-row zero-overlap layout at `<= 1160px` drawer widths and compact mobile controls at `<= 520px`.
- **Chassis Plinth & Live SVG Tachometer**: Locked `16:9` studio render `/images/hero-motorsport.webp` (`fetchPriority="high"`, `CLS === 0`) paired with an interactive **Powertrain Tachometer Workbench** switching live between `Road`, `Sport`, and `Track` maps (updating RPM sweep, HP, Torque Nm, 0–100s, and top speed in `km/h` or `mph`).
- **Engineering Pillar Strip**: 3 sharp `2px` cards (`Twin-Turbo Flat-Six`, `Carbon Monocoque`, `Active Aero Wing`) routing directly into `Atelier` and `Track Days`.

## 2. Bespoke Motorsport Configurator (`Atelier` / Workspace)

- **Live Telemetry Strip**: Real-time recalculated **Curb Weight (`kg`)**, **Peak Downforce (`kg`)**, **Top Velocity (`km/h` or `mph`)**, and **Commission Price (`$`)** with `.tr-counter-roll` updates and optional tri-tone performance divider controlled by Settings.
- **Interactive Hardware Modules**:
  - Exterior Finish (`Satin Graphite`, `Cobalt Metallic`, `Alpine Chalk`, `Track Crimson`)
  - Wheels (`Standard Alloy` vs `Forged Center-Lock −14 kg / +$6,800`)
  - Brakes (`Iron Composite` vs `Carbon Ceramic −18 kg / +$9,400`)
  - Aerodynamics (`Street Splitter` vs `Track Telemetry & GT Wing +115 kg downforce / +$12,500`)
- **Submit Commission Action**: Generates a numbered chassis allocation (`TR-640-XX`) and appends it directly into `Track Days`.

## 3. Lap & Allocation Manifest (`Track Days` / Activity)

- **Search & Circuit Filter**: Searchable manifest of benchmark circuit laps and chassis allocations with custom keyboard `TouringSelect` circuit filter (`All Circuits`, `Eifel North`, `Hockenheim GP`, `Spa-Ardennes`, `Monza Fast`), result counter, and empty-state reset.
- **Lap Rows**: Displays manifest ID, circuit badge, lap time (`1:24.812`), trap speed (`km/h` or `mph` per Settings), weather/status `StatusBadge`, and `Telemetry Sheet` drawer trigger.

## 4. Circuit Telemetry Sheet Drawer (`Detail`)

- Sharp `2px` slide-over drawer displaying Sector 1/2/3 splits, peak lateral G, apex velocity, brake temperature curve, and tire compound specs while preserving active list filters.

## 5. Motorsport Preferences (`Settings`)

- **Target-Screen Grouped Controls** with Save Preferences + Restore Defaults + confirmation banner:
  - **Velocity Units (`Home`, `Atelier`, `Track Days`)**: `Metric (km/h)` vs `Imperial (mph)` — recalculates top speed and trap speeds across all screens!
  - **Show Tri-Tone Telemetry (`Home`, `Atelier`)**: Toggles the signature ice-blue/cobalt/crimson performance divider bands.
  - **Default Circuit Filter (`Track Days`)**: Custom `TouringSelect` applied immediately to `Track Days`.
  - **Daylight Bay Theme (`Global`)**: Switches between Dark Satin Graphite (`#0c0e12`) and Daylight Bay (`#f4f5f7`).

## 6. Quickstart & Spec Docs (`Docs`)

- Copyable CLI & shadcn registry commands, verified WCAG contrast matrix, `2px` machined corner guide, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Commission Tiers (`Commissions` / Pricing)

- 3 allocation tiers (`RS-640 Road`, `RS-640 Clubsport`, `RS-640 Factory Track`) with Track Program add-on toggle, `.toLocaleString("en-US")` pricing, and lap-time delta improvement `<Sparkline />`.

## 8. Owner Paddock Sign-In (`Auth`)

- Sharp `2px` modal dialog with chassis VIN / email validation, simulated authentication notice, and `Escape` dismissal.

## 9. Chassis Commission Submission (`Create / Edit`)

- Live submit button inside `Atelier` appending the customized chassis weight/downforce spec straight into `Track Days`.

## 10. Loading, Empty, Error & Toast States

- **Loading**: Sharp `2px` graphite skeleton blocks preserving `16:9` aspect (`CLS === 0`).
- **Empty**: Clean reset panel when no circuit laps match search/filter.
- **Error**: Accessible `role="alert"` crimson wash banner with `Retry Telemetry`.
- **Toast**: Bottom-right cobalt banner (`Allocated Chassis TR-640-19`, `Switched speed units to MPH`) announced via `aria-live="polite"`.

## 11. Global Footer

- Crisp `1px` top border, optional tri-tone emblem, version tag, all 6 screen links, standard internal documentation & resource links (`/docs`, `/settings`), and `Back to top` control.

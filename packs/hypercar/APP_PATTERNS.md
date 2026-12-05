# APP_PATTERNS.md — Hypercar — Bespoke Cathedral (v2.2.0)

All 11 application screens share a unified atelier workflow: exploring the **Vespera Atelier** flagship monocoque, configuring a custom chassis specification, tracking numbered provenance allocations, and adjusting telemetry/theme preferences.

---

## 1. Landing Page (Cathedral Showcase)

- **Header**: Sticky `0px` cathedral navigation bar (`Vespera Atelier` wide-tracked wordmark, 6 screen tabs, `Cmd+K` search trigger, Cinema/Limestone theme toggle). Collapses cleanly into a 2-row container-queried header inside `720px–1160px` drawers and hides secondary shortcut badges at `<= 520px`.
- **Hero Stage**: Full-bleed 16:9 `/images/hero-cathedral.webp` plate with calibrated dark directional scrim, uppercase `Barlow Condensed` headline (`MONOLITH V16`), champagne-gold primary CTA (`Commission Chassis`), and monochrome outline CTA (`Inspect Registry`).
- **Interactive Telemetry Card**: Embedded `AeroDownforcePanel` letting users toggle `Vmax` / `Corsa` / `Track` active aero maps and watch downforce curves and `Cd` metrics respond instantaneously.
- **Three-Step Atelier Cadence**: `01. Wind-Tunnel Spec` → `02. Carbon Monocoque Build` → `03. Numbered Provenance Seal`.
- **Design System Strip & FAQ Accordion**: Interactive palette swatch copy strip + 4 smooth architectural disclosure panels + final allocation CTA.

## 2. Workspace (Bespoke Commission Configurator)

- **Left Specification Column**: Interactive 0px selector matrices for Carbon Weave (`Exposed Gloss Twill`, `Satin Matte Carbon`, `Tint Nocturne`), Brake Calipers (`Champagne Gold`, `Raw Titanium`, `Obsidian Ceramic`), Cockpit Trim (`Charcoal Alcantara`, `Saddle Aniline`, `Slate Technical Weave`), Active Aero Package (`Vmax Low-Drag`, `Corsa Balanced`, `Track High-Downforce`), and Wheel Architecture (`Monoblock Forged`, `Carbon Aero-Blade`).
- **Right Live Telemetry & Price Plinth**: Sticky architectural summary recalculating Vmax (`km/h` or `mph`), Peak Downforce (`kgf` or `lbf`), Dry Weight (`kg` or `lb`), Power-to-Weight (`PS/t`), and Total Allocation Price (`.toLocaleString("en-US")`) with instant **Reserve Chassis Build** submission into the live Registry ledger.

## 3. List / Activity (Numbered Chassis Registry)

- **Filter Toolbar**: Search input filtering by serial (`#VA-001`), model series, client region, or weave spec + custom keyboard `HypercarSelect` series filter (`All Series`, `Monolith V16`, `Aurelia Carbon`, `Nocturne Track`, `Solstice Barchetta`) + visible match count.
- **Ledger Table**: High-density `0px` hairline rows with `tabular-nums` power/price metrics, status badges (`Delivered`, `Autoclave`, `Allocated`, `Wind Tunnel`), and click/keyboard row selection.
- **Empty State**: Clean plinth box with `Reset Registry Filters` primary CTA when no chassis matches.

## 4. Detail View (Provenance Certificate Drawer)

- Slide-over `0px` right panel (`role="dialog" aria-modal="true"`, `isolation: isolate`) presenting stamped chassis serial, build stage timeline, carbon layup verification hash, aerodynamic validation telemetry, and a direct button (`Load Spec in Commission`) that hydrates the Configurator with that chassis's exact options.

## 5. Settings (Propagating Preferences)

- Grouped explicitly by affected target screens:
  - **Telemetry & Commission**: Speed/Mass units (`Metric: km/h · kg` vs `Imperial: mph · lb`) — immediately recalculates every readout on Home, Commission, and Registry.
  - **Registry & Header**: Show Stamped Serial Plates (`On` / `Off`) and Default Series Filter (`All Series` or specific line) — updates Registry display and default filter state.
  - **Atmosphere**: Gallery Theme (`Cinema Black` vs `Limestone Gallery`) — toggles `data-theme` live across all screens.
- Draft state with explicit **Save Preferences** confirmation toast and **Restore Defaults** button, noting client-session persistence.

## 6. Docs / Atelier Technical Reference

- Quickstart CLI & shadcn registry commands with live copy confirmation (`Copied` for `1.8s`) and graceful clipboard error fallback.
- Complete 27-file skill pack table and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing (Private Allocation Tiers)

- Three stark `0px` architectural tiers: **Atelier Allocation**, **Bespoke Carbon Monocoque** (highlighted with champagne-gold top hairline), and **Corse Track Program**, paired with a Deposit / Full Settlement billing schedule toggle.

## 8. Auth (Private Client Vault Sign-In)

- Centered `0px` plinth with allocation invite key input, passphrase field, inline validation errors (`var(--destructive)`), explicit simulated-auth notice, and accessible submit confirmation.

## 9. Create / Edit Form (Commission Inquiry & Build Lock)

- Structured input grid (Client Name, Atelier Region, Allocation Notes) with real field validation, disabled saving indicator, cancel reset, and live append to the Registry table.

## 10. Empty, Loading & Error States

- **Loading**: `0px` plinth shimmer blocks matching exact card heights (zero layout jump).
- **Empty**: Hairline bordered vault panel with `Compass` icon and one-click filter reset.
- **Error**: `1px solid var(--destructive)` alert banner with plain-English diagnostic copy and `Retry Telemetry Sync` button.

## 11. Footer

- Persistent cinema-black/limestone hairline footer featuring the `Vespera Atelier` identity, version badge (`v2.2.0`), 6-screen navigation links, registry resource links, and a `Back to top` smooth-scroll control.

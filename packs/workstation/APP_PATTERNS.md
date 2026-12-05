# APP_PATTERNS.md — Workstation: 11 Production Screen Blueprints (v2.2.0)

Every screen shares a unified sample hardware workflow: an engineering studio (**Northstar Industrial**) evaluating, configuring, and provisioning flagship **Workstation Tower M4** rigs, **Northstar 6K Reference Displays**, and **Kestrel Spatial Visors** for its hardware design fleet.

## 1. Flagship Storefront Landing (with Studio Hero Card Blueprint)
- **Header**: Sticky pure-white (`#ffffff`) / dark-carbon (`#0b0e14`) bar with geometric `Workstation` mark, primary routes (`Home`, `Configure`, `Orders`, `Enterprise Fleet`, `Settings`, `Docs`), `⌘K` quick-search button, theme toggle, and reserved-unit badge.
- **Hero Stage**: Edge-to-edge `/images/hero-rig.webp` studio photograph (`fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`) with left-aligned directional dark scrim, `Space Grotesk` headline, signal-blue pill CTA (`Configure Tower M4 >`), secondary outline CTA (`Explore Fleet Orders`), and a 4-cell specular hardware telemetry strip (`Up to 64-Core`, `22.4 dBA Floor`, `6K Reference OLED`, `Next-Day Fleet SLA`).
- **Binary Showcase Bands**: Pure white 3-card hardware gallery followed directly by a deep `#0f172a` studio contrast band highlighting spatial optics and enterprise burn-in testing, plus chevron quick-links (`ws-chevron-cta`).
- **FAQ & Design System Swatch Strip**: Expandable hardware procurement answers and copyable token swatch row.

## 2. Workspace — Live Hardware Configurator (`Configure`)
- **Primary Task**: Configure a flagship **Workstation Tower M4** across CPU cores (`16 / 32 / 64`), Unified ECC RAM (`64 / 128 / 256 GB`), NVMe Storage (`2 / 4 / 8 TB`), and Reference Display (`32-in Matte / 32-in Tandem OLED`).
- **Live Telemetry**: Synchronously recalculates unit price (`.toLocaleString("en-US")` in `USD` or `EUR`), peak power draw (`W`), acoustic floor (`dBA` when enabled in Settings), dynamically assembled SKU string, thermal efficiency sparkline, and ship-by date.
- **Observable Action**: Clicking **Add Configuration to Fleet Orders** appends a live verifiable procurement order directly into the **Orders** screen and updates the header badge count.

## 3. List / Activity — Enterprise Fleet Orders (`Orders`)
- **Controls**: Search input filtering by order ID (`WS-2026-*`), studio team, SKU, or chassis configuration; custom keyboard `WorkstationSelect` status filter (`All Statuses`, `In Burn-In`, `Calibrated`, `In Transit`, `Delivered`, `Scheduled`) honoring Settings' default filter; live result count; and one-click Reset Filters empty state.
- **Rows**: Dense tabular ledger displaying Order ID, Customer Team, SKU, Units, Acoustic dBA (when enabled), Total Value (formatted in active currency), and semantic `StatusBadge`.

## 4. Detail — Hardware Specification Sheet Drawer
- **Trigger**: Clicking any fleet order row opens a slide-over specification sheet (`role="dialog" aria-modal="true"`) showing full bill of materials, thermal burn-in telemetry sparkline, peak wattage, serial batch range, courier tracking checkpoint, and an action to load that exact specification into the **Configure** workbench.
- **Keyboard Safety**: Pressing `Escape` closes the drawer cleanly and restores focus to the triggering row button while preserving current search and filter context.

## 5. Settings — Storefront & Telemetry Preferences
- **Target-Screen Groups**:
  - *Pricing & Localization* -> **Currency (`USD` / `EUR`)** visibly recalculates unit prices, option deltas, order totals, and Enterprise Fleet tier quotes across **Home**, **Configure**, **Orders**, and **Enterprise Fleet**.
  - *Hardware Telemetry* -> **Show acoustic `dBA` ratings** toggles acoustic noise-floor readouts and columns on **Configure** and **Orders**.
  - *Orders Defaults* -> **Default status filter** updates the active status filter applied on **Orders**.
  - *Appearance* -> **Studio Polarity (`Light` / `Dark`)** flips the full storefront cleanly between pure-white gallery mode and dark studio carbon mode.
- **Draft & Persistence**: Explicit **Save Preferences** confirmation toast and **Reset Defaults** control, clearly labeled as session-scoped preview state.

## 6. Docs & Token Reference (`Docs`)
- **Quickstart**: Copyable CLI (`npx uikits-md add workstation`) and registry commands with live clipboard confirmation and explicit clipboard-error fallback notice.
- **Links**: Standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation, plus 27-file inventory and live token table.

## 7. Pricing — Enterprise Fleet Tiers (`Enterprise Fleet`)
- **Contrast Split**: 3 tiers (*Studio Single*, *Engineering Fleet* highlighted with signal-blue CTA, *Global Lab SLA* presented in deep `#0f172a` dark studio polarity) with interactive seat/rig volume toggle (`1–9 Rigs` vs `10+ Fleet`) recalculating per-rig pricing live in the active currency.

## 8. Auth — Enterprise Procurement Sign-In Pattern
- Clean centered `0.5rem` card on `#f4f6f9` / `#151a24`, labeled work email (`buyer@northstar.example.com`) and procurement SSO token inputs, inline validation messages, and explicit simulated-session notice when demonstrated in static sandboxes.

## 9. Create / Edit Form — Custom Fleet Quote Request
- Structured procurement form (Team Name, Rig Quantity, Target Chassis, Thermal Rack Profile, Delivery Window) with client validation, saving state, cancel button, and immediate insertion into the Orders list.

## 10. Empty, Loading & Error States
- **Empty State**: Crisp hairline container displaying zero-match query text, active filter pills, and a prominent **Reset Filters** signal-blue button.
- **Loading State**: Neutral skeleton bars (`var(--secondary)`) respecting `prefers-reduced-motion`.
- **Error State**: High-contrast crimson border (`var(--destructive)`) banner with concise remediation copy and **Retry Telemetry** action.

## 11. Shared Storefront Footer
- Wordmark + v2.2.0 version badge, quick links across all 6 screens, standard internal documentation & resource links (`/docs`, `/settings`), sample-data disclosure, and keyboard-accessible **Back to top** button.

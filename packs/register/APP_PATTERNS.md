# Register — Point of Sale — Application Screen Blueprints (v2.2.0)

Every screen in the Register design system connects around one continuous merchant workflow: **Northstar Roasters & Provisions (`REG-02`)** ringing up countertop customers, collecting contactless tips, reconciling daily sales receipts, choosing countertop hardware bundles, and tuning local tax and catalog settings.

---

## 1. Landing Page (`Home`)

- **Navigation Header**: Sticky `#ffffff` (or `#0e0e10` dark) top bar with `1px solid var(--border)` bottom rule, Register brand mark, primary routes (`Home`, `Terminal`, `Sales`, `Hardware & Rates`, `Settings`, `Docs`), `⌘K` quick-search pill, theme switcher, and single cobalt pill CTA (`Open Terminal`). Inside narrow drawers (`<= 1160px`), cleanly reflows into a 2-row container layout with zero overlap.
- **Hero Stage**: Split two-column architectural layout on pure gallery white:
  - Left column: `JetBrains Mono` uppercase kicker (`COUNTERTOP COMMERCE · v2.2.0`), monumental `Cormorant Garamond` display headline (`Every counter, run with quiet precision.`), concise `Plus Jakarta Sans` lead copy, canonical two-pill CTA pair (`Launch Register` cobalt pill + `Explore Hardware` dark pill), and 3 tabular merchant metrics (`$0/mo` starter software, `2.6% + 10¢` tap/chip rate, `1.2s` contactless approval).
  - Right column: Flagship interactive **Countertop POS Register Workbench Hero Card** featuring crisp hairline framing, live reader link badge (`.rg-status-dot` paused offscreen), 4 quick-tap counter items, live subtotal + tax calculation, instant simulated `Tap to Charge` action, and an embedded hourly sales sparkline with opaque rounded SVG label pills (`rx="4"`).
- **Three-Step Commerce Strip**: Studio `#f5f5f5` band (`1. Tap or Key Items → 2. Collect Gratuity & Tax → 3. Settle & Issue Digital Receipt`) using shared sample catalog data.
- **Hardware Spotlight & FAQ Accordion**: Hairline-divided FAQ rows (`1px solid var(--border)`) explaining offline card queuing, next-day bank deposits, and hardware warranties.
- **Obsidian CTA Band**: Deep `#0d0d0f` inverted block with `.rg-input-inverse` email input and cobalt pill submit button leading into the shared footer.

---

## 2. Terminal Workspace (`Terminal`)

- **Shell & Context Bar**: Active counter identity (`Northstar Flagship · REG-02`), live contactless reader readiness pill, active sales tax rate badge (`8.5%` — dynamically reflects saved Settings), and quick switch between `Item Library` and `Numeric Keypad`.
- **Left Workbench (Catalog & Keypad)**:
  - Category filter pills (`All`, `Espresso`, `Tea`, `Bakery`, `Beans`, `Goods`) and searchable catalog grid showing item price in tabular mono plus optional SKU codes (`NR-101` — controlled live by `Show SKU codes` in Settings).
  - Numeric Keypad mode (`0–9`, `C`, `Backspace`) with `.rg-keypad-pop` detent feedback and `Add Amount to Current Sale` button (`.rg-btn-outline`).
- **Right Ticket Rail (Current Sale)**:
  - Live line items with `+/-` quantity steppers, clear ticket button, customer tip selector (`No Tip`, `15%`, `18%`, `20%`), dynamic Subtotal / Sales Tax / Gratuity / Total Due breakdown, payment method selector (`Tap to Pay`, `EMV Chip`, `Cash`), and full-width cobalt `Charge $XX.XX` pill CTA.
  - Submitting a charge animates `.rg-receipt-rise`, issues a numbered digital receipt (`RG-xxxxx`), and appends the new transaction directly to the top of the **Sales** ledger so the entire preview stays stateful.

---

## 3. Daily Sales Activity (`Sales`)

- **Shift KPI Strip**: 4 tabular `<RegisterMetricCard />` tiles (`Gross Volume`, `Settled Tickets`, `Collected Tips`, `Avg Ticket`) that recalculate live when new charges are completed in `Terminal`.
- **Search & Payment Filter Bar**: Instant text filter (matching receipt ID, customer/counter note, item name, or SKU), custom accessible keyboard Select dropdown filtering payment method (`All Payments`, `Tap to Pay`, `EMV Chip`, `Cash`, `Refunded` — pre-populated from `Default payment filter` in Settings), live result count, and `Reset Filters` action on empty matches.
- **Transaction Ledger Table**: Uppercase mono column headers (`Receipt`, `Time`, `Method`, `Items`, `Tax & Tip`, `Total`, `Status`), hairline row borders, and click/Enter activation to open the Receipt Detail Drawer.

---

## 4. Receipt Detail Drawer (`Detail`)

- **Slide-Over Sheet (`.rg-drawer-open`)**: Opens from the right with `role="dialog" aria-modal="true"`, Escape closure restoring trigger focus, receipt serial number (`#RG-48219`), payment status badge, timestamp, counter location (`Northstar Flagship · REG-02`), itemized breakdown (honoring the `Show SKU codes` setting), subtotal/tax/tip/total summary, processing fee transparency line (`2.6% + 10¢`), and action buttons (`Issue Simulated Refund`, `Copy Receipt Summary`, `Ring Similar Order in Terminal`).

---

## 5. Merchant Settings (`Settings`)

- **Draft-Save-Reset Lifecycle**: Clear session-scoped banner stating that changes stay local to the browser session and never transmit merchant data externally.
- **Settings Propagating Live to Target Screens**:
  1. **Target: Terminal & Sales** — `Local Sales Tax Rate` (`7.0%`, `8.5%`, `10.0%` via custom keyboard Select or segmented pills): immediately recalculates live tax on active Terminal tickets and new receipts.
  2. **Target: Terminal & Sales** — `Show SKU Codes on Tiles & Receipts` (toggle switch): shows or hides `NR-xxx` SKU codes across Terminal catalog cards, active ticket lines, and Sales detail drawers.
  3. **Target: Sales Activity** — `Default Payment Filter` (`All`, `Tap to Pay`, `EMV Chip`, `Cash`, `Refunded` via custom keyboard Select): sets the default filter active when viewing the Sales screen.
  4. **Target: All Screens** — `Counter Theme Polarity` (`Gallery Light` / `Obsidian Dark`): toggles full dual-mode token polarity cleanly.
- **Controls**: `Save Settings` cobalt pill CTA with live confirmation toast + `Restore Defaults` outlined button.

---

## 6. Developer & Merchant Docs (`Docs`)

- **Quickstart & CLI Install**: Copyable CLI (`npx uikits-md@latest add register`) and registry commands with live `Copied` / clipboard-failure fallback messages.
- **Token & Template Reference**: Summarizes `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, and all 7 templates, plus and standard internal documentation links (`/docs/tokens`, `/docs/components`).

---

## 7. Hardware & Rates (`Pricing`)

- **Billing Toggle**: Switch between `Pay in Full` and `24-Mo Financing` updating all hardware cards live.
- **3-Column Hardware Bundle Matrix (`HardwareBundleGrid.tsx`)**: `Pocket Tap Reader ($59)`, featured `Dual-Screen Countertop Kit ($799)` framed with a `2px solid var(--rg-featured-border)` outline on white, and `Cordless Receipt Terminal ($299)`.
- **Transparent Rate Breakdown Table**: Flat hairline schedule for In-Person Tap/Chip (`2.6% + 10¢`), Keyed-In (`3.5% + 15¢`), Online Checkout (`2.9% + 30¢`), and Next-Day Bank Deposit (`$0.00`).

---

## 8. Merchant Sign-In & Shift PIN (`Auth`)

- **Card Architecture**: Pure `#ffffff` card (`20px` radius, `1px solid var(--border)`), single email + shift passcode inputs with clear labels, inline validation errors in `--destructive`, accessible focus outline (`--rg-input-focus`), cobalt pill submit (`Open Shift`), and an explicit notice marking simulated authentication in demo environments.

---

## 9. Add Catalog Item Form (`Create / Edit Form`)

- **Inline Modal or Drawer Form**: Allows adding a custom SKU item (`Item Name`, `SKU Code`, `Category`, `Unit Price USD`) directly into the active Terminal catalog with required field validation, formatted currency parsing, Save/Cancel controls, and immediate visibility in the Terminal grid.

---

## 10. Empty, Loading & Error States

- **Empty Ticket / Empty Ledger**: Centered Phosphor icon (`Receipt` / `MagnifyingGlass`), calm two-line explanation, and a single recovery button (`Reset Filters` or `Add Sample Espresso Order`).
- **Loading Skeleton**: Flat `--muted` blocks using `.rg-skeleton` (paused offscreen and static under `prefers-reduced-motion`).
- **Clipboard / Offline Error**: High-contrast `--rg-destructive-wash` banner with explicit retry or offline queue status message.

---

## 11. Deep-Obsidian Footer (`Footer`)

- **Anchor Block**: Full-width `#0d0d0f` ground with `#ffffff` headings and `#c2c2c8` (`10.95:1 AAA`) links organized into clear columns (`Workspace Screens`, `Design System`, `Merchant Resources`), version badge (`v2.2.0`), back-to-top anchor button, and neutral sample copyright line.

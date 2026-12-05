# Payflow — Application Screen Blueprints (v2.2.0)

All 11 Payflow screens unify around one coherent consumer & merchant payments workflow: **a global member (`@jordan.reed`, Payflow ID `PF-90214`) managing an orbital virtual card wallet, sending instant peer-to-peer transfers, splitting a group dinner bill among contacts, auditing searchable wallet receipts, comparing merchant checkout fees, and configuring currency and instant-fee visibility in Settings**.

---

## §1. Flagship Landing & Orbital Hero (`Home`)

- **Floating Pill Header**: Crisp white capsule-styled header bar floating cleanly over warm cream (`#faf7f2`) with `Payflow` emblem, segmented navigation (`Home`, `Send & Split`, `Wallet`, `Merchant Fees`, `Settings`, `Docs`), `⌘K` Quick Jump trigger, Light/Dark mode button, and jet-black `Send Now` pill CTA.
- **Colossal Weight-800 Monochrome Hero**: Asymmetric 2-column stage pairing a `Plus Jakarta Sans 800` poster headline (`Pay anyone, split anything, settle in one tap.`) + jet capsule CTA (`Start Send & Split`) + `2px` white ring twin (`Explore Merchant Fees`) on the left, with the flagship **Orbital Card Wallet Fan & Global Trajectory Hero Card** on the right.
- **Hero Centerpiece Card**: Interactive 3-card wallet fan (`Obsidian Debit •••• 7742`, `Travel Multi-FX •••• 2901`, `Signal Rewards •••• 6180`) with active card switching, instant card freeze/unfreeze button, live wallet balance display, and a precision SVG orbital network arc linking `NYC → LON → TYO` with opaque `rx="4"` node labels and zero text collisions.
- **Hard-Cut Obsidian Statement Band**: Full-bleed `#111111` showcase band highlighting `0.4s` instant settlement, `0%` peer-to-peer standard transfer fees, and `135+` supported currencies.

---

## §2. Workspace — Instant Peer-to-Peer Send & Group Bill Split (`Send & Split`)

- **Segmented Mode Switch**: Switch seamlessly between `Direct Send` (1 recipient) and `Group Bill Split` (2–5 participants).
- **Interactive Split Calculator & Contact Chips**: Edit the bill amount (`$148.00`), toggle participants (`@maya.lin`, `@devon.park`, `@sofia.m`, `@noah.patel`, `@elena.v`), and watch the **Per-Person Share** (`$37.00 × 4`) recalculate live with `tabular-nums`.
- **Transparent Instant Fee Preview**: Controlled by `Settings → Show instant fee preview` — displays `Standard Balance (Free · $0.00)` vs `Instant Card Rail (1.5% · $2.22)` live right inside the summary panel.
- **Live Send Confirmation**: Submitting validates amount and recipients, debits wallet balance (or posts group split requests), appends a new `Sent` or `Split` receipt directly to `Wallet`, and plays `.pf-send-pop` confirmation with a `View Receipt` shortcut.

---

## §3. List / Activity — Searchable Payment Receipts (`Wallet`)

- **Filter Rail**: Instant search input matching contact handle, merchant name, receipt reference (`PFX-2026-*`), or note + custom keyboard dropdown (`PayflowSelect`) filtering by type (`All Types`, `Sent`, `Split`, `Received`, `Card Tap`) initialized from `Settings → Default type filter` + live count readout.
- **Receipt Feed**: Clean white orbital card list showing contact/merchant, handle, date, `<StatusBadge />` (`Sent`, `Split`, `Received`, `Card Tap`, `Pending`), and right-aligned `.pf-mono` totals (`+$84.00` emerald vs `-$148.00` jet ink).
- **Empty State**: Helpful empty state when filters return zero receipts with a one-click `Reset Filters` capsule CTA.

---

## §4. Detail — Slide-Over Payment Receipt Drawer

- Clicking any row opens a slide-over receipt drawer (`role="dialog" aria-modal="true"`) displaying payment rail (`Payflow Instant Mesh`, `Contactless NFC`, `SEPA Instant`), breakdown of principal vs instant fee, split participant checklist (for group splits), receipt hash, and `Download Receipt` / `Repeat Payment` actions.
- Pressing `Escape` closes the drawer cleanly and restores focus to the originating receipt row.

---

## §5. Settings — Currency, Fee Visibility & Default Filters (`Settings`)

- Grouped explicitly by target screens:
  1. **Default Currency (`Home`, `Send & Split`, `Wallet`)**: Switch between `USD ($)` and `EUR (€)` (deterministic reference rate `0.92`) immediately converting every wallet balance, split share, fee preview, and receipt total across all screens.
  2. **Instant Fee Transparency (`Send & Split`)**: Toggle `Show instant fee preview` on/off to display or hide itemized `0%` standard vs `1.5%` instant card payout fee breakdowns on the Send & Split screen.
  3. **Wallet Default Filter (`Wallet`)**: Choose default receipt type (`All Types`, `Sent`, `Split`, `Received`, `Card Tap`) applied when entering `Wallet`.
  4. **Theme Mode**: Light Warm Cream vs Dark Espresso-Black mode.
- Includes explicit `Save Settings` button (with live toast confirmation) and `Reset Defaults`, clearly stating that preferences stay inside the active preview session.

---

## §6. Documentation & Developer Reference (`Docs`)

- Copyable CLI, registry, and compliance check commands with clipboard error fallback alert.
- Audited warm-cream & obsidian color swatch list with contrast ratios and copy confirmation, motion primitives overview, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## §7. Pricing — Merchant Fees & Checkout Plans (`Merchant Fees`)

- Monochrome editorial pricing tiers (`Personal Wallet — Free`, `Merchant Checkout — 2.4% + $0.30` polarity-flipped obsidian featured card, `Global Enterprise Mesh — Custom`), interactive monthly GMV volume estimator calculating net checkout fee live, and clear dispute/settlement disclosures.

---

## §8. Authentication & Passkey Sign-In

- Pure white orbital card (`border-radius: 16px`) over warm cream canvas with email/handle input, passkey biometric trigger, jet capsule submit CTA, inline error states, and explicit preview notice when authentication is simulated.

---

## §9. Create / Edit Form (New Split Request or Recurring Payout)

- Accessible validated form with recipient chip picker, numeric validation, cancel/reset actions, and live append into the `Wallet` receipt feed.

---

## §10. Empty, Loading & Error States

- **Loading**: `.pf-skeleton` pulse bars matching card wallet and receipt dimensions (`CLS === 0`), paused offscreen and under `prefers-reduced-motion`.
- **Empty**: Clean card explaining the active search/type filter with one-click `Reset Filters`.
- **Error**: High-contrast crimson inline banner (`role="alert"`) detailing exact correction steps (e.g., enter amount > 0 or pick at least one participant).

---

## §11. Obsidian Full-Bleed Footer

- Deep `#111111` closing slab with conversational display heading (`Built to move at the pace of everyday life.`), 4 organized link columns, currency/locale summary, `uikits.tech` pack links, and `Back to top` button.

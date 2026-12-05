# APP_PATTERNS.md — Coffeehouse — Craft Retail (v2.2.0)

Eleven production screen blueprints organized around one consistent café workflow: browsing seasonal single-origin roasts, customizing an oat-milk espresso beverage for pickup at `Alder St. Flagship`, tracking Loyalty Stars, and managing standing preferences.

---

## 1. Landing Page & Flagship Hero Card Blueprint

- **Sticky Header**: Brand leaf mark (`Coffeehouse Craft`), 6 screen tabs (`Home`, `Order`, `Rewards`, `Subscriptions`, `Settings`, `Docs`), `⌘K` search pill trigger, Light/Dark toggle, and animated Pickup Bag pill counter (`.cf-bag-pop`).
- **Editorial Split Hero**:
  - Left column: Seasonal badge (`Autumn Harvest · Small-Batch`), tight-tracked `Plus Jakarta Sans` display headline, 2-sentence roast origin narrative, primary `#00754a` full-pill CTA (`Customize Drink`), outlined secondary pill (`Explore Rewards`), and live Loyalty Star Ring summary (`340 / 400 ★ to Reserve Roaster`).
  - Right column: Verified local studio photograph `/images/hero-pour.webp` (`fetchPriority="high"`, `aspect-ratio: 4/3`, `object-fit: cover`, warm espresso gradient scrim) displaying an opaque tasting tag strip (`Arbor Oat Honey Latte · 210 kcal · $5.85`) with zero overlapping labels.
- **Color-Block Section Rhythm**: Cream hero (`#f7f5f0`) → 3-up pure white featured seasonal menu cards (`#ffffff`, `12px` radius) → Deep House Green (`#1e3932`) Rewards Ceremony band with roasted-gold `#cba258` milestones → Roastery FAQ accordion → House Green footer.

## 2. Workspace — Interactive Beverage & Roast Customizer (`Order`)

- **Left Rail (Menu Selector)**: Category filter chips (`All`, `Espresso`, `Cold Brew`, `Matcha & Tea`, `Bakery`) filtering curated menu items (`Arbor Oat Latte`, `Vesper Cold Brew`, `Helios Honey Cortado`, `Northstar Pour-Over`, `Sage Ceremonial Matcha`, `Loomis Cardamom Scone`).
- **Center Workbench (`RoastMenuCustomizer`)**:
  - Size full-pill tabs (`Tall 12oz`, `Grande 16oz`, `Venti 20oz`) animating via `pill-toggle-spring`.
  - Milk selector pills (`Oat`, `Almond`, `Whole`, `Coconut`) defaulting to the member's saved Settings preference.
  - Espresso shot stepper (`1–4` shots, `- / +` icon buttons with `aria-label`) + temperature toggle (`Hot` / `Iced`) + syrup toggle (`Vanilla Bean`, `Brown Sugar`, `Unsweetened`).
  - Live tabular price (`$5.85`), optional calorie badge (`210 kcal`, controlled by Settings), and Stars earned (`+12 ★`).
- **Right Rail (Pickup Bag Summary)**: Displays active café (`Alder St. Flagship · Est. 4 min`), customizable line items with remove buttons, subtotal formatted via `.toLocaleString("en-US")`, and `Place Mobile Order` action creating a live receipt entry in Activity (`Rewards`).

## 3. Activity — Order & Loyalty Star History (`Rewards`)

- **Hero Meter**: `<RewardsTierMeter />` inside a `#1e3932` House Green panel showing live Star total, tier progress bar (`.cf-star-fill`), and 1-click reward redemptions (`50 ★ Bakery Treat`, `150 ★ Handcrafted Drink`, `400 ★ Whole-Bean Bag`).
- **Filterable Ledger**: Real-time search input (by Order ID, beverage name, or store), custom keyboard `Select` category filter (`All`, `Espresso`, `Cold Brew`, `Whole Bean`, `Bakery`), live result count, and empty state with `Reset Filters` pill.

## 4. Detail — Order Receipt & Tasting Sheet Drawer

- Clicking any order row in `Rewards` opens a crisp slide-over receipt drawer displaying Order ID (`#CF-4082`), café pickup timestamp, exact cup modifiers (size, milk, shots), calorie breakdown, itemized total, Stars earned, and a `Reorder to Customizer` button that preloads the exact drink back into `Order`.
- Closing the drawer via `Escape` or close button preserves list search and filter state.

## 5. Settings — Member Café Preferences (Live Cross-Screen Propagation)

- Grouped by target screens (`Order` and `Rewards`) with clear draft/save lifecycle (`Save Preferences` toast + `Restore Defaults`):
  - **Show Calorie Badges** (`true` / `false`): Immediately toggles `kcal` badges on menu cards and inside the live customizer summary.
  - **Default Milk Preference** (`Oat` / `Whole` / `Almond`): Pre-selects the default milk base in `Order` and highlights matching preferences.
  - **Default Rewards Category Filter** (`All` / `Espresso` / `Cold Brew` / `Whole Bean`): Initializes the `Rewards` history category selector.
  - **Theme Mode** (`Light Flagship` / `Roasted-Pine Dark`): Persists across all 6 screens.

## 6. Docs & Storefront Integration Guide (`Docs`)

- CLI & registry install snippets (`npx uikits-md@latest add coffeehouse --platform all --out .`) with clipboard copy buttons and graceful error feedback if clipboard API is denied.
- Standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation, palette contrast swatches, and template inventory table.

## 7. Pricing — Whole-Bean Roastery Subscriptions (`Subscriptions`)

- Billing cadence pill switcher (`Monthly` / `Quarterly — Save 15%`) recalculating per-bag pricing live.
- 3 rounded white subscription cards (`Morning Ritual`, `Single-Origin Explorer` highlighted with `#006241` Apron Green rim, `Office Roastery Crate`) with transparent shipping and double-Star loyalty multipliers.

## 8. Auth — Member Sign-In & Rewards Join Sheet

- Clean `12px` card with labeled email & passcode inputs, inline validation tints (`#d4e9e2` valid wash / crimson error wash), accessible error summary, and simulated confirmation banner noting preview-only auth.

## 9. Create / Edit Form — Custom Roast Gift Card & Catering Inquiry

- Structured form with recipient name, gift amount pills (`$15`, `$25`, `$50`, `$100`), custom cup-sleeve note, field-level validation, save confirmation, and cancel reset.

## 10. Empty, Loading & Error States

- **Loading**: Warm ceramic `.cf-skeleton` pulse rows matching exact card heights to avoid layout shift.
- **Empty**: Warm coffeehouse icon, clear explanation (`No orders match "matcha" under Whole Bean`), and a single `#00754a` `Reset filters` pill.
- **Error**: Crisp crimson-bordered alert banner with `Retry` pill and zero technical stack traces.

## 11. Footer Bookend

- Solid `#1e3932` House Green surface with white headings, `rgba(255,255,255,0.78)` links, pack version pill (`v2.2.0`), direct screen links across all 6 preview views, return-to-top anchor, and neutral RFC 2606 metadata (`coffeehouse.example.com`).

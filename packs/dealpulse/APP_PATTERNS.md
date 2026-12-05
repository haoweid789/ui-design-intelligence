# APP_PATTERNS.md — Dealpulse — Community Deals (11-Screen Architecture, v2.2.0)

Every screen in **Dealpulse — Community Deals** revolves around one coherent consumer savings workflow: **Community Deal Hunters** discovering, voting (`Hot +10°` / `Cold -10°`), posting, and tracking real-time price drops across `Electronics`, `Audio`, `Home`, and `Travel`.

---

## §1. Landing & Flagship Deal-Hunter Hero Workbench
- **Navigation**: Clean white header (`#ffffff`, `1px solid var(--border)`), Dealpulse flame-green mark, 6 screens (`Home`, `Feed`, `Alerts`, `Merchant Verified`, `Settings`, `Docs`), `⌘K` Command button, Light/Dark switcher, and one vivid green `Post Deal` pill CTA. Responsive `@container (max-width: 1160px)` 2-row header with `0px` overlap across `390px–1440px`.
- **Hero Section**: Asymmetric 2-column grid. Left column: live trending eyebrow (`HOTTEST VERIFIED DROPS`), bold `Space Grotesk` H1, concise explanation, instant category pill bar (`All`, `Electronics`, `Audio`, `Home`, `Travel`), primary green CTA (`Browse Live Feed`), and 3-metric tabular summary (`14,820 deals voted today`, `37% avg verified discount`, `99.4% voucher accuracy`). Right column: **Interactive Hero Deal & 30-Day Price-Drop Workbench Card** where clicking `Hot +10°` or `Cold -10°` mutates temperature (`+412°`) live above a precision 30-day SVG price-drop curve with opaque `rx="4"` callout pills.

## §2. Workspace — Interactive Community Deals Board (`Feed`)
- **Two-Column Board + Live Ticker Rail**: Main column lists dense white `DealVoteFeedCard` entries with live Hot (`+10°`) / Cold (`-10°`) buttons dynamically shifting temperature polarity and badge color, voucher copy button, merchant pill, and `Go to Deal` green pill CTA. Sidebar hosts `LiveTickerRail` showing real-time price-drop alerts.
- **Controls**: Sort selector (`Hottest` / `Newest`), category filter chips, search box, `Hide expired deals` flag (synced from Settings), and `+ Post Deal` modal appending a real new validated deal card at the top of the feed (`.dp-row-insert`).

## §3. Activity / List — Tracked Price Alerts (`Alerts`)
- **Search & Custom Select**: Instant search across product title/SKU/merchant, custom keyboard `DealpulseSelect` category filter (`All categories`, `Electronics`, `Audio`, `Home`, `Travel`), result count (`tabular-nums`), and empty-state reset button.
- **Alert Rows**: Current price, target alert threshold, `%` delta to target, live status pill (`Target Hit`, `Watching`, `Expired`), and `History` button opening the price-history sparkline drawer.

## §4. Detail — Price-History Sparkline & Voucher Drawer
- **Inspector Panel**: Opens from any deal card or tracked alert. Displays 30-day `<Sparkline />` price trajectory, 30-day High / Average / Current Low tabular strip, verified voucher code with copy feedback, community vote tally breakdown, and `Apply Alert` action.

## §5. Settings — Feed Sort, Expiry Visibility & Category Defaults
- **Target-Screen Scoped Preferences** (draft + explicit Save with confirmation toast + Restore Defaults):
  - `Default Feed Sort` (`Hottest` / `Newest`) -> re-sorts `Feed` immediately on Save.
  - `Hide expired deals` toggle -> filters expired entries out of `Feed` and `Home` ticker.
  - `Default category` custom `DealpulseSelect` -> sets default active category in `Feed` and `Alerts`.
  - `Dark Slate Mode` toggle -> flips entire preview cleanly between `#f2f4f7` Light and `#0d1017` Dark.

## §6. Docs / Help — Pack Install & Merchant Verification Spec
- **Two-Column Reference**: CLI (`npx uikits-md@latest add dealpulse`) and registry (`npx shadcn@latest add https://uikits.tech/r/dealpulse.json`) install commands with copy feedback + clipboard fallback notice, temperature threshold rules (`>= 250° Hot`, `>= 100° Warm`, `< 0° Cold`), dual-mode token swatches, and standard internal documentation links (`/docs/quickstart`, `/docs/tokens`, `/docs/components`).

## §7. Pricing — Merchant Verified Tiers
- **Monthly / Annual Switch**: Updates verified merchant partner tiers (`Community Free`, featured `Merchant Verified`, `Retail Network`) formatted via `.toLocaleString("en-US")`.

## §8. Auth — Community Hunter Sign-In
- **Compact White Card on Cool-Grey Ground**: Bound `<label>` fields, email/handle validation (`hunter@northstar.example.com`), inline `role="alert"` error message, and explicit preview-only simulation disclosure.

## §9. Create / Edit Form — Post Community Deal Modal
- **Modal Form**: Product title, merchant name, category Select, sale price USD, original MSRP USD, optional voucher code; validates `salePrice < msrp` and non-empty title; submits to insert live deal at `+10°` at top of `Feed`.

## §10. Empty, Loading & Error States
- **Loading**: Shimmer skeleton cards matching `DealVoteFeedCard` height.
- **Error**: Crimson-bordered inline alert (`Voucher verification timed out — retry check`) with recovery button.
- **Empty**: Clean centered card with `Reset filters` button.

## §11. Footer
- **Deep Slate Footer (`#151922` Light / `#090b10` Dark)**: Dealpulse brand lockup + `v2.2.0` tag, navigation across all 6 screens, install pack link, sample-data disclosure, and `Back to top` control.

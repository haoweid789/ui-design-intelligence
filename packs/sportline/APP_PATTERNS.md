# APP_PATTERNS.md — Sportline — Athletic Retail (11-Screen Architecture, v2.2.0)

Every screen in **Sportline — Athletic Retail** follows one unified seasonal product drop workflow: **Athletes & Club Members** inspecting the **Stride Carbon 01** studio launch, selecting `US` / `EU` sizes, building a live bag, browsing the release calendar, and tuning drop preferences.

---

## §1. Landing & Studio Footwear Drop Hero
- **Navigation**: Pure white header (`#ffffff`, `1px solid var(--border)`), Sportline condensed mark, 6 screens (`Home`, `Drops`, `Releases`, `Member Club`, `Settings`, `Docs`), `⌘K` search button, Light/Dark switcher, and stark black pill `Bag (N)` button updating live whenever pairs are added. Responsive `@container (max-width: 1160px)` 2-row header with `0px` overlap across `390px–1440px`.
- **Hero Section**: Asymmetric campaign layout featuring monumental uppercase `Barlow Condensed` H1 (`STRIDE CARBON 01 · DROP LIVE`), tabular telemetry (`184 G`, `39 MM STACK`, `8 MM DROP`), stark black full-pill `Shop Live Drops` CTA, and the bespoke verified studio photo `/images/hero-runner.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16/10` aspect ratio `CLS === 0`, contrast-safe dark scrim, live drop timer badge).

## §2. Workspace — Performance Footwear & Apparel Drops (`Drops`)
- **Filter Strip + Size Grid + Live Bag**: Filter pills (`All`, `Marathon`, `Track`, `Trail`, `Apparel`), selectable active silhouette card, interactive `US` / `EU` size selector grid (`US 8`..`US 12.5` or `EU 41`..`EU 47` controlled live by Settings!), `Add to Bag` stark black pill CTA incrementing header bag badge + opening/updating the slide-over Bag Panel (`+`/`-` quantity, remove item, formatted subtotal via `.toLocaleString("en-US")`).

## §3. Activity / List — Seasonal Launch Calendar (`Releases`)
- **Search & Custom Select**: Instant search across silhouette/SKU/colorway, custom keyboard `SportlineSelect` sport filter (`All sports`, `Marathon`, `Track`, `Trail`, `Training`), result count (`tabular-nums`), and reset empty state.
- **Launch Rows**: Release date/time, drop countdown badge (controlled by Settings!), sport tag, colorway, retail price, and `Tech Spec` button opening the biomechanical spec drawer.

## §4. Detail — Biomechanical Tech Spec & Bag Drawer
- **Tech Spec Drawer**: Displays full-length carbon plate stiffness rating, midsole foam density, gram mass (`184 g`), wet-traction score, heel-to-toe offset (`8 mm`), and direct `Select Size in Drops` action.
- **Bag Drawer**: Slide-over monochrome bag panel with quantity steppers, free member-shipping progress bar, formatted subtotal, and simulated reserve confirmation toast.

## §5. Settings — Size System, Drop Badges & Theme
- **Target-Screen Scoped Preferences** (draft + explicit Save with confirmation toast + Restore Defaults):
  - `Size system` (`US` / `EU`) -> converts every size tile in `Drops` and Bag line items immediately!
  - `Show drop countdown badges` toggle -> shows/hides crimson drop timer badges in `Home`, `Drops`, and `Releases`!
  - `Default sport filter` custom `SportlineSelect` -> sets active filter in `Releases`.
  - `Obsidian Dark Mode` toggle -> flips entire gallery between `#ffffff` Light and `#0a0a0a` Dark.

## §6. Docs / Help — Pack Quickstart & Token Specs
- **Two-Column Reference**: CLI (`npx uikits-md@latest add sportline`) & registry (`npx shadcn@latest add https://uikits.tech/r/sportline.json`) snippets with clipboard copy + graceful error notice, monochrome token swatches, and standard internal documentation links (`/docs/quickstart`, `/docs/tokens`, `/docs/components`).

## §7. Pricing — Member Club Tiers
- **Monthly / Annual Toggle**: Compares `Run Club Free`, featured `Sportline Black Pass` (priority 15-min drop access + free express shipping), and `Team Allocation` with `.toLocaleString("en-US")` pricing.

## §8. Auth — Member Drop Pass Sign-In
- **Minimalist Monochrome Card**: Bound `<label>` fields, email validation (`athlete@sportline.example.com`), inline `role="alert"` error message, and explicit preview-only disclosure.

## §9. Create / Edit Form — Drop Notify Alert Form
- **Structured Reservation Form**: Silhouette selector, preferred US/EU size, email validation, live reservation confirmation appended to release alerts.

## §10. Empty, Loading & Error States
- **Loading**: Crisp `4px` concrete plinth skeletons.
- **Error**: Crimson-bordered inline alert (`Size allocation sold out — choose next available half-size`).
- **Empty**: Clean centered panel with stark black `Reset filters` pill CTA.

## §11. Footer
- **Deep Obsidian Band (`#111111` Light / `#050505` Dark)**: Sportline condensed wordmark + `v2.2.0` tag, links across all 6 screens, install pack link, sample-data disclosure, and `Back to top` control.

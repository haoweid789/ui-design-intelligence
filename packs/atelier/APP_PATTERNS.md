# APP_PATTERNS.md — Atelier — Luxury Gallery Screen Blueprints (v2.2.0)

Every screen recipe below connects around one unified luxury maison workflow—**Maison Vesper (Autumn / Winter Capsule & Private Clienteling)**—maintaining radical `0px` corners, `#f8f7f5` warm packshot plinths, `Cormorant Garamond` serif display titles, `11px` tracked uppercase chrome, underline-only forms, and dual Light/Dark token parity.

---

## 1. Landing & Flagship Lookbook (`/`)
- **Structure**:
  1. `<MaisonStorefrontShell />` `80px` three-zone header (collection links left, centered `MAISON VESPER` wordmark, Search `⌘K` + Bag `(N)` right).
  2. **Campaign Plate Hero**: Centered `max-w-[653px]` `4:5` portrait photography plate (or full-bleed dark gallery chapter alternating `#ffffff` and `#0a0a0a` bands), topped by `11px` tracked eyebrow (`CAPSULE NO. 09 — AUTUMN ARCHIVE`), sculptural `64px` `Cormorant Garamond` `<h1>`, and a single `.at-hairline-link` (`DISCOVER COLLECTION`) or solid `.at-btn-primary` CTA.
  3. **Editorial Whitespace Break (`120px`)** → Centered `12px` uppercase section header (`NEW SILHOUETTES`) → three-column `<LookbookPackshotGrid />` with `60ms` `<ScrollReveal>` stagger.
  4. **Alternating Gallery Night Monograph Band**: Polarity-inverted `#0a0a0a` band showcasing artisanal craft provenance with `#f8f7f5` serif typography and a `4:5` architectural close-up plate.
- **Motion**: `editorial-curtain-reveal` on campaign headings and packshot rows, `packshot-subtle-zoom` on `4:5` hover, `underline-hairline-draw` on navigation and discovery links.

---

## 2. AppShell & Private Client Workspace (`/atelier`)
- **Structure**: `<MaisonStorefrontShell />` running on `var(--app-bg)` (`#fcfbf9` light / `#050505` dark) with an architectural collapsible left navigation rail (`220px`, `1px solid var(--border)` right edge, active item marked strictly by a `2px` left bar in `var(--primary)` and `aria-current="page"`—never pill pills).
- **Header Controls**: Season switcher (`AW26 ARCHIVE`, `OBJECT SERIES`), `⌘K` catalog search trigger, Light/Gallery Night theme toggle (`Sun`/`Moon`), and Bag/Allocation drawer trigger.
- **KPI Strip**: Four flat `0px` `<MetricCard />` tiles separated by `1px solid var(--border)` displaying tabular `JetBrains Mono` readouts (Capsule Sell-Through, Private Appointments, Reserved Editions, Archival Fulfillment) paired with `<Sparkline />` trend lines.

---

## 3. List, Catalog Grid & Search/Filter (`/collection`)
- **Structure**:
  1. Sticky `48px` utility strip beneath header with `1px solid var(--border)` bottom hairline: category tabs (`ALL`, `OUTERWEAR`, `LEATHER`, `OBJECTS`, `ARCHIVE`) styled with `.at-hairline-link[data-active="true"]`, underline search input (`.at-input-underline`), finish swatch filter, and result counter (`12 PIECES` in `JetBrains Mono`).
  2. Three-across `<LookbookPackshotGrid />` (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, `gap-x-8 xl:gap-x-[68px]`, `gap-y-12`).
  3. Each tile renders a borderless `4:5` `var(--at-packshot)` frame, centered uppercase title (`11px`, `0.12em`), square `12px` finish swatches (`0px` corners), edition `<StatusBadge />`, and `tabular-nums` price.
- **Interactive Behavior**: Typing in search, switching categories, clicking a swatch, or clicking `ADD TO BAG` updates grid visibility and `<SlideOverBagDrawer />` count immediately with `role="status"` feedback.

---

## 4. Product & Allocation Detail View (`/collection/[sku]`)
- **Structure**: Asymmetric 12-column editorial split (`max-w-[1440px]`):
  - **Left (7 cols)**: Vertical stack of high-resolution `4:5` plates on `var(--at-packshot)` with a quiet vertical thumbnail rail (`64px × 80px`, active indicator `1px solid var(--at-underline)`) triggering `.at-lookbook-fade` angle swaps.
  - **Right (5 cols, sticky `top-28`)**: Micro-uppercase SKU stamp (`AT-26-014 · NO. 014/150`), `40px` `Cormorant Garamond` piece title, `JetBrains Mono` price, square finish selector, square size matrix (`44`–`54` / `ONE SIZE`, unavailable sizes struck through at `opacity: 0.42`), full-width `.at-btn-primary` (`ADD TO BAG` / `JOIN PRIVATE WAITLIST`), and three CSS-grid `.at-accordion-body` disclosures (`COMPOSITION & ORIGIN`, `ATELIER CARE`, `ARCHIVAL PACKAGING & DELIVERY`).

---

## 5. Settings Affecting Target Screens (`/atelier/settings`)
- **Structure**: Centered `max-w-[653px]` editorial column with `1px` section dividers and underline-only inputs:
  - **Gallery Display Mode**: Toggle between `DAYLIGHT GALLERY` (`light`) and `GALLERY NIGHT` (`dark`)—updates `data-theme` live across storefront and drawer.
  - **Currency & Locale**: Underline `<select>` (`USD $`, `EUR €`, `GBP £`, `JPY ¥`) that recalculates and formats every price across `<LookbookPackshotGrid />` and `<SlideOverBagDrawer />`.
  - **Client Density & Motion**: Toggle `COMPACT CATALOG (4-UP)` vs `GALLERY PACE (3-UP)` and optional `REDUCED MOTION PREVIEW`.
  - **Save Flow**: Clicking `.at-btn-primary` (`SAVE PREFERENCES`) persists changes into active React state/storage, updates target screens immediately, and announces `"Preferences updated"` via `role="status"`.

---

## 6. Monograph, Provenance & API Docs (`/monograph`)
- **Structure**: 3-zone documentation layout (`220px` sticky index left, `max-w-[680px]` editorial prose center, `200px` on-this-page outline right) separated strictly by `1px solid var(--border)`.
- **Typography**: `Cormorant Garamond` `H1`/`H2` chapters, `16px / 1.6` `Inter` body essays (`--at-ink-secondary`), and sharp `0px` `var(--at-packshot)` code/spec blocks in `JetBrains Mono` with a hairline `COPY` button confirming `COPIED` for `1.8s`.

---

## 7. Private Membership & Commissioning Tiers (`/patronage`)
- **Structure**: Three-column `0px` architectural grid comparing `COLLECTOR`, `ATELIER PATRON` (featured polarity-inverted column: `bg-[var(--primary)] text-[var(--primary-foreground)]`), and `BESPOKE MAISON`.
- **Details**: `Cormorant Garamond` tier titles, `JetBrains Mono` annual retainer figures (`tabular-nums`), hairline-separated entitlement rows with `Check` icons (`14px`), and full-width square-cornered action buttons at the base. Zero badges or floating ribbons breaking column alignment.

---

## 8. Client Authentication & Private Access (`/access`)
- **Structure**: Split 50/50 viewport (left: full-bleed `4:5` monochrome atelier interior plate on `var(--at-packshot)`; right: centered `max-w-[420px]` form on `var(--background)`).
- **Form Grammar**: Centered `MAISON VESPER` wordmark, `Cormorant Garamond` `32px` heading (`Private Client Access`), underline-only email and invitation passphrase inputs (`.at-input-underline`, `40px` vertical stack), inline `var(--destructive)` validation beneath offending underlines, and full-width `.at-btn-primary` (`ENTER ATELIER`).

---

## 9. Create / Edit Appointment & Bespoke Form (`/appointments/new`)
- **Structure**: Centered `max-w-[653px]` feature column echoing luxury printed stationery:
  - Right-aligned `* REQUIRED FIELDS` micro-label (`11px`, `var(--muted-foreground)`).
  - Underline-only fields (`CLIENT NAME *`, `EMAIL ADDRESS *`, `SALON LOCATION *`, `PREFERRED DATE`, `COMMISSION NOTES`) separated by `40px`.
  - Inline validation triggers crisp `11px` uppercase `var(--destructive)` helper copy and swaps the input bottom rule to `var(--destructive)`.
  - Submit button (`.at-btn-primary`) sits alongside a quiet `.at-hairline-link` (`CANCEL`) that safely clears or navigates back.

---

## 10. Empty, Loading & Error States
- **Loading State**: Exact `4:5` `.at-skeleton-plinth` tiles paired with `12px` caption bars pulsing softly (`atPlinthPulse`) and pausing automatically under `[data-offscreen="true"]`. Zero spinner rings over packshots.
- **Empty State**: Centered `max-w-[420px]` flat `var(--at-packshot)` plinth with a minimal `Bag` or `Compass` icon (`24px`, `var(--muted-foreground)`), `Cormorant Garamond` `24px` headline (`Your selection is empty`), calm one-sentence guidance, and one `.at-btn-primary` recovery action (`EXPLORE ARCHIVE` or `RESET FILTERS`).
- **Error State**: Flat `0px` container bordered by `1px solid var(--destructive-border)` with `bg-[var(--destructive-wash)]`, `Warning` icon, concise recovery message in `var(--destructive)`, and a hairline `.at-btn-outline` `RETRY` control.
- **Toast / Status Banner**: Fixed bottom-right `0px` bar (`bg-[var(--primary)] text-[var(--primary-foreground)]`, `role="status"`, `aria-live="polite"`) displaying concise confirmation (`ADDED TO BAG — COAT NO. 04`) with a manual `X` dismiss button.

---

## 11. Architectural Four-Column Footer
- **Structure**: `1px solid var(--border)` top seam over `var(--background)`, `64px` vertical padding, four equal uppercase link columns (`SHIPPING & RETURNS`, `CLIENT SERVICES`, `THE MAISON`, `ARCHIVE DISPATCH`) stacked on a `20px` rhythm with `11px` tracked links (`.at-hairline-link`) and optional `ArrowRight` indicators on forward routes.
- **Newsletter Row**: Inline underline-only email field (`.at-input-underline`) paired with a text-only uppercase `SUBSCRIBE` action.
- **Legal Baseline**: Bottom hairline with copyright notice, currency/region selector, privacy terms, and accessibility statement in `10px` uppercase `JetBrains Mono`.

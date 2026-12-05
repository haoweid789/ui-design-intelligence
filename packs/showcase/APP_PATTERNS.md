# Showcase — Masonry Gallery — Application Patterns (v2.2.0)

Complete 11-screen architectural reference for building visual discovery hubs, designer portfolio marketplaces, and studio hiring portals on `uikit-showcase`. All screens share one unified sample domain: **Showcase Gallery** curating work from independent studios (`Sora Atelier`, `Northstar Studio`, `Kestrel Type`, `Vesper Labs`, `Arbor Craft`, `Helios Motion`).

---

## 1. Landing & Exhibition Hero (`Home`)

- **Navigation Header**: Sticky `#ffffff` bar with Showcase emblem, compact nav links (`Home`, `Explore`, `Talent`, `Hiring Pro`, `Settings`, `Docs`), `⌘K` search pill trigger, and glossy black primary pill (`Post a Brief`). At drawer/tablet widths (`<= 1160px`), wraps cleanly to a 2-row header with horizontally scrollable nav rail and zero overlapping controls.
- **Asymmetric Exhibition Hero**:
  - Left column: Audience pill switch (`Explore Work` / `Hire Studios`), `Instrument Serif` headline with italicized rose-crimson focal discipline (`Discover tactile craft in *3D sculpture*`), quick discipline filter pills, and primary CTA (`Explore Curated Shots`).
  - Right column: Locked `4:3` hero plinth displaying verified studio render `/images/hero-sculpture.webp` (`fetchPriority="high"`, `CLS === 0`), floating author capsule (`Sora Atelier · Featured Pick`), and interactive 5-dot swatch strip that copies palette hex codes inline.
- **Curated Preview Wall**: 6-shot featured gallery strip with live Heart bounce, Save bookmark toggle, and click-to-inspect palette modal.

## 2. Visual Masonry Workspace (`Explore`)

- **Filter Toolbar**: Horizontal category pill strip (`All`, `Branding`, `UI`, `3D`, `Type`, `Motion`), live text search input with rose submit button, custom keyboard `ShowcaseSelect` sort dropdown (`Popular`, `Most Saved`, `Newest`, `Palette Rich`), and active result counter in `.sh-mono`.
- **Configurable Masonry Grid**: Respects user Settings (`3-col` or `4-col` desktop layout, optional 5-dot swatch bar visible directly under each shot). Each card renders a crisp artwork specimen, hover scrim with Heart/Save actions, and a single-line attribution bar.
- **Empty Filter Recovery**: Displays a styled empty state when a query/category matches zero shots, with a one-click `Reset Filters` pill.

## 3. Talent Directory (`Talent` / List & Activity)

- **Search & Availability Filter**: Live search across studio name, city, and specialty, paired with a custom `ShowcaseSelect` availability filter (`All`, `Available Now`, `Booking Q2`, `Waitlist`).
- **Studio Roster Rows / Cards**: Each studio card displays portrait monogram, verified `PRO+` badge, availability `StatusBadge`, tabular rate (`$145/hr`), response SLA (`< 4h`), discipline tags, and a `View Portfolio` trigger.

## 4. Shot Inspector & Studio Portfolio Detail (`Detail`)

- **Shot Inspector Modal (`ShotInspectorModal.tsx`)**: Triggered from any shot on `Home` or `Explore`. Shows high-resolution artwork, full creator attribution, dimensions/aspect metadata, interactive Like (`.sh-heart-bounce`) and Save to Collection controls, and an interactive **5-Swatch Palette Extractor** where clicking any swatch copies its `#HEX` code and displays a confirmation pill.
- **Studio Portfolio Drawer**: Triggered from `Talent`, showing bio, recent engagements, availability timeline, and a `Send Project Brief` action without losing the list filter state.

## 5. Workspace Preferences (`Settings`)

- **Grouped Target Controls**:
  - **Explore Grid Density**: Toggle between `3 Columns (Editorial)` and `4 Columns (Compact)` — immediately re-layouts `Explore`.
  - **Card Palette Dots**: Toggle `Show 5-swatch palette strip on shot cards` — immediately shows/hides extracted color dots beneath tiles on `Explore` and `Home`.
  - **Default Explore Category**: Custom `ShowcaseSelect` choosing default active category (`All`, `Branding`, `UI`, `3D`, `Type`, `Motion`) applied when resetting or navigating to `Explore`.
  - **Exhibition Theme**: Switch `Light Gallery Wall` vs `Dark Exhibition Wall` across the entire app.
- **Draft / Save / Reset Lifecycle**: Explicit Save Preferences confirmation banner and Restore Defaults button; notes that preview settings persist in local session state.

## 6. Documentation & Token Reference (`Docs`)

- Quickstart CLI (`npx uikits-md@latest add showcase`), shadcn registry install (`https://uikits.tech/r/showcase.json`) with clipboard feedback and fallback error notice, live color swatch contrast table, typography specimen, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing & Hiring Tiers (`Hiring Pro`)

- 3-tier transparent pricing matrix (`Creator Free`, `Studio Pro`, `Hiring Pro`) with monthly/annual billing toggle, tabular prices (`.toLocaleString("en-US")`), highlighted `Studio Pro` card with soft ambient shadow, and portfolio reach `<Sparkline />` proof strip.

## 8. Authentication Modal (`Auth`)

- Clean `16px`-rounded dialog over `var(--backdrop)` for `Sign in to save collections` or `Create studio profile`, featuring labeled email/password inputs, inline validation errors, simulated sign-in confirmation notice, and focus trap with `Escape` close.

## 9. Submit Shot / Send Project Brief (`Create / Edit Form`)

- Inline modal or slide-over brief composer with project title, budget tier `ShowcaseSelect`, target timeline, brief summary validation, optimistic submission feedback toast, and cancel confirmation.

## 10. Loading, Empty, Error & Toast States

- **Loading**: Subtle `#eeedf2` (`var(--muted)`) `4:3` card placeholders preserving exact layout height (`CLS === 0`).
- **Empty**: Centered icon disc (`var(--sh-rose-tint)`), clear explanation, and single near-black `Reset Filters` pill.
- **Error**: Accessible `role="alert"` banner in `--sh-crimson-wash` with `Retry Load` action.
- **Toast**: Bottom-right dark ink capsule (`Copied #D92B6B`, `Saved to Inspiration Board`, `Settings saved`) announced via `aria-live="polite"`.

## 11. Global Footer

- Pure white footer with hairline top divider (`1px solid var(--border)`), Showcase identity & version badge, direct screen links (`Home`, `Explore`, `Talent`, `Hiring Pro`, `Settings`, `Docs`), standard internal documentation & resource links (`/docs`, `/settings`), and `Back to top` button.

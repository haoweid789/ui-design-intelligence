# Arena — Console Store Application Patterns (`APP_PATTERNS.md` v2.2.0)

This blueprint defines all **11 console storefront and web application screens** unified around one coherent domain workflow: discovering console hardware and upcoming titles, building a customized hardware/game bundle, inspecting launch dates, managing pass tiers, and propagating storefront preferences across views.

---

## §1. Landing Page (`Home`)

- **Sticky Console Channel Bar**: Brand mark (`Arena Console`), primary screen links (`Home`, `Library`, `Releases`, `Pass Tiers`, `Settings`, `Docs`), `⌘K` storefront search pill, and Dark/Light theme toggle. Adapts smoothly into a 2-row responsive header below `1160px` container width with zero button overlap.
- **Flagship Hero Theater Band (`#0a0f1c`)**:
  - Full-bleed verified studio hardware render (`/images/hero-esports.webp`, `fetchPriority="high"`, locked `aspect-ratio: 16 / 9`, directional contrast scrim).
  - Left column: pulsing live network badge (`Arena Network · 99.98% Uptime`), `Space Grotesk` display `<h1>`, concise lead paragraph, primary `#0070d1` pill CTA (`Explore Library`) + secondary outline pill (`View Release Calendar`).
  - Right column: translucent hardware telemetry card (`isolation: isolate`, specular top hairline) showing `4K Native`, `120 Hz VRR`, `0.8 ms Input`, and `4.2 GB/s NVMe`.
- **Interactive Horizontal Game Tile Rail**: Genre filter pills (`All`, `Action RPG`, `Racing`, `Sci-Fi`, `Tactical`, `Strategy`), left/right scroll paddles, `.ar-tile` hover-scale cards with cyan perimeter rings, frame-rate badges (controlled by Settings), regional prices, and instant click-to-inspect.
- **Contrast Hardware & Tactile Controller Band**: Interactive `<ControllerSpecPanel />` preset switcher (`Esports 120 Hz`, `Cinema Haptics`, `Endurance Eco`) updating polling rate, latency, trigger throw, haptic torque, and live SVG `<Sparkline />`.
- **Cobalt Pass Spotlight Band (`#0070d1`)**: High-impact full-bleed cobalt callout promoting `Arena Pass Ultimate` with direct navigation to `Pass Tiers` and interactive design-system token strip.

---

## §2. Workspace (`Library` — Game Showcase & Live Bundle Builder)

- **Filter Toolbar**: Search input (`Search titles or studios...`), category toggle (`Games` / `Hardware`), genre pills synced to Settings `Default Genre`, and Wishlist filter toggle showing saved count.
- **Catalog Grid**: Responsive 2–3 column `.ar-tile` grid displaying `4K / 120 Hz` performance chips (toggled by Settings), studio label, download size (`GB`), regional price (`USD`/`EUR`/`JPY`), `Wishlist` heart toggle, and `Add to Bundle` / `In Bundle` state pill.
- **Live Bundle Builder Dock**: Interactive configurator panel letting shoppers select base hardware (`Arena NX-9 Standard` vs `Arena NX-9 Pro 2 TB`), toggle peripherals (`Pulse Tactile Controller`, `Vesper Spatial Headset`, `2 TB NVMe Drive`), and inspect added games. Dynamically calculates:
  - Item count and multi-item `10%` bundle savings (unlocked at 2+ add-ons)
  - Storage utilization bar (`GB / 2,000 GB`)
  - Regional formatted total (`.toLocaleString("en-US")`)
  - Simulated `Reserve Bundle` confirmation banner and `Reset Bundle` control.

---

## §3. List & Activity (`Releases` — Launch Calendar)

- **Controls Bar**: Instant search by release ID (`AR-101`–`AR-108`), title, or studio; custom keyboard-accessible `ArenaSelect` genre dropdown (synced with Settings `Default Genre`, capture-phase `Escape`); status filter pills (`All`, `Available`, `Pre-Order`, `Coming Soon`); live results counter.
- **Chronological Release Table / Cards**: Each row displays release code (`AR-104`), release date (`2026-12-04`), title + studio, genre, optional frame-rate badge (`4K · 120 FPS`), status badge (`Available` / `Pre-Order` / `Coming Soon`), regional price, and `Inspect` action button.
- **Empty State**: Styled empty frame explaining active filters with one-click `Reset Filters` action.

---

## §4. Detail Surface (Title Inspection Modal)

- **Trigger & Focus Management**: Opens from `Home` tile rail, `Library` cards, or `Releases` rows inside a `role="dialog" aria-modal="true"` frame. `Escape` closes the modal and returns keyboard focus to the originating trigger button.
- **Content**: Title ID, status badge, studio & release date, `4K / 120 Hz` visual spec summary, tactile haptic profile breakdown (e.g., `"Dual-stage trigger lock & bow tension"`), download footprint (`GB`), regional price, `Add to Bundle` toggle, `Wishlist` toggle, and `Open in Library` bridge button.

---

## §5. Settings (Live Target-Screen Propagation)

- Grouped explicitly by target surfaces (`Library & Releases`, `Appearance & Display`) with draft editing, explicit `Save Preferences` confirmation notice, `Restore Defaults`, and transparent note that changes persist for the active session:
  - **Store Region** (`US — USD ($)` / `EU — EUR (€)` / `JP — JPY (¥)`): Updates regional currency formatting across `Home`, `Library`, `Releases`, and `Pass Tiers`.
  - **Show Frame-Rate Badges**: Visibly shows/hides `4K · 120 FPS` performance pills across `Home`, `Library`, and `Releases`.
  - **Default Genre Filter**: Immediately updates the active genre filter in `Library` and `Releases` on save.
  - **Theme Polarity**: Switches between `Dark Midnight` (`#0a0f1c`) and `Light Showcase` (`#f4f7fc`) seamlessly.

---

## §6. Docs & Quickstart (`Docs`)

- CLI install (`npx uikits-md add arena --platform all --out .`), check command (`npx uikits-md check arena --dir .`), and registry URL (`https://uikits.tech/r/arena.json`) with clipboard copy button and explicit fallback error notice if clipboard permissions are blocked.
- Interactive palette swatch list with contrast ratios and copy-hex feedback.
- All 7 pack templates catalog and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## §7. Pricing (`Pass Tiers`)

- Billing toggle (`Monthly` vs `Annual · Save 18%`) updating `Core`, `Extra`, and `Ultimate` pass prices in the active store region (`USD` / `EUR` / `JPY`).
- Highlighted `Ultimate` tier with cobalt/cyan border framing, cloud-save allocation (`200 GB`), Day-One catalog access, and 4K cloud streaming checklist.
- Interactive tier selection state and expandable storefront FAQ accordion.

---

## §8. Authentication (`Sign-In & Parental PIN`)

- Clean centered midnight card (`max-w-md`, `0.75rem` radius) with visible `<label>` controls (`Arena ID Email`, `Passcode`), inline validation errors (`aria-invalid`, `aria-describedby`), simulated session confirmation notice, and keyboard-accessible submit pill (`#0070d1`).

---

## §9. Create / Edit Form (Bundle & Pre-Order Reservation Form)

- Validated form controls for shopper email (`player@example.com`), delivery region selector (`ArenaSelect`), optional gift note, real-time validation messages, optimistic reservation confirmation banner, and `Cancel` / `Reset` controls returning cleanly to the list state.

---

## §10. Empty, Loading & Error States

- **Loading**: `.ar-skeleton` shimmer blocks matching exact tile and table row height (paused when offscreen or reduced-motion).
- **Empty**: Centered icon + clear copy (`No console titles match the current filters`) + primary `Reset Filters` button.
- **Error**: High-contrast `--destructive` hairline banner with clear failure explanation and actionable `Retry` control.

---

## §11. Cobalt Channel Footer

- Shared across all 6 screens on `--ar-band-cobalt` (`#0070d1` dark / `#005bb5` light) with crisp `#ffffff` ink: brand summary & version (`v2.2.0`), direct screen jump buttons, pack resource links (`Install Pack`, `Skill Files`), and `Back to top` button.

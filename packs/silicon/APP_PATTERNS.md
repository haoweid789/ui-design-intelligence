# APP_PATTERNS.md — Silicon 11-Screen Architecture Blueprints (v2.2.0)

Every screen in a `uikit-silicon` application shares one unified sample domain—evaluating **Kestrel-X4** and **Vesper-B2000** GPU compute nodes across workloads, driver branches, and datacenter cluster allocations—so labels, SKUs, metrics, and Settings stay consistent from Hero to Footer.

---

## 1. Landing Page (`Home`)

- **Flagship Hero Hardware Plinth**:
  - Full-bleed dark carbon stage (`#0a0c0a`) embedding `/images/hero-gpu.webp` (`fetchPriority="high"`, locked aspect ratio, `CLS === 0`, directional dark scrim so display copy holds `> 15:1` AAA contrast).
  - Left column: Eyebrow badge (`KESTREL-X4 ARCHITECTURE · 4NM COMPUTE DIE`), `Barlow Condensed` uppercase `H1`, 2-sentence engineering thesis, kinetic lime `#76b900` primary CTA (`#0a0c0a` ink) → `Benchmarks`, and hairline outline secondary CTA → `Drivers`.
  - Right / Lower Telemetry Rail: Live `FP4` / `FP8` / `FP16` toggle driving animated `benchmark-bar-surge` TFLOPS bars comparing `Kestrel-X4 288GB`, `Vesper-B2000 192GB`, and `Arbor-H800 80GB`.
- **3-Step Compute Pipeline**: `Select Precision` → `Inspect Speedup` → `Deploy Certified Driver` sharing real numbers with the Benchmarks and Drivers screens.
- **Palette Ledger & Technical FAQ**: Bordered swatch rows with click-to-copy hex confirmation + expandable engineering FAQ rows.

## 2. Benchmarks Workspace (`Benchmarks`)

- **Interactive Workload Selector**: Four sharp `2px` tabs (`LLM Training`, `Inference`, `Ray Tracing`, `Physics`) with `tab-block-shift` active indicator.
- **Live Generational Comparison**: Switching workload or precision recalculates TFLOPS / tokens-per-second / rays-per-second, speedup multipliers (`1.00x`–`4.62x`), and power efficiency (`TFLOPS / Watt` or `Tokens / J`) using `metric-counter-snap`.
- **Architecture Spec Matrix**: Searchable, sortable `ArchitectureSpecTable` showing SKU, architecture, HBM3e capacity, memory bandwidth (`TB/s`), `Helios Fabric 5` interconnect, and optional TDP wattage (governed by Settings).

## 3. Driver & SDK Release Registry (`Drivers`)

- **Toolbar**: Real-time search input filtering by release ID, version, kernel, or patch notes + custom keyboard `SiliconSelect` dropdown filtering by branch (`All Branches`, `Production LTS`, `Feature`, `Canary`) + result counter (`Showing X of Y releases`).
- **Release Table / Cards**: Each entry shows build ID (`SI-DRV-580.42`), branch `StatusBadge`, release date, kernel compatibility, checksum hash, and `Inspect Release` trigger.
- **Empty State**: Bordered `.si-rack-panel` explaining active filters with a one-click `Reset Filters` button.

## 4. Release Inspector Detail Drawer (`Detail`)

- Slide-over detail drawer (`role="dialog" aria-modal="true"`) anchored to the right edge with `Escape` dismissal and focus restoration to the triggering row button.
- Displays verified SHA-256 checksum (with copy button), supported architectures (`Kestrel-X4`, `Vesper-B2000`, `Arbor-H800`), benchmark delta summary, kernel notes, and a direct CTA jumping back to `Benchmarks` with the matching workload active.

## 5. Preferences & Telemetry Settings (`Settings`)

- Grouped explicitly by target screen (`Benchmarks Display`, `Drivers Registry`, `Appearance`):
  - **Default Precision Mode** (`FP4`, `FP8`, `FP16`) → updates `Home` and `Benchmarks` active precision.
  - **Show Package TDP Watts** (`On` / `Off`) → toggles TDP wattage & efficiency columns across `Benchmarks` and `ArchitectureSpecTable`.
  - **Default Driver Branch** (`All Branches`, `Production LTS`, `Feature`, `Canary`) → sets the active filter on `Drivers`.
  - **Surface Theme** (`Dark Carbon` / `Technical Paper Light`) → toggles `data-theme` live across all screens.
- Explicit draft state with **Save Changes** (confirmation toast + live propagation) and **Reset to Defaults** buttons, noting clearly that preferences persist for the local session.

## 6. SDK & Design System Documentation (`Docs`)

- Quickstart CLI install commands (`npx uikits-md add silicon --platform all --out .` and `npx shadcn@latest add https://uikits.tech/r/silicon.json`) with one-click clipboard copy confirmation (`Copied` for `1.8s` + graceful error state when clipboard API is blocked).
- Design tokens table, 7 starter template inventory, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Cluster Allocation Tiers (`Cluster Tiers` / Pricing)

- 3-column sharp `2px` tier grid (`Single-Node Workstation`, `8-Way Kestrel Pod`, `64-Way Helios Supercluster`) with Monthly / Annual commitment toggle recalculating hourly and monthly USD rates formatted via `.toLocaleString("en-US")`.
- Featured mid-tier card framed with `border-[var(--accent)]` and top-right `.si-corner-square`.

## 8. Console Authentication (`Auth`)

- Split `2px` layout pairing dark carbon hardware plinth imagery (left) with high-contrast SSO / API token sign-in panel (right).
- Explicit `<label>` associations, client-side validation messages rendered in `var(--destructive)`, accessible error summary (`role="alert"`), and clear labeling when running in simulated preview mode.

## 9. Cluster Reservation / Node Provisioning Form (`Create / Edit`)

- Real form inputs for Cluster Label, Accelerator SKU, Node Count (`1`–`64`), Driver Branch, and Precision Profile.
- Inline validation on invalid node bounds or empty cluster labels, optimistic save confirmation state, Cancel button restoring clean state, and immediate insertion into the active allocation list.

## 10. Loading, Empty & Error States

- **Loading Skeleton**: `.si-skeleton` bars matching exact TFLOPS row and card heights (`CLS === 0`).
- **Empty State**: `.si-rack-panel` centered message, `@phosphor-icons/react` `Funnel` icon, and primary `Reset Filters` button.
- **Error Banner**: `1px solid var(--destructive)` container with `Warning` icon, plain-English diagnostic copy, and `Retry Telemetry Sync` action.

## 11. Global Hardware Footer (`Footer`)

- Deep carbon `#060806` band separated by `1px solid var(--border)` featuring the Silicon Compute mark, pack version (`v2.2.0`), direct screen links (`Home`, `Benchmarks`, `Drivers`, `Cluster Tiers`, `Settings`, `Docs`), documentation links (`/docs/tokens`, `/docs/components`), and a `Back to top` smooth-scroll trigger.

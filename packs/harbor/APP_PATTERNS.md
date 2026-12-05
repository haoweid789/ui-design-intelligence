# APP_PATTERNS.md — Harbor — Container Platform (v2.2.0)

Every Harbor application orbits one cohesive container-engineering workflow: **building signed OCI images, inspecting layer footprints and cache hit ratios, orchestrating local Compose stacks, and shipping to private registries**. All 11 screens below share CSS variables from `tokens.css` and adapt automatically between Light (`#faf9f7`) and Dark (`#0d1117`).

---

## 1. Platform Marketing Landing (`/`)

Alternates warm off-white, charcoal, oat, and engineering-blue contrast bands with rounded top corners (`.hb-band-*`) inside a `1344px` container:
1. **Charcoal Runtime Hero (`.hb-band-charcoal`)**: Floating glass navigation (`56px`, `--hb-shadow-nav`), `Space Grotesk` `72px` weight-400 dual-line headline (`#faf9f7` + `#94a3b8` second line), copyable quickstart CLI chip (`harbor run -p 8080:8080 northstar/api-gateway:2.14.0`) with `.hb-copy-confirm`, primary `.hb-btn-primary` (`Download Engine`) paired with `.hb-btn-outline-dark` (`Read CLI Docs`), and a live compact container layer readout.
2. **Seamless 3-Up Pillar Row (Warm Off-White `#faf9f7`)**: Outlined `.hb-eyebrow` (`RUNTIME ARCHITECTURE`), 3 joined `var(--app-bg)` cards (`Isolated MicroVMs`, `Signed OCI Supply Chain`, `Remote Build Cache`) framed by `1px solid var(--border)` hairlines and uppercase `JetBrains Mono` links (`INSPECT LAYERS →`).
3. **Interactive Workbench Band (Oat `.hb-band-oat`)**: Embeds live `<ImageLayerInspector />` beside `<ComposeStackPanel />` so developers test arch switching, layer cache bars, and service restarts before installing.
4. **Engineering-Blue Proof Band (`.hb-band-blue`)**: Saturated `#1d63ed` canvas with inset `#144fc4` (`--hb-blue-deep`, `7.13:1 AAA` white ink) `12px`-radius stat cards (`94.2%` median build cache hit rate, `18 ms` cold MicroVM boot, `0` unpatched critical CVEs) set in weight-300 `.hb-stat-figure`, plus neutral engineering testimonials (`Northstar`, `Kestrel`, `Vesper`).
5. **Download & OS Switcher Band (`.hb-band-charcoal`)**: `MACOS ARM64` / `LINUX X86_64` / `WINDOWS WSL` segmented tab bar (`2px`–`3px` radius inner active segment), CLI install chip, and `Download CLI` primary button.

---

## 2. Container Runtime Workspace (`/workspace`)

Mounted inside `<ContainerHubShell />` (`1440px` max container, independently scrollable main pane):
- **Top Chrome**: Engine context switcher (`local-engine`, `staging-eu`, `prod-us`), global `⌘K` Command Palette trigger, active daemon health `<StatusBadge status="running" />`, and Light/Dark toggle.
- **Collapsible Runtime Rail (`240px` desktop, drawer `< 1024px`)**: Navigation sections for `Containers`, `Images`, `Build Cache`, `Compose Stacks`, `Registries`, `Volumes`, and `Settings`.
- **4-Up Hairline Telemetry Strip**: `Running Containers`, `Build Cache Hit Rate`, `Local Image Storage`, and `Pull Latency (p95)` — each card displays a `Space Grotesk` metric, `JetBrains Mono` delta, and `<Sparkline series={1..4} />`.
- **Primary Split Workbench**: `<ImageLayerInspector />` (layer breakdown + cache hit gauge) paired with `<ComposeStackPanel />` (live local stack controls and log drawer).

---

## 3. Image Registry & Build Activity List (`/images`)

Filterable high-density catalog of pushed OCI artifacts and recent multi-arch builds:
- **Filter Bar**: Search by repository or SHA digest, status chips (`All`, `Signed`, `Building`, `Degraded`, `CVE Alert`), architecture filter (`arm64`, `amd64`, `multi-arch`), and `Prune Dangling` outlined button.
- **Hairline Table (`var(--surface)`)**: Columns for `Repository & Tag`, `Digest` (truncated monospace with inline copy button), `Status` (`<StatusBadge />`), `Compressed Size` (right-aligned `tabular-nums`), `Cache Hit %`, and `Last Pushed`.
- **Row Interaction**: Selecting a row opens the right-hand slide-over detail drawer (`.hb-panel-open`) without losing table scroll position; pressing `Escape` closes the drawer and restores focus to the selected row.

---

## 4. Image Layer & Container Detail Inspector (`/images/[id]`)

Deep inspection screen for a single OCI artifact or running container:
- **Header Band**: Full repository path (`registry.northstar.example.com/core/api-gateway:2.14.0`), `<StatusBadge status="healthy" />`, copyable `harbor pull` CLI chip, and action pair (`Deploy to Staging` primary + `Export SBOM` outline).
- **Split Tabs (`Layers & Cache`, `SBOM Packages`, `Environment & Ports`, `Live Logs`)**:
  - `Layers & Cache` mounts `<ImageLayerInspector />` with staggered `.hb-layer-bar` bars and clickable layer instructions revealing added/modified file paths.
  - `Live Logs` renders a `var(--hb-code-bg)` monospace log stream with pause/resume, severity filters (`INFO`, `WARN`, `ERR`), and copy transcript action.

---

## 5. Engine & Registry Settings (`/settings`) — Affecting Target Screens

Settings controls directly mutate runtime preferences that visibly update target screens across the app:
- **Build Cache Policy**: Retention ceiling slider (`10 GB`–`120 GB`) and `Remote Cache Mirror` toggle — immediately updates the capacity ceiling and mirror badge displayed in `<ImageLayerInspector />`.
- **Default Architecture & Engine Context**: Switch default target (`linux/arm64` vs `linux/amd64`) and default environment (`local-engine` vs `staging-eu`) — propagates into `<ContainerHubShell />` top chrome and new image builds.
- **Vulnerability Gate**: Toggle `Block deploy on Critical CVE` and `Require Cosign-style digest attestation` — reflects live policy badges on `/images` and `/workspace`.
- **Theme & Density**: Explicit Light (`#faf9f7`) / Dark (`#0d1117`) mode and compact table row density persisted cleanly with accessible save toast confirmation (`role="status"`).

---

## 6. CLI & Containerfile Documentation (`/docs`)

Three-column engineering documentation layout (`240px` nav tree + `740px` prose column + `200px` right-hand "On this page" anchor rail):
- **Executable CLI Blocks**: `var(--hb-panel)` (light) / `var(--hb-code-bg)` (dark) code containers with OS tabs (`macOS`, `Linux`, `Windows`), syntax-token accents, and `.hb-copy-confirm` copy controls.
- **Flag Reference Tables**: `JetBrains Mono` flags (`--platform`, `--cache-from`, `--attest`), default values, and `Inter` descriptions separated by `1px solid var(--border)`.
- **Callout Banners**: Hairline left-accent callouts in `--hb-blue-wash` (Info), `--hb-amber-wash` (Deprecation Warning), and `--hb-crimson-wash` (Security Notice).

---

## 7. Pricing & Compute Sizing (`/pricing`)

Mirrors Harbor's alternating contrast band discipline:
- **Charcoal Pricing Hero (`.hb-band-charcoal`)**: 3 dark `var(--hb-charcoal-card)` cards (`Local Free $0`, `Remote Builder $0.06/min`, `Enterprise Registry Custom`) with `#93c5fd` mono eyebrows, weight-400 `52px` prices, full-width engineering-blue CTA on the recommended tier, and verified check lists.
- **Compute Runner Size Table**: Rounded `12px` `var(--hb-charcoal-row)` horizontal rows (`Micro 2 vCPU`, `Small 4 vCPU`, `Medium 8 vCPU`, `Large 16 vCPU`, `XL 32 vCPU`) with right-aligned `tabular-nums` RAM, NVMe cache SSD, and per-minute rates.
- **Light Comparison Matrix (`var(--background)`)**: Sticky column headers with a soft blue-washed featured `Team` column (`rgba(29, 99, 237, 0.08)` top wash, `1px solid var(--hb-blue-border)`), grouped mono headings (`RUNTIME`, `BUILD CACHE`, `SECURITY & RBAC`).

---

## 8. Authentication & CLI Device Login (`/auth`)

Split two-column authentication flow tailored for container operators:
- **Left Panel (`var(--background)`)**: Focused `400px` sign-in card supporting email/password, SSO domain login (`ops@northstar.example.com`), and **CLI Device Code Verification** (`HBR-4829-KEST` segmented 12-character monospace verification input for `harbor login --device`).
- **Right Panel (`.hb-band-charcoal`)**: Dark terminal preview confirming scoped token permissions (`registry:pull`, `registry:push`, `cache:write`) and expiry (`90 days`).

---

## 9. Create Registry Repository & Build Rule Form (`/repos/new`)

Structured two-column horizontal form (`190px` uppercase monospace labels beside `39px`-tall hairline inputs on desktop, stacking cleanly on mobile):
- **Fields**: `NAMESPACE *`, `REPOSITORY NAME *`, `VISIBILITY` (`Private` / `Internal Org` / `Public`), `IMMUTABLE TAGS` toggle, `CACHE RETENTION DAYS`, and `WEBHOOK ENDPOINT` (`https://hooks.northstar.example.com/oci`).
- **Validation**: Inline `var(--destructive)` messages linked via `aria-describedby` + `aria-invalid="true"`, live repository slug preview (`registry.northstar.example.com/core/edge-proxy`), and a single right-aligned `.hb-btn-primary` submit button (`Create Repository`).

---

## 10. Empty, Loading, Error & Offline States

Every data surface (`ImageLayerInspector`, `ComposeStackPanel`, `/images`, `/workspace`) MUST implement all four operational states:
- **Loading**: Structured `.hb-skeleton` rows preserving exact layer-table and service-row heights so layout shift stays at `0`.
- **Empty**: Crisp hairline card with `<Package />` icon (`weight="regular"`), concise diagnosis (`No OCI images pulled on local-engine`), copyable starter CLI command (`harbor pull northstar/api-gateway:2.14.0`), and primary `Pull Sample Image` action.
- **Error**: `var(--hb-crimson-wash)` banner with `1px solid var(--hb-crimson-border)`, `<XCircle />` icon, exact daemon socket or registry error (`dial unix /var/run/harbor.sock: connection refused`), and `Retry Connection` button.
- **Daemon Offline Banner**: Persistent slim amber status strip (`var(--hb-amber-wash)`) offering one-click `Start Local Engine` recovery.

---

## 11. Rounded-Top Charcoal Footer

Closes marketing and documentation routes with a `.hb-band-charcoal` (`--hb-charcoal-raised`) panel featuring `40px` top corners, 5 structured columns (`Platform`, `Runtime & CLI`, `Pricing`, `Company`, `Community`), Harbor wordmark with neutral geometric `<Cube />` emblem, runtime status dot (`All registry regions operational`), and a compact footer mode switch (`Light / Dark`) respecting `prefers-reduced-motion`.

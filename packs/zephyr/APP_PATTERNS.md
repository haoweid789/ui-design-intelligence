# APP_PATTERNS.md — Zephyr — Inference Cloud 11-Screen Blueprints (v2.2.0)

Every route below connects into one unified operational workflow exemplified by **Zephyr Cloud** (`console.zephyr.example.com` / `api.zephyr.example.com`), a bare-metal GPU inference cloud serving open-weight and custom models for engineering teams at **Northstar Labs**, **Kestrel Compute**, and **Vesper Research**. All 11 blueprints enforce razor `2px` (`0.125rem`) geometry, semantic CSS custom properties (`var(--...)`), `IBM Plex Mono` tabular telemetry, and `@phosphor-icons/react` iconography.

---

## 1. Landing Page (`/`)
- **Top Navigation (`56px` sticky)**: `bg-[var(--zp-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]`. Left: razor `2px` orange datum mark + `ZEPHYR` `IBM Plex Mono` wordmark. Center: `Benchmarks`, `Clusters`, `Pricing`, `Docs`. Right: theme polarity toggle, `Sign In` hairline button, and Signal Orange `DEPLOY API` CTA (`#0a0a0c` AAA ink).
- **Hero Blueprint Band (7/5 Split)**: `.zp-blueprint-grid` on `var(--background)` framed by `1px` outer vertical datum rules.
  - **Left**: `.zp-eyebrow` (`[01] BARE-METAL INFERENCE CLOUD · 99.992% SLA`), sentence-case `Space Grotesk` `64px` `<h1>` (`"Sub-80ms token inference on bare-metal tensor racks."`), crisp `Inter` lead copy, `.zp-btn-primary` (`DEPLOY ENDPOINT`) + `.zp-btn-secondary` (`INSPECT BENCHMARKS`), plus a single-line copyable CLI install strip (`curl -fsSL https://api.zephyr.example.com/cli | sh` with `1.8s` `"COPIED"` confirmation).
  - **Right**: `.zp-panel.zp-crosshair` hosting a live compact `<GpuClusterMatrix />` (8 visible Z800/Z900 nodes) paired with a live `412.8 tok/s` violet-amber `.zp-meter-fill` throughput calibration bar.
- **Zero-Fluff Benchmark Strip**: 4 hairline-separated KPI columns (`412.8 tok/s` FP8 peak, `64 ms` p50 TTFT, `$0.18 / 1M` input tokens, `128K` full KV-cache window) rendered in `IBM Plex Mono` `tabular-nums`.
- **Interactive Benchmark Section**: Embeds `<ThroughputBenchmarkTable />` with precision tabs (`ALL`, `FP8`, `BF16`, `FP4`), multi-column sorting, and one-click endpoint copy.

## 2. Inference Workspace Console (`/console`)
- **Layout**: `<InferenceCloudShell />` with horizontally collapsible `240px` left rail (`Overview`, `Clusters`, `Benchmarks`, `Endpoints`, `API Keys`, `Settings`), sticky `56px` telemetry topbar (active region `KESTREL-US-W2`, live aggregate `1.84M tok/s`, `⌘K` command trigger, Dark/Light theme button), and independently scrollable `<main id="main-content">`.
- **Top Metric Row (4-up)**: `.zp-panel` tiles showing `AGGREGATE THROUGHPUT`, `P50 TTFT LATENCY`, `KV-CACHE HIT RATIO`, and `ACTIVE TENSOR GPUS`, each pairing a `<StatusBadge>` with a `<Sparkline>` (`--chart-1..4`).
- **Primary Split (7/5)**:
  - **Left**: Live 16-node `<GpuClusterMatrix />` (`Z800-80G` & `Z900-141G` nodes) with Arrow-key navigation, click inspection, thermal bars, and drain/resume controls.
  - **Right**: Live endpoint throughput feed with violet-amber `.zp-meter-fill` bars and quick CLI test trigger.

## 3. Benchmarks & Deployment Activity List (`/console/benchmarks`)
- **Filter Toolbar**: Full-text model/slug search input, segmented precision tabs (`.zp-tab` with `tab-underline-draw`: `ALL`, `FP8`, `BF16`, `FP4`), region dropdown (`US-W2`, `EU-C1`, `AP-N1`), and explicit `Reset Filters` action.
- **Data Matrix**: `<ThroughputBenchmarkTable />` with sticky uppercase `IBM Plex Mono` headers (`MODEL / ENDPOINT`, `PRECISION`, `OUTPUT TOK/S`, `TTFT P50`, `ITL P99`, `PRICE / 1M`, `STATUS`), crisp `1px` dividers, inline calibration meters, and copyable endpoint slugs.
- **Row Selection**: Clicking any benchmark row opens its `/console/endpoints/[id]` detail inspector or expands inline quantization and batch-concurrency telemetry.

## 4. Endpoint & Cluster Node Detail (`/console/endpoints/[id]`)
- **Header Strip**: Breadcrumb (`CONSOLE / ENDPOINTS / NORTHSTAR-72B-FP8`), `<StatusBadge state="active" />`, copyable base URL (`https://api.zephyr.example.com/v1`), and right-aligned `Scale Replicas` + `Drain Node` controls.
- **Two-Column Telemetry Layout (8/4)**:
  - **Left (8 cols)**: Dual `<Sparkline>` panels (`Output Velocity tok/s` in `--chart-1` orange and `KV-Cache Residency %` in `--chart-2` violet) + dedicated node allocation sub-grid from `<GpuClusterMatrix />` + structured request log stream with `IBM Plex Mono` UTC timestamps (`16:04:12.084Z`).
  - **Right (4 cols)**: `.zp-panel.zp-crosshair` deployment specification ledger (`Silicon Tier: 8x Z900-141G`, `Tensor Parallel: TP=8`, `Max Batch: 256`, `Interconnect: 900 GB/s HBI`) + live latency histogram bars.

## 5. Settings & Persisted Workspace Preferences (`/console/settings`)
- **Segmented Settings Tabs**: `General`, `Inference Defaults`, `Quotas & Billing`, `Webhooks` (`.zp-tab` underline draw).
- **Observable Cross-Screen Propagation**:
  - **Theme Polarity (`Dark Blueprint` / `Light Drafting Sheet`)**: Toggles `data-theme` on root immediately and updates every shell, benchmark row, and SVG chart across all routes.
  - **Default Precision Filter (`FP8` / `BF16` / `FP4`)**: Persists to workspace state and pre-filters `<ThroughputBenchmarkTable />` and deployment forms.
  - **Benchmark Table Density (`Compact 36px` / `Standard 44px`)**: Propagates row padding across `/console/benchmarks` and `/console`.
  - **Latency Alert Threshold (`ms`)**: Updates the warning threshold badge and `<Sparkline>` alert annotation on `/console` and `/console/endpoints/[id]`.
- **Save Action**: Dirty-state footer bar with `Discard` and Signal Orange `SAVE CONFIGURATION` triggering an accessible `role="status"` toast (`"Settings propagated to 3 console views."`).

## 6. API Reference & CLI Documentation (`/docs`)
- **Three-Column Layout**: Left collapsible docs index (`Quickstart`, `Chat Completions`, `Streaming SSE`, `Batch Inference`, `Dedicated Clusters`, `Rate Limits`), center prose column (`max-w-[740px]`, `Inter` `15px` / `1.6` leading), and right sticky `IBM Plex Mono` code workbench.
- **Code Workbench**: Tabbed SDK selector (`CURL`, `CLI`, `PYTHON`, `TYPESCRIPT`) using `.zp-tab`, copy button with `1.8s` `"COPIED"` confirmation, and an interactive `"Send Live Probe"` runner displaying simulated `TTFT` and `tok/s` headers.

## 7. Transparent Token & Cluster Pricing (`/pricing`)
- **Billing Mode Switch**: Hairline segmented toggle (`SERVERLESS PER-TOKEN` / `DEDICATED RACKS`) with `IBM Plex Mono` uppercase labels.
- **3-Column Tier Grid**:
  - `Developer` (`$0 platform fee`, pay-per-token, shared Z800 pools)
  - `Scale Cluster` (featured `.zp-panel.zp-crosshair`, dedicated `8x Z900-141G` nodes, custom speculative decoding, `99.99%` SLA)
  - `Sovereign Bare-Metal` (private HBI mesh pods, custom checkpoints, dedicated TAM)
- **Model Price Ledger**: Directly embeds `<ThroughputBenchmarkTable />` sorted by `$/1M` input/output cost with zero hidden enterprise callouts.

## 8. Authentication & API Key Provisioning (`/auth`)
- **Centered Split Blueprint Card (`max-w-[440px]`)**: `.zp-panel.zp-crosshair` centered on `.zp-blueprint-grid`.
- **Controls**: Work email input (`dev@northstar.example.com`), password or passkey login, inline `var(--destructive)` field validation messages (`aria-invalid="true"`, `aria-describedby`), primary `.zp-btn-primary` (`CONTINUE TO CONSOLE`), and crisp multi-path SVG SSO provider buttons.
- **Post-Auth API Key Reveal**: One-time secret key strip (`zph_live_9f8a...`) with reveal/mask toggle and one-click clipboard copy.

## 9. Create / Edit Dedicated Deployment Form (`/console/endpoints/new`)
- **Two-Column Provisioner (7/5)**:
  - **Left Form**: Model checkpoint selector (`northstar-72b-instruct`, `kestrel-14b-code`, `arbor-405b-reason`), precision selector (`FP8` / `BF16` / `FP4`), silicon hardware tier (`Z800-80G`, `Z900-141G`, `X200-192G`), min/max replica bounds, and region selector.
  - **Right Live Cost & Throughput Estimator**: `.zp-panel.zp-crosshair` updating projected `tok/s`, `TTFT p50`, VRAM headroom `.zp-meter-fill`, and hourly rate in real time as inputs change.
- **Validation**: Inline field errors prevent invalid replica counts (`min > max`) with clear corrective hints and keyboard focus jump to the first invalid control.

## 10. Empty, Loading, Error & Toast States
- **Loading Skeleton**: Razor `2px` `.zp-skeleton` blocks matching exact cluster matrix dimensions and benchmark table row heights (zero layout shift when real data resolves).
- **Empty State**: `1px solid var(--border)` dashed or hairline frame on `var(--surface)`, `@phosphor-icons/react` `TerminalWindow` icon, concise explanation (`"No inference endpoints match 'fp4 + eu-central'."`), and a single primary `RESET FILTERS` button.
- **Error Banner**: `1px solid var(--destructive-border)` frame on `var(--destructive-wash)` with `Warning` icon, diagnostic trace ID (`req_01J9ZP8K`), and an immediate `RETRY PROBE` button.
- **Toast Notification**: Fixed bottom-right `2px` panel (`role="status"`, `aria-live="polite"`) with left `2px` accent bar (`--primary`, `--success`, or `--destructive`) and keyboard-accessible dismiss button.

## 11. Blueprint Footer
- **Structure**: Full-width `1px solid var(--border)` top seam on `var(--app-bg)`, 5-column link ledger (`Platform`, `Benchmarks`, `Documentation`, `Infrastructure`, `Legal`) with `IBM Plex Mono` `11px` uppercase column titles and `13px` `Inter` links.
- **Telemetry Status Strip**: Bottom bar displays synthetic operational SLA badge (`<StatusBadge state="active" label="ALL 4 REGIONS NOMINAL" />`), region latency summary (`US-W2 18ms · EU-C1 24ms`), copyright `© 2026 Zephyr Cloud (example.com)`, and theme switcher.

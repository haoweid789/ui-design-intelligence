# APP_PATTERNS.md — Modelhub — Open ML Registry Screen Blueprints (v2.2.0)

Every Modelhub application connects one cohesive open-weight ML workflow — exemplified by **Modelhub** (`registry.modelhub.example.com`) hosting open checkpoints such as `northstar/kestrel-7b-instruct`, `vesper/helios-14b-code`, and `arbor/cinder-embed-v2`. From landing discovery to catalog filtering, model card inspection, live inference testing, CLI pull workflows, settings that directly update runtime defaults, and compute tier selection, all 11 blueprints read semantic CSS variables from `tokens.css` so Light (`#ffffff`) and Dark (`#0c0e12`) modes invert seamlessly.

---

## 1. Landing Page (Open-Weight Hub Showcase)

- **Top Navigation (`64px` sticky)**: `bg-[var(--mh-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]` with the Modelhub mark left, inline search trigger pill (`Search models, datasets, or SHA...` + `⌘K`), 4 crisp navigation links (`Models`, `Datasets`, `Docs`, `Pricing`), and right action cluster (`Sign in` subtle link + `Pull CLI` / `Sign Up` jet-black pill CTA in `var(--primary)` / `var(--primary-foreground)`).
- **Hero Stage**: Compact `max-w-[1280px]` split featuring either a crisp paper-white headline with inline copyable CLI pill (`curl -fsSL https://registry.modelhub.example.com/install.sh | sh`) and primary black pill CTAs, or one inverted deep-night (`--mh-night` `#0b0f19`, `12px` radius) hero showcase card framing a live trending model preview on the right half.
- **Trending 3-Column Strip**: Three equal-width hairline cards (`Trending Models`, `Verified Datasets`, `Live Sandboxes`) each displaying 5 compact `IBM Plex Mono` rows (`60px` height, `8px` vertical gaps) with warm amber and blue taxonomy pills and a footer link (`Browse 48,200+ models →`).
- **Local Runner & Enterprise Band**: One dark `--mh-night` enterprise compute block highlighting private weight mirroring, air-gapped SHA attestation, and zero-egress runner clusters wrapped in `<ScrollReveal />`.

---

## 2. Registry AppShell & Collapsible Filter Rail (`RegistryHubShell.tsx`)

- **Top Registry Bar (`64px`)**: Mobile filter button (`lg:hidden`), Modelhub mark, primary hub tabs (`Models`, `Datasets`, `Runtimes`, `Docs`, `Pricing`) using `.mh-tab[data-active="true"]` (`2px` warm amber sliding underline), `⌘K` global search bar trigger (`shadow-[var(--mh-shadow-inset)]`), Light/Dark polarity switch (`Sun` / `Moon`), and jet-black `New Model` pill button.
- **Collapsible Filter Sidebar (`260px` on `lg+`, slide-over dialog on mobile with `Escape` close & focus restoration)**: Grounded on `var(--surface)` (`#f7f8fa` light / `#141820` dark) housing grouped bordered `28px` chips across **Tasks** (`Text Generation`, `Code`, `Embeddings`, `Vision-Language`), **Weight Formats** (`Safetensors`, `GGUF`, `FP8`, `INT4`), **Parameter Scale** (`< 4B`, `7B–14B`, `32B+`), and **Licenses** (`Apache-2.0`, `MIT`, `Open Weights`).
- **Skip Link & Landmark Contract**: `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to catalog</a>` precedes `<header>` and targets `<main id="main-content">` directly.

---

## 3. Model & Dataset List / Activity Catalog (`ModelCardTable.tsx`)

- **Dense Catalog Toolbar**: Inline monospace search input (`Filter by org/repo, SHA, or tag...`), compact task/format filter pills, sort selector (`Trending`, `Most Pulled`, `Recently Updated`, `Most Liked`), view toggle (`Compact Rows` / `Grid Cards`), and `tabular-nums` result tally (`Showing 6 of 48,240 checkpoints`).
- **Compact Repository Rows (`60px–72px`)**: Hairline-bordered `.mh-card` rows featuring `IBM Plex Mono` slug (`northstar/kestrel-7b-instruct`), `<StatusBadge />` verification & quantization pills (`Q4_K_M`, `Verified`), shortened checksum (`sha256:9f4a2e1`), download count (`1.42M`), interactive like button (`.mh-counter-tick`), and one-click `Copy pull` button announcing `"Copied modelhub pull command"` via `aria-live="polite"`.
- **Activity Stream Variant**: Chronological commit and checkpoint push log displaying `IBM Plex Mono` revision hashes, shard sizes (`4.68 GB`), and uploader handles (`northstar-release-bot`).

---

## 4. Model Detail & Live Inference Sandbox (`InferenceSandboxPanel.tsx`)

- **Full-Width `#f7f8fa` Repo Header (`--mh-header-sheen`)**: Breadcrumb (`northstar / kestrel-7b-instruct`), copyable slug + `sha256:9f4a2e1` chip, license badge (`Apache-2.0`), split Like counter button, and primary jet-black `Use this model` pill CTA. Sub-tab strip (`Model Card`, `Files & Shards`, `Evaluations`, `Inference`) uses `.mh-tab[data-active="true"]`.
- **7/5 Split Workspace**:
  - **Left (7 cols)**: Structured Model Card prose (`Inter`), architecture & context table (`7.2B params · 128k context · GQA-8`), 30-day pull velocity `<Sparkline />`, and verified benchmark table (`MMLU`, `GSM8K`, `HumanEval`).
  - **Right (5 cols)**: Live `<InferenceSandboxPanel />` with copyable local CLI pull pill (`modelhub run northstar/kestrel-7b-instruct:q4_k_m`), prompt composer, quantization/temperature sliders, streaming response output, real-time `tok/s` / `TTFT ms` / `VRAM GB` tabular readouts, and `CLI` / `cURL` / `JSON` code switcher.

---

## 5. Registry & Runner Settings (Affecting Target Screens)

- **Default Runtime & Catalog Preferences**:
  - **Default Quantization Tag**: Segmented selector (`Q4_K_M`, `Q8_0`, `FP8`, `BF16`) updating default CLI pull snippets inside `<ModelCardTable />` and `<InferenceSandboxPanel />`.
  - **Catalog Density**: `Compact Rows` vs. `Expanded Cards` synced to `<ModelCardTable />`.
  - **Show SHA-256 Digests**: Toggle controlling checksum chip visibility in catalog listings.
- **Appearance & Inference Controls**:
  - **Theme Polarity**: `Pure White (Light)` vs. `Deep Graphite (Dark)` toggling `data-theme` immediately across all routes.
  - **Local Runner Host**: Validated endpoint input (`http://127.0.0.1:11434` or `https://api.modelhub.example.com`) with connectivity test button.
- **Persistence Bar**: Unsaved changes enable `Reset Defaults` (secondary) and `Save Preferences` (jet-black primary pill), applying preferences across catalog and sandbox screens and announcing `"Registry preferences saved"` via `role="status"`.

---

## 6. Local CLI & REST API Documentation

- **3-Column Docs Shell**: Sticky left section tree (`Install CLI`, `Pull & Verify Weights`, `Inference HTTP API`, `Safetensors Sharding`, `Webhooks`), `max-w-[72ch]` readable documentation prose (`Inter`), and right on-this-page outline.
- **Endpoint & Command Cards**: Method pill (`POST` in `--success-wash`, `GET` in `--blue-wash`) + `IBM Plex Mono` path (`/v1/chat/completions`) against `https://api.modelhub.example.com/v1`, paired with tabbed `CLI`, `cURL`, and `JSON` blocks with working one-click `Copy`.
- **Parameter & Error Schema Tables**: Hairline-divided tables (`Field`, `Type`, `Default`, `Description`) in `IBM Plex Mono` with safe horizontal scrolling on mobile viewports.

---

## 7. Pricing & Compute Hardware Tiers

- **Billing Toggle**: Accessible `role="switch"` toggling `Monthly` / `Annual (Save 20%)` with tabular price transitions.
- **3-Column Tier Grid**:
  - **Community (Free)**: Unlimited public open-weight repos, `100 GB` LFS shard storage, local CLI runner, secondary outline CTA.
  - **Pro Registry (Recommended)**: Highlighted with `1px solid var(--accent-border)` and warm amber `Recommended` badge (`--accent-wash` / `--mh-amber-ink`), `2 TB` fast-mirror storage, dedicated inference endpoints, priority pull bandwidth, and jet-black primary pill CTA.
  - **Enterprise Hub**: Single inverted `--mh-night` (`#0b0f19`) column featuring private air-gapped mirrors, SAML SSO, SOC-2 audit streams, custom region pinning, and inverted light action pill.
- **Accelerator Hardware Table**: Dense monospace specification grid listing `VRAM`, `Interconnect`, `Batch Cap`, and `$/hr` (`tabular-nums`) for `24 GB Edge Node`, `48 GB Pro Node`, and `80 GB HBM3e Accelerator`.

---

## 8. Authentication (Sign In & CLI Access Token Flow)

- **Centered Auth Card**: `max-w-[420px]` `.mh-card` with `#f7f8fa` header bar, crisp `Inter` title (`Sign in to Modelhub`), email + password inputs (`rounded-[var(--radius)]`, `min-h-[44px]`), accessible `role="alert"` error slot, and full-width jet-black primary pill CTA.
- **CLI Device Login Card**: Separate section showing device verification code (`MH-7824-NORTHSTAR` in `IBM Plex Mono`) and scoped Personal Access Token creation (`read:weights`, `write:repos`, `run:inference`) with masked reveal and copy action.

---

## 9. Create / Edit Model Repository & Upload Weights Form

- **Structured Repo Composer**: Multi-step or sectioned `.mh-card` form:
  - **Owner & Slug**: Organization dropdown (`northstar`, `vesper`, `arbor`) + live-validated `IBM Plex Mono` slug preview (`northstar/kestrel-14b-base`).
  - **Taxonomy & License**: Task selector, primary weight format (`Safetensors`, `GGUF`), license picker (`Apache-2.0`, `MIT`), and gated-access toggle.
  - **Shard Manifest & Checksum**: Drag-and-drop weight shard queue displaying file name (`model-00001-of-00004.safetensors`), byte size (`tabular-nums`), and automatic SHA-256 verification status.
- **Validation & Submission**: Inline field errors linked via `aria-describedby` and a primary jet-black `Create Model Repo` pill button.

---

## 10. Empty, Loading & Error States

- **Loading Skeletons**: `.mh-skeleton` shimmer rows matching exact `64px` repository row height, `28px` filter chips, and inference output lines so cumulative layout shift remains `0`.
- **Empty Filter State**: Centered `.mh-card` with Phosphor `<Cube />` badge, concise headline (`No checkpoints match active filters`), summary of active tags, and a single `Clear All Filters` button.
- **Checksum / Endpoint Error Banner**: `role="alert"` inline alert styled with `--destructive-wash`, `--destructive-border`, and `--destructive` ink (`SHA-256 verification failed for shard 02 · Expected 9f4a2e1, received 4c1b802.`), paired with a functional `Retry Pull` action.

---

## 11. Global Footer

- **Registry Footer (`border-t border-[var(--border)] bg-[var(--surface)]`)**:
  - Left column: Modelhub wordmark, 1-line open-weights mission copy, live CDN mirror status pill (`All 14 weight mirrors online` in `--success-wash`), and Light/Dark theme switch.
  - 3 balanced link columns (`Registry`, `Developer CLI`, `Governance`) with `min-h-[36px]` hit targets.
  - Bottom utility row: MIT / copyright notice (`uikits.tech`), security & license policy links, and keyboard shortcuts trigger (`⌘K`).

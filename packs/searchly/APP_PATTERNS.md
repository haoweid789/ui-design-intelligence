# APP_PATTERNS.md — Searchly 11 Full-Stack Screen Blueprints (v2.2.0)

**Purpose:** Every hosted search platform spans marketing acquisition, interactive query sandboxes, relevance tuning, operational settings, API documentation, and billing. Use these **11 canonical Searchly blueprints**—all bound strictly to semantic CSS variables (`var(--...)`) so Dark Midnight-Navy and Light Cloud-White themes remain effortless and WCAG 2.2 AA compliant.

---

## 1. Landing Page (Alternating Midnight & Cloud-White Bands)

- **Top Utility + Main Navigation (`h-20`, `bg-[var(--background)]`, `border-b border-[var(--border)]`)**:
  - Left: Searchly bolt emblem (`bg-[var(--primary)]`) + bold `Space Grotesk` wordmark (`Searchly`).
  - Center: `Platform`, `Hybrid AI`, `Playground`, `Pricing`, `Docs` (`text-[15px] text-[var(--sr-ink-secondary)] hover:text-[var(--foreground)]`).
  - Right: `.sr-search-pill` trigger (`Search or Ask AI` + `⌘K`), `.sr-btn-outline` (`Book Demo`), and one single `.sr-btn-primary` (`Start Free Cluster`).
- **Hero Stage (`.sr-stage`, `py-20 lg:py-28`)**:
  - Left column: Cyan `.sr-mono` eyebrow (`SUB-10MS HYBRID SEARCH API`), `sr-display` `h1` (`clamp(40px, 5.2vw, 76px)`, `-0.04em` tracking), calm `Inter` lead copy (`max-w-[52ch]`), and button pair (`.sr-btn-primary` + `.sr-btn-outline`, `h-12 px-6`).
  - Right / below stage: Live `<InstantSearchPlayground />` wrapped in `.sr-panel-featured` so visitors type queries and watch sub-10ms `.sr-latency-snap` gauges react immediately.
- **Alternating Feature & Use-Case Accordion Band**:
  - Light contrast band (`[data-theme="light"]` or `bg-[var(--surface)]`) hosting interactive use-case accordion rows (`Agentic Discovery`, `Catalog Faceting`, `Doc Semantic Search`, `Geo-Radius Ranking`) where the active row highlights its heading in `var(--accent)` and reveals paired code/metrics.
- **Closing Orbit CTA Band**: Midnight stage with light-weight `Space Grotesk` `300` statement (`"Ship instant search before your users finish typing"`), paired with `.sr-btn-contrast` (`Request Evaluation`) and `.sr-btn-outline` (`Read API Docs`).

---

## 2. Workspace (Search Cloud Console Shell + Live Playground + `⌘K`)

- **Shell**: Mount `<SearchPlatformShell />` (`templates/SearchPlatformShell.tsx`) with mandatory skip link (`<a href="#main-content">`), sticky `64px` topbar housing the index selector (`northstar_catalog_prod`, `kestrel_docs_v4`, `vesper_help_center`), cluster `<StatusBadge status="live" latencyMs={4.2} />`, `.sr-search-pill` `⌘K` launcher, and single `.sr-btn-primary` (`Reindex Snapshot`).
- **Independently Scrollable Regions**: Left `244px` navigation rail (`bg-[var(--app-bg)]`) and `<main id="main-content">` scroll independently (`overflow-y-auto`); on `< 1024px`, the rail collapses horizontally into a `role="dialog"` mobile drawer that closes on `Escape` and restores focus to the hamburger button.
- **Primary Canvas**:
  - 4-up KPI telemetry row (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5`) rendered with `<LatencyGaugeCard />` (`Edge p95 4.1 ms`, `QPS 18,420`, `Zero-Hit Rate 0.42%`, `CTR Lift +14.8%`).
  - Interactive `<InstantSearchPlayground />` stacked above `<RelevanceRankingPanel />` so engineers test queries and adjust tie-breaking weights inside one unified workflow.
- **Global Overlay**: Mount `<CommandPalette />` triggered by `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` with nested `Escape` (first press clears query via `stopPropagation()`, second press closes and restores focus).

---

## 3. List & Activity View (Indices, Query Logs & Telemetry Feed)

- **Filter Toolbar (`rounded-t-[var(--radius)] border-b border-[var(--border)] bg-[var(--sr-panel-inset)] px-4 py-3`)**:
  - Mode/status category tabs (`All Indices`, `Hybrid AI`, `Reindexing`, `Zero-Hit Alerts`) using `rounded-[var(--radius-sm)] px-3 py-1.5 text-[12px] font-semibold`.
  - Inline `.sr-search-pill` filter input (`h-9`) + index sort dropdown (`Latency p95`, `QPS`, `Records`).
- **Tabular Activity List (`overflow-x-auto`)**:
  - Header row in uppercase `10px` `.sr-mono` on `var(--sr-surface-raised)`.
  - Rows (`border-b border-[var(--sr-border-subtle)] hover:bg-[var(--sr-surface-hover)]`) display: Index or query string (left), `<StatusBadge />` health pill, inline `<Sparkline series={2} height={26} />`, right-aligned `.sr-mono` latency (`3.9 ms`) and hit count, plus an inspect trigger button.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--sr-panel-inset)] px-4 py-2.5 sr-mono text-[11px]` with `.sr-btn-outline` `Previous` / `Next` controls.

---

## 4. Detail View (Query Trace & Hit Record Inspector)

- **Split Inspector or Slide-Over Drawer (`w-full max-w-xl border-l border-[var(--border)] bg-[var(--surface)]`)**:
  - Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`): Hit or trace title in `Space Grotesk` `600`, `<StatusBadge status="hybrid" latencyMs={3.4} />`, and close button (`aria-label="Close detail inspector"`).
  - **Score Breakdown Section**: Lists each ranking criterion (`Exact Phrase`, `Semantic Vector`, `Typo Tolerance`, `Freshness`) with `.sr-score-fill` horizontal progress bars and `.sr-mono` weights.
  - **Raw JSON Document Panel**: Recessed `bg-[var(--sr-code-bg)] text-[var(--sr-code-foreground)]` code well with `Copy JSON` button showing `Copied` confirmation in `var(--sr-emerald)` for `1.8s`.
  - **Sticky Action Footer**: Outlined `Pin Hit for Query` button + primary electric-blue `Open in Ranking Tuner` CTA.

---

## 5. Settings (Observable Impact on Target Screens)

- **2-Column Settings Console**: Left sticky section nav (`Cluster & Region`, `Retrieval Defaults`, `Latency SLA Budget`, `Appearance`, `Danger Zone`) + right stacked `.sr-panel` cards.
- **Observable Cross-Screen Wiring (Mandatory)**: Every saved setting MUST visibly update its target workspace screens:
  1. **Default Retrieval Mode (`Hybrid AI` | `Keyword` | `Vector`)**: Saving immediately updates the active tab, scoring formula, and simulated latency in `<InstantSearchPlayground />`.
  2. **Latency SLA Budget (`5 ms` | `10 ms` | `20 ms`)**: Saving recalculates the progress bar threshold and status tone across every `<LatencyGaugeCard />` on Overview and Analytics.
  3. **Edge Routing Region (`us-east-edge`, `eu-central-edge`, `ap-south-edge`)**: Saving updates the topbar and sidebar cluster readout in `<SearchPlatformShell />`.
  4. **Theme Polarity (`Dark Midnight` | `Light Cloud`)**: Toggling sets `document.documentElement.dataset.theme` (`"dark"` / `"light"`), verifying full semantic contrast across every screen.
- **Danger Zone Card**: Framed with `var(--sr-crimson-border)` and `var(--sr-crimson-wash)`, requiring typed confirmation (`DELETE northstar_catalog_prod`) before unlocking the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` purge trigger.

---

## 6. Documentation & API Reference (`/docs`)

- **3-Column Docs Shell**: Left collapsible guide tree (`Quickstart`, `REST Search API`, `Hybrid Vectors`, `Facet Syntax`, `Ranking Rules`), center prose column (`max-w-[72ch]` in `Inter` `15px–16px / 1.65`), and right sticky `On This Page` anchor rail + copyable `curl` / `TypeScript` / `Go` request snippets.
- **Endpoint Header Badges**: Pair HTTP method chips (`POST`, `GET`, `PUT`) in `.sr-mono` with endpoint paths (`/v1/indexes/{indexName}/query`) inside `bg-[var(--sr-panel-inset)] border border-[var(--border)] rounded-[var(--radius-sm)]`.
- **Interactive Embedded Tester**: Embed a compact `<InstantSearchPlayground />` directly inside the `/docs/query` guide so developers inspect live JSON responses without leaving the page.

---

## 7. Pricing & Usage Calculator (`/pricing`)

- **Midnight Pricing Stage (`.sr-stage`, `max-w-[1248px] mx-auto`)**:
  - 4-column tier grid (`Free Dev`, `Grow`, `Scale`, `Enterprise`) resting on `#131c3d` panels with `1px solid var(--border)` (`rounded-[var(--radius)]`).
  - **Recommended Featured Card**: Applies `.sr-panel-featured` (`border-[var(--sr-panel-border)]` + `var(--sr-featured-halo)`), `BEST VALUE` uppercase `.sr-mono` badge (`tracking-[0.12em]`), crisp `--sr-lime` highlight checklist items on dark navy (`14.26:1 AAA`), and a full-width `.sr-btn-primary` CTA; non-featured tiers use `.sr-btn-outline`.
- **Interactive Usage Calculator Panel**: Spans all 4 columns beneath the tier cards with `Search Requests / mo` and `Indexed Records` full-pill range sliders paired with compact `4px`-radius `.sr-mono` numeric amount inputs that recalculate estimated monthly spend live.
- **Detailed Feature Comparison Table**: Alternating light-surface comparison sheet (`rounded-[var(--radius)] border border-[var(--border)]`) with category filter tabs (`Search`, `Hybrid AI`, `Security & SLA`) and hairline row rules.

---

## 8. Authentication (`/login`, `/signup`, `/sso`)

- **Midnight Split Auth Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Atmospheric Column (`.sr-stage`)**: Searchly emblem, bold `Space Grotesk` headline (`"Deploy sub-10ms search to 18 edge regions"`), and two compact `.sr-panel` proof tiles (`4.1 ms global p95`, `99.999% uptime SLA`).
  - **Right Form Column**: Centered `max-w-[420px] w-full sr-panel p-7`:
    - Eyebrow (`<StatusBadge status="live" label="Searchly Cloud" />`)
    - Official multi-path `<svg>` SSO / Passkey buttons (`.sr-btn-outline w-full h-11`) — never single-letter text fallbacks.
    - Hairline `or continue with work email` separator.
    - Work email (`ops@example.com`) and password inputs (`rounded-[var(--radius-xs)] border border-[var(--input)] bg-[var(--sr-panel-inset)] h-11 px-3`), plus full-width `.sr-btn-primary h-11` submit trigger.

---

## 9. Create & Edit Forms (Index Setup, Synonyms & Scoped API Keys)

- **Two-Column Structured Form Grid (`grid-cols-1 md:grid-cols-2 gap-4`)**:
  - Field labels in `13px font-medium text-[var(--foreground)]` with `var(--sr-crimson)` required marker (`*`, paired with `aria-required="true"`).
  - Text, select, and numeric inputs use `rounded-[var(--radius-xs)] border border-[var(--input)] bg-[var(--sr-panel-inset)] h-11 px-3 text-[14px] text-[var(--foreground)] focus:border-[var(--accent)]`.
- **Inline Validation & Key Copy Feedback**:
  - Invalid fields switch to `border-[var(--sr-crimson-border)] bg-[var(--sr-crimson-wash)]` with an inline `role="alert"` `.sr-mono` helper (`Index names must match ^[a-z0-9_]+$`).
  - Newly generated scoped API keys render inside a masked copyable readout box (`sr_pub_9f82…a41c`) with one-click Copy confirmation and a warning notice that admin secrets are displayed once.

---

## 10. Empty, Loading, Error & Toast System

- **Loading Skeletons**: Preserve exact hit row and KPI card heights using `.sr-skeleton` blocks (`h-16` hit rows, `h-24` gauge cards) inside `.sr-panel`, automatically paused when scrolled offscreen (`[data-offscreen="true"]`).
- **Empty / Zero-Hit State**: Centered inside `.sr-panel` with a `44×44` icon well (`<MagnifyingGlass />`), explicit title (`No matching hits in northstar_catalog_prod`), 1-line guidance, and electric-blue `Reset query & facets` action.
- **Error Alert Banner (`role="alert"`)**: Styled with `var(--sr-crimson-wash)` and `var(--sr-crimson-border)`, `<WarningCircle weight="fill" />` in `var(--sr-crimson)`, concise `.sr-mono` diagnostic code (`ERR_CLUSTER_TIMEOUT`), and `.sr-btn-outline` `Retry query` control.
- **Toast Stack**: Fixed bottom-right (`fixed bottom-5 right-5 z-50 max-w-sm w-full`), `role="status"` + `aria-live="polite"`, `.sr-stage-fade` entrance, semantic Phosphor icon (`CheckCircle` / `Warning` / `XCircle`), `3.2s` auto-dismiss paused on hover/focus, and accessible `×` dismiss button.

---

## 11. Platform Footer (Midnight-Navy Anchor Band)

- **Structure (`border-t border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)]`)**:
  - 5-column responsive grid (`grid-cols-2 md:grid-cols-5 gap-8 py-14`): Brand + live cluster status badge (`<StatusBadge status="live" label="All 18 edge regions operational" latencyMs={4.1} />`) in column 1; `Platform`, `Developers`, `Solutions`, and `Company` link groups in columns 2–5 (`text-[13px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]`).
  - Bottom hairline rule (`border-t border-[var(--border)] pt-6`) pairing copyright (`© 2026 Searchly Cloud · example.com`), legal links (`Privacy`, `Security`, `SLA`, `Status`), and quick theme switcher (`Dark` / `Light`).

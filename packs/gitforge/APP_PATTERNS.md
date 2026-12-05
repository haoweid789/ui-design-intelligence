# APP_PATTERNS.md — Gitforge Full-Stack Code Platform Blueprints (v2.2.0)

**Purpose:** Production code hosting and DevSecOps platforms unify marketing clarity with high-density daily engineering tools. Implement these **11 Gitforge screen blueprints** using 100% semantic CSS variables (`var(--...)`) so Light (`#ffffff` / `#f6f8fa`) and Dark (`#0d1117` / `#161b22` + `#000000` showcase bands) stay in strict parity.

---

## 1. Platform Landing Page (`/`)

- **Framed Hairline Architecture**: Enclose bands inside `mx-auto max-w-[1200px] gf-grid-frame` separated by full-width `1px solid var(--border)` rules.
- **Hero Band**:
  - Mono eyebrow (`CODE HOSTING · DEVSECOPS`) with crisp emerald status dot (`bg-[var(--highlight)]`).
  - Calm weight-500 `Inter` `<h1>` (`clamp(36px, 4.8vw, 56px)`, `-0.025em` tracking) paired with a 1-line engineering value proposition in `var(--muted-foreground)`.
  - One primary engineering-blue CTA (`.gf-btn-primary`, `Start free workspace`) paired with one secondary hairline CTA (`.gf-btn-secondary`, `Inspect live diff`).
  - Opposite the hero copy (right column on desktop, full width on narrow/drawer viewports), mount a **DOM-first Branch & Merge-Gate Pipeline Card** (NEVER a dashed `<svg>` branch-dot rail or `<svg><rect><text>` diagram):
    - Crisp commit/ref header strip (`main ← feat/zero-downtime-migrations` · `3c8b10d` · `SLSA-L3 Signed` · `1 gate blocking`).
    - Interactive horizontal HTML `<button>` pipeline gate cards (`01 SAST · 18s · Pass`, `02 Race Suite · 1m 14s · Pass`, `03 Dry-Run · 29s · Lock err`, `04 Merge Gate · Blocked`) with `>= 11px` mono IDs/durations, `>= 12.5px` semibold titles, semantic status LEDs, proportional duration micro-bars, upstream/downstream relation highlighting, and directional connectors placed strictly in dedicated CSS flex/grid gutters.
    - Flush hairline runner-log / check detail bar directly inside the card showing command, exit status, and quick navigation links (`Inspect pipelines`, `Review PR #418`).
  - Below the hero split, mount an interactive `.gf-graph-paper` showcase tray hosting a live `<PullRequestDiffCard />` and `<PipelineChecksPanel />`—never a static screenshot box.
- **Pure-Black Enterprise Contrast Band**: Flip a full-bleed security & runner scale section onto `bg-[var(--gf-void)] text-[var(--gf-void-ink)]` with `border-y border-[var(--gf-void-border)]`, featuring 3 tabular engineering stats (`99.99%` runner availability, `18s` median SAST scan, `0` unverified artifacts) and an emerald `.gf-btn-merge` CTA.
- **Velocity Strip**: 4-up hairline grid of `<VelocityMetricCard />` + `<Sparkline />` tiles wrapped in `<ScrollReveal />`.

---

## 2. Repository Workspace & AppShell (`/repos/[org]/[repo]`)

Use drop-in `templates/CodeHostShell.tsx`:
- **Skip Link (First Focusable Element)**: `sr-only focus:not-sr-only` anchor targeting `#main-content`.
- **Sticky Global Topbar (`h-14`)**: `bg-[var(--gf-topbar-bg)] border-b border-[var(--border)] backdrop-blur-xs` housing:
  - Organization / repository breadcrumb (`northstar / kestrel-engine`) + visibility pill (`Public` / `Private`).
  - Interactive `⌘K` search button (`Search files, PRs, SHAs...` + `<kbd>/</kbd>` / `<kbd>⌘K</kbd>`).
  - Theme polarity toggle (`Light` / `Dark`) and primary engineering-blue action (`New PR`).
- **Repository Tab Rail (`.gf-tab`)**: Horizontal `role="tablist"` strip (`Code`, `Pull Requests 12`, `Pipelines`, `Security 0`, `Settings`) with `gfBranchPillSnap` active `2px` underline (`var(--primary)`).
- **Collapsible File & Branch Rail (`w-[248px]`)**:
  - Defaults open on desktop (`lg:flex`), collapses cleanly into a slide-over `role="dialog"` drawer on mobile with `Escape` dismissal and focus restoration.
  - Houses branch selector pill (`main`, `feat/zero-downtime-migrations`, `release/v2.4`), file tree with `@phosphor-icons/react` `Folder`/`FileCode` icons, and recent commit SHA readout.

---

## 3. List & Activity Feed — Pull Requests & Commits (`/pulls`, `/commits`)

- **Filter Toolbar**: `bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3`:
  - State filter pills (`Open 12`, `Merged 184`, `Draft 3`, `Closed 9`) + author/label filter dropdowns.
  - Monospace search input (`is:pr is:open check:passed`) with instant client filtering.
- **Dense Hairline List Rows**:
  - `divide-y divide-[var(--border)] bg-[var(--card)]` — zero vertical card gaps so the list reads as an authoritative ledger.
  - Each row pairs a semantic `@phosphor-icons/react` icon (`GitPullRequest` emerald, `GitMerge` purple, `GitDiff` muted), bold PR title, `<StatusBadge />` check pill, branch pill (`feat/rate-limiter → main`), right-aligned `.gf-mono` diff delta (`+184 / -42`), and relative timestamp.
- **Pagination Bar**: Hairline footer showing `Showing 1–25 of 184 pull requests` in `.gf-mono` with `Previous` / `Next` `.gf-btn-secondary` buttons.

---

## 4. Detail View — Pull Request Diff & Pipeline Checks (`/pulls/[id]`)

Combine `templates/PullRequestDiffCard.tsx` and `templates/PipelineChecksPanel.tsx`:
- **PR Header**: Title + `#418` in `.gf-mono`, `<StatusBadge tone="open" label="Open" />`, author metadata (`lena-hart wants to merge 4 commits into main from feat/zero-downtime-migrations`), and commit SHA pill with 1-click copy.
- **File Diff Stream (`PullRequestDiffCard.tsx`)**:
  - Sticky `#f6f8fa` / `#161b22` file header with file path (`migrations/0042_ledger_lock.sql`), `+14 / -4` badge, `Unified` / `Split` toggle, collapsible chevron, and `Copy path` trigger (`aria-live="polite"`).
  - Line-numbered hunks with `--gf-diff-hunk-bg`, `--gf-diff-add-bg` + `--gf-diff-add-bar`, and `--gf-diff-del-bg` + `--gf-diff-del-bar`. Clicking any gutter `+` button opens an inline `.gf-panel-fade` review comment composer.
- **Merge Gate & Checks (`PipelineChecksPanel.tsx`)**:
  - Crisp commit/ref header strip (`main ← feat/zero-downtime-migrations` · `3c8b10d` · `SLSA-L3 Signed` · blocking gate status) with animated `.gf-merge-bar` and live `Re-run failed` / `Squash and merge` controls.
  - Interactive horizontal **DOM-first pipeline gate cards** (`01 SAST`, `02 Race Suite`, `03 Dry-Run`, `04 Merge Gate`) rendered as real HTML `<button>` cards with proportional duration bars, dedicated connector gutters (never tiny SVG branch dots), upstream/downstream relation highlighting, and a flush hairline runner-log inspection bar directly below the rail.
  - Filterable job list (`SAST Policy`, `Unit & Race Suite`, `Migration Dry-Run`, `SBOM Attestation`, `OCI Image Scan`) synced to gate selection with expandable console logs and protected-branch merge gating.

---

## 5. Repository & Security Settings Affecting Target Screens (`/settings`)

Settings changes MUST produce observable state updates across the repository workspace and PR detail view:
- **2-Column Settings Shell**: Left sticky rail (`General`, `Branch Protection`, `Pipeline Runners`, `Webhooks & Keys`, `Danger Zone`) beside stacked `.gf-card` panels.
- **Observable Cross-Screen Controls**:
  - **Require Signed Commits & Passing SAST (`role="switch"`)**: Enabling immediately switches `PipelineChecksPanel` required gates and displays a `Verified` badge requirement on PR merge bars.
  - **Default Diff Mode (`Unified` / `Split`)**: Persists preferred initial layout for `PullRequestDiffCard`.
  - **Default Theme Polarity (`Light` / `Dark` / `System`)**: Toggles `[data-theme]` across all surfaces immediately.
  - **Runner Concurrency Limit & Timeout**: Updates live runner quota indicators in workspace headers and pipeline metadata.
- **Danger Zone Card**: `rounded-[var(--radius)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-5` requiring exact repository slug entry (`northstar/kestrel-engine`) before enabling `Archive repository` or `Delete repository`.

---

## 6. Developer Docs, CLI & Webhook Reference (`/docs`)

- **3-Column Reading Grid**: Left collapsible section nav (`220px`), centered `68ch` prose + tabbed CLI/YAML cards, and right sticky `On this page` outline (`200px`).
- **Command & Workflow Panels**: Set `gitforge` CLI snippets (`gitforge pr checkout 418`, `gitforge run watch --job sast`), YAML pipeline configs, and webhook payload examples in `bg-[var(--gf-void-surface)] text-[var(--gf-void-ink)] border border-[var(--gf-void-border)] rounded-[var(--radius)]` with 1-click copy and `aria-live="polite"` confirmation.
- **API Endpoint Tables**: Hairline parameter tables with `.gf-mono` field names, types, `Required` badges, and concrete `api.example.com` examples.

---

## 7. Pricing & Runner Compute Matrix (`/pricing`)

- **3-Column Hairline Tier Grid**: `Open` (`$0 / seat`), `Team` (`$12 / seat / mo`, marked with a crisp `2px` top `var(--primary)` accent rule and `RECOMMENDED` mono strip), and `Enterprise` (`Custom`, hosted or self-managed dedicated runners).
- **Compute Minutes Estimator**: Tabular breakdown of included Linux/ARM runner minutes (`2,000` / `25,000` / `Unlimited`), artifact retention, SAST policy packs, and audit log streaming.
- **Feature Comparison Matrix**: Collapsible category groups (`Code Review`, `Pipelines & Runners`, `Supply-Chain Security`, `Governance`) using `1px solid var(--border)` rules and `@phosphor-icons/react` `CheckCircle` / `Minus` icons.

---

## 8. Authentication & SSO Screens (`/login`, `/signup`, `/sso`)

- **Split 2-Column Layout (`min-h-screen grid-cols-1 lg:grid-cols-2`)**:
  - **Left Graph-Paper Telemetry Panel**: Pure-black `var(--gf-void)` backdrop with faint dark grid lines, `GitBranch` brand mark, weight-500 engineering headline, and one crisp signed-commit proof card (`SHA-256 verified · FIPS-ready runners`).
  - **Right Auth Card**: Centered `max-w-sm w-full gf-card p-7` with Passkey / SAML SSO button (`.gf-btn-secondary` + `@phosphor-icons/react` `Key` / `ShieldCheck`), hairline `or` rule, work email (`ops@example.com`) + password inputs with explicit `<label htmlFor>`, and single `.gf-btn-primary` submit CTA.

---

## 9. Create & Edit Forms — New Pull Request / Branch Protection Rule (`/pulls/new`)

- **Branch Comparison Header**: Inline base/compare branch selectors (`base: main` ← `compare: feat/zero-downtime-migrations`) showing immediate `Able to merge` emerald confirmation (`CheckCircle`) or `Merge conflicts detected` crimson alert.
- **Title, Markdown Description & Reviewer Selectors**:
  - Inputs use `rounded-[var(--radius)] border border-[var(--input)] bg-[var(--card)] px-3 py-2 text-sm focus:border-[var(--ring)] focus:shadow-[var(--gf-focus-glow)]`.
  - Write / Preview tab switcher (`.gf-tab`) for PR description with keyboard shortcuts (`⌘Enter` submit).
  - Right metadata rail (`260px`) for Reviewers, Labels, Milestone, and Linked Issues.
- **Validation**: Bind `aria-invalid="true"` and `aria-describedby` to inline `text-[var(--destructive)]` messages (e.g., `"Branch pattern cannot be empty — enter a ref glob such as release/*."`).

---

## 10. Empty, Loading & Error States

- **Loading Skeletons**: Mirror exact repository rows, diff hunks, and pipeline check bars using `.gf-skeleton` (`bg-[var(--muted)]` with offscreen-paused `gfPulseCheck`) inside `.gf-card` shells—never floating spinners alone.
- **Empty State**: `rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-10 text-center flex flex-col items-center`:
  - `@phosphor-icons/react` `GitPullRequest` inside `h-11 w-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--primary)]`.
  - Clear heading (`No open pull requests match this filter`) + concise next step + `.gf-btn-primary` (`Reset filters` or `Open pull request`).
- **Error Banner**: `role="alert"` container styled in `rounded-[var(--radius)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-3` with `WarningCircle` icon, exact diagnostic code (`ERR_RUNNER_TIMEOUT`), and `.gf-btn-secondary` `Retry` trigger.

---

## 11. Platform Footer

- **2px Emerald Top Rule**: Opens with `border-t-2 border-[var(--highlight)] bg-[var(--surface)]` on Light pages (`bg-[var(--gf-void-surface)]` on Dark pages).
- **Structured Grid**: Release-notes newsletter input (`ops@example.com` + `.gf-btn-primary` `Subscribe`) left, four concise engineering link columns (`Platform`, `Security`, `Developers`, `Company`) right, and a bottom `.gf-mono` legal/status bar featuring live system status (`● All runners operational`, `text-[var(--success)]`) and theme/region switcher.

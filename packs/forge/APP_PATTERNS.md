# APP_PATTERNS.md — Forge — AI Code IDE Screen Blueprints (v2.2.0)

Every Forge application follows one unified engineering workflow—from discovering the editor on the landing page to navigating a repository in the workbench, reviewing AI patch diff queues, executing block terminal commands, inspecting pull-request telemetry, adjusting editor preferences, and integrating the Forge CLI & SDK. All 11 blueprints below read semantic CSS variables from `tokens.css` so Dark (`#111113`) and Light (`#f7f7f5`) polarities switch seamlessly.

---

## 1. Landing Page (Developer IDE Showcase)

- **Top Navigation (`60px` sticky)**: `bg-[var(--fg-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]` with the Forge mark left, 4 clean links (`Workbench`, `Patch Queue`, `Docs`, `Pricing`), and right action cluster (`Sign in` ghost button + `Download IDE` warm amber primary CTA in `var(--primary)` with `var(--primary-foreground)` ink).
- **Hero Stage**: Centered `max-w-[1240px]` band resting on `--background` with subtle `--fg-stage-sheen` top radiance. Calm editorial `Inter` H1 (`36px → 64px`, weight `400`–`500`, `-0.03em`), concise 2-line subhead (`max-w-[58ch]`), dual CTAs (`Open Workbench` + `Inspect Patch CLI`), and a live multi-pane interactive IDE frame displaying `<PatchDiffViewer />` alongside `<BlockTerminalPanel />`.
- **Agent Stage Strip**: 3-column bento row wrapped in `<ScrollReveal />` detailing `Context Indexing`, `Interactive Patch Hunks`, and `Block Command Terminal`, using `StatusBadge` pills (`Scanning`, `Patching`, `Verified`).
- **Telemetry Proof Bar**: 3 `<WorkbenchMetricCard />` tiles displaying median patch latency (`184 ms`), test-verified acceptance (`94.2%`), and local symbol index speed (`1.4M LOC/s`) in `JetBrains Mono` (`tabular-nums`).

---

## 2. AppShell & Multi-Pane IDE Workbench (`IdeWorkbenchShell.tsx`)

- **4-Zone Workbench Architecture**:
  1. **Top Title & Command Bar (`44px`)**: Mobile explorer button (`lg:hidden`), repository name (`northstar-engine`), active Git branch pill (`feat/diff-queue` tinted in `--highlight-wash` with `--highlight` sky ink), centered `⌘K` search bar trigger (`Search files, patches, or commands...`), and Dark/Light polarity toggle (`Moon` / `Sun`).
  2. **Collapsible File Explorer (`232px` on `lg+`, slide-over dialog on mobile with focus restoration and `Escape` close)**: Recessed `--fg-gutter` ground (`#141417` dark / `#f1f1ed` light) listing repository folders, modified file badges (`M`, `A`, `D`), and pending patch hunk counters (`tabular-nums`).
  3. **Gliding Editor Tab Strip + Split Viewport**: Open file tabs using `.fg-tab[data-active="true"]` (`2px` amber gliding underline) above the primary editor or `<PatchDiffViewer />` viewport (`var(--surface)`).
  4. **Docked Block Terminal & Status Footer**: Resizable or tabbed bottom `<BlockTerminalPanel />` paired with a `28px` status strip showing agent readiness, UTF-8 encoding, TypeScript worker status, and line/column readout (`Ln 48, Col 19`).

---

## 3. List / Patch Queue & Search/Filter View

- **Toolbar**: Monospace filter input (`rounded-[var(--radius-btn)]`, filters across file path, hunk summary, author/agent run, and status) + horizontal filter tabs (`All Patches`, `Pending Review`, `Accepted`, `Rejected`, `CI Failing`) + tabular pending count (`3 hunks awaiting review`).
- **Patch Queue Rows**: Clean `1px solid var(--border)` list items showing file path (`src/runtime/scheduler.ts`), agent stage `<StatusBadge />`, line delta (`+28` in `--fg-diff-add-ink` / `-9` in `--fg-diff-remove-ink`), test status, and quick `Inspect Diff` button.
- **Keyboard Flow**: `J` / `K` or `ArrowUp` / `ArrowDown` moves row focus, `Enter` opens the patch inside `<PatchDiffViewer />`, and `Escape` clears the active search filter before closing overlays.

---

## 4. Patch & Run Detail View (`PatchDiffViewer.tsx` + `BlockTerminalPanel.tsx`)

- **Header Summary Strip**: Run identifier (`RUN-842`), prompt summary, Git commit base SHA (`a9f4c12`), status badge (`Patching` / `Verified`), and primary `Apply Accepted Hunks` amber CTA.
- **Interactive Multi-Hunk Diff Pane**: Full `<PatchDiffViewer />` displaying dual line-number gutters (`old` / `new`), `+` / `-` signifiers, `--diff-add-wash` / `--diff-remove-wash` fills, per-hunk `Accept` / `Reject` buttons, and `Show Context` toggle.
- **Linked Verification Terminal**: Below or beside the diff sits `<BlockTerminalPanel />` displaying the automated `npm test` and `tsc --noEmit` command blocks triggered for that exact patch, with exit codes, durations, copy, and one-click `Rerun Verification`.

---

## 5. Workbench Settings (Affecting Target Screens)

- **Editor & Diff Preferences**:
  - **Diff Density**: `Compact` / `Comfortable` radio segmented toggle that updates row line-height inside `<PatchDiffViewer />`.
  - **Show Unchanged Context Lines**: Toggle switch syncing directly to `<PatchDiffViewer />` default context visibility.
  - **Terminal Auto-Scroll & Timestamps**: Switch controlling duration badges and block ordering in `<BlockTerminalPanel />`.
- **Theme & Accessibility Controls**:
  - **Polarity Switcher**: `Warm Obsidian (Dark)` vs. `Warm Code Paper (Light)` updating `data-theme` live across all screens.
  - **Font Size Stepper**: `12px` / `13px` / `14px` code font scale (`tabular-nums`).
- **Persistence Bar**: Unsaved changes activate a bottom bar (`Reset Defaults` secondary button + `Save Workbench Config` warm amber primary CTA) writing settings and announcing `"Workbench preferences applied"` via a non-blocking `role="status"` toast.

---

## 6. CLI & Agent SDK Documentation

- **3-Column Docs Layout**: Sticky left guide tree (`Quickstart`, `Patch Queue API`, `Block Terminal Hooks`, `Custom Tools`), centered reading column (`max-w-[72ch]`), and right on-this-page outline.
- **Endpoint & Command Cards**: Method pill (`POST` in `--success-wash`, `GET` in `--highlight-wash`) + mono route (`/v1/patches/apply`) against `https://api.forge.example.com/v1` paired with tabbed command blocks (`CLI`, `TypeScript`, `Go`) featuring working `Copy` confirmation.
- **Schema Table**: Hairline-divided parameter table (`Parameter`, `Type` in `JetBrains Mono`, `Required`, `Default`) with horizontal mobile scroll protection.

---

## 7. Pricing & Team Compute Tiers

- **Billing Toggle**: Accessible `role="switch"` toggling `Monthly` / `Annual (Save 20%)` and recalculating tabular seat prices cleanly.
- **3-Column Plan Grid (`8px` radius)**:
  - **Core (Free)**: Local IDE, block terminal, unlimited manual diffs, standard syntax index, secondary button (`var(--secondary)`).
  - **Pro Engineer (Recommended)**: Highlighted with `1px solid var(--accent-border)` and subtle `--fg-stage-sheen`, `Recommended` amber badge, autonomous multi-file patch queues, background test verification, and primary amber button (`var(--primary)` / `var(--primary-foreground)`).
  - **Enterprise**: Self-hosted indexers, SAML SSO, audit logs, custom model routing, and secondary outline CTA.
- **Usage Comparison Table**: Grouped feature rows (`Editor & Diff`, `Block Terminal`, `Security & Compliance`) with Phosphor `<Check />` markers.

---

## 8. Authentication (Sign In / Authorize CLI)

- **Centered Workbench Auth Card**: `max-w-[420px]` `.fg-pane` centered over `--fg-stage-sheen` with the Forge mark, calm headline (`Sign in to Forge`), work email + password fields (`rounded-[var(--radius-btn)]`, `min-h-[44px]`), accessible validation alert (`role="alert"`), and full-width amber primary CTA.
- **CLI Device Flow & Passkey Section**: Dedicated device-code confirmation block (`FG-4920-KESTREL` in `JetBrains Mono`) and crisp monochrome SVG SSO triggers—never single-letter text fallbacks.

---

## 9. Create / Configure Agent Task Form

- **Structured Task Composer**: Multi-section `.fg-pane` form for launching a scoped repository patch task:
  - Task title, target branch selector (`feat/cache-invalidation`), and file-scope glob tags (`src/runtime/**/*.ts`).
  - Prompt specification textarea (`font-mono text-[13px]`) with model preset selector (`Fast Patch`, `Deep Architect`, `Test-First`).
  - Verification command checklist (`Run tsc --noEmit`, `Run unit tests`, `Block apply on lint error`).
- **Validation & Submission**: Inline field errors linked with `aria-describedby`, primary amber `Queue Patch Run` button transitioning into live streaming terminal output on submission.

---

## 10. Empty, Loading & Error States

- **Loading Skeletons**: `.fg-skeleton` horizontal bars matching exact `24px` diff row heights, `40px` file tree rows, and terminal block headers so layout shift stays `0` (`CLS = 0`).
- **Empty State**: Centered `.fg-pane` with Phosphor `<Code />` icon badge, calm headline (`No pending patch hunks`), concise helper line (`All agent edits in northstar-engine are reviewed and applied.`), and a single `Launch Agent Task` amber button.
- **Error Banner**: `role="alert"` inline alert styled with `--destructive-wash`, `--destructive-border`, and `--destructive` text (`Language server disconnected on port 4912`), paired with a functional `Restart Worker` button.

---

## 11. Global Footer

- **Workbench & Marketing Footer (`border-t border-[var(--border)] bg-[var(--app-bg)]`)**:
  - Left column: Forge wordmark, 1-line developer mission statement, and live build-cluster status badge (`All index nodes operational` in `--success-wash`).
  - 3 balanced link columns (`Product`, `Documentation`, `Company`) with comfortable `min-h-[36px]` hit targets.
  - Bottom utility row: MIT / copyright notice, privacy & security links, keyboard shortcuts modal trigger (`?`), and Light/Dark theme switch.

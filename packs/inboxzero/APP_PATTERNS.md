# APP_PATTERNS.md — Inboxzero Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every screen in a velocity communications product—marketing landing, three-pane split inbox workspace, rapid triage list, conversation detail & async clip split, settings that mutate live workspace screens, keyboard & webhook docs, pricing, auth, compose/rule forms, system feedback states, and footer—MUST share one unified workflow (`Northstar Labs` engineering & operations inbox) built 100% on semantic CSS variables (`var(--background)`..`var(--chart-5)` and `--iz-*`).

---

## 1. Landing Screen (Hero + Split Preview + Velocity Proof)

- **Canvas & Crown Glow**: Full-bleed `bg-[var(--background)] text-[var(--foreground)]` with `.iz-crown-stage` (`.iz-crown-breathe` ambient wash paused offscreen via `[data-offscreen="true"]`).
- **Top Navigation Bar (`h-16`)**: Sticky `border-b border-[var(--border)] bg-[var(--iz-topbar-bg)] backdrop-blur-md`, geometric `Lightning` emblem inside `var(--accent)` `28×28` rounded badge, 4 clean links (`Product`, `Shortcuts`, `Pricing`, `Docs`), subtle `Sign in` link, and one solid `var(--accent)` CTA (`Start velocity trial`).
- **Hero Stage**: Centered `max-w-[960px]` display block using `Inter` `540` weight (`clamp(36px, 5vw, 64px)`, `-0.025em` tracking, `1.0` leading), concise 2-line subtitle (`text-[var(--iz-ink-secondary)]`), single primary `var(--accent)` button paired with a secondary `border-[var(--border)] bg-[var(--secondary)]` button featuring a `<kbd>⌘K</kbd>` demo trigger.
- **Interactive Product Stage**: Directly below the hero copy (above-the-fold, zero blocking reveal gate), mount a live mini `<TriageMessageList />` next to `<AsyncClipRecorderCard />` inside an `.iz-panel rounded-[12px]` frame so visitors can immediately tap `J`, `K`, `E`, `H`, and play an async video-thread clip.
- **Velocity Feature Strip & Closing Band**: Below-the-fold bands wrapped in `<ScrollReveal />` (`50ms` sibling stagger) showcasing Split Inboxes, Sub-50ms Command Bar, Async Video Clips, and a closing deep-plum CTA band (`bg-[var(--surface)] border border-[var(--border)]`).

---

## 2. Workspace Screen (`templates/VelocityInboxShell.tsx`)

- **Outer Frame**: `min-h-screen flex bg-[var(--background)] text-[var(--foreground)] font-sans`.
- **Skip Link (First Focusable Node)**: `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]">Skip to content</a>`.
- **Collapsible Left Rail (`w-[240px] shrink-0`)**:
  - Desktop: `hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3` (with horizontal collapse button preserving the active conversation).
  - Mobile Drawer (`< 1024px`): `role="dialog" aria-modal="true" aria-label="Workspace navigation"` over `bg-black/60` scrim; closes on `Escape` or backdrop click and restores focus to the mobile menu button.
  - Sections: Split Inbox queues (`Priority`, `Team Channels`, `Async Clips`, `Snoozed`, `Done`) + Channels (`#release-ops`, `#design-review`, `#incident-desk`) + `Settings` & `Shortcuts Docs`.
  - Active item sets `aria-current="page"`, `bg-[var(--muted)] text-[var(--foreground)] font-medium`, and right-aligned `font-mono text-[11px] tabular-nums` unread counts.
- **Context Topbar (`h-12`)**: Sticky `border-b border-[var(--border)] bg-[var(--surface)] px-4 flex items-center justify-between gap-3`, displaying split tabs (`role="tablist"`), global `⌘K` search trigger button, and the **single** `var(--accent)` primary CTA (`Compose` + `<kbd>C</kbd>`).
- **Global Command Bar (`templates/CommandPalette.tsx`)**: Bound to `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"`; supports `ArrowUp`/`ArrowDown`/`Enter`/`Escape` with focus restoration.

---

## 3. List & Activity Screen (`templates/TriageMessageList.tsx`)

- **Top Velocity Metric Bar**: 4-column `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4` of `.iz-panel` KPI cards (`Median Reply 14m`, `Triaged Today 86`, `Clips Watched 19`, `Inbox Count 4`) each pairing `font-mono tabular-nums` numerals with `<Sparkline />`.
- **Filter & Bulk Triage Bar**: Split filter pills (`All`, `Unread`, `Has Clip`, `Urgent`), inline filter input, and keyboard cheat hint (`J/K move · E done · H snooze · R reply`).
- **Triage Row (`44px` rhythm)**:
  - Focused J/K row renders `bg-[var(--muted)]` with a crisp `2px` left `var(--iz-violet)` bar and reveals `.iz-kbd-fade` action chips (`E` Done, `H` Snooze, `R` Reply).
  - Unread messages show a `7px` cobalt dot (`bg-[var(--highlight)]`) and `font-semibold` sender; read messages dim to `text-[var(--muted-foreground)]`.
  - Messages containing async video notes display a compact cobalt-tinted clip pill (`VideoCamera` + `font-mono tabular-nums` duration `01:42`).
  - Archiving (`E`) or snoozing (`H`) plays `.iz-triage-snap`, automatically advances focus to the next row (when `autoAdvance` setting is enabled), and pushes a `role="status"` undo toast.

---

## 4. Conversation Detail & Async Clip Split Screen

- **Split Architecture**: Desktop `grid lg:grid-cols-[minmax(360px,44%)_1fr]`; mobile switches smoothly into full-pane detail with a keyboard-accessible `Back to Inbox` (`Esc`) button.
- **Pane Entrance**: Keyed container applies `.iz-pane-slide` (`220ms` `izThreadPaneSlide`) when changing selected conversation ID.
- **Header Strip**: Subject in `18px` `font-[540]`, `<StatusBadge />`, participant chips (`Maya Lin`, `Devon Park`, `Sora Takahashi`), and quick actions (`Archive E`, `Snooze H`, `Copy link`).
- **Message & Async Clip Timeline**:
  - Chronological message cards (`bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-4`) with crisp `14px`/`1.55` prose (`text-[var(--iz-ink-secondary)]`).
  - Embedded `<AsyncClipRecorderCard />` renders video-thread walkthroughs with live `.iz-clip-wave` audio bars, chapter jumps (`00:00 Context`, `00:44 Diff`, `01:32 Rollout`), and `Copy clip link`.
- **Pinned Quick-Reply Composer**: Pressing `R` focuses the bottom reply `<textarea>` (`border-[var(--input)] bg-[var(--secondary)] rounded-[var(--radius)]`) with `Attach clip` (`⇧⌘R`) and `Send reply` (`⌘↵`).

---

## 5. Settings Screen (Live Target-Screen Mutation)

- **Two-Column Layout**: Left sub-nav (`w-48 shrink-0`) with `Inbox & Splits`, `Keyboard Shortcuts`, `Async Clips`, `Appearance`, `Notifications`, and `Security & Danger Zone`; right stack of `.iz-panel rounded-[var(--radius)] p-6` forms.
- **Observable Cross-Screen Wiring (Mandatory)**: Saving settings MUST visibly update active target screens in the application state:
  - **Theme Polarity (`Dark` / `Light`)**: Updates `data-theme` on the root shell immediately across every screen.
  - **Shortcut Keycap Hints (`Show E/H/R chips`)**: Toggles `<kbd>` hint chips across `TriageMessageList` and `VelocityInboxShell`.
  - **Auto-Advance After Triage (`role="switch"`)**: Controls whether pressing `E` or `H` advances directly to the next conversation or returns to the list.
  - **Split Inbox Tabs (`Priority`, `Team`, `Clips`)**: Toggles visibility of split tabs in the workspace topbar.
  - **Workspace Display Name**: Updates the sidebar workspace title live (`Northstar Labs` -> custom name).
- **Danger Zone**: `rounded-[var(--radius)] border border-[var(--destructive)]/40 bg-[var(--destructive)]/10 p-5` requiring workspace slug confirmation before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 6. Documentation & Keyboard Shortcut Reference Screen

- **Three-Column Docs Layout**: Sticky left category index (`w-56`), readable `max-w-[720px]` prose column (`15px`/`1.6`), and right on-page TOC (`w-48 hidden xl:block`).
- **Interactive Shortcut Matrix**: Filterable table of all velocity keybindings (`J`, `K`, `E`, `H`, `R`, `C`, `⌘K`, `⇧⌘R`, `Esc`) rendered with `.iz-kbd` chips, action descriptions, and live test feedback.
- **Webhook & Clip API Blocks**: Monospace `bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)] p-4 font-mono text-xs` code snippets with a `Copy` button confirming `"Copied"` for `1.8s`.

---

## 7. Pricing Screen

- **Header & Billing Switch**: Centered display heading + accessible `role="switch" aria-checked={yearly}` `Billed yearly (save 20%)` toggle (`bg-[var(--accent)]` when checked).
- **Four-Column Hairline Grid**: `grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4` hosting `Personal ($0)`, `Team ($18)`, `Velocity ($32 — Featured)`, and `Enterprise (Custom)`.
- **Numeric Discipline**: Every price renders in `font-mono text-[32px] font-semibold tabular-nums` so toggling monthly/yearly never shifts layout width.
- **Featured Tier Restraint**: Highlight `Velocity` with `border-[var(--iz-violet)]`, `.iz-crown-stage` subtle top sheen, and the single solid `var(--accent)` primary CTA; sibling tiers use secondary `border-[var(--border)] bg-[var(--secondary)]` buttons.

---

## 8. Authentication Screens (`/login`, `/signup`, `/sso`)

- **Ambient Stage**: Full-viewport `min-h-screen flex items-center justify-center bg-[var(--background)] iz-crown-stage px-4`.
- **Auth Card (`max-w-[400px] w-full`)**: `iz-panel rounded-[12px] p-6 space-y-5`:
  - Geometric `Lightning` badge (`var(--accent)`) + `font-[540] tracking-[-0.02em] text-xl` heading (`Sign in to Northstar Labs`).
  - Primary SSO & Passkey buttons (`border-[var(--border)] bg-[var(--secondary)] hover:bg-[var(--muted)] rounded-[var(--radius)] py-2.5 text-xs font-medium`) paired with `@phosphor-icons/react` (`ShieldCheck`, `Key`) or crisp multi-path SVG marks.
  - Hairline divider (`or continue with work email`), validated email/magic-link inputs (`aria-invalid` + `aria-describedby`), and one solid `var(--accent)` submit button.

---

## 9. Create & Edit Forms (Compose Modal & Split-Rule Editor)

- **Compose / Record Modal**: `fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4` hosting `.iz-cmdk-pop iz-panel-elevated w-full max-w-[560px] rounded-[12px] p-5`.
- **Fields**: Recipient chip input (`ops@example.com`), Subject field, Split-Inbox route selector, Body `<textarea>`, and collapsible inline `<AsyncClipRecorderCard />` attachment drawer.
- **Validation Contract**: Every field carries explicit `<label htmlFor>`, helper text (`text-[11px] text-[var(--muted-foreground)]`), inline error styling (`border-[var(--destructive)] bg-[var(--destructive)]/5` + `font-mono text-[11px] text-[var(--iz-destructive-ink)]`), and `Escape` dismissal with focus restoration.

---

## 10. Loading, Empty, Error & Toast System States

- **Loading Skeleton**: Stack five `44px` rows inside an `.iz-panel rounded-[var(--radius)] divide-y divide-[var(--border)]`, each showing `.iz-skeleton rounded-[4px]` bars matching sender, subject, clip chip, and timestamp widths.
- **Empty State (`Inbox zero achieved`)**: Centered `.iz-panel rounded-[var(--radius)] px-6 py-12 flex flex-col items-center gap-3 text-center`:
  - `CheckCircle` icon (`36px`, `text-[var(--iz-violet-ink)]`)
  - Title `Inbox zero achieved` (`text-sm font-semibold text-[var(--foreground)]`)
  - Subtitle `Every priority message and async clip has been triaged.` (`text-xs text-[var(--muted-foreground)]`)
  - Actions: `Record async clip` (`var(--accent)`) and optional `Undo last archive` (`var(--secondary)`).
- **Error Banner**: `rounded-[var(--radius)] border border-[var(--destructive)]/40 bg-[var(--destructive)]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3` with status message (`Realtime inbox sync paused (HTTP 503)`) and a single `Retry sync` button.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-[360px] w-full` (`role="status" aria-live="polite"`) hosting `.iz-cmdk-pop iz-panel-elevated rounded-[var(--radius)] px-3.5 py-2.5 text-xs` with status dot, concise action summary (`Archived "Q4 latency review"`), inline `Undo` link (`text-[var(--iz-highlight-ink)]`), and `X` close button.

---

## 11. Footer Screen

- **Container**: `border-t border-[var(--border)] bg-[var(--surface)] px-5 py-12 lg:px-8`.
- **Grid**: 4-column semantic link grid (`Product`, `Shortcuts & Clips`, `Resources`, `Company`) plus brand mark column showing live operational dot (`bg-[var(--success)]` + `All sync nodes operational · 14 ms`).
- **Bottom Legal & Shortcut Bar**: Copyright notice (`© 2026 Northstar Labs · northstar.example.com`), theme polarity toggle (`Dark` / `Light`), and quick keyboard cheat-sheet button (`?`).

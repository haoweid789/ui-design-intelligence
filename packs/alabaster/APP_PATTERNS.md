# APP_PATTERNS.md — Alabaster Full-Stack App UI Specification (v2.2.0)

**Purpose:** Alabaster is designed to carry a product seamlessly from an editorial landing essay into a complete, calm SaaS workspace—chat threads, live side-by-side artifacts, research indexes, dashboards, settings, and onboarding. Apply these **11 Warm Editorial UI blueprints** using semantic CSS variables from `tokens.css` so Light and Warm Obsidian Dark modes work seamlessly everywhere.

---

## 1. AppShell + Collapsible Sidebar + Mobile Drawer (`templates/ChatArtifactShell.tsx`)

Use drop-in `templates/ChatArtifactShell.tsx` or match its exact semantic structure:
- **Outer Shell**: `min-h-screen grid grid-cols-1 lg:grid-cols-[228px_1fr_auto] bg-[var(--background)] text-[var(--foreground)] font-sans`
- **Skip Link (First Focusable Element)**: `sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]`
- **Desktop Sidebar (`w-[228px]`)**:
  - `hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3.5`
  - Primary Action (`+ New chat`): `rounded-[10px] bg-[var(--accent)] px-3 py-2 text-xs font-medium text-[var(--accent-foreground)] active:scale-[0.97]`
  - Group Header (`Recent Chats`, `Projects`): `mt-5 px-2 font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]`
  - Active Nav Item: `rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-xs font-medium text-[var(--foreground)]`
  - Inactive Nav Item: `rounded-[8px] px-2.5 py-2 text-xs text-[var(--muted-foreground)] hover:bg-[var(--card)]/70 hover:text-[var(--foreground)]`
- **Mobile Sidebar Drawer (`< lg`)**:
  - Triggered by topbar `List` icon button (`aria-expanded={mobileNavOpen}`).
  - Backdrop: `fixed inset-0 z-50 flex lg:hidden bg-[var(--al-backdrop)] backdrop-blur-xs`.
  - Panel: `al-paper-rise flex h-full w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-lg` with `role="dialog"`, `aria-modal="true"`, and `Escape` + backdrop dismissal.
- **Sticky Workspace Topbar (`h-12`)**: `flex h-12 items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-4` hosting workspace serif brand mark, `⌘K` shortcut chip, and Live Artifact toggle (`aria-expanded`).

---

## 2. `⌘K` Editorial Command Palette (`templates/CommandPalette.tsx`)

Use drop-in `templates/CommandPalette.tsx` for instant prompt actions, document jumps, and artifact recall:
- **Global Trigger**: Listens for `(event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"`; also provides an optional inline search trigger chip (`rounded-[10px] border border-[var(--border)] bg-[var(--card)]`).
- **Backdrop & Dialog**:
  - Backdrop: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--al-backdrop)] backdrop-blur-xs px-4 pt-[12vh]`
  - Surface: `al-paper-rise w-full max-w-xl overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] shadow-lg`
- **Keyboard Accessibility**:
  - `role="dialog"`, `aria-modal="true"`, combobox search input (`aria-controls`, `aria-activedescendant`), `role="listbox"` with `role="option"` rows.
  - Supports `ArrowDown` / `ArrowUp` cycling, `Enter` to invoke action, `Escape` to close, and automatic focus restoration to the triggering control.
- **Categorized Editorial Groups**: `Quick Prompts` (`Sparkle` in `var(--accent)`), `Artifacts` (`FileText` in `var(--al-info)`), and `Navigation` (`BookOpen` in `var(--muted-foreground)`).

---

## 3. KPI & Telemetry Metric Strip (`templates/Sparkline.tsx`)

Pair concise serif/mono KPI cards with `templates/Sparkline.tsx` for evaluation scores, latency, and token throughput:
- **Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4`
- **Card Surface**: `rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-5` (featured summary card may use `bg-[var(--surface)]`).
- **Card Anatomy**:
  - Label: `font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]`
  - Value: `mt-2 font-mono text-[28px] font-medium tabular-nums tracking-[-0.03em] text-[var(--foreground)]`
  - Delta Pill:
    - Positive (`verified`): `rounded-full border border-[var(--al-verified-border)] bg-[var(--al-verified-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--al-verified-ink)]`
    - Attention (`terracotta`): `rounded-full border border-[var(--al-terracotta-border)] bg-[var(--al-terracotta-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--al-terracotta-ink)]`
  - Trend Sparkline: `<Sparkline data={[94.2, 95.8, 96.1, 97.4, 98.4]} label="Citation precision over 5 releases" />` (includes built-in `<table className="sr-only">` fallback).

---

## 4. Filterable Data Table & Pagination

Designed for evaluation runs, prompt libraries, and editorial publication logs:
- **Container**: `overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)]`
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`
  - Category Filter Pills: Active `rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-medium text-[var(--primary-foreground)]` vs Inactive `rounded-full px-3 py-1 text-xs text-[var(--muted-foreground)] hover:bg-[var(--card)]`.
  - Search Field: `h-8 rounded-[8px] border border-[var(--input)] bg-[var(--card)] pl-8 pr-3 text-xs text-[var(--foreground)] focus:border-[var(--accent)] focus:shadow-[var(--al-focus-ring)] focus:outline-none`.
- **Table Markup**:
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--background)] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - `<tbody>`: `divide-y divide-[var(--border)]`; rows use `transition-colors hover:bg-[var(--surface)]/60`.
  - Numeric/Date Columns: `font-mono text-xs tabular-nums text-right text-[var(--foreground)]`.
- **Pagination Bar**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--background)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Previous` / `Next` hairline buttons (`rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-3 py-1`).

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation

- **Field Label**: `mb-1.5 block text-xs font-medium text-[var(--foreground)]`
- **Text / Email / Select / Textarea**: `w-full rounded-[10px] border border-[var(--input)] bg-[var(--card)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-all focus:border-[var(--accent)] focus:shadow-[var(--al-focus-ring)] focus:outline-none`
- **Helper Text**: `mt-1.5 text-xs text-[var(--muted-foreground)]`
- **Inline Validation Error**:
  - Input modifier: `border-[var(--destructive)] focus:border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby`
  - Error copy: `mt-1.5 text-xs font-medium text-[var(--destructive)]`
- **Checkbox**: `h-4 w-4 rounded-[4px] border border-[var(--input)] accent-[var(--accent)]`
- **Toggle Switch**: Pill track (`h-5 w-9 rounded-full p-0.5 transition-colors`, `bg-[var(--accent)]` on / `bg-[var(--border)]` off) with warm white/paper thumb (`h-4 w-4 rounded-full bg-[var(--card)] shadow-xs`).
- **API Key / Citation Token Copy Row**: `flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--foreground)]` paired with a Copy button confirming `"Copied"` for `1.8s`.

---

## 6. Modals & Slide-Over Artifact / Detail Drawers

- **Centered Editorial Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--al-backdrop)] backdrop-blur-xs p-4`
  - Dialog: `al-paper-rise relative w-full max-w-md rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-lg` (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`).
  - Header uses `.al-display text-xl text-[var(--foreground)]`; footer aligns parchment Cancel beside charcoal or terracotta Confirm.
  - Dismissal: Closes on `Escape`, close `X` icon button, and backdrop click, restoring prior focus.
- **Slide-Over Detail / Artifact Drawer**:
  - Container: `al-drawer-slide fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--card)] shadow-lg`
  - Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`), scrollable `max-w-[65ch]` body, and sticky footer bar.

---

## 7. Authentication Screens (`/login`, `/signup`)

Mirror Alabaster's signature **50/50 Warm Editorial Split**:
- **Layout**: `grid min-h-screen grid-cols-1 lg:grid-cols-2 bg-[var(--background)] text-[var(--foreground)]`
- **Left Column (Onboarding Form)**:
  - Centered `max-w-sm w-full mx-auto px-6 py-12 flex flex-col justify-center`
  - Editorial serif heading (`al-display text-3xl sm:text-4xl leading-tight`): *"Think clearly, write calmly."*
  - Elevated Auth Card: `mt-6 rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-6 space-y-4`
    - Primary SSO button with crisp official multi-path SVG mark (never raw text letters like `"G"` or `"A"`): `w-full inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--background)] py-2.5 text-sm font-medium hover:bg-[var(--surface)]`
    - Subtle `OR` hairline divider (`border-t border-[var(--border)]`)
    - Work email input + solid charcoal submit (`rounded-[10px] bg-[var(--primary)] py-2.5 text-sm font-medium text-[var(--primary-foreground)]`)
- **Right Column (Editorial Visual Composition)**:
  - `hidden lg:flex flex-col justify-between border-l border-[var(--border)] bg-[var(--app-bg)] p-10`
  - Real verified studio photograph `<img src="/media/alabaster-editorial-desk.webp" alt="Warm sunlit editorial workspace with notebooks and pinned drafts" width={1200} height={800} fetchPriority="high" className="rounded-[14px] border border-[var(--border)] object-cover" />` paired with one calm `EditorialCallout` note below.

---

## 8. Settings, Workspace Preferences & Danger Zone

- **2-Column Layout**: `mx-auto max-w-[1100px] grid grid-cols-1 gap-8 md:grid-cols-[200px_1fr] py-8 px-5`
- **Left Sticky Section Nav**: Vertical links (`Profile`, `Editorial Tone`, `Citations & Memory`, `Billing & Usage`, `Security`) where active link uses `rounded-[8px] border border-[var(--border)] bg-[var(--card)] font-medium text-[var(--foreground)]`.
- **Right Stacked Paper Cards**: `space-y-6`, each card `rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6` with `.al-display text-lg` header, preference toggles, and an explicit Save bar showing saved confirmation feedback.
- **Danger Zone Card**: `rounded-[14px] border border-[var(--destructive)]/40 bg-[var(--destructive)]/5 p-6` pairing a warning explanation, a typed workspace-name confirmation input, and a `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button disabled until matched.

---

## 9. Domain-Signature Interactive Workspace (Split Chat + Composer + Publication Index)

Combine Alabaster's three domain-signature primitives:
1. **Conversational Thread (`<= 68ch`)**:
   - User prompts align right inside warm parchment bubbles (`rounded-[14px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] max-w-[85%]`).
   - Assistant responses sit directly on the `--background` paper canvas (`max-w-[68ch] text-[15px] leading-[1.65] text-[var(--al-ink-soft)]`) with subtle `Copy` and `Open in Artifact` action chips below.
2. **Anchored Floating Prompt Composer (`templates/PromptComposer.tsx`)**:
   - Rounded `18px` elevated `--card` container pinned cleanly below the message stream; `Enter` submits, `Shift+Enter` inserts a newline, and terracotta `ArrowUp` activates when text is present.
3. **Editorial Spotlight & Hairline Publication Index (`templates/ResearchSplitEditorial.tsx`)**:
   - Use on research hubs, knowledge libraries, and release changelogs: 12-column parchment spotlight + white evaluation benchmark card above a `1px` hairline dated publication list.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**: Never show bare spinners alone. Render `.al-skeleton` rounded blocks (`h-4 rounded-[6px]`, `h-24 rounded-[12px]`) inside `rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-5` mirroring the exact layout height of threads or tables.
- **Calm Empty Thread / View State**:
  - `rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center flex flex-col items-center gap-3`
  - `Newsreader` prompt title (`.al-display text-xl`) + 1-line guidance + 3 clickable warm starter prompt chips (`rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs hover:border-[var(--accent)]`).
- **Error Banner**:
  - Use `<EditorialCallout variant="terracotta" title="Could not load workspace revisions">` (or a `border-[var(--destructive)]/40 bg-[var(--destructive)]/10` banner) paired with an explicit `Retry` button (`rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium`).

---

## 11. Toast Notification System

- **Positioning**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none`
- **Toast Card**: `al-paper-rise pointer-events-auto flex items-center justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--primary)] px-4 py-3 text-xs text-[var(--primary-foreground)] shadow-lg` (`role="status"` or `role="alert"` for errors).
- **Status Indicator**: `h-2 w-2 shrink-0 rounded-full` colored with `var(--al-verified)` (saved/verified), `var(--accent)` (info/copied), or `var(--destructive)` (error), auto-dismissing after `3.2s` with a keyboard-focusable `X` dismiss button.

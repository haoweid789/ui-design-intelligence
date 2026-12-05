# APP_PATTERNS.md — Beacon Full-Stack App UI Specification (v2.2.0)

**Purpose:** Landing pages represent only a fraction of a developer utility or extension platform. When building command consoles, extension marketplaces, telemetry dashboards, auth flows, hotkey preference panels, or script-runner workspaces, apply these **11 Beacon Glass Launcher blueprints** using semantic CSS variables (`var(--...)`) so both Dark Obsidian and Light Alabaster themes stay cohesive and WCAG 2.2 AA compliant.

---

## 1. AppShell (Collapsible Obsidian Sidebar + Mobile Drawer + Frosted Topbar)

- **Outer Shell**: `min-h-screen bg-[var(--app-bg)] text-[var(--foreground)] flex`
- **Skip Link (Mandatory First Element)**:
  `<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-[8px] bg-[var(--primary)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--primary-foreground)]">Skip to content</a>`
- **Desktop Sidebar (`w-64 shrink-0`)**:
  - `hidden lg:flex flex-col border-r border-[var(--border)] bg-[var(--background)]`
  - Top Brand Header: `h-14 px-4 flex items-center justify-between border-b border-[var(--border)]` with crimson Beacon prism SVG + version pill (`<StatusBadge tone="neutral" label="v2.2" />`).
  - Section Group Label: `px-3 pt-4 pb-1.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]` (`Launcher`, `Extensions`, `Cloud Sync`).
  - Nav Item (default): `flex items-center justify-between gap-2.5 rounded-[8px] mx-2 px-2.5 py-2 text-[13px] text-[var(--muted-foreground)] hover:bg-[var(--bc-surface-hover)] hover:text-[var(--foreground)] transition-colors duration-150`
  - Nav Item (active, `aria-current="page"`): `flex items-center justify-between gap-2.5 rounded-[8px] mx-2 px-2.5 py-2 text-[13px] font-medium bg-[var(--bc-surface-active)] text-[var(--foreground)] border border-[var(--border)] shadow-[var(--bc-specular)]`
  - Bottom Sync Status Card: `m-3 rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-3 shadow-[var(--bc-specular)]` showing profile handle (`@northstar-ops`), encrypted sync badge (`<StatusBadge tone="verified" label="Synced" />`), and `<HotkeyChord keys={["⌘", ","]} />`.
- **Mobile Sidebar Drawer (`lg:hidden`)**:
  - Triggered from topbar menu button (`aria-expanded`, `aria-controls`).
  - Overlay: `fixed inset-0 z-40 bg-black/55 backdrop-blur-xs` + Drawer panel (`role="dialog"`, `aria-modal="true"`, `w-72 max-w-[85vw] bg-[var(--background)] border-r border-[var(--border)]`).
  - MUST trap `Tab`/`Shift+Tab`, lock `document.body.style.overflow`, close on `Escape` or backdrop click, and restore focus to the toggle button on close.
- **Sticky Frosted Topbar**:
  - `sticky top-0 z-30 h-14 flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bc-surface-glass)] backdrop-blur-xl px-4 lg:px-6`
  - Left: Monospace breadcrumb (`workspace / extensions / canopy-index`).
  - Right: Interactive `⌘ K` trigger button (`rounded-[8px] border border-[var(--border)] bg-[var(--muted)] px-2.5 py-1.5 flex items-center gap-2 text-xs text-[var(--muted-foreground)] hover:border-[var(--input)]`), theme toggle (`Light` / `Dark`), and primary crimson action CTA (`bg-[var(--primary)] text-[var(--primary-foreground)]`).

---

## 2. Command Palette (`⌘K` / `⌥ Space` Global Overlay + `GlassLauncher`)

Use `templates/GlassLauncher.tsx` standalone inside a showcase stage or wrapped in a global modal triggered by `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"`:
- **Modal Backdrop**: `fixed inset-0 z-50 flex items-start justify-center pt-[12vh] bg-black/60 backdrop-blur-sm p-4`.
- **Dialog Shell (`role="dialog"`, `aria-modal="true"`)**: `w-full max-w-[680px]` wrapping `<GlassLauncher entries={entries} />` (automatically inherits `.bc-launcher-pop`, `rounded-[14px]`, `.bc-glass`, and `var(--bc-glass-shadow)`).
- **Nested Escape Contract**:
  1. First `Escape` inside `<GlassLauncher>` clears non-empty search text or active category filter (`event.stopPropagation()`).
  2. Second `Escape` (when query and filters are clear) closes the outer modal dialog and returns focus to the triggering element.
- **Keyboard Semantics**: `role="combobox"` on input, `role="listbox"` on left results column, `role="option"` + `aria-selected` on each row, `ArrowUp` / `ArrowDown` wrap cleanly, `Enter` executes the selected command and fires a confirmation toast.

---

## 3. KPI & Telemetry Metric Strip

Use `TelemetryCard` and `StatusBadge` from `templates/StatusBadge.tsx` paired with `templates/Sparkline.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- **Featured Card**: Set `featured` on the primary KPI (e.g., `Daily Invocations: 14,820`, `+18.4%`) to activate Beacon's crimson highlight rim (`color-mix(in srgb, var(--accent) 40%, transparent)`) and `var(--bc-crimson-aura)`.
- **Sparkline Pairing**: Nest `<Sparkline data={[...]} tone="crimson" height={34} />` inside the card footer for 14-day command velocity, extension installs (`tone="sky"`), or sync latency (`tone="mint"`).
- **Typography**: All labels use `font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]`; every value and delta uses `font-mono tabular-nums`.

---

## 4. Filterable Data Table & Pagination (Extension & Shortcut Registry)

- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card)] px-4 py-3 rounded-t-[12px]`:
  - Category filter pills (`All`, `Commands`, `Extensions`, `Conflicts`) styled with `rounded-[6px] px-2.5 py-1 font-mono text-[11px]` (`bg-[var(--bc-surface-active)] text-[var(--foreground)]` active vs `text-[var(--muted-foreground)] hover:bg-[var(--bc-surface-hover)]`).
  - Live filter input (`h-8 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)]`).
- **Table Frame**: `overflow-x-auto rounded-[12px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--bc-specular)]`:
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--bc-panel-inset)] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `border-b border-[var(--border)] last:border-b-0 transition-colors duration-150 hover:bg-[var(--bc-surface-hover)]`.
  - Columns: Command/Extension name + icon, `<HotkeyChord />` shortcut column, `<StatusBadge />` status (`verified`, `bound`, `conflict`, `syncing`), right-aligned `font-mono tabular-nums` usage/latency column, and row action trigger.
- **Pagination Bar**: `flex items-center justify-between border-t border-[var(--border)] bg-[var(--bc-footer-bg)] px-4 py-2.5 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums` with `Previous` / `Next` frosted controls (`disabled:opacity-[var(--disabled-opacity)]`).

---

## 5. Forms, Inputs, Hotkey Chord Recorder, Toggles & Validation

- **Text / Select / Textarea**:
  `w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors focus:border-[var(--ring)] focus:outline-none`
- **Field Label & Helper**:
  - Label: `block font-mono text-[11px] font-medium text-[var(--foreground)] mb-1.5`
  - Helper: `mt-1 text-xs text-[var(--muted-foreground)]`
- **Interactive Hotkey Chord Recorder**:
  - Button container (`rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 flex items-center justify-between`) listening for modifier + key combos; displays active recording state with crimson border (`border-[var(--ring)]`) and renders captured keys inside `<HotkeyChord keys={...} pressed />`.
- **Conflict & Validation Error**:
  - Border switches to `border-[var(--destructive)]` with translucent crimson tint (`color-mix(in srgb, var(--destructive) 8%, transparent)`).
  - Inline error message: `mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[var(--destructive)]` (e.g., `Shortcut ⇧ ⌘ V is already bound to Clipboard History`).
- **Toggle Switch**:
  - Rounded pill switch (`h-5 w-9 rounded-full p-0.5 transition-colors`, `bg-[var(--primary)]` when active / `bg-[var(--muted)] border border-[var(--border)]` when off) with crisp circular thumb (`h-4 w-4 rounded-full bg-[var(--foreground)]` or `bg-[var(--primary-foreground)]`).
- **CLI / Token Copy Row**:
  - `flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-[var(--bc-panel-inset)] px-3 py-2 font-mono text-xs text-[var(--foreground)]` with copy button confirming `"Copied"` in `text-[var(--chart-3)]` for `1.8s`.

---

## 6. Modals & Slide-Over Extension Detail Drawers

- **Confirmation / Action Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4`.
  - Panel (`role="dialog"`, `aria-modal="true"`): `bc-launcher-pop bc-glass w-full max-w-md rounded-[14px] p-6`.
  - Header with title + `×` close button (`aria-label="Close modal"`), concise body, footer with frosted secondary cancel and primary crimson CTA.
- **Slide-Over Extension Detail Drawer**:
  - `fixed inset-y-0 right-0 z-40 w-full max-w-lg border-l border-[var(--border)] bg-[var(--card)] shadow-[var(--bc-glass-shadow)] flex flex-col`.
  - Sticky header (`h-14 border-b border-[var(--border)] px-5 flex items-center justify-between`) showing extension icon, `<StatusBadge tone="verified" label="Verified" />`, and close button; scrollable body displaying permissions, command list with `<HotkeyChord />`, and install `<Sparkline />`; sticky footer with `Install Extension` toggle.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)

- **Centered Optical Beam Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Atmospheric Panel**: Pitch obsidian stage backed by `/media/beacon-crimson-beams.webp` (`.bc-beam-pulse` paused offscreen), Beacon emblem, concise headline (`"Sync hotkeys across every workstation"`), and one compact frosted `.bc-glass` proof tile (`11ms cold start · Zero-knowledge E2E encryption`).
  - **Right Form Panel**: Centered `max-w-sm w-full bc-glass rounded-[14px] p-7`:
    - Eyebrow (`<StatusBadge tone="crimson" label="Pro Cloud Sync" />`)
    - Official multi-path `<svg>` OAuth buttons (`Continue with Passkey`, `Continue with GitHub`, `Continue with SSO`) styled with `w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] py-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--input)]` (**never single-letter text fallbacks**).
    - Hairline `or` divider (`border-[var(--border)]`).
    - Work email + magic link / password fields with `bg-[var(--primary)] text-[var(--primary-foreground)]` submit CTA.

---

## 8. Settings, Hotkey Conflict Matrix & Danger Zone

- **2-Column Console Layout**:
  - Left sticky vertical nav (`w-52 shrink-0`, `General`, `Hotkeys`, `Extensions`, `Cloud Sync`, `Billing & Pro`) with active item using `bg-[var(--bc-surface-active)] text-[var(--foreground)] border border-[var(--border)] rounded-[8px]`.
  - Right stacked `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--bc-specular)]` cards, including:
    - **Hotkey Binding Matrix**: Lists core actions (`Toggle Launcher`, `Clipboard History`, `Quick Notes`, `Color Sampler`) with live `<HotkeyChord />` editors and real-time `<StatusBadge tone="conflict" label="Conflict" />` alerts.
    - **Pro Plan Switcher**: Embeds `<ProPricingGlass />` cleanly on the billing tab.
- **Danger Zone Card**:
  - `rounded-[12px] border p-6` with `borderColor: color-mix(in srgb, var(--destructive) 42%, transparent)` and `backgroundColor: color-mix(in srgb, var(--destructive) 6%, transparent)`.
  - Requires typed confirmation (`DELETE WORKSPACE`) before enabling the `bg-[var(--destructive)] text-[var(--destructive-foreground)]` reset button.

---

## 9. Domain-Signature Interactive Workspace (Extension Store + Live Inspector)

- **Hero Search & Filter Header**: Full-width frosted search bar (`⌘ F` focus shortcut) + category pills (`Featured`, `Developer Tools`, `Productivity`, `Color & Design`, `AI Scripts`) + live result count (`font-mono tabular-nums`).
- **Interactive Extension Grid**: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3` populated with `<ExtensionCard />` tiles wrapped in staggered `<ScrollReveal delayMs={idx * 55}>`.
- **Paired Live Command Sandbox**: Sticky or split `<GlassLauncher />` panel where installing an extension immediately adds its commands to the searchable launcher list and updates the telemetry count in real time.

---

## 10. Loading Skeletons, Empty States & Error Banners

- **Loading Skeleton**:
  - Never use generic bright gray pulsing blobs; build matching row skeletons with `.bc-skeleton` (`h-9 rounded-[8px]` inside a `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-3 space-y-2`) preserving exact launcher and card heights to prevent CLS.
- **Empty State**:
  - `rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center shadow-[var(--bc-specular)]`:
    - `44×44` frosted icon well (`rounded-[10px] border border-[var(--border)] bg-[var(--muted)]`) with `@phosphor-icons/react` `<MagnifyingGlass />` or `<TerminalWindow />`.
    - Crisp title (`No matching commands for "xyz"`), 1-line helper, and `Clear Filters` button paired with `<HotkeyChord keys={["Esc"]} />`.
- **Error Banner**:
  - `rounded-[10px] border p-4 flex flex-wrap items-center justify-between gap-3` styled with `color-mix(in srgb, var(--destructive) 40%, transparent)` border and `color-mix(in srgb, var(--destructive) 10%, transparent)` surface, `<Warning />` icon in `text-[var(--destructive)]`, concise reason (`Extension registry sync timed out after 5s`), and frosted `Retry Sync` action button.

---

## 11. Toast Notification System

- **Position & Shell**: Fixed bottom-right (`fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none`).
- **Toast Card (`role="status"`, `aria-live="polite"`)**:
  - `pointer-events-auto bc-launcher-pop bc-glass rounded-[10px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-[var(--foreground)]`.
  - Left semantic icon: `<CheckCircle />` in `text-[var(--chart-3)]` (installed / copied), `<Warning />` in `text-[var(--chart-4)]` (sync pending), `<XCircle />` in `text-[var(--destructive)]` (conflict / failure).
  - Auto-dismisses after `3.0s` (pauses on hover/focus) with an accessible `×` close button and optional inline `Undo` shortcut chord (`⌘ Z`).

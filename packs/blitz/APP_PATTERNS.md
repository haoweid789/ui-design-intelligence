# APP_PATTERNS.md — Blitz Full-Stack Arcade Portal Blueprints (v2.2.0)

**Purpose:** Beyond discovery grids, a complete browser game portal spans instant-play theater stages, multiplayer squad matchmaking, live tournament leaderboards, guest-to-account authentication, audio/control settings, and creator telemetry consoles. Apply these **11 Blitz blueprints**. Every utility class below binds strictly to semantic CSS variables (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--surface-2)`, `var(--card)`, `var(--popover)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--highlight)`, `var(--violet)`, `var(--border)`, `var(--destructive)`) so OLED Dark and Light portal modes switch cleanly.

---

## 1. GamePortalShell (Collapsible Category Rail + Mobile Drawer + XP Topbar)

Use drop-in `templates/GamePortalShell.tsx` or match its exact anatomy:
- **Universal Skip Link**: First focusable element inside the root container (`<a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--accent-foreground)]">Skip to games</a>`).
- **Sticky Frosted Topbar (`h-14`)**: `sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6`.
  - Left: Mobile toggle (`md:hidden`) + Desktop rail collapse (`hidden md:inline-flex`) + `Space Grotesk` brand mark (`Blitz`).
  - Center: `⌘K` Quick Game Search trigger (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)]`).
  - Right: XP Level pill (`LVL 12` + `role="progressbar"` filled with `bg-[var(--highlight)]`) + 1-click `Guest Play` CTA (`bg-[var(--accent)] text-[var(--accent-foreground)]`).
- **Collapsible Category Rail (`w-52` ↔ `w-16`)**: `border-r border-[var(--border)] bg-[var(--surface)]`. Active category sets `aria-current="page"` and renders `bg-[var(--accent-wash)] text-[var(--accent)]` with `weight="fill"` icon.
- **Accessible Mobile Drawer**: On `< 768px`, slides in with `.bz-drawer-enter` above a `bg-[var(--backdrop)] backdrop-blur-sm` scrim, sets `role="dialog" aria-modal="true"`, traps `Tab`/`Shift+Tab`, locks `document.body.style.overflow`, closes on `Escape` or backdrop click, and restores focus to the hamburger trigger.

---

## 2. Command Palette (`⌘K` / `Ctrl+K` Quick Game Launcher)

Use drop-in `templates/CommandPalette.tsx`:
- **Keyboard Trigger**: Bind `(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"` globally while ignoring key events inside `<input>`, `<textarea>`, or an actively focused WebGL `<canvas>`.
- **Backdrop & Modal Frame**: `fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-sm p-4 pt-24`, containing `.bz-theater-enter w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] p-3 shadow-[var(--bz-shadow-deep)]`.
- **Keyboard Traversal**: `ArrowDown` / `ArrowUp` cycles `aria-selected` rows (`bg-[var(--accent-wash)]`); `Enter` launches the selected arena; `Escape` stops propagation, closes only the palette, and restores focus to the triggering button.

---

## 3. KPI & Live Arcade Telemetry Metric Strip

Compose with `templates/Sparkline.tsx` and `templates/StatusBadge.tsx`:
- **Responsive Grid**: `grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4`.
- **Metric Card**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5 space-y-2.5`.
- **Card Anatomy**:
  - Eyebrow: `flex items-center justify-between` with `font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]` + `<StatusBadge tone="live" label="60FPS" />`.
  - Primary Figure: `font-mono text-2xl sm:text-[30px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]` (e.g., `14,820`).
  - Delta Pill: `rounded-full bg-[var(--highlight-wash)] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--highlight)]` (`+18.4%`).
  - Embedded `<Sparkline data={series} label="Concurrent players last 24h" height={34} />`.

---

## 4. Filterable Leaderboard & Tournament Data Table + Pagination

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3`.
  - Region / Season Tabs: Active pill uses `rounded-full bg-[var(--highlight)] px-3 py-1 font-mono text-xs font-bold text-[var(--highlight-foreground)]`; inactive pills use `rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted-foreground)]`.
  - Player Handle Search: `h-9 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface-2)] pl-9 pr-3 font-mono text-xs text-[var(--foreground)]`.
- **Table Anatomy**:
  - Container: `overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)]`.
  - `<thead>`: `border-b border-[var(--border)] bg-[var(--surface-2)] font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]`.
  - `<tbody>`: Rows use `border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--accent-wash)]/50 transition-colors`.
  - Rank, ELO, Win Rate & Ping Cells: `font-mono text-xs tabular-nums text-right text-[var(--foreground)]`.
  - Status Column: `<StatusBadge tone="live" | "success" | "warning" | "error" | "neutral" />`.
- **Pagination Footer**: `flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)]` with `Prev` / `Next` buttons and `Showing 1–20 of 240 challengers`.

---

## 5. Forms, Inputs, Checkboxes, Toggles & Inline Validation

- **Text / Handle / Room Code Input**: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none`.
- **Field Label**: `block font-mono text-xs font-semibold text-[var(--foreground)] mb-1.5`.
- **Inline Validation Error**:
  - Input modifier: `border-[var(--destructive)] bg-[var(--destructive-wash)]` paired with `aria-invalid="true"` and `aria-describedby`.
  - Error message: `mt-1.5 font-mono text-[11px] text-[var(--destructive)]` (`role="alert"`).
- **Arcade Toggle Switch (`role="switch" aria-checked={on}`)**: Pill track `h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer` (`bg-[var(--highlight)]` when on, `bg-[var(--surface-2)] border border-[var(--border)]` when off) with crisp thumb (`h-5 w-5 rounded-full bg-[var(--background)] shadow-sm transition-transform`).
- **Room Invite Code Copy Field**: `flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] px-3 py-2 font-mono text-xs tabular-nums text-[var(--foreground)]` with copy trigger toggling `ROOM: ORBIT-882` → `COPIED` for `1.8s` via `aria-live="polite"`.

---

## 6. Modals & Slide-Over Matchmaking Drawers

- **Matchmaking / Confirmation Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] backdrop-blur-sm p-4`.
  - Sheet: `.bz-theater-enter relative w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--popover)] p-6 text-[var(--popover-foreground)] shadow-[var(--bz-shadow-deep)]`.
  - Keyboard Contract: `role="dialog" aria-modal="true" aria-labelledby`, traps Tab focus, closes only the topmost layer on nested `Escape`, and restores focus to the trigger control.
- **Slide-Over Squad Drawer**:
  - Embed `<LobbyMatchmakingDrawer roomCode="ORBIT-882" />` inside `fixed inset-y-0 right-0 z-50 w-full max-w-md bz-drawer-enter border-l border-[var(--border)] bg-[var(--surface)] shadow-[var(--bz-shadow-deep)] flex flex-col`, separating sticky header, independently scrollable roster body (`flex-1 overflow-y-auto`), and sticky 3D `READY UP` footer.

---

## 7. Authentication & Guest-Upgrade Screens (`/login`, `/signup`)

- **Zero-Friction Guest Principle**: Always show a secondary `Continue as Guest (Save locally)` link beneath account sign-in so players can launch immediately.
- **Split Portal Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen bg-[var(--background)]`)**:
  - **Left Arcade Spotlight**: Rich `285deg` studio gradient (`--bz-grad-blue` or `--bz-grad-magenta`) overlaid with verified local game key art (`/generated/blitz-cover-orbit-drift.webp`), `Blitz` display title, and a live telemetry badge (`14,820 players online · 18ms NA-East`).
  - **Right Account Card**: Centered `max-w-sm w-full rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--card)] p-6 sm:p-7 shadow-[var(--bz-shadow-card)]`:
    - Passkey / Identity SSO buttons (`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] py-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-[var(--foreground)]`) with multi-path `<svg>` icons (never single letters).
    - Player handle + email (`player@example.com`) + tactile `.bz-btn-3d` primary submit (`Claim Player Tag & Sync XP`).

---

## 8. Settings, Controls, Audio & Danger Zone Console

- **2-Column Settings Shell**: Sticky vertical nav (`w-52 shrink-0`) with sections (`Profile & Tag`, `Audio & Controls`, `Region & Network`, `Appearance`, `Account & Data`) paired with `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-6` panels.
- **Mandatory Live State Propagation**: Saving preferences—such as **Default Server Region** (`NA-East` / `EU-West` / `AP-South`), **Display Theme** (`Dark Arcade` / `Light Portal`), **Player Tag**, **Master SFX Mute**, or **Auto-Theater on Launch**—MUST immediately update the topbar XP/handle strip, `<LobbyMatchmakingDrawer />` default ping pill, and active 16:9 game stage controls.
- **Danger Zone Card**: `rounded-[var(--radius-lg)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-6 space-y-3` gating `Reset Local Saves & Leave Squads` behind typed confirmation (`Type "RESET" to confirm`) and a solid `bg-[var(--destructive)] text-[var(--destructive-foreground)]` button.

---

## 9. Domain-Signature Interactive Workspace (Instant-Play Theater + Discovery + Squad HUD)

Blitz's signature workspace pairs three live modules seamlessly:
1. **16:9 Instant-Play Stage & Utility Bar**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--app-bg)] overflow-hidden bz-theater-enter` with an attached bottom control strip (`Theater Mode` toggle expanding stage width, `Fullscreen` API trigger, `Mute SFX` toggle, `Report Latency`, and `Invite Squad` opening the lobby drawer). Pressing `Escape` cleanly exits Theater Mode without closing unrelated underlying drawers.
2. **Genre Discovery Grid (`templates/ArcadeGameTileGrid.tsx`)**: Genre filter pills (`All`, `Action`, `Racing`, `Puzzle`), `285deg` studio squircle cards, and 3D `PLAY INSTANTLY` buttons that swap the loaded arena in place.
3. **Multiplayer Squad Console (`templates/LobbyMatchmakingDrawer.tsx`)**: Room code copy (`ORBIT-882`), live server ping switchers, squad readiness roster, and 3D `READY UP & JOIN MATCH` toggle.

---

## 10. Loading Skeletons, Empty States & Disconnect Error Banners

- **Loading Skeleton**: Never render generic gray circles. Match the `16px` squircle grid geometry with `.bz-shimmer-track rounded-[var(--radius-lg)] border border-[var(--border)] h-44` inside `aria-busy="true"` containers.
- **Empty Favorites State**: `rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-10 text-center flex flex-col items-center gap-3` featuring a `48×48` `bg-[var(--surface-2)] rounded-[var(--radius)]` icon badge (or `/generated/blitz-empty-favorites.webp`), `Space Grotesk` heading (`No favorite arenas pinned yet`), concise next step, and `.bz-btn-3d` CTA (`Browse Trending Games`).
- **Server Disconnect Banner (`role="alert"`)**: `rounded-[var(--radius-lg)] border border-[var(--destructive)] bg-[var(--destructive-wash)] p-4 flex flex-wrap items-center justify-between gap-4` displaying concrete telemetry (`SOCKET_DROP (1006): Matchmaking relay na-east-2 timed out after 5s.`) paired with a `bg-[var(--card)] border border-[var(--border)] rounded-[var(--radius)] px-3.5 py-1.5 font-mono text-xs font-semibold` `Reconnect` button.

---

## 11. Toast Notification System (Loot Drops, Squad Invites & Clipboard)

- **Viewport Anchor**: `fixed bottom-5 right-5 z-50 flex flex-col gap-2` inside `<div role="status" aria-live="polite">`.
- **Toast Card**: `bz-drawer-enter rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] px-4 py-3 font-mono text-xs shadow-[var(--bz-shadow-deep)] flex items-center gap-2.5`.
- **Semantic Indicator**: `h-2 w-2 rounded-full` tinted `var(--highlight)` (match ready / XP unlock), `var(--accent)` (room code copied), `var(--warning)` (high ping), or `var(--destructive)` (disconnect). Auto-dismisses in `2.8s` (pausing on hover/focus) with an accessible `×` dismiss button (`aria-label="Dismiss notification"`).

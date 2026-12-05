# ACCESSIBILITY.md — Tempo — Audio Studio Accessibility Specification (v2.2.0)

Tempo targets **WCAG 2.2 AA** compliance across both Dark (`#101012`, default) and Light (`#f8f9fa`) modes, with **AAA** legibility on primary listening-room surfaces and playback controls.

---

## 1. Verified WCAG 2.2 Contrast Audit Matrix

| Surface / Component | Foreground | Background | Ratio | Compliance |
| :--- | :--- | :--- | :--- | :--- |
| **Dark Listening Canvas Body** | `#f5f5f7` (`--foreground`) | `#101012` (`--background`) | **17.46:1** | AAA |
| **Dark Studio Deck Title** | `#f5f5f7` (`--foreground`) | `#18181c` (`--surface`) | **16.26:1** | AAA |
| **Dark Interactive Hover Row** | `#f5f5f7` (`--foreground`) | `#24242b` (`--tm-surface-hover`) | **14.16:1** | AAA |
| **Dark Active Queue Row** | `#f5f5f7` (`--foreground`) | `#2a2a32` (`--highlight`) | **13.07:1** | AAA |
| **Dark Metadata / Artist / BPM** | `#a1a1aa` (`--muted-foreground`) | `#101012` (`--background`) | **7.42:1** | AAA |
| **Dark Metadata on Deck** | `#a1a1aa` (`--muted-foreground`) | `#18181c` (`--surface`) | **6.91:1** | AA (near AAA) |
| **Dark Playback Orb & Primary Pill** | `#07140b` (`--primary-foreground`) | `#1ed760` (`--primary`) | **9.82:1** | AAA |
| **Dark Active Emerald Text / Icon** | `#1ed760` (`--primary`) | `#18181c` (`--surface`) | **9.23:1** | AAA |
| **Dark Lossless Sky Badge** | `#38bdf8` (`--info`) | `#18181c` (`--surface`) | **8.26:1** | AAA |
| **Dark Headroom Amber Badge** | `#f59e0b` (`--warning`) | `#18181c` (`--surface`) | **8.24:1** | AAA |
| **Dark Clipping Alert** | `#f87171` (`--destructive`) | `#18181c` (`--surface`) | **6.40:1** | AA |
| **Light Studio Canvas Body** | `#111315` (`--foreground`) | `#f8f9fa` (`--background`) | **17.66:1** | AAA |
| **Light Studio Deck Title** | `#111315` (`--foreground`) | `#ffffff` (`--surface`) | **18.62:1** | AAA |
| **Light Metadata on Canvas** | `#525866` (`--muted-foreground`) | `#f8f9fa` (`--background`) | **6.76:1** | AA |
| **Light Metadata on Deck** | `#525866` (`--muted-foreground`) | `#ffffff` (`--surface`) | **7.13:1** | AAA |
| **Light Primary Pill (Bold / Icon)** | `#ffffff` (`--primary-foreground`) | `#128a3d` (`--primary`) | **4.44:1** | AA UI / Large; hover `#0f7533` **5.81:1 AA** |
| **Light Small Status Emerald** | `#0f7533` (`--success`) | `#ffffff` (`--surface`) | **5.81:1** | AA |
| **Light Clipping Error** | `#dc2626` (`--destructive`) | `#ffffff` (`--surface`) | **4.83:1** | AA |

---

## 2. Keyboard Navigation Map

| Shortcut / Key | Scope | Expected Behavior |
| :--- | :--- | :--- |
| `Tab` / `Shift+Tab` | Global | Moves predictably across skip link → topbar → sidebar → main deck → track queue → sticky bottom transport bar. |
| `⌘K` / `Ctrl+K` | Global | Opens `<CommandPalette />` and places focus directly inside the search input. |
| `ArrowUp` / `ArrowDown` | `<CommandPalette />` & `<TrackQueueTable />` | Moves active selection index cleanly within filtered items without scrolling the background document unexpectedly. |
| `Enter` / `Space` | Track row / Play orb | Starts or pauses the selected track; activates focused command item in `<CommandPalette />`. |
| `ArrowLeft` / `ArrowRight` | Transport Scrubber & Volume `<input type="range">` | Native 5-second seek steps on playback progress and 5% increments on volume, with live `aria-valuetext`. |
| `Escape` (Nested Priority) | Overlays & Filter Inputs | 1) If `<CommandPalette />` has a non-empty query, first `Escape` clears the query (`stopPropagation`); second `Escape` closes the palette and restores trigger focus. 2) Inside mobile navigation drawer, `Escape` closes only the drawer and restores focus to the hamburger button. |

---

## 3. Skip Link, Focus Rings & Touch Targets

1. **Universal Skip Link**: `<ListeningRoomShell />` mounts `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to listening deck</a>` as the very first focusable element in DOM order.
2. **Visible Focus Rings**: Every interactive control inherits `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` (`#1ed760` in Dark, `#128a3d` in Light). Never remove outlines without providing an equivalent high-contrast focus indicator.
3. **Target Size (WCAG 2.5.8)**: Primary transport play orbs are `40px–48px` diameter; pill buttons and navigation links maintain `>= 36px–44px` height; icon-only queue controls keep `>= 32px` hit boxes with clear spacing.

---

## 4. Screen Readers, Motion & Forced Colors

- **Live Playback Announcements**: State changes (e.g., `"Playing Midnight Tape Loop by Vesper & Northstar"`, `"Output muted"`, `"Stem filter: Vocals"`) announce politely via `aria-live="polite"`.
- **Canvas & Chart Fallbacks**: `<AudioWaveformCanvas />` exposes `role="img"` with a dynamic `aria-label` describing playback state, active mode, and track title. `<Sparkline />` provides an `sr-only` summary `<table>`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` freezes equalizer bars into crisp static geometry, stops `<canvas>` animation frames, and forces `.tm-reveal` visible immediately.
- **Forced Colors (`@media (forced-colors: active)`)**: `tokens.css` maps `--border` and `--input` to `CanvasText` and `--focus-ring` / `--primary` / `--accent` to `Highlight` so Windows High Contrast Mode preserves transport clarity.

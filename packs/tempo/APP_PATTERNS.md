# APP_PATTERNS.md — Tempo — Audio Studio Screen Blueprints (v2.2.0)

Every Tempo application shares one coherent audio workflow—from discovering releases on the landing stage to queuing tracks, inspecting separated stems, tuning playback settings, and integrating the audio API. All 11 blueprints below use semantic CSS variables from `tokens.css` so Dark (`#101012`) and Light (`#f8f9fa`) modes remain interchangeable.

---

## 1. Landing Page (Listening-Room Showcase)

- **Top Navigation**: Sticky `64px` topbar (`bg-[var(--tm-topbar-bg)] backdrop-blur-md border-b border-[var(--border)]`) with Tempo acoustic mark left, 4 centered pill nav links (`Listen`, `Stems`, `Pricing`, `Docs`), and right cluster (`Sign in` ghost pill + `Open Studio` primary emerald pill in `var(--primary)` with `var(--primary-foreground)` ink).
- **Hero Stage**: Centered or split `max-w-[1240px]` hero backed by `--tm-glow-album` subtle ambient radiance. Headline in `Plus Jakarta Sans` (`36px → 68px`, `font-bold`, `-0.03em`), 2-line studio positioning subcopy (`max-w-[56ch]`), dual pill CTAs (`Start Listening` + `Try Stem Studio`), and an interactive live `<AudioWaveformCanvas />` hero deck with play/pause orb and channel switchers (`Master`, `Vocals`, `Drums`, `Bass`).
- **Featured Releases Grid**: 4-up `.tm-cover-card` grid wrapped in `<ScrollReveal />` displaying album artwork (1:1 aspect), hover-lifted `.tm-play-orb`, bold release title, artist credit, and stem badge.
- **Proof & Loudness Strip**: 3-column `<AudioMetricCard />` telemetry strip (`48 kHz / 24-bit`, `< 18 ms` stream latency, `-14.0 LUFS` target normalization) with `tabular-nums`.

---

## 2. AppShell & Listening-Room Workspace (`ListeningRoomShell.tsx`)

- **3-Zone Studio Shell**:
  1. **Left Library Rail** (`240px` fixed on `lg+`, collapsible mobile dialog drawer with focus restoration and `Escape` close): Studio wordmark, primary workspaces (`Listening Room`, `Track Queue`, `Stem Mixer`, `Analytics`, `Settings`), and saved playlists (`Late Session IV`, `Acoustic Studies`, `Analog Transit`).
  2. **Top Utility Header** (`56px` sticky): Mobile drawer button, active view breadcrumb, `⌘K` search pill trigger (`Search tracks, stems, rooms...`), and Dark/Light studio toggle.
  3. **Sticky Bottom Transport Bar** (`72px` fixed/sticky `z-30`, `bg-[var(--tm-transport-bg)] backdrop-blur-md border-t border-[var(--border)]`): Active track artwork swatch + title/artist left; circular `.tm-play-orb` play/pause + skip previous/next + range scrubber with live `font-mono tabular-nums` elapsed/total timecodes center; lossless status chip + mute button + volume slider right.

---

## 3. List / Track Queue & Live Filter (`TrackQueueTable.tsx`)

- **Toolbar**: Pill search input (`rounded-[var(--radius-pill)]`, live text filter across track title, artist, album, and tag) + horizontal filter pills (`All`, `Lossless`, `Stems Ready`, `Favorites`, `Mastering`) + visible result count (`font-mono tabular-nums`).
- **Interactive Queue Rows (`.tm-queue-row`)**:
  - Column 1: Track index (`01`) that swaps to a play/pause trigger on hover/focus, or renders a 3-bar `.tm-eq-bar` triad when actively playing.
  - Column 2: `40×40` cover artwork tile (`rounded-[var(--radius-btn)]`) + bold title + muted artist & album subtitle.
  - Column 3: Status badge (`<StatusBadge tone="live" | "lossless" | "stem" | "mastering" | "clipping" />`).
  - Column 4–6 (tabular mono): `BPM`, `LUFS`, and `Duration` (`03:42`), plus an interactive favorite `<Heart />` toggle (`aria-pressed`).
- **Keyboard Flow**: `ArrowUp` / `ArrowDown` moves row focus highlight, `Enter` starts/toggles playback, and `Escape` clears the filter query.

---

## 4. Track & Stem Detail View

- **Hero Release Banner**: `16px` deck tinted by `--tm-glow-album`, pairing a `160×160` cover frame (`rounded-[var(--radius)]`) with release metadata (`Northstar Audio · Late Session IV · 2026`), large `48px` `.tm-play-orb`, `Add to Queue` pill, and `Export Stems` secondary pill.
- **Interactive Waveform & Stem Isolation Panel**: Full-width `<AudioWaveformCanvas />` paired with 4 individual stem channel rows (`Vocals`, `Drums`, `Bass`, `Synth`) featuring Mute (`M`), Solo (`S`), gain slider (`-24 dB` to `+6 dB`), and peak readout in `font-mono tabular-nums`.
- **Mastering Metadata Sidebar**: Sample rate, bit depth, integrated loudness (`-14.0 LUFS`), true peak (`-1.1 dBTP`), and dynamic range sparkline (`<Sparkline />`).

---

## 5. Studio Settings (Affecting Target Screens)

- **Audio Output & Quality Controls**: Segmented pill selector for streaming quality (`Standard 192 kbps`, `Lossless FLAC 24-bit`, `Studio Master 96 kHz`)—updating the live badge inside the sticky bottom transport bar and track queue table.
- **Loudness Normalization & Crossfade**: Toggle switch for `-14.0 LUFS` normalization and a `0s – 12s` crossfade slider with instant `aria-live` feedback.
- **Visual & Accessibility Preferences**: Theme mode switcher (`Dark Listening Room` / `Daylight Studio`) updating `data-theme`, compact queue density toggle affecting `<TrackQueueTable />` row padding, and visualizer sensitivity control synced to `<AudioWaveformCanvas />`.
- **Save Bar**: Dirty-state action bar with `Discard` ghost pill and `Save Studio Preferences` emerald pill; persists settings and confirms via non-blocking toast.

---

## 6. Audio API & SDK Documentation

- **3-Column Docs Shell**: Sticky left section tree (`Quickstart`, `Streaming Playback`, `Stem Separation`, `Loudness Webhooks`), centered prose column (`max-w-[72ch]`), and right on-this-page outline.
- **Endpoint Cards**: Method badge (`POST` in `--success-wash`, `GET` in `--info-wash`) + mono route (`/v1/stems/separate`) on `https://api.tempo.example.com/v1` + tabbed code block (`cURL`, `TypeScript`, `Python`) with accessible `Copy` button confirming `Copied`.
- **Interactive Parameter Table**: Name, type (`JetBrains Mono`), required status badge, and default value in clean `1px` `--border` rows.

---

## 7. Pricing & Studio Tiers

- **Billing Cadence Pill**: `Monthly` / `Annual (Save 20%)` segmented pill toggle that dynamically recalculates displayed mono prices (`tabular-nums`).
- **3-Column Tier Deck (`12px` radius)**:
  - **Listener (Free)**: Dark card (`var(--card)`), unlimited catalog streaming, standard playlists, pill CTA in `var(--secondary)`.
  - **Creator Studio (Recommended)**: Highlighted with `1px` `var(--primary)` border + subtle `--tm-glow-emerald` top radiance, `Most Popular` badge, AI stem separation, lossless FLAC, loudness reports, and primary emerald pill CTA (`var(--primary)` / `var(--primary-foreground)`).
  - **Label & Mastering**: Multi-seat rooms, custom loudness profiles, webhook API, and outlined pill CTA.
- **Feature Comparison Table**: Grouped section headers (`var(--muted)`) with Phosphor `<Check />` markers and full mobile horizontal scroll wrapper.

---

## 8. Authentication (Sign In / Create Studio Account)

- **Centered Listening-Room Card**: `max-w-[420px]` `--surface` deck centered over subtle `--tm-glow-emerald` backdrop with Tempo mark, clear headline (`Sign in to Tempo`), email + password fields (`rounded-[var(--radius-btn)]`, `min-h-[44px]`), show/hide password toggle, inline validation alert (`role="alert"`), and full-width emerald pill CTA.
- **Secondary Options**: Passkey / SSO pill buttons using crisp monochrome SVG marks—never single-letter text fallbacks.

---

## 9. Create / Upload Session Form

- **Structured Studio Form**: Multi-section deck for uploading a new master or creating a stem session:
  - Track title, artist credit, release collection, and genre tags.
  - Dropzone container (`border-dashed border-[var(--tm-border-strong)]`) displaying accepted formats (`WAV, FLAC, AIFF · up to 500 MB`) and accessible file input trigger.
  - Mastering preset radios (`Streaming -14 LUFS`, `Club -9 LUFS`, `Broadcast -23 LUFS`) and `Split into 4 AI Stems` switch.
- **Validation & Submission**: Inline field error states tied via `aria-describedby`, disabled submit button with active progress sheen (`.tm-transport-sheen`) during upload, and redirect to Track Detail on completion.

---

## 10. Empty, Loading & Error States

- **Loading Skeletons**: `.tm-skeleton` blocks matching the exact `40×40` cover square, title bar, metadata line, and duration column of `<TrackQueueTable />` and `.tm-cover-card` to maintain zero layout shift (`CLS = 0`).
- **Empty State**: Centered deck with Phosphor `<MusicNotes />` icon badge, concise message (`No tracks match your current filter`), and a primary `Reset Filters` pill button (`Escape` hint).
- **Error Banner**: `role="alert"` inline banner styled with `--destructive-wash`, `--destructive-border`, and `--destructive` foreground (`Audio engine could not reach the stem worker`), paired with a functional `Retry Connection` pill button.

---

## 11. Global Footer

- **Multi-Column Footer (`border-t border-[var(--border)] bg-[var(--app-bg)]`)**:
  - Left column: Tempo wordmark, 1-line listening-room mission statement, and live audio engine status pill (`All audio nodes operational`).
  - 3 balanced link columns (`Studio`, `Catalog`, `Developers`) with `min-h-[36px]` touch-friendly link targets.
  - Bottom legal row: Copyright notice, privacy/terms links, and compact theme/locale switchers—ensuring extra bottom padding (`pb-24`) when paired with the sticky bottom transport bar so footer links are never covered.

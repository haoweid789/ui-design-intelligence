# DATA_VIZ.md — Tempo — Audio Studio Telemetry & Visualization (v2.2.0)

## 1. 5-Series Audio Telemetry Palette (`--chart-1` .. `--chart-5`)

Tempo's chart palette separates master playback, stem buses, headroom peaks, listener saves, and AI synthesis layers with strong luminance separation across both Dark (`#101012` / `#18181c`) and Light (`#f8f9fa` / `#ffffff`) modes.

| Token | Dark Mode | Light Mode | Audio / Studio Series Role | Contrast on Surface |
| :--- | :--- | :--- | :--- | :--- |
| `--chart-1` | `#1ed760` | `#128a3d` | Master stereo bus / streaming plays | **9.23:1** Dark · **4.44:1** Light |
| `--chart-2` | `#38bdf8` | `#0369a1` | Vocal stem energy / lossless bitrate | **8.26:1** Dark · **5.93:1** Light |
| `--chart-3` | `#f59e0b` | `#b45309` | Percussion transients / headroom peaks | **8.24:1** Dark · **5.02:1** Light |
| `--chart-4` | `#fb7185` | `#be123c` | Bass warmth / listener save rate | **6.45:1** Dark · **6.56:1** Light |
| `--chart-5` | `#a78bfa` | `#6d28d9` | AI stem separation & synth density | **6.50:1** Dark · **7.10:1** Light |
| `--chart-grid` | `rgba(245, 245, 247, 0.08)` | `rgba(17, 19, 21, 0.08)` | Subtle horizontal reference hairlines | Non-distracting structural rhythm |
| `--chart-axis` | `#a1a1aa` | `#525866` | Axis tick labels & time markers | **6.91:1** Dark · **7.13:1** Light |

---

## 2. Chart Archetypes & Layout Rules

1. **Live Frequency Equalizer (`<AudioWaveformCanvas />`)**:
   - Uses rounded vertical bars (`radius = 2px–3px`), 32–64 bands spanning sub-bass (`60 Hz`) through air (`16 kHz`), painted via resolved `--primary` / `--chart-1..5` tokens.
   - Displays subtle peak-hold caps (`2px` bars in `--foreground` at `45%` opacity) and active playhead split (played bands solid emerald, unplayed bands muted `--tm-border-strong`).
   - Always pauses `requestAnimationFrame` when offscreen via `IntersectionObserver` and renders a clean deterministic bar profile under `prefers-reduced-motion: reduce`.
2. **Loudness & Play-Velocity Sparklines (`<Sparkline />`)**:
   - `1.75px` smooth `<polyline>` stroke + `16%` area wash directly bound to `var(--chart-1..5)`.
   - Must include `role="img"`, descriptive `aria-label`, and an adjacent `<table className="sr-only">` reporting minimum, maximum, latest sample, and sample count.
3. **Listener Funnel & Completion Bars**:
   - Horizontal progress bars inside `8px`-tall `--muted` tracks with `rounded-full` ends, paired with left-aligned cohort label and right-aligned `font-mono tabular-nums` percentage (`84.2%`).
4. **Track & Stem Telemetry Tables (`<TrackQueueTable />`)**:
   - Left-align text columns (Track, Artist, Status); right-align numeric columns (`BPM`, `LUFS`, `Duration`) with `font-mono tabular-nums`.
   - Maintain `1px` `--border` dividers and subtle `--tm-surface-hover` hover highlights—never zebra-box alternating borders that clutter dark decks.

---

## 3. Colorblind-Safe & Dual-Channel Encoding

- **Never rely on color alone**: Pair every status series with an explicit label, Phosphor icon (`<Pulse />`, `<Waveform />`, `<Warning />`), or numeric unit (`-14.0 LUFS`, `0 dBTP`).
- **Peak Clipping Separation**: When a loudness readout crosses `-0.3 dBTP`, switch both the series color (`--destructive`) AND prepend a crisp `<Warning weight="fill" />` icon + `"CLIP"` mono tag so deuteranopia/protanopia engineers spot peaks immediately.
- **Hover Tooltips**: Render tooltips in `--popover` (`#1f1f25` Dark / `#ffffff` Light) with `1px` `--border`, `--tm-shadow-dialog`, and `font-mono tabular-nums` values.

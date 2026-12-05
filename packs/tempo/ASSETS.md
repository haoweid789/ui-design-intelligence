# ASSETS.md — Tempo — Audio Studio Visual & Media Policy (v2.2.0)

## 1. Iconography Policy (`@phosphor-icons/react`)

Tempo uses `@phosphor-icons/react` exclusively across every transport bar, sidebar rail, track queue, command dialog, and status chip.

- **Default Weights**: Use `weight="regular"` for `16px–20px` navigation, search, and utility icons; use `weight="fill"` inside circular play/pause orbs (`<Play weight="fill" />`, `<Pause weight="fill" />`), active bookmark hearts (`<Heart weight="fill" />`), and solid status badges (`<CheckCircle weight="fill" />`, `<Warning weight="fill" />`).
- **Verified Transport & Studio Set**: `Play`, `Pause`, `SkipBack`, `SkipForward`, `Shuffle`, `Repeat`, `SpeakerHigh`, `SpeakerSlash`, `Waveform`, `MusicNote`, `MusicNotes`, `Microphone`, `SlidersHorizontal`, `Heart`, `MagnifyingGlass`, `Command`, `Sparkle`, `Pulse`, `ChartBar`, `TrendUp`, `TrendDown`, `Lightning`, `Check`, `CheckCircle`, `Warning`, `Plus`, `Minus`, `X`, `List`, `ArrowRight`, `Copy`, `Moon`, `Sun`, `Headphones`, `DownloadSimple`.
- **Accessibility**: Decorative icons paired with text receive `aria-hidden="true"`. Icon-only transport buttons MUST declare explicit `aria-label` values (e.g., `"Play Midnight Tape Loop"`, `"Mute master output"`).

---

## 2. Procedural Canvas & SVG Rules

1. **Frequency Visualizer (`<AudioWaveformCanvas />`)**: Always draw live equalizer bars procedurally on HTML5 `<canvas>` with `window.devicePixelRatio` scaling and CSS variable color resolution (`getComputedStyle`) so Dark (`#1ed760`) and Light (`#128a3d`) themes synchronize automatically.
2. **Telemetry Sparklines (`<Sparkline />`)**: Render inline loudness and play-velocity curves with crisp vector `<svg>` polylines bound to `var(--chart-1)`..`var(--chart-5)` plus a hidden `sr-only` data table.
3. **Cover Art Fallbacks**: When photographic release covers are not yet uploaded, render rich procedural radial acoustic swatches (`--tm-cover-1`..`--tm-cover-4`) overlaid with crisp geometric vinyl/waveform vector motifs—NEVER leave bare text rectangles or external stock placeholder hosts.

---

## 3. Palette-Locked Image Generation Prompts (6 Templates)

When generating custom editorial photography or album covers for a Tempo product (saved locally under `public/media/` or `public/generated/` with descriptive `alt` text), lock prompts to Tempo's dark `#101012` listening-room palette, subtle `#1ed760` hardware LEDs, and warm tungsten/vinyl accents:

### Prompt 1 — Hero Listening-Room Environment (`16:9`)
> Minimalist nocturnal audio mastering studio photographed on medium-format film, matte charcoal acoustic diffusers (`#101012` and `#18181c`), brushed anodized aluminum mixing console, single crisp emerald LED power indicator (`#1ed760`), soft warm tungsten rim light on studio reference monitors, shallow depth of field, zero text or logos, ultra-clean commercial architectural photography.

### Prompt 2 — Album Cover: Nocturnal Analog Tape (`1:1`)
> Square vinyl album cover artwork, macro close-up of dark obsidian magnetic tape spool spinning in low-key studio lighting, subtle emerald optical light refraction (`#1ed760`) across matte graphite metal (`#18181c`), faint warm rose ambient bokeh, high-contrast minimalist graphic composition, no typography or watermarks.

### Prompt 3 — Album Cover: Acoustic Chamber Resonance (`1:1`)
> Square editorial album cover photograph, curved architectural smoked-glass sound baffles in a dark concert chamber (`#101012`), cool cyan-blue rim reflection (`#38bdf8`) meeting subtle warm amber studio highlight (`#f59e0b`), crisp geometric shadows, modern independent record sleeve aesthetic, zero text.

### Prompt 4 — Album Cover: Modular Synthesizer Patch (`1:1`)
> Square macro studio still life of matte black modular synthesizer knobs and braided charcoal patch cables on `#101012` background, soft coral-rose glow (`#fb7185`) and tiny emerald signal LED (`#1ed760`), tactile machined knurling, sharp editorial product photography, no brand marks or text.

### Prompt 5 — Podcast & Voice Recording Booth (`16:9`)
> Intimate dark soundproof voice recording room, matte dark graphite condenser microphone suspended on shock mount, soft acoustic foam wedges in `#18181c` charcoal, warm directional key light illuminating subtle dust motes, faint emerald live-on-air tally glow in background, editorial documentary photography, no logos.

### Prompt 6 — Daylight Mastering Desk (Light Mode Editorial, `16:9`)
> Bright minimalist Scandinavian acoustic design studio, pale architectural plaster walls (`#f8f9fa`), light brushed aluminum desk, white ceramic studio monitors, matte black headphones resting beside a small emerald status LED (`#128a3d`), crisp natural north-facing window light, clean commercial editorial photography, zero text.

---

## 4. Forbidden Media Practices

- Never embed external placeholder URLs, stock watermarked imagery, or unattributed copyrighted album covers.
- Never render `<img>` tags without a meaningful `alt` attribute (`alt=""` only for purely decorative ambient layers).
- Never embed raw unoptimized multi-megabyte PNGs in production bundles; convert editorial stills to `.webp` or `.avif` with explicit `width` and `height` dimensions.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

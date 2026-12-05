# ASSETS.md — Solis — Biometric Wellness Visual & Media Protocol (v2.2.0)

## 1. Iconography Policy (`@phosphor-icons/react`)

Solis uses `@phosphor-icons/react` exclusively across every dashboard, landing page, and template. Never mix multiple icon sets or inject raw emoji characters in place of icons.

- **Default Weight**: `regular` (`1.5px` optical stroke balance matching `Inter` 400–500).
- **Active / Filled Semantic States**: `fill` for status badges (`CheckCircle`, `Warning`, `Heart`, `Star`) and active navigation icons.
- **Verified Biometric Icon Vocabulary**:
  - **Sleep & Circadian**: `Moon`, `Sun`, `Bed`, `Calendar`, `Sparkle`
  - **Heart, HRV & Recovery**: `Heart`, `Pulse`, `Gauge`, `Lightning`, `TrendUp`, `TrendDown`, `ChartBar`
  - **Navigation & Workspace**: `Compass`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `BookOpen`, `Funnel`, `ArrowRight`, `CaretDown`, `X`
  - **Actions & Sensor Sync**: `Plus`, `Minus`, `Check`, `Copy`, `ArrowsClockwise`, `ShieldCheck`, `LockSimple`, `CheckCircle`, `Warning`, `Users`, `Globe`

---

## 2. Procedural SVG & Canvas Media Rules

1. **Brand Mark (`Solis Sun-Ring`)**: Inline semantic `<svg>` (`aria-hidden="true"` when paired with text wordmark) drawn with `currentColor` and `var(--accent)` — two concentric precision rings with a warm solstice horizon arc. Zero hardcoded hex colors.
2. **Live Biometric Score Rings (`templates/BiometricScoreRing.tsx`)**: Procedural `<svg viewBox="0 0 140 140">` with track circle (`var(--border)`), breathing ambient halo circle (`.sl-breath-halo`), and rounded-cap progress arc (`strokeLinecap="round"`) driven exclusively by CSS variables (`--accent`, `--highlight`, `--sl-ochre`, `--sl-clay`).
3. **Sleep Hypnograms & Sparklines (`SleepStagesPanel.tsx`, `Sparkline.tsx`)**: Crisp vector bars and polylines mapped to `--chart-1` through `--chart-5`, always paired with `<table className="sr-only">` data fallbacks.
4. **Zero Broken Media or Unverified Stock Domains**: Never embed third-party stock URLs, generic empty boxes, or bare text labels in media frames. When an application requires editorial photography, generate palette-locked `.webp` assets into `public/media/solis-*.webp` using the 6 prompts below and reference them via verified `<img src="/media/solis-..." alt="..." />` tags.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Every generated photograph MUST harmonize with Solis's warm cream parchment (`#f7f1e8`), deep botanical forest (`#224228`), earth ochre (`#bc924c`), and terracotta clay (`#6b443d`) color world, avoiding sterile blue-tinted clinical stock photography.

### Prompt 1 — Editorial Hero / Auth Split (`public/media/solis-morning-ritual.webp`)
> Editorial daylight photograph of a serene morning wellness table bathed in warm golden-hour window light, featuring a ceramic mug on travertine stone, a matte brushed-titanium minimalist wearable wellness band resting beside an open cream linen journal and eucalyptus sprig, warm parchment `#f7f1e8` shadows, soft botanical forest `#224228` foliage out of focus in the background, shot on 50mm medium-format film, natural grain, zero text, zero logos, calm Scandinavian-botanical editorial aesthetic.

### Prompt 2 — Nocturnal Sleep Sanctuary (`public/media/solis-sleep-sanctuary.webp`)
> Quiet architectural bedroom vignette at dawn with unbleached warm oatmeal linen bedding, terracotta clay ceramic lamp on an oak nightstand, soft amber morning sunlight casting gentle diagonal shadows across a warm cream plaster wall (`#f7f1e8`), serene restorative atmosphere, shot on 35mm film, shallow depth of field, muted earth tones, no people, no text, no visible screens or watermarks.

### Prompt 3 — Tactile Hardware Studio Study (`public/media/solis-sensor-band.webp`)
> Macro industrial product photograph of a minimal matte brushed-champagne titanium wellness ring resting on a smooth warm limestone pedestal against a soft cream-stone backdrop (`#efe6db`), delicate warm ambient rim lighting, subtle grounded contact shadow, ultra-clean jewelry-grade studio craft, zero engravings, zero logos, zero glowing neon LEDs, no text.

### Prompt 4 — Restorative Movement & Breathwork (`public/media/solis-outdoor-cadence.webp`)
> Candid editorial lifestyle photograph of a calm runner pausing for a mindful recovery breath along a misty pine forest trail at early sunrise, wearing neutral olive and warm sandstone athletic layers (`#224228` and `#bc924c` accents), soft golden haze filtering through trees, natural skin tones, authentic documentary 85mm photography, zero brand logos on apparel, zero text overlays.

### Prompt 5 — Botanical Thermal & Recovery Ritual (`public/media/solis-recovery-steam.webp`)
> Atmospheric still-life photograph of a cedar wood sauna bench with folded cream waffle-weave cotton towel, clay vessel with fresh rosemary branches, and gentle rising steam illuminated by warm amber sidelight (`#bc924c` and `#6b443d` palette), peaceful restorative spa aesthetic, medium-format photography, zero text, zero watermarks.

### Prompt 6 — Clinical Science & Lab Craft (`public/media/solis-botanical-study.webp`)
> Overhead editorial flat-lay on textured warm cream paper (`#f7f1e8`) showing minimalist glass apothecary vials, dried chamomile and olive leaves, a brass mechanical stopwatch, and fine graphite grid sketches on parchment, soft diffused north-window lighting, crisp tactile shadows, zero legible text or third-party branding.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

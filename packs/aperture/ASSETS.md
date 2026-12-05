# ASSETS.md — Aperture Generative Cinema Media & Icon Protocol (v2.2.0)

Aperture's entire visual identity depends on **high-craft cinema imagery** paired with **razor-clean monochrome studio icons**. Every media slot MUST resolve to verified local artwork, freshly generated palette-locked stills, or precision procedural SVG/Canvas overlays—never external stock placeholder URLs or bare placeholder copy blocks.

---

## 1. Asset Slot Enforcement Table

| UI Slot Type | Mandatory Output | Forbidden Fallback |
| :--- | :--- | :--- |
| **Hero Screening Frame & Editorial Showreel Stills** | Verified local `<img>` in `public/images/` or `public/generated/` (e.g., `/images/hero-frame.webp`), or generated via the 6 prompts below | Empty gray boxes, external stock placeholder URLs, bare placeholder copy blocks, generic rainbow CSS blobs |
| **UI Icons (`14px`–`24px`)** | Exclusively `@phosphor-icons/react` (`Aperture`, `FilmStrip`, `FilmSlate`, `Sliders`, `Sparkle`, `Play`, `Pause`, `Camera`, `VideoCamera`, `Waveform`, `Shuffle`, `Lock`, `MagnifyingGlass`, `Command`, `Sun`, `Moon`) | Raw ASCII characters (`->`, `*`, `x`), unstyled unicode emojis, mixed icon packs |
| **Safe-Zone Crop Guides, Timecode Rulers & Waveforms** | Crisp procedural `<svg>` or `<canvas>` overlays bound to `currentColor` and `var(--border)` / `var(--ap-rose)` | Blurry rasterized screenshots of UI overlays |
| **Telemetry Curves & Interactive Decks** | Live `<Sparkline />`, `<PromptParameterDeck />`, `<StoryboardTimelineRail />`, `<CommandPalette />` | Static non-interactive images pasted in place of interactive widgets |

---

## 2. `@phosphor-icons/react` Rules

1. **Single Library Discipline**: Import icons solely from `@phosphor-icons/react`.
2. **Consistent Optical Weight**:
   - Use `weight="regular"` (`1.5px` stroke equivalent) for navigation rails, toolbar triggers, and form controls.
   - Use `weight="fill"` strictly for active playback transport (`Play`, `Pause`), verified status badges (`CheckCircle`), and highlighted focal indicators (`Sparkle`, `WarningCircle`).
3. **Semantic Color Inheritance**: Always color icons via `currentColor` or semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--primary)]`, `text-[var(--ap-rose)]`). Never hardcode `#hex` stroke values.
4. **Decorative vs. Interactive Labeling**: Add `aria-hidden="true"` to icons placed alongside visible labels. Icon-only buttons MUST carry an explicit `aria-label` (e.g., `aria-label="Shuffle render seed"`).

---

## 3. Procedural SVG & Canvas Overlay Guidelines

When rendering studio chrome over generated frames or empty screening stages, prefer lightweight procedural SVG/Canvas patterns over heavy assets:
- **Anamorphic Safe-Area Framing (`2.39:1` / `16:9` Crop Marks)**: Four corner `L`-brackets drawn as `1px` `stroke="currentColor"` paths at `35%` opacity (`vectorEffect="non-scaling-stroke"`).
- **Timecode Ruler Ticks**: Procedural SVG tick marks spaced every `1s` (tall `8px` tick) and `0.25s` (short `4px` tick) in `var(--ap-ink-faint)` with `JetBrains Mono` labels.
- **Audio & Motion Energy Bars**: Deterministic procedural bar heights rendered inside SVG `<rect>` elements colored with `var(--chart-1)` and `var(--chart-2)` (paused or static under `prefers-reduced-motion: reduce`).
- **Optical Film-Grain Backdrop**: Subtle CSS/SVG `<feTurbulence>` noise at `<= 0.035` opacity over midnight `#0a0c14` hero bands for screening-room authenticity without banding.

---

## 4. Six Palette-Locked Image Generation Prompt Templates

Every generated still or showcase frame MUST anchor to Aperture's nocturnal palette (`#0a0c14` midnight-indigo shadows, `#131726` architectural midtones, `#818cf8` soft periwinkle atmosphere, `#f472b6` subtle cinema-rose rim light, `#f5f7ff` crisp specular highlights) with zero watermarks and zero garbled text:

> **Shared Visual Anchor**: `Anamorphic 35mm cinema still photographed in a midnight-indigo (#0a0c14) nocturnal atmosphere with cool indigo-slate (#131726) shadow depth, subtle periwinkle (#818cf8) atmospheric backlight, restrained cinema-rose (#f472b6) rim reflection, and crisp silver-white (#f5f7ff) specular highlights. Natural fine film grain, shallow depth of field, editorial film-festival grading, zero text overlays, zero watermarks, zero neon cyber clutter.`

### Template 1 — Hero Screening Room Frame (`21:9` -> `public/images/hero-frame.webp`)
```text
Anamorphic 21:9 widescreen cinema still of a lone architect standing beneath a glass rain-streaked observatory canopy overlooking misty twilight fjords, lit by deep midnight-indigo (#0a0c14) night sky, cool periwinkle (#818cf8) horizon glow, and a distant warm cinema-rose (#f472b6) lantern reflection on wet basalt stone. Generous dark negative space in the upper center for display titles, fine 35mm film grain, zero text.
```

### Template 2 — Storyboard Shot Still (`16:9` -> `public/generated/aperture-shot-<slug>.webp`)
```text
Editorial 16:9 motion-picture frame depicting {SHOT_SUBJECT} in {ENVIRONMENT}, graded in midnight-indigo shadows (#0a0c14) and slate midtones (#131726) with clean periwinkle-indigo (#818cf8) directional key light and delicate rose (#f472b6) edge catchlights. Authentic anamorphic lens bokeh, calm documentary framing, natural skin/material realism, zero text overlays.
```

### Template 3 — Editorial Model Showcase Card (`4:3` -> `public/generated/aperture-model-<name>.webp`)
```text
Minimalist 4:3 still-life cinema study of {OPTICAL_OBJECT} resting on matte dark slate (#131726) inside a pitch midnight-indigo (#0a0c14) studio, illuminated by a focused beam of periwinkle (#818cf8) refracted light casting a thin cinema-rose (#f472b6) caustic rim across dark optical glass. Crisp composition, fine analog grain, zero text.
```

### Template 4 — Empty Screening Room Visual (`1:1` -> `public/generated/aperture-empty-slate.webp`)
```text
Quiet 1:1 studio photograph of an anodized midnight-indigo (#131726) camera prime lens cap and minimalist matte clapper slate resting on a deep `#0a0c14` screening desk, grazed by a single soft periwinkle (#818cf8) top rim highlight. Calm generous dark margin, sculptural simplicity, zero text.
```

### Template 5 — Creator / Director Portrait (`1:1` -> `public/generated/aperture-director-<name>.webp`)
```text
Editorial 1:1 studio portrait of {SUBJECT_ROLE} photographed in a softly darkened screening room (#0a0c14) with cool periwinkle (#818cf8) side key lighting and a subtle rose (#f472b6) projector bounce highlight. Natural expression, medium-format film grain, authentic cinema festival profile look, zero text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` -> `public/generated/aperture-og-card.webp`)
```text
Widescreen editorial cinema graphic on deep midnight-indigo (#0a0c14) featuring a subtle translucent dark glass camera aperture diaphragm silhouette on the right rim-lit in periwinkle (#818cf8) and cinema rose (#f472b6), balanced by expansive quiet dark negative space on the left for title lockup. Fine 35mm grain, zero embedded text.
```

---

## 5. Core Web Vitals & Media Delivery Rules

- **Hero Frame**: Apply `fetchPriority="high"`, explicit `width` and `height` (or `aspect-[21/9]` wrapper), and descriptive `alt` text (or `alt=""` if purely atmospheric behind headline copy).
- **Below-the-Fold Contact Sheets**: Always include `loading="lazy"`, `decoding="async"`, explicit aspect-ratio containers (`aspect-[16/9]`, `aspect-[4/3]`, `aspect-[1/1]`), and meaningful `alt` text describing the shot subject and framing.
- **Zero-404 Check**: Confirm every referenced `/media/` or `/generated/` file exists on disk with `complete === true && naturalWidth > 0` prior to release.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

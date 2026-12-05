# ASSETS.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across all UI chrome, transport buttons, sliders, and status badges.

| Category | Verified Exports | Default Size / Weight |
| :--- | :--- | :--- |
| Audio & Transport | `Waveform`, `Microphone`, `SpeakerHigh`, `SpeakerSlash`, `Play`, `Pause`, `Stop`, `Equalizer`, `Headphones`, `Broadcast` | `16px–20px`, `regular` / `fill` |
| Lab & Timbre | `SlidersHorizontal`, `Faders`, `Sparkle`, `Translate`, `Globe`, `Clock`, `Pulse` | `16px`, `regular` / `bold` |
| Actions & Chrome | `MagnifyingGlass`, `DownloadSimple`, `Copy`, `Check`, `CheckCircle`, `WarningCircle`, `X`, `ArrowRight`, `ArrowUp`, `ArrowsClockwise`, `Sun`, `Moon`, `BookOpen`, `GearSix`, `Command` | `14px–18px`, `regular` / `bold` |

- Always pass `aria-hidden="true"` to decorative icons paired with visible labels, and provide explicit `aria-label` on icon-only transport buttons (`Play`, `Pause`, `Mute`, `Close`).

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **NEVER draw physical-world subjects using primitive `<svg>` clipart**: Do NOT assemble microphones, studio headphones, acoustic booths, mixing consoles, human portraits, or instruments out of flat `<rect>`, `<circle>`, or `<polygon>` clipart shapes.
- **Verified Media Rule**: Whenever a marketing page depicts real-world recording hardware, studio rooms, or voice talent, use verified local `.webp` studio photography (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, contrast-safe dark scrims, zero external stock placeholder URLs).

---

## 3. Precision Technical Canvas & SVG Craft

For acoustic waveforms, latency sparklines, and frequency envelopes:

1. **Procedural `<canvas>` Discipline**: Scale backing buffers by `window.devicePixelRatio`, round bar coordinates to crisp half-pixels, cap frame rate cleanly to browser vsync, pause offscreen via `IntersectionObserver`, and render crisp static harmonic bars under `prefers-reduced-motion: reduce`.
2. **Collision-Free SVG Telemetry**: Any SVG chart or frequency plot MUST place text annotations inside opaque rounded backdrop pills (`rx="4"`, `fill="var(--surface)"`, `stroke="var(--border)"`) with generous coordinate margins so labels NEVER overlap strokes, gridlines, or neighboring figures.
3. **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums` to every timecode (`00:14.8`), sample rate (`48.0 kHz`), and latency reading (`118 ms`).
4. **Specular Deck Framing**: Frame every acoustic canvas chamber inside a `1px solid var(--border)` container with subtle specular top lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.14)` in Dark mode).

---

## 4. Palette-Locked Studio Photography Prompts (6 Templates)

When generating bespoke `.webp` imagery for Synthesizer editorial sections (always `0` baked-in text or logos):

1. **Hero Acoustic Booth Plinth**: *Minimalist dark obsidian vocal recording studio, anodized matte black condenser microphone suspended over a subtle warm stone desk, faint rim light in cool sky blue `#38bdf8` catching machined aluminum edges, deep `#0c0c0e` shadows, medium-format architectural photography, 16:9, no text.*
2. **Mastering Console Close-Up**: *Macro editorial photograph of brushed obsidian analog studio faders and tactile rotary knobs with subtle white indicator detents, shallow depth of field, specular overhead hairline reflection, `#0c0c0e` and `#16161a` monochrome palette, 4:3, no logos.*
3. **Atmospheric Light-Mode Editorial Portrait**: *Quiet gallery-lit recording studio room in warm off-white plaster `#fafaf9` and pale oak acoustic slats, soft pastel morning skylight casting gentle mint and peach atmospheric diffusion on the wall, serene print-magazine composition, 3:2, no text.*
4. **Multilingual Dubbing Suite**: *Dark architectural cinema foley and voice-dubbing control room viewed from behind a glass partition, subtle cool `#38bdf8` acoustic desk glow against charcoal sound-absorbing baffles `#16161a`, crisp geometric symmetry, 16:9, no text.*
5. **Acoustic Foam & Brass Detail**: *Abstract material study of dark charcoal geometric acoustic diffuser panels `#16161a` illuminated by a narrow grazing beam of ivory studio light `#f5f5f7`, ultra-clean minimalist texture, 1:1, no logos.*
6. **Hardware Interface Still Life**: *Overhead flat-lay of matte obsidian studio monitor headphones resting on dark slate `#0c0c0e` beside braided silver audio cable, crisp studio softbox highlight, high-contrast luxury editorial tone, 4:3, no text.*

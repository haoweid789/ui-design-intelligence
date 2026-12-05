# ASSETS.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Use `@phosphor-icons/react` exclusively across editorial navigation, heritage timeline tabs, paddock filters, and chronometry panels. Prefer crisp `weight="regular"` strokes (`16px–20px`) and `weight="bold"` only on compact `12px–14px` carets and indicators. Never mix secondary icon packages or raw emoji markers.

Verified domain icon set: `Archive`, `BookOpen`, `Certificate`, `ChartLineUp`, `Check`, `CheckCircle`, `Clock`, `Command`, `Copy`, `FlagCheckered`, `Gauge`, `MagnifyingGlass`, `Medal`, `Moon`, `Newspaper`, `SealCheck`, `SlidersHorizontal`, `Sun`, `Timer`, `Trophy`, `Wrench`, `X`, `ArrowRight`, `ArrowUp`, `CaretDown`.

---

## 2. Strict Anti-Cartoon-SVG Mandate

**ZERO CLIPART VEHICLE SVGs**: Never draw classic coupes, wire wheels, sculpted fenders, racing helmets, engines, or concrete gallery halls using primitive `<svg>` polygons, lines, or flat clipart silhouettes.

Every physical automotive subject MUST render a verified local `.webp` studio photograph or 3D render from `public/media/` (`fetchPriority="high"` on the hero LCP asset, locked `aspect-ratio: 16 / 9` for `CLS === 0`, `object-fit: cover`, descriptive `alt` text, and calibrated chiaroscuro gradient scrims for WCAG AA/AAA copy legibility).

Verified Hero Studio Plate:
- `/images/hero-heritage.webp` — Classic coachbuilt racing-crimson grand touring coupe photographed in pure side profile inside a stark chiaroscuro vault cut by a diagonal shaft of natural light.

---

## 3. Precision Telemetry SVG Standard (Data Charts Only)

Vector `<svg>` illustrations are strictly reserved for **lap sector speed curves, torque telemetry charts, and sparklines**:
- Frame telemetry blocks with `1px solid var(--border)` and top specular hairline lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`).
- Render labeled sector/speed grids (`--chart-grid`) with `JetBrains Mono` `tabular-nums` axis captions.
- Place every plotted annotation inside an opaque `rx="0"` plinth box (`fill="var(--sd-plinth)"`, `stroke="var(--border)"`) clear of curves and neighboring labels so zero text collisions occur.
- Pause ambient telemetry pulses offscreen (`[data-offscreen="true"]`) and flatten animations under `prefers-reduced-motion: reduce`.

---

## 4. Six Palette-Locked Chiaroscuro Media Prompt Templates

Use these brand-safe prompts when creating additional local `.webp` photography (zero text, zero badges, zero third-party emblems):

1. **Chiaroscuro Heritage Side Profile (`16:9`)**: *"Original 1960s hand-beaten Italian grand touring coupe finished in deep gloss racing crimson with silver spoked wire wheels, parked in pure side profile inside a stark dark architectural concrete gallery pierced by a single razor-sharp diagonal shaft of sunlight, medium-format chiaroscuro photography, zero badges, zero text."*
2. **Engine Bay Velocity Stacks (`4:3`)**: *"High-contrast monochrome studio macro photograph of twelve polished aluminum intake velocity stacks on a classic hand-assembled V12 racing engine, crisp raking side light against deep obsidian shadow, archival editorial print aesthetic, zero logos."*
3. **Paddock Chronometer & Leather Wheel (`4:3`)**: *"Minimalist close-up of a riveted wood-rimmed steering wheel, brushed aluminum gated shift lever, and analog black-dial tachometer needle resting at redline inside a shadowed heritage cockpit, dramatic chiaroscuro light, zero brand emblems."*
4. **Endurance Pit Lane Night Study (`16:9`)**: *"Dramatic black-and-white editorial photograph of a darkened historic endurance pit lane after rain, lone warm overhead work lamp reflecting off wet dark asphalt and aluminum tool chest, atmospheric grain, zero sponsor signage."*
5. **Coachbuilt Aluminum Buck (`4:3`)**: *"Hand-formed unpainted raw aluminum fender curving over a traditional wooden coachbuilding buck inside a quiet sunlit Italian workshop, stark shadow contrast, architectural museum lighting, zero text."*
6. **Gallery White Exhibition Plinth (`16:9`)**: *"Minimalist gallery-white concrete exhibition hall with crisp architectural shadows and honed travertine stone floor prepared for vintage motorsport retrospective, clean museum daylight, zero signage."*

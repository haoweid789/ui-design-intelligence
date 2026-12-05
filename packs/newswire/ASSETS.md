# ASSETS.md — Newswire Icons, Photography & Precision SVG Craft (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

- **Default Library**: Use `@phosphor-icons/react` exclusively across every template and preview.
- **Stroke & Weight Discipline**:
  - Standard UI & navigation icons: `weight="regular"` at `16px–20px`.
  - Compact micro-indicators, carets, and status badges: `weight="bold"` at `12px–14px`.
  - Saved bookmarks or active toggles: switch between `weight="regular"` and `weight="fill"` (`BookmarkSimple`).
- **Recommended Verified Exports**: `Newspaper`, `Broadcast`, `Globe`, `Clock`, `BookmarkSimple`, `MagnifyingGlass`, `CaretDown`, `ArrowRight`, `ArrowUp`, `ArrowUpRight`, `Check`, `CheckCircle`, `Copy`, `X`, `SlidersHorizontal`, `Sun`, `Moon`, `Command`, `Lightning`, `FileText`, `ShieldCheck`, `WarningCircle`, `Plus`, `Funnel`.
- **Accessibility**: Always pass `aria-hidden="true"` on decorative icons inside labeled buttons/links, or provide an `aria-label` on icon-only controls.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER** draw real-world editorial subjects—buildings, parliament halls, cameras, broadcast desks, cargo ports, weather landscapes, world maps with crude polygons, or human figures—using primitive clipart `<svg>` shapes.

- Real-world photography and editorial plates MUST be real verified local `.webp` images stored in `public/media/` with:
  - `fetchPriority="high"` on the primary above-the-fold hero LCP photo.
  - Explicit `aspect-ratio` (`16 / 9` or `4 / 3`) and `object-fit: cover` to guarantee `CLS === 0`.
  - Descriptive `alt` attributes detailing the journalistic scene (never empty unless purely decorative).
  - Calibrated contrast scrims (`rgba(17, 17, 17, 0.72)` bottom gradient) whenever text overlays photography.
- **FORBIDDEN**: External stock placeholder services, unverified hotlinked image URLs, or empty gray boxes labeled with filler text.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When Newswire renders technical editorial data graphics (24-hour dispatch velocity charts, bureau latency sparklines, desk volume distributions):

1. **Specular Hairline Framing**: Wrap charts in crisp `1px solid var(--border)` containers with `2px solid var(--nw-rule-ink)` top caps and subtle `inset 0 1px 0` top highlights—never floating fuzzy shadows.
2. **Labeled Coordinate Grids**: Include clean dashed horizontal/vertical gridlines (`var(--chart-grid)`), readable UTC timestamps (`00:00`, `06:00`, `12:00`, `18:00`, `NOW`), and `font-variant-numeric: tabular-nums`.
3. **Opaque Pill Label Backdrops (Zero Collisions)**: Every inline SVG annotation or peak callout MUST sit inside an opaque rounded `<rect rx="4">` backdrop (`fill="var(--background)"` with `stroke="var(--border)"`) positioned with generous coordinate clearance so text NEVER touches plot strokes, axes, or adjacent pills.
4. **Offscreen Pause**: Any animated SVG beacon or flowing dash indicator MUST pause when `[data-offscreen="true"]` is set via `IntersectionObserver`, and render crisp static geometry under `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Photography Prompts (6 Templates)

When commissioning or generating local `.webp` assets for Newswire surfaces, lock framing and color grading to neutral monochrome press tones accented solely by restrained warm amber (`#d97706`) or crimson broadcast lighting:

1. **Global Shipping & Trade Lead (`16:9`)**: *Editorial documentary wide shot of an international container port at dawn, crisp overcast neutral lighting, muted slate steel cranes and dark hulls, subtle warm amber navigation beacons on the horizon, sharp 35mm photojournalism lens, zero text or logos.*
2. **Central Bank Briefing Room (`16:9`)**: *High-contrast photojournalistic wide angle of a modern architectural press hall before an economic briefing, clean white stone columns, muted charcoal seating rows, subtle warm amber wall wash, crisp depth of field, zero visible brand logos or signage.*
3. **Renewable Grid Infrastructure (`4:3`)**: *Documentary aerial perspective of offshore wind turbines emerging from calm slate-gray sea mist at sunrise, restrained silver and graphite palette with one narrow band of warm amber horizon light, crisp fine-grain editorial photography, zero text.*
4. **Broadcast Control Desk (`16:9`)**: *Overhead editorial still of a minimalist newsroom broadcast desk, matte charcoal audio faders, crisp white paper wire printouts, subtle crimson tally indicator dot glowing quietly in focus, high-contrast studio press lighting, zero logos or screen text.*
5. **Climate Field Research Station (`4:3`)**: *Sharp documentary photograph of a high-altitude atmospheric monitoring dome on pale limestone terrain under clear crisp light, neutral grays and pure whites, subtle warm ochre geological strata, realistic lens rendering, zero watermarks.*
6. **Fiber-Optic Submarine Cable Vessel (`16:9`)**: *Documentary maritime press photograph of a deep-sea cable-laying vessel deck in overcast North Atlantic light, clean industrial steel textures, subtle amber safety striping, crisp neutral white sky, high-resolution editorial framing, zero text.*

# ASSETS.md — Sportline — Athletic Retail (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Import all icons exclusively from `@phosphor-icons/react` (verified named exports only).

| Domain Concept | Verified Phosphor Export | Recommended Size |
| :--- | :--- | :--- |
| Shopping Bag & Checkout | `Bag`, `ShoppingBagOpen`, `Trash` | `16px` |
| Performance Footwear & Drop | `Sneaker`, `Flame`, `Lightning`, `Timer` | `16px`–`18px` |
| Quantity & Sizing | `Plus`, `Minus`, `Ruler`, `CheckCircle` | `14px`–`16px` |
| Navigation, Search & Filters | `MagnifyingGlass`, `Command`, `CaretDown`, `SlidersHorizontal`, `BookOpen` | `16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate & Verified Studio Media

1. **MANDATORY STUDIO FOOTWEAR PHOTOGRAPHY**: `public/images/hero-runner.webp` (`/images/hero-runner.webp`) is a verified studio photograph of a sculpted white carbon-plated running shoe suspended over a brutalist concrete plinth. Every Sportline hero MUST embed it via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio` for `CLS === 0`, calibrated dark gradient scrim for overlaid typography, descriptive `alt`).
2. **NEVER draw footwear, garments, or athletes with primitive `<svg>` polygons**: Flat clipart sneakers or torso outlines are strictly banned.
3. **External Stock Placeholders Forbidden**: Never embed external stock placeholder domains or bare placeholder boxes.

---

## 3. Precision Technical SVG & Biomechanical Telemetry Rules

When displaying midsole energy-return charts or foam cushioning gauges inside spec drawers:
1. **Opaque Label Pills**: Place every metric label (`88% RETURN`, `184 G`) inside an opaque `<rect rx="2">` or `<rect rx="4">` pill filled with `var(--card)` and stroked with `var(--border)` so labels never overlap grid lines.
2. **Tabular Monospace**: Format every telemetry figure with `JetBrains Mono` and `font-variant-numeric: tabular-nums`.
3. **Offscreen Pause & Reduced Motion**: Pause repeating drop indicator pulses inside `[data-offscreen="true"]` and honor `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Image Prompt Templates (6 Prompts)

1. **Flagship Carbon Runner Plinth (Hero)**: *"Sculptural editorial studio photograph of a pure matte-white knit carbon-plated marathon running shoe hovering slightly above a raw brutalist grey concrete block, dark charcoal architectural backdrop, crisp directional key light, subtle carbon weave detail in midsole cutout, zero logos or text, 16:10 aspect ratio."*
2. **Track Sprint Spike Study**: *"Minimalist top-down studio photograph of matte-black aerodynamic track sprint spike with crimson carbon outsole plate resting on pale concrete plinth, stark monochrome shadow, zero logos, 4:3 aspect ratio."*
3. **Trail Grip Outsole Detail**: *"Macro industrial studio photograph of rugged dark-charcoal trail running lug outsole resting on light grey basalt stone, high-contrast directional studio light, zero branding, 4:3 aspect ratio."*
4. **Technical Wind Shell Garment**: *"Architectural fashion still-life of folded matte-black waterproof technical running shell jacket on a pale neutral concrete table with one crisp crimson zipper pull, diffused studio daylight, zero logos, 4:3 aspect ratio."*
5. **Carbon Plate Material Cutaway**: *"Minimalist industrial design photograph of exposed matte carbon-fiber spring plate resting next to white beaded performance foam block on pure white seamless surface, crisp contact shadow, zero text, 16:9 aspect ratio."*
6. **Member Club Flagship Space**: *"Brutalist monochrome athletic showroom interior with raw concrete footwear plinths, recessed linear ceiling light, stark black steel garment rail, calm museum stillness, no signage or logos, 16:9 aspect ratio."*

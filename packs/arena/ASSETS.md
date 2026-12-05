# Arena — Console Store Assets & Media Governance (`ASSETS.md` v2.2.0)

Arena pairs **real studio hardware photography / 3D `.webp` renders** with crisp `@phosphor-icons/react` UI iconography and precision telemetry graphics.

---

## 1. Iconography Standard (`@phosphor-icons/react`)

- Use `@phosphor-icons/react` exclusively across navigation, action pills, status badges, telemetry tiles, and drawers.
- Recommended icon set for console storefronts:
  - Hardware & Storefront: `GameController`, `Monitor`, `Cpu`, `HardDrive`, `SpeakerHigh`, `Sliders`, `Package`, `Tag`, `ShoppingBag`, `ShieldCheck`
  - Controls & Navigation: `Command`, `MagnifyingGlass`, `CaretLeft`, `CaretRight`, `CaretDown`, `ArrowRight`, `ArrowUp`, `X`, `Check`, `CheckCircle`, `Plus`, `Minus`, `Heart`, `BookmarkSimple`
  - Telemetry & System: `Lightning`, `Clock`, `Sparkle`, `Warning`, `Globe`, `Moon`, `Sun`, `Copy`, `BookOpen`, `Gear`
- Weight discipline: use `weight="regular"` or `weight="bold"` for UI chrome controls (`14px`–`18px`), `weight="fill"` selectively for active states (`Heart` saved, `Lightning` performance badge, `CheckCircle` verified).
- Always mark decorative icons inside labeled buttons with `aria-hidden="true"`.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw real-world physical subjects using primitive clipart `<svg>` polygons, rectangles, or flat vector outlines.** This prohibition strictly covers:
- Game controllers, consoles, headsets, displays, and NVMe enclosures
- Esports arenas, architectural interiors, stadiums, and landscapes
- Characters, garments, vehicles, weapons, food, or cinema stills

All hardware and showcase photography slots MUST embed verified local `.webp` studio renders or high-resolution photography from `public/media/` or `public/generated/`:
- Set `fetchPriority="high"` on the primary above-the-fold hero `<img>`.
- Lock container `aspect-ratio` (`16 / 9` for hero renders, `4 / 3` or `16 / 9` for hardware cards) with `object-fit: cover` so `CLS === 0`.
- Apply directional contrast scrims behind overlaid typography so text contrast exceeds `7:1`.
- Never embed external stock placeholder URLs or bare text boxes in place of media.

### Verified Included Hero Media
- `/images/hero-esports.webp` (`1280×714`, `aspect-ratio: 16 / 9`): Studio 3D render of a matte carbon-weave tactile wireless controller with brushed metallic plate and luminous emerald/gold accent seams hovering over an illuminated hexagonal esports plinth in a darkened arena.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering non-photographic technical graphics (frame-pacing `<Sparkline />`, storage allocation bars, polling response graphs):
1. **Specular Framing**: Wrap telemetry panels in `1px solid var(--border)` with `inset 0 1px 0 rgba(242, 246, 255, 0.14)` top catchlight.
2. **Zero Text Collisions**: Every SVG axis or data callout MUST sit inside an opaque rounded label pill (`rx="4"`) spaced away from polylines and neighboring labels—never allow overlapping strings or concatenated numerals.
3. **Tabular Numerals & Units**: Always apply `font-family: var(--font-mono); font-variant-numeric: tabular-nums;` with explicit units (`FPS`, `Hz`, `ms`, `GB`).
4. **Screen-Reader Parity**: Every `<svg role="img">` telemetry graphic includes an `aria-label` and an accompanying `.sr-only` data summary `<table>`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these prompts when generating additional verified local `.webp` assets in `public/media/` (zero baked-in text, logos, or watermarks):

1. **Flagship Console Tower Showcase (`16:9`)**:
   > Minimalist matte-black and brushed-slate next-generation vertical gaming console standing on a midnight-navy architectural plinth (`#0a0f1c`), thin subtle electric cobalt (`#0070d1`) and crisp cyan (`#38bdf8`) edge light slit along the chassis vent, dramatic low-key studio rim lighting, shallow depth of field, photorealistic product render, zero text, zero logos.
2. **Tactile Controller Studio Close-Up (`16:9`)**:
   > Macro studio product photograph of a carbon-textured wireless gaming controller resting on dark anodized aluminum (`#0a0f1c`), sculpted adaptive shoulder triggers, soft cyan optical rim highlight (`#38bdf8`), moody cinema spotlighting, clean composition with negative space on the left for typography, zero text, zero watermarks.
3. **Spatial Audio Headset Plinth (`4:3`)**:
   > Sculpted matte midnight-navy and dark gunmetal over-ear spatial gaming headset mounted on a minimal geometric stand, soft cobalt bounce light (`#0070d1`), plush acoustic earcups, crisp industrial design studio photography, dark clean background (`#0d1424`), zero logos, zero text.
4. **Sci-Fi Orbital Key Art — Valkyrie Zero (`16:9`)**:
   > Wide cinematic atmospheric concept render of a lone orbital starfighter approaching a ringed ice-blue megastructure above a dark sapphire nebula, crisp cyan thruster glow (`#38bdf8`) against deep navy space (`#0a0f1c`), high-craft science-fiction key art composition, zero typography, zero UI elements.
5. **High-Speed Night Racing Key Art — Helios Drift (`16:9`)**:
   > Low-angle wet asphalt night street racing photography of a sleek carbon-fiber prototype coupe sweeping past cool cobalt architectural stadium lights (`#0070d1`), crisp wet reflections, subtle cyan rim highlights (`#38bdf8`), cinematic motion blur on tarmac, photorealistic, zero brand badges, zero text.
6. **High-Speed NVMe Expansion Module (`4:3`)**:
   > Precision anodized dark-navy aluminum M.2 heatsink module with micro-milled cooling fins photographed diagonally on a clean charcoal studio slab, subtle cyan specular highlight (`#38bdf8`), industrial hardware macro photography, razor-sharp focus, zero printed text or brand marks.

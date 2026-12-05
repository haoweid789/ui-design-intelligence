# ASSETS.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

Use verified exports from `@phosphor-icons/react` exclusively across console chrome navigation, cartridge vaults, and HUD indicators:

- **Navigation & Hardware**: `GameController`, `Cpu`, `Circuitry`, `FloppyDisk`, `HardDrive`, `Lightning`, `MagnifyingGlass`, `SlidersHorizontal`, `BookOpen`, `ArrowRight`, `ArrowUp`, `X`, `Sun`, `Moon`
- **Cartridges & Guides**: `Trophy`, `Star`, `Sparkle`, `ShieldCheck`, `CheckCircle`, `WarningCircle`, `Check`, `Copy`, `Key`, `TerminalWindow`, `CaretDown`, `Trash`

Weight pairing: `weight="bold"` (`16px–18px`) for beveled switches and HUD telemetry icons, `weight="fill"` strictly for active rating stars and saved-slot markers.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER** draw physical game consoles, controllers, television sets, characters, vehicles, or people using primitive cartoon `<svg>` polygons or clipart paths.

- Physical hardware photography or 3D box-art renders MUST use verified local `.webp` assets in `/media/` with `fetchPriority="high"` on Hero LCP, locked `aspect-ratio`, `CLS === 0`, and contrast-safe scrims.
- Zero external stock placeholder URLs or empty dashed image boxes anywhere in templates or docs.

---

## 3. Precision Technical PCB & HUD SVG Craft Rules

Console01's signature Hero centerpiece uses **schematic PCB circuit traces and coordinate telemetry**:
1. **Opaque Label Backdrops**: Every hardware callout rendered inside an SVG (`64-BIT BUS`, `128 KB SRAM`, `60 FPS`) MUST rest on an opaque rounded pill (`rx="4"`, solid dark `#151724` fill, `1px` border) positioned clear of every trace path so zero text overlaps lines or sibling labels.
2. **Tabular Numerals**: Format all scores, memory block counts, and clock speeds with `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")`.
3. **Directional Bevel Frame & Offscreen Pause**: Frame technical SVGs inside `.c1-bevel-panel` and attach an `IntersectionObserver` setting `data-offscreen="true"` when outside the viewport so animated signal dashes pause cleanly.

---

## 4. Palette-Locked Studio Media Prompts (6 Templates)

Use these prompts when creating optional verified local `.webp` studio renders for `console01`:

1. **Brushed-Periwinkle Console Faceplate**: *"Macro studio hardware render of a 2001 brushed-periwinkle anodized aluminum game console faceplate on dark carbon-indigo `#151724` studio plinth, single recessed glowing amber `#f59e0b` power LED, subtle ventilation louvers, crisp industrial design lighting, no brand text or logos."*
2. **Translucent Indigo Cartridge**: *"Studio product photograph of a futuristic translucent periwinkle-indigo `#818cf8` ROM game cartridge standing upright on dark metallic grid, visible gold circuit contact pins, subtle rim lighting, no text or trademark labels."*
3. **Memory Card Module**: *"Close-up industrial render of a compact brushed-chrome memory card unit with crisp beveled corners and an amber LED read-indicator bar on matte carbon background, clean studio shadows, no text."*
4. **CRT Scanline Arcade Monitor**: *"Minimalist architectural studio photograph of an unbranded silver-metallic cube CRT reference monitor displaying geometric periwinkle and amber wireframe radar vectors in a dimly lit studio, sharp reflections, no logos."*
5. **Y2K Tactile Optical Disc**: *"Iridescent silver metallic game demo disc resting beside a translucent indigo jewel case on brushed steel surface, amber accent specular reflection, crisp macro studio photography, no printed text."*
6. **Hardware Circuit Macro**: *"Overhead macro photograph of a matte deep-indigo printed circuit board with crisp gold-amber solder traces and precision microchip array, subtle studio key light, architectural electronics photography, no logos."*

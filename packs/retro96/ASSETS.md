# Retro96 — Assets, Icons & Visual Media Standard (v2.2.0)

This specification governs icon imports, precision technical diagrams, and studio photography across all **Retro96 — 1996 Web Catalog** interfaces.

---

## 1. Icon Library Contract (`@phosphor-icons/react`)

- Use `@phosphor-icons/react` exclusively across every application shell, ribbon card, configurator control, and icon-label footer.
- Prefer `weight="bold"` or `weight="regular"` at `14px`, `16px`, `18px`, or `20px` so icons read cleanly beside hard `1px` borders and uppercase `Space Grotesk` headings.
- Always pass `aria-hidden="true"` on decorative icons adjacent to visible labels, and provide `aria-label` on icon-only controls.
- Verified core Retro96 icon vocabulary:
  - Hardware & catalog lines: `Desktop`, `DesktopTower`, `Laptop`, `HardDrives`, `Cpu`, `Memory`, `Monitor`, `HardDrive`, `FloppyDisk`, `Printer`, `Broadcast`
  - Navigation & actions: `House`, `MagnifyingGlass`, `SlidersHorizontal`, `ListBullets`, `Tag`, `BookOpen`, `GearSix`, `PhoneCall`, `ShoppingCart`, `Wrench`, `ArrowRight`, `ArrowUp`, `ArrowCounterClockwise`, `Copy`, `Check`, `X`
  - Status & awards: `CheckCircle`, `Warning`, `Clock`, `SealCheck`, `Medal`, `ShieldCheck`, `Info`, `Sun`, `Moon`
- **NEVER** import unverified or third-party-named icon exports, and never substitute raw Unicode emojis for navigation controls.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**ZERO CLIPART SVGS FOR PHYSICAL SUBJECTS:**
Never draw desktop PCs, CRT monitors, towers, keyboards, laptops, server racks, circuit boxes, desks, people, or physical objects using primitive `<svg>` rectangles, polygons, or flat outline clipart. Primitive clipart SVGs undermine commercial polish and immediately fail design review.

- Whenever a page displays physical enterprise hardware photography, render verified local `.webp` studio assets stored under `public/media/retro96-*.webp` via `<img>` with:
  - `fetchPriority="high"` on the hero LCP visual
  - Explicit `width`, `height`, and locked CSS `aspect-ratio` (`4 / 3` period framing) so `CLS === 0`
  - Crisp `0px` rectangular crop with hard `2px 2px 0 #000000` bevel border (never rounded photo corners!)
  - Descriptive `alt` attributes and high-contrast caption bars (`>= 7:1`).
- Never reference external stock placeholder URLs or bare placeholder text blocks.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering technical data visuals (such as the **1996 Benchmark Bar Chart**, `<Sparkline>`, or memory throughput diagrams) via `<svg>`:

1. **Structural Framing**: Mount every SVG inside a `1px solid var(--border)` frame with optional hard `2px 2px 0` catalog bevel—never floating loosely on blank whitespace.
2. **Labeled Coordinate Grid**: Draw explicit vertical or horizontal reference gridlines (`stroke="var(--chart-grid)"`) with clear numeric unit headers (`SPECint-96 Index`, `MHz`, `MB/s`).
3. **Opaque `0px` Label Backdrops**: Every numeric readout placed on or near bars/lines MUST sit inside an opaque `0px` `<rect>` backdrop (`fill="var(--r9-card)" stroke="var(--border)"`) with generous coordinate clearance so labels NEVER overlap bars, gridlines, or neighboring text.
4. **Tabular Numerals & Accessibility**: Apply `font-variant-numeric: tabular-nums` to all numeric SVG text, set `role="img"` + descriptive `aria-label` on the `<svg>`, and pair complex charts with a screen-reader-accessible summary table.

---

## 4. Six Palette-Locked Studio Photography Prompt Templates

Use these brand-safe prompts when generating local `.webp` studio hardware renders for `public/media/retro96-*.webp` (zero third-party logos or baked-in text):

1. **Hero Enterprise Workstation (`retro96-hero.webp`, 4:3)**:
   `Overhead three-quarter studio product photograph of a fictional 1996 beige industrial desktop workstation tower and flat-square beige CRT display on a seamless matte light-sage paper sweep (#e8ebd5), crisp neutral studio key lighting, sharp architectural chassis vents, blank faceplate with zero logos or text, clean commercial catalog photography, 8k sharp focus.`
2. **Kestrel Workstation (`retro96-kestrel.webp`, 4:3)**:
   `Studio catalog photograph of a compact horizontal 1996 warm-putty desktop computer chassis with twin 3.5-inch drive bays and dark graphite power button, isolated on a flat soft salmon-tinted paper backdrop (#e09696), hard crisp studio lighting, zero branding, zero text, catalog product still life.`
3. **Northstar Tower (`retro96-northstar.webp`, 4:3)**:
   `Studio catalog photograph of a tall 1996 enterprise full-tower beige computer enclosure with louvered front intake grille and recessed optical bays, photographed straight-on against a flat warm peach studio background (#ebb084), sharp industrial product lighting, zero logos or labels.`
4. **Vesper Portable (`retro96-vesper.webp`, 4:3)**:
   `Three-quarter product photograph of a chunky 1996 charcoal-and-putty clamshell portable computer open at 110 degrees showing an abstract geometric dark-slate grid screen, set on a matte pastel sage surface (#c8d3a8), crisp studio lighting, zero trademarks, zero text.`
5. **Arbor Server (`retro96-arbor.webp`, 4:3)**:
   `Studio product photograph of a wide 1996 departmental pedestal server chassis with lockable front perforated metal door and four hot-swap SCSI drive caddies, placed on a clean pale sky-blue paper backdrop (#a9c4d6), crisp technical lighting, no text, no logos.`
6. **Peripheral & Storage Kit (`retro96-storage.webp`, 4:3)**:
   `Knolling overhead studio photograph of 1996 beige external SCSI drive enclosure, coiled PS/2 keyboard cable, ceramic processor heat sink, and blank 3.5-inch diskettes arranged in a rigid orthogonal grid on pure white paper (#ffffff), crisp hard studio lighting, zero trademarks.`

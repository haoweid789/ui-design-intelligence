# Showcase — Masonry Gallery — Assets, Media & Iconography (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

All UI controls, gallery overlays, filter bars, and palette inspectors MUST use verified exports from `@phosphor-icons/react`:

| Role | Verified Export | Default Weight / Size |
| :--- | :--- | :--- |
| Like / Appreciation | `Heart` | `regular` (idle), `fill` (liked) / `16px` |
| Save / Collect | `BookmarkSimple` | `regular` (idle), `fill` (saved) / `16px` |
| View Counter | `Eye` | `regular` / `14px` |
| Search & `⌘K` | `MagnifyingGlass` | `bold` / `16px` |
| Filter Rail | `SlidersHorizontal` | `regular` / `16px` |
| Palette Swatch Inspector | `Palette`, `Eyedropper` | `regular` / `16px` |
| Copy / Confirmation | `Copy`, `Check` | `bold` / `14px` |
| Navigation / Actions | `ArrowUpRight`, `CaretDown`, `X`, `Command` | `bold` / `14px` |
| Talent & Studio Hiring | `Briefcase`, `Sparkle`, `SquaresFour`, `Sun`, `Moon` | `regular` / `16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw physical-world subjects using primitive `<svg>` polygons, circles, or clipart outlines.** This strictly forbids flat SVG approximations of:
- 3D sculptures, industrial hardware, furniture, ceramics, or architectural rooms
- Garments, portraits, food, vehicles, or photographic scenes

Every physical gallery centerpiece and editorial photography slot MUST embed verified local `.webp` studio renders or high-craft photography (`fetchPriority="high"` on the hero LCP image, `object-fit: cover`, locked `aspect-ratio` such as `4 / 3` so `CLS === 0`, zero baked-in watermark text, and contrast-safe author capsules).

- **Verified Local Hero Asset**: `/images/hero-sculpture.webp` — matte frosted glass, cobalt, and terracotta modular geometric sculpture hovering over a studio white plinth.

---

## 3. Precision Technical & Typographic Specimen SVG Rules

When rendering abstract UI system specimens, typographic posters, grid diagrams, or color-balance studies inside masonry shots:
1. Frame every tile with clean `12px` radius (`var(--radius)`), locked `4:3` or `4:5` aspect ratio, and subtle specular hairline edges (`1px solid rgba(13,12,34,0.06)` in Light mode, `inset 0 1px 0 rgba(255,255,255,0.12)` in Dark mode).
2. Place every SVG badge or coordinate tag inside an opaque rounded backdrop pill (`rx="6"`) with generous coordinate clearance so text NEVER overlaps curves, gridlines, or sibling labels.
3. Enforce `font-variant-numeric: tabular-nums` on every hex value, ratio label, and counter.
4. Never use external stock placeholder URLs or bare empty placeholder boxes.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these prompts when generating additional `.webp` gallery assets for Showcase projects (locked to pure `#ffffff` / warm stone `#f8f7f4` backdrops and harmonious accent pops):

1. **Hero Modular Glass & Matte Sculpture (4:3)**:
   `Minimalist 3D studio product render of interlocking frosted acrylic, matte cobalt blue, and coral-terracotta geometric forms floating subtly above a crisp white architectural plinth, soft museum key lighting, pure off-white #f8f7f4 cyclorama, ultra-sharp material refraction, zero text, zero logos.`
2. **Editorial Type Foundry Poster Specimen (4:5)**:
   `Overhead studio photograph of thick uncoated cotton paper editorial typography poster on warm light stone table, deep obsidian ink #0d0c22 high-contrast serif specimen with a single rose-crimson #d92b6b registration mark, natural raking daylight shadows, zero brand logos.`
3. **Industrial Ceramic Vessel Study (4:3)**:
   `Architectural still life photography of three matte porcelain geometric vessels glazed in chalk white, plum charcoal #3a3546, and warm alabaster #f8f7f4 on a clean white gallery pedestal, soft diffused daylight, clean shadow falloff, zero text.`
4. **Packaging & Print Identity Flatlay (4:3)**:
   `Crisp studio flatlay of minimalist stationery boxes, blind-debossed heavy white card stock, muted lilac-grey tissue paper #eeedf2, and a deep obsidian ink belly band #0d0c22 with subtle rose foil edge #d92b6b, clean overhead lighting, zero readable trademarks.`
5. **Tactile Material Swatch Stack (4:3)**:
   `Macro studio photograph of stacked architectural material samples: brushed anodized aluminum, frosted polycarbonate, matte terracotta clay, and cream linen paper arranged in a crisp diagonal step on pure #ffffff seamless backdrop, gallery softbox lighting.`
6. **Kinetic Exhibition Light Study (4:3)**:
   `Abstract studio light refraction photograph projecting crisp caustic prism lines in cobalt, rose-crimson, and warm amber across a matte white plaster gallery wall, architectural composition, clean negative space, zero text.`

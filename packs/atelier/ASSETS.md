# ASSETS.md — Atelier — Luxury Gallery Media & Iconography Protocol (v2.2.0)

Photography and sculptural objects carry 100% of the visual drama in Atelier. Every asset must respect the `4:5` editorial proportion, warm `#f8f7f5` stone plinth lighting (or `#141413` gallery-night lighting), and strict zero-trademark brand safety.

---

## 1. Mandatory Asset & Icon Enforcement Table

| Slot Type | Required Implementation | Forbidden Pattern |
| :--- | :--- | :--- |
| **Campaign Hero & Editorial Plates** | Verified local `<img>` from `public/media/atelier-*.webp` or `public/generated/atelier-*.webp` (`4:5` or `16:9`, explicit `width`/`height`, `complete && naturalWidth > 0`) | External stock placeholder domains, unverified third-party hotlinks, or empty text placeholder boxes |
| **Product Packshot Silhouettes** | Crisp `4:5` studio packshots staged on warm stone `#f8f7f5` (or architectural CSS-variable studio plinth compositions in starter demos) | Cluttered lifestyle clutter behind packshots, rounded corners, or artificial drop-shadow halos |
| **Interface Icons (`14px`–`20px`)** | `@phosphor-icons/react` exclusively (`Bag`, `MagnifyingGlass`, `X`, `Plus`, `Minus`, `ArrowRight`, `CaretDown`, `Check`, `Copy`, `SlidersHorizontal`, `Heart`, `Sun`, `Moon`, `Sparkle`, `ShieldCheck`, `Warning`, `CheckCircle`, `Compass`, `LockSimple`, `Calendar`, `MapPin`) | Mixed icon libraries, raw emoji glyphs, or ASCII arrows (`->`) |
| **Analytics & Allocation Trends** | `<Sparkline />` (`role="img"`, `aria-label`, bound to `--chart-1..5`) + semantic `<StatusBadge />` | Multi-hue rainbow gradients or unlabeled decorative SVGs |
| **Maison Wordmark** | Clean tracked uppercase typography (`MAISON VESPER`, `NORTHSTAR ATELIER`) or custom geometric SVG monogram | Borrowed fashion-house or hardware trademarks |

---

## 2. Procedural SVG & Icon Discipline

1. **Stroke & Weight Consistency**:
   - Use `weight="light"` or `weight="regular"` across navigation, bag controls, close buttons, and disclosure toggles so icons match Atelier's `1px` architectural hairline grammar.
   - Reserve `weight="fill"` exclusively for active saved-wishlist `Heart` states or semantic status indicators (`CheckCircle`, `Warning`).
   - Attach `aria-hidden="true"` to every icon accompanied by visible text; icon-only buttons MUST declare an explicit `aria-label`.
2. **Studio Plinth Packshots (Bespoke Photography Only — Zero Clipart SVGs)**:
   - NEVER draw garments, accessories, or sculptural objects using flat clipart `<svg>` polygons or outline drawings. Every lookbook hero plate, collection packshot tile, and archive dossier MUST render a verified local `4:5` studio `.webp` photograph staged on warm travertine stone (`#f8f7f5` / `#141413`) with `object-fit: cover`, locked `aspect-[4/5]` (`CLS === 0`), and `fetchPriority="high"` on the primary hero plate.
3. **Contrast-Safe Photographic Scrims**:
   - Any icon or caption floating directly over campaign photography must sit on `var(--at-overlay-scrim)` with `var(--at-overlay-ink)` (`#ffffff` / `#f8f7f5`) to guarantee legibility across bright studio highlights.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Prepend this shared art-direction anchor before invoking `image-generator` so every generated `.webp` asset integrates seamlessly with Atelier's monochrome gallery palette:

> **Shared Style Anchor**: `Minimalist architectural luxury editorial photography. Palette harmonized with pure gallery white (#ffffff), warm stone travertine (#f8f7f5), obsidian black (#0a0a0a), muted slate (#6e6c68), and subtle warm bronze-taupe (#8a7967) accents. Crisp medium-format studio lighting, sharp micro-texture, generous negative space, razor-clean composition, zero gradients, zero neon, zero embedded typography, zero logos or third-party trademarks.`

### Template 1 — Campaign Hero Monograph Plate (`4:5` → `public/generated/atelier-campaign-hero.webp`)
```text
Full-length medium-format editorial portrait of {GARMENT_OR_SUBJECT} standing inside a quiet brutalist limestone gallery with soft directional north-window daylight, crisp tailored black wool silhouette casting a calm architectural shadow across pale travertine (#f8f7f5) floors, understated warm bronze hardware detail (#8a7967). Severe serene composition, clean upper third, zero text or logos.
```

### Template 2 — Studio Packshot Tile (`4:5` → `public/generated/atelier-packshot-<slug>.webp`)
```text
Minimalist e-commerce studio packshot of {OBJECT_OR_GARMENT}, centered with generous uniform margins on a completely flat seamless warm off-white stone surface (#f8f7f5), soft diffused overhead gallery light revealing tactile matte black leather and brushed bronze-taupe (#8a7967) clasp craftsmanship, subtle natural contact shadow beneath base only, zero props, zero text.
```

### Template 3 — Gallery Night Hardware / Object Plate (`16:9` → `public/generated/atelier-night-object.webp`)
```text
Sculptural architectural still-life photograph of {FLAGSHIP_OBJECT} resting on a honed matte obsidian stone plinth (#141413) against a deep gallery-night studio backdrop (#0a0a0a), precision edge rim-lighting highlighting anodized aluminum and warm brushed bronze (#8a7967) tolerances, museum exhibition lighting, razor-sharp depth, zero reflections of text or branding.
```

### Template 4 — Atelier Craftsmanship & Material Macro (`4:3` → `public/generated/atelier-craft-<slug>.webp`)
```text
Architectural close-up editorial study of {MATERIAL_DETAIL}, hand-stitched charcoal cashmere selvedge resting beside travertine stone and antique bronze tailor shears (#8a7967) on a pale linen worktable (#f8f7f5), quiet diffused studio light, high tactile fidelity, calm negative space, zero text overlays.
```

### Template 5 — Private Salon Interior Backdrop (`4:5` → `public/generated/atelier-salon-access.webp`)
```text
Serene monochrome architectural interior of a private luxury fitting salon, fluted plaster walls in warm white (#f8f7f5), monolithic blackened oak console (#0a0a0a), tall steel-framed window casting crisp afternoon light geometry across stone tiles, single sculptural ceramic vessel in taupe (#8a7967), no people, zero signage.
```

### Template 6 — OpenGraph Editorial Banner (`1200x630` → `public/generated/atelier-og-card.webp`)
```text
Minimalist widescreen gallery diptych banner pairing a calm warm travertine stone surface (#f8f7f5) on the left with a dramatic monochrome architectural shadow study of tailored wool and brushed bronze sculpture (#0a0a0a, #8a7967) on the right, museum catalog composition, zero embedded letters, zero watermarks.
```

---

## 4. Core Web Vitals & Delivery Targets

- **Hero LCP Media**: Apply `fetchPriority="high"`, `decoding="sync"`, and explicit `width`/`height` inside locked `aspect-[4/5]` or `aspect-[16/9]` wrappers (`CLS === 0`).
- **Below-the-Fold Packshot Grid**: Always set `loading="lazy"` and `decoding="async"` with `aspect-[4/5]` plinth frames so scroll performance stays locked at `60fps`.
- **File Budgets**: `.webp` / `.avif` assets under `200 KB` for hero plates, `80 KB` per packshot tile, and `45 KB` for detail thumbnails.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

# ASSETS.md — Horizon Studio Photography, Media & Technical SVG Protocol (v2.2.0)

## 1. Mandatory Hardware Media Enforcement Rule

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero Aircraft / Gimbal / Lens Showcase** | Verified local `.webp` studio photograph or 3D render from `public/images/` (e.g., `/images/hero-drone.webp`) with `fetchPriority="high"`, locked `aspect-ratio`, `object-fit: cover`, and descriptive `alt` | Flat `<svg>` drone/camera clipart polygons, empty gray rectangles, external stock placeholder URLs, CSS gradient boxes pretending to be photos |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`weight="regular"` default, `weight="bold"` for `14px` indicators) using semantic CSS variables | Raw ASCII arrows (`->`), emojis, or mixed icon packs |
| **Telemetry Sparklines & Reticle Marks** | Precision `<svg>` charts (`templates/Sparkline.tsx`) and geometric Horizon optical reticles with opaque label pills and `tabular-nums` | Unlabeled decorative lines, overlapping SVG text, or fake spinner circles |

---

## 2. Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw drones, propellers, cinema cameras, optical lenses, gimbals, batteries, tripods, or mountain landscapes using flat `<svg>` `<polygon>`/`<rect>` clipart. Physical hardware subjects MUST embed verified local `.webp` studio renders (`/images/hero-drone.webp`) with locked aspect ratio (`CLS === 0`), `fetchPriority="high"` on LCP hero media, calibrated obsidian contrast scrims (`--hz-scrim`), and zero baked-in gibberish text or watermarks.
2. **Precision Technical SVG & Telemetry Discipline**: Restrict inline `<svg>` strictly to geometric brand monograms, horizon-level attitude bars, and tabular `<Sparkline />` telemetry plots—always applying:
   - **Specular Framing**: Subtle hairline border (`1px solid var(--border)` in light mode, `inset 0 1px 0 rgba(255,255,255,0.14)` on dark telemetry modules).
   - **Zero Text Collisions**: Every SVG annotation sits inside an opaque rounded pill (`rx="4"`) with generous coordinate clearance so labels never touch trendlines or neighboring text.
   - **Tabular Figures**: Apply `font-variant-numeric: tabular-nums` to all numeric axes, endurance deltas, and bitrate markers.

---

## 3. Verified Local Media Registry

- `/images/hero-drone.webp` — Wide `16:9` alpine-mist studio render of the `Kestrel 4 Cine` matte-carbon quad-arm aerial cinema platform with suspended 3-axis cinema gimbal camera. Centered horizontally against cool mist so bottom-anchored obsidian scrims frame headline copy and telemetry cleanly while keeping the airframe unobstructed.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Constrained to Horizon's visual palette: pure white (`#ffffff`), cool studio plinth grey (`#f5f6f8`), anodized matte carbon (`#14171c`), brushed titanium accents, and subtle engineering-blue (`#0066cc`) optical coating glints—zero text, zero watermarks:

> **Shared Style Anchor**: `Ultra-crisp industrial product photography for precision aerial optics and cinema robotics. Palette strictly constrained to pure gallery white (#ffffff), cool studio mist (#f5f6f8), anodized matte carbon (#14171c), brushed titanium grey, and subtle optical engineering-blue (#0066cc) lens anti-reflective coating glint. Razor-sharp focus, soft diffused overhead studio lighting, generous clean negative space, zero text, zero logos, zero watermarks.`

### Template 1 — Flagship Aerial Drone Hero (`16:9` -> `public/images/hero-drone.webp`)
```text
Precision matte carbon-fiber quad-arm cinema drone with coaxial dual-blade rotors and a suspended 3-axis black anodized full-frame gimbal camera hovering level in cool alpine valley mist, soft overcast studio rim lighting, clean centered negative space, photorealistic industrial hardware photography, zero text or logos.
```

### Template 2 — Interchangeable Cinema Lens Plinth (`4:3` -> `public/generated/horizon-lens-plinth.webp`)
```text
Precision anodized aluminum 24mm f/1.7 aerial cinema prime lens standing upright on a seamless cool studio plinth (#f5f6f8), crisp machined focus knurling, subtle engineering-blue (#0066cc) multi-coated glass reflection, soft studio shadow, zero text overlays.
```

### Template 3 — 3-Axis Handheld Gimbal Studio Shot (`4:3` -> `public/generated/horizon-gimbal-rig.webp`)
```text
Minimalist studio three-quarter view of a matte carbon-fiber 3-axis handheld cinema gimbal stabilizer with machined titanium locking levers on a pure white (#ffffff) cyclorama sweep, diffused architectural top light, ultra-clean hardware silhouette, zero logos.
```

### Template 4 — Field Battery & Charging Hub Tile (`4:3` -> `public/generated/horizon-power-hub.webp`)
```text
Compact matte charcoal (#14171c) multi-bay intelligent flight battery charging station resting on a cool grey (#f5f6f8) technical tabletop, subtle recessed engineering-blue (#0066cc) charge bar LEDs, sharp industrial photography, zero printed brand marks.
```

### Template 5 — Optical Sensor Module Macro (`1:1` -> `public/generated/horizon-sensor-macro.webp`)
```text
Macro studio photograph of an uncovered full-frame CMOS cinema image sensor mounted in a precision dark titanium housing, subtle deep blue-teal optical glass iridescence against a clean #14171c anodized frame, high-detail macro photography, zero text.
```

### Template 6 — OpenGraph Flagship Social Card (`1200x630` -> `public/generated/horizon-og-card.webp`)
```text
Wide minimalist hardware exhibition composition showing a matte carbon aerial cinema camera platform positioned on the right third over a soft cool studio horizon (#f5f6f8 fading into #ffffff on the left), crisp soft shadow, generous uncluttered left composition zone, zero baked-in text.
```

---

## 5. Iconography Rules (`@phosphor-icons/react`)

- Import icons exclusively from `@phosphor-icons/react` (e.g., `Camera`, `Aperture`, `Compass`, `Gauge`, `Wind`, `SlidersHorizontal`, `Cpu`, `DownloadSimple`, `CheckCircle`, `ShieldCheck`, `MagnifyingGlass`, `Sun`, `Moon`, `Command`, `ArrowRight`).
- Default `weight="regular"`; use `weight="bold"` for `12px–14px` carets, status checkmarks, and compact indicators.
- Always pass `aria-hidden="true"` on decorative icons adjacent to visible labels.

---

## 6. Image Performance & Core Web Vitals

- **Hero LCP Image (`/images/hero-drone.webp`)**: Always set `fetchPriority="high"`, explicit container `aspect-ratio` (`16 / 8.5` desktop, `4 / 3` compact), and `decoding="sync"` to protect LCP and guarantee `CLS === 0`.
- **Below-the-Fold Plinth Tiles**: Set `loading="lazy"` and `decoding="async"` inside fixed aspect-ratio frames.

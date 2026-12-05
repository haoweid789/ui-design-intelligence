# ASSETS.md — Haven — Hospitality & Stays Media & Icon Protocol (v2.2.0)

## Mandatory Media Enforcement Policy

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Stay Cards & Detail Photo Mosaics** | Verified local `<img>` from `public/media/haven-*.webp` or `public/generated/haven-*.webp` (invoke `image-generator` if missing), or documented architectural swatch tokens (`--hv-swatch-1..4`) in starter kits | Gray empty rectangles, `placeholder.com`, `via.placeholder`, `picsum.photos`, bare `"Image here"` blocks |
| **Host & Guest Portraits** | Verified local `<img>` portraits (`public/generated/haven-host-*.webp`) with explicit `width`/`height` and informative `alt` text | Unverified third-party hotlinks, raw single letters, or emoji faces |
| **UI & Amenity Controls (`14px`–`24px`)** | Exclusively `@phosphor-icons/react` verified exports (`Compass`, `MagnifyingGlass`, `Calendar`, `Users`, `Bed`, `Heart`, `Star`, `MapPin`, `SlidersHorizontal`, `Copy`, `Check`, `Globe`, `ShieldCheck`, `Sparkle`, `Plus`, `Minus`, `X`, `CreditCard`, `LockSimple`, `Sun`, `Moon`) | ASCII arrows (`->`, `x`), inconsistent mixed icon libraries, or untyped custom icons |
| **Seasonal Rate & Occupancy Charts** | `<Sparkline />` (`role="img"`, `aria-label`) bound to `--chart-1..5` | Decorative multi-color rainbow charts or unlabeled shapes |
| **Brand Mark** | Clean geometric `Haven` wordmark paired with `Compass` icon inside a coral-rose circle | Any third-party travel, hospitality, or booking trademark |

---

## 1. `@phosphor-icons/react` Iconography Rules

- Import exclusively from `@phosphor-icons/react`.
- **Weight Discipline**:
  - `weight="regular"` (default): Search bar controls (`Calendar`, `Users`, `MapPin`, `SlidersHorizontal`), amenity lists (`Bed`, `LockSimple`, `Globe`, `CreditCard`), secondary toolbar buttons (`Copy`, `Plus`, `Minus`, `X`).
  - `weight="bold"`: Search orb `MagnifyingGlass`, confirmation `Check`, directional `ArrowRight`.
  - `weight="fill"`: Saved wishlist `Heart` (`var(--hv-coral)`), ink `Star` rating mark (`var(--foreground)`), brand `Compass`, and `<StatusBadge />` emblems (`CheckCircle`, `Sparkle`, `Warning`).
- **Accessibility**: Always pass `aria-hidden="true"` to icons rendered alongside visible labels, and put a descriptive `aria-label` on icon-only `<button type="button">` controls.

---

## 2. Procedural SVG & Architectural Swatch Rules

- **Data Visualization**: Render seasonal average nightly rate (ADR) and occupancy trajectories via `templates/Sparkline.tsx` (`stroke="var(--chart-1)"`, `strokeWidth="1.75"`, translucent `0.16` polygon fill).
- **Starter Template Swatches**: When `StayListingCard.tsx` renders in zero-asset sandbox demos before photography is imported, use the 4 curated hospitality backdrop tokens defined in `tokens.css` (`--hv-swatch-1` Dusk Slate, `--hv-swatch-2` Warm Cedar, `--hv-swatch-3` Coastal Pine, `--hv-swatch-4` Terracotta Dusk) paired with crisp `var(--hv-overlay-ink)` caption tags—never bare gray boxes.
- **Photo Overlay Scrims**: All floating action buttons over photography (copy link, wishlist heart) MUST sit inside `32×32px` circular buttons filled with `var(--hv-overlay-scrim)` (`rgba(15, 17, 21, 0.44)`, hover `0.66`) so controls maintain high readability over snow, bright sky, and dimly lit interiors alike.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Prepend the shared style anchor below to every image generation prompt so photography and spot art align naturally with Haven's warm daylight hospitality aesthetic and deep dusk editorial highlights:

> **Shared Style Anchor**: `Warm architectural hospitality editorial photography. Natural golden-hour or crisp morning daylight harmonized with pure white (#ffffff) linen and plaster, soft warm stone (#f7f7f7), natural oak and cedar wood tones, deep dusk slate shadows (#1f2937), and restrained warm coral-terracotta (#e63956) botanical or textile accents. Tactile materials, inviting composition, sharp focus, zero neon purple lighting, zero third-party logos, zero watermarks, zero embedded text.`

### Template 1 — Coastal Hero Stay Exterior (`16:9` → `public/generated/haven-hero-stay.webp`)
```text
Wide architectural editorial photograph of {COASTAL_OR_CABIN_STAY}, a serene modern cedar-and-glass cliffside cottage overlooking calm morning ocean water, expansive limestone terrace with pale linen lounge chairs, olive trees in terracotta planters, warm glowing interior lights against soft daylight sky. Clean architectural framing, zero text overlays.
```

### Template 2 — Stay Listing Card Interior (`4:3` → `public/generated/haven-stay-<slug>.webp`)
```text
Sunlit boutique hospitality interior photograph of {INTERIOR_ROOM}, open-plan timber-beam living room with floor-to-ceiling windows overlooking pine hills, warm oak floors, woven wool rug, crisp white plaster walls (#ffffff), soft linen sofa, ceramic coffee cups on a travertine table, inviting natural daylight, zero clutter, zero text.
```

### Template 3 — Wellness Retreat Spotlight (`4:5` → `public/generated/haven-retreat-<slug>.webp`)
```text
Vertical editorial travel photograph of {RETREAT_SCENE}, outdoor stone thermal soaking pool framed by cedar slats and coastal eucalyptus branches at soft dusk twilight (#1f2937), rising gentle mist, warm lantern glow along stone steps, tranquil boutique sanctuary mood, zero people blocking frame, zero text.
```

### Template 4 — Local Guide Editorial Moment (`4:3` → `public/generated/haven-guide-<slug>.webp`)
```text
Warm documentary lifestyle photograph of {LOCAL_GUIDE_ACTIVITY}, handcrafted ceramic vessels and freshly baked sourdough arranged on a sunlit courtyard oak table with coastal wildflowers and folded linen napkins, natural morning shadows, authentic artisanal hospitality aesthetic, zero logos or text.
```

### Template 5 — Host Editorial Portrait (`1:1` → `public/generated/haven-host-<slug>.webp`)
```text
Natural editorial headshot portrait of {HOST_DESCRIPTION}, warm approachable smile, dressed in understated charcoal slate (#1f2937) or textured cream knitwear, standing in front of a softly blurred sunlit plaster and oak home interior (#f7f7f7), soft natural window light, balanced headroom, zero watermarks or text.
```

### Template 6 — Empty Wishlist / No-Results Spot Art (`1:1` → `public/generated/haven-empty-<name>.webp`)
```text
Minimalist warm editorial spot illustration of {TRAVEL_CONCEPT}, delicate charcoal (#222222) architectural roofline and compass linework resting on a soft warm grey (#f7f7f7) studio backdrop with a single crisp coral-rose (#e63956) doorway lantern accent, balanced negative space, clean modern print aesthetic, zero text.
```

---

## 4. Core Web Vitals & Delivery Budgets

- **LCP Hero Stay Image**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width`/`height` (or locked `aspect-[4/3]` / `aspect-[16/9]` containers) to guarantee `CLS === 0`.
- **Stay Grid Slides Below the Fold**: Apply `loading="lazy"` and `decoding="async"` to all stay card `<img>` tags (as implemented in `templates/StayListingCard.tsx`).
- **Asset Size Targets**: Deliver `.webp` under `180 KB` for detail hero photos, `65 KB` per stay card slide, and `35 KB` for portraits and empty-state spot art.
- **Informative Alt Copy**: Describe setting and architecture cleanly (`alt="Sunlit cedar and glass living room overlooking Arbor Ridge pines"`), reserving `alt=""` strictly for decorative accents.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

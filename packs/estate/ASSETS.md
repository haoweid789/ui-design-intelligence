# ASSETS.md — Estate — Real Estate & Property Media & Icon Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Property Listings & Hero Exteriors** | Verified local `<img>` from `public/media/estate-*.webp` or `public/generated/estate-*.webp` (auto-invoke `image-generator` if absent), or documented architectural swatch tokens in starter demos | Empty gray boxes, `placeholder.com`, `picsum.photos`, bare `"Image here"` blocks |
| **Agent & Buyer Portraits** | Verified local `<img>` portraits (`public/generated/estate-avatar-*.webp`) with descriptive `alt` text and explicit width/height | Unverified third-party avatar hotlinks, single plain text letters, or raw emojis |
| **OAuth / Sign-In Identity Marks** | Crisp multi-path `<svg>` marks or verified local icons | Single text characters (`"G"`, `"M"`) or borrowed third-party brand logos |
| **Portal Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`HouseLine`, `Buildings`, `MapPin`, `Bed`, `Bathtub`, `Heart`, `Calculator`, `MagnifyingGlass`, `Copy`, `Check`) | ASCII arrows (`->`, `x`), raw unicode symbols, or mixed icon packages |
| **Valuation Trends & Breakdowns** | `<Sparkline />` (`role="img"`, `aria-label`) + `<MortgageCalculatorCard />` stacked breakdown bar | Unlabeled static shapes or decorative rainbow charts |
| **Brand Wordmark** | Clean typographic `Estate` / `Northstar Homes` wordmark | Borrowed third-party brokerage or marketplace SVG marks |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic order whenever a property view requires visual assets:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Check `public/media/` and `public/generated/` first for existing `estate-*.webp` / `estate-*.png` files so duplicate renders are never created. Never reference external hotlinks or other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react`. Use `weight="regular"` for navigation, search, bed/bath specs, and copy actions; use `weight="fill"` for active coral hearts (`var(--es-coral)`), primary calculator icons (`var(--primary)`), and semantic `<StatusBadge />` emblems. Always add `aria-hidden="true"` to decorative icons next to visible labels.
3. **Tier 3 — Data-Viz SVGs & Swatch Tokens**:
   - Use `templates/Sparkline.tsx` for neighborhood median appreciation trends (`stroke="var(--chart-1)"`).
   - Where lightweight starter templates render property cards before photo ingestion (`templates/PropertyListingFilterGrid.tsx`), use semantic architectural twilight gradient tokens (`var(--es-swatch-1)`, `var(--es-swatch-2)`, `var(--es-swatch-3)`) with crisp mode chips and accessible scrim buttons (`var(--es-overlay-scrim)`).
4. **Tier 4 — Contrast-Safe Overlays & Scrims**:
   - Text or icon buttons placed over property photography (mode pill, copy link, heart toggle) MUST sit on `var(--es-overlay-scrim)` (`rgba(15, 18, 25, 0.48)`) with `var(--es-overlay-ink)` (`#ffffff`) icons so controls remain legible over sunlit interiors and dusk exteriors alike.
   - Wordmarks placed over the twilight `#1e2340` hero search banner use crisp `#ffffff` with `#00deb6` mint focal accents.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a listing page, neighborhood guide, empty state, or auth panel needs photography or illustration not yet present locally, invoke `image-generator` with one of the 6 brand-locked Estate prompts below.
   - Save generated visuals to `public/generated/estate-<slug>.webp`, embed via `<img>` with explicit `width`/`height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Prepend the shared style anchor below to every prompt so generated visuals harmonize with Estate's crisp daylight interior and `#1e2340` twilight exterior art direction without neon purple slop, watermarks, or illegible text:

> **Shared Style Anchor**: `Architectural editorial photography and clean modern residential art direction. Palette harmonized with pure white (#ffffff), soft alabaster (#f7f7f7), deep twilight slate navy (#1e2340), warm interior tungsten light, and crisp mint-teal (#00deb6) architectural accents. Natural daylight or blue-hour clarity, sharp focus, balanced negative space, zero purple neon, zero third-party trademarks, zero watermarks, zero embedded text.`

### Template 1 — Blog / Neighborhood Hero Cover (`16:9` → `public/generated/estate-blog-<slug>.webp`)
```text
Wide architectural twilight photograph of {NEIGHBORHOOD_SCENE}, contemporary timber and floor-to-ceiling glass townhouses under a deep blue-hour sky (#1e2340) with warm golden interior window glow, manicured minimalist stone courtyard, and subtle water reflection. Editorial magazine composition, crisp natural lighting, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/estate-empty-<name>.webp`)
```text
Minimalist isometric architectural illustration of {EMPTY_CONCEPT}, crisp slate navy (#1e2340) hairline house silhouette and map pin over a soft alabaster (#f7f7f7) studio backdrop with a single mint-teal (#00deb6) doorway accent and delicate shadow. Clean flat geometric vector aesthetic, generous padding, zero text.
```

### Template 3 — Feature Spotlight / Interior (`4:3` → `public/generated/estate-feature-<name>.webp`)
```text
Sunlit architectural interior photograph of {ROOM_CONCEPT}, high-ceiling riverfront glass terrace loft with pale oak parquet floors, minimalist linen seating, clean white walls (#ffffff), indoor olive tree, and panoramic balcony overlooking calm water. Crisp daylight real-estate editorial shot, zero clutter, zero text.
```

### Template 4 — Hero Twilight Backdrop (`16:9` → `public/generated/estate-hero-bg.webp`)
```text
Atmospheric dusk residential skyline view overlooking quiet hillside architectural homes with warm interior windows set against a deep twilight navy (#1e2340) evening sky fading gently to soft teal horizon mist. Clean unobstructed upper third for headline readability, serene modern real-estate photography, zero text.
```

### Template 5 — Avatar / Brokerage Emblem (`1:1` → `public/generated/estate-avatar-<name>.webp`)
```text
Clean studio editorial headshot or minimalist architectural emblem of {SUBJECT_OR_MOTIF}, soft alabaster (#f7f7f7) studio backdrop, natural diffused lighting, refined slate navy (#1e2340) wardrobe or crisp geometric roofline silhouette with subtle mint (#00deb6) lapel accent. High clarity, centered framing, zero letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/estate-og-card.webp`)
```text
Minimalist architectural social preview banner featuring a deep twilight navy (#1e2340) left field transitioning seamlessly into a sunlit contemporary glass-and-cedar home silhouette on the right, framed by a fine mint-teal (#00deb6) geometric roofline accent line. High contrast, zero baked-in small text, premium modern property marketplace aesthetic.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP Hero & First-Fold Listing Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or locked `aspect-[16/10]` / `aspect-video` wrappers) to guarantee `CLS === 0`.
- **Below-the-Fold Listing Cards & Neighborhood Guides**: Always apply `loading="lazy"` and `decoding="async"` alongside explicit intrinsic dimensions so scrolling long listing grids never stalls main-thread paint.
- **Compression Budgets**: Deliver `.webp` (or `.avif` with `.webp` fallback) under `180 KB` for hero covers, `75 KB` per listing card thumbnail, and `40 KB` for empty-state illustrations.
- **Accessible Alt Text**: Provide informative property descriptions (`alt="Three-bedroom timber and glass townhouse with courtyard patio in North Hill District"`) and `alt=""` with `aria-hidden="true"` exclusively on purely decorative background textures.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

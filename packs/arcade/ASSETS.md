# ASSETS.md — Arcade — Creator Commerce Autonomous Media Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Product Covers, Hero Artwork & Creator Mascots** | Real local `<img>` from `public/media/arcade-*.webp` or `public/generated/arcade-*.webp` (auto-invoke `image-generator` if absent) | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com`, `picsum.photos` |
| **Payment & Auth Provider Marks** | Crisp multi-path `<svg>` marks (card networks, passkey, OAuth provider marks) | Single plain text characters (`"G"`, `"A"`) or raw monochrome emojis |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`ShoppingBag`, `Star`, `CurrencyDollar`, `Bank`, `MagnifyingGlass`, `CheckCircle`) bound to semantic CSS tokens | Raw ASCII glyphs (`->`, `x`) or mixed icon libraries |
| **Sales & Payout Data Visuals** | `<Sparkline />` SVG + `tabular-nums` `<CreatorPayoutLedger />` tables | Blank bordered placeholder divs or static broken captures |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this exact lookup hierarchy whenever a creator storefront or dashboard needs visual assets:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `arcade-*.webp` / `arcade-*.png` files to prevent duplicate generation. Never link to external hotlinks or other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="bold"` for tactile buttons and toolbars, `weight="fill"` for badges and shopping bags, `weight="regular"` for compact table actions). Color strictly via semantic tokens (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--highlight-foreground)]`, `text-[var(--destructive)]`) and add `aria-hidden="true"` on decorative icons adjacent to labels.
3. **Tier 3 — Color-Blocked Neo-Brutalist Vector Art & Sparklines**:
   - Use `templates/Sparkline.tsx` for compact sales velocity curves and `templates/BrutalistProductCard.tsx` pop swatch headers (`var(--accent)`, `var(--highlight)`, `var(--ar-acid)`).
   - Author bespoke inline comic badges, coin emblems, and divider bursts with crisp `stroke="var(--border)"` (`strokeWidth="2"`), flat fills (`var(--accent)`, `var(--highlight)`, `var(--ar-acid)`, `var(--success)`), and zero blurry filters.
4. **Tier 4 — Light ↔ Dark Asset Framing**:
   - Mount raster product thumbnails inside `border-2 border-[var(--border)] rounded-[var(--radius)] overflow-hidden bg-[var(--surface)]` so thumbnails stay razor-sharp on both `#ffffff` Light and `#141413` Dark canvases.
   - Monochrome black SVG brand stamps inside dark headers: toggle `dark:invert` only when placed on dark paper, NEVER when placed on `#ff90e8`, `#ffc900`, or `#f1f333` pop fills (where black ink stays `#000000` in both themes).
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a layout requires raster artwork (editorial cover, empty-state spot illustration, product spotlight, hero backdrop, creator avatar, or OpenGraph card) that does not yet exist locally, invoke `image-generator` with one of the 6 Arcade prompt templates below.
   - Save files under `public/generated/arcade-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so every generated image matches Arcade's neo-brutalist warm-paper risograph identity without neon-purple gradients, soft photorealistic haze, watermarks, or garbled text:

> **Shared Style Anchor**: `Neo-brutalist pop-art risograph editorial illustration. Strictly constrained flat color-blocked palette: warm archival paper (#f4f4f0), pure white (#ffffff), bold solid black ink outlines (#000000, 2px crisp contour weight), bubblegum pink (#ff90e8), sunshine yellow (#ffc900), acid yellow (#f1f333), and mint teal (#23a094) accents. Hard zero-blur offset shadows, flat tactile cardstock print finish, zero soft gradients, zero purple, zero third-party trademarks, zero watermarks, zero embedded text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/arcade-blog-<slug>.webp`)
```text
Editorial neo-brutalist cover illustration of {TOPIC_VISUAL}, chunky isometric digital software boxes and matte creator coins arranged cleanly in bubblegum pink (#ff90e8), sunshine yellow (#ffc900), and mint teal (#23a094) with crisp 2px solid black ink outlines (#000000) and hard offset shadows on warm archival paper (#f4f4f0). Bold printmaker composition, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/arcade-empty-<name>.webp`)
```text
Minimalist pop-art spot illustration of {EMPTY_CONCEPT}, an open paper parcel box with small sunshine yellow (#ffc900) star bursts and a bubblegum pink (#ff90e8) receipt tag drawn in crisp 2px black ink contour lines (#000000) on a clean warm paper (#f4f4f0) square studio canvas. Flat color blocking, generous margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/arcade-feature-<name>.webp`)
```text
Tactile isometric graphic art of {FEATURE_CONCEPT}, stacked modular creator asset cards, floppy disks, and synthesizer knobs rendered in flat bubblegum pink (#ff90e8), acid yellow (#f1f333), and mint teal (#23a094) with thick solid black outlines (#000000) and hard black offset shadows on a pure white (#ffffff) background. Clean neo-brutalist studio print, zero text.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/arcade-hero-bg.webp`)
```text
Playful geometric printmaker pattern backdrop on warm archival paper (#f4f4f0) featuring oversized cropped shapes, crisp black contour arcs (#000000), and flat color-blocked corners in bubblegum pink (#ff90e8) and sunshine yellow (#ffc900) framing an open clean central canvas for typography. Flat silkscreen cardstock texture, zero gradients, zero text.
```

### Template 5 — Creator Avatar / Studio Emblem (`1:1` → `public/generated/arcade-avatar-<name>.webp`)
```text
Bold neo-brutalist geometric studio mascot emblem depicting {EMBLEM_MOTIF} drawn with thick black ink strokes (#000000) and flat sunshine yellow (#ffc900) and mint teal (#23a094) fills centered inside a bubblegum pink (#ff90e8) square print badge. Crisp vector silkscreen style, balanced padding, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/arcade-og-card.webp`)
```text
Bold neo-brutalist editorial social card backdrop split into a warm archival paper (#f4f4f0) left field and a bubblegum pink (#ff90e8) right panel divided by a thick black ink rule (#000000), accented with a flat-shaded stack of sunshine yellow (#ffc900) coins and mint teal (#23a094) software parcels casting hard black offset shadows. Zero baked-in small text, print-sharp edges.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or fixed `aspect-video` / `aspect-[4/3]` bordered frame) to guarantee `CLS === 0`.
- **Below-the-Fold Product Thumbnails & Avatars**: Always include `loading="lazy"`, `decoding="async"`, and explicit dimensions to avoid layout shifts when filtering categories.
- **Compression Budgets**: Prefer `.webp` (or `.avif` with `.webp` fallback) under `160 KB` for hero covers and under `40 KB` for product thumbnails and empty-state spot illustrations.
- **Accessible Alt Text**: Write concrete creator-product descriptions (`alt="Isometric pack of 140 geometric icon blocks in pink and yellow"`) and set `alt=""` with `aria-hidden="true"` on purely decorative coin or starburst shapes.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

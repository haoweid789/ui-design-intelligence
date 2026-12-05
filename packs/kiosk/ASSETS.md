# ASSETS.md — Kiosk Autonomous Commerce Media & Icon Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Product Merch, POS Hardware & Hero Visuals** | Verified local `<img>` from `public/media/kiosk-*.webp` or `public/generated/kiosk-*.webp` (auto-invoke `image-generator` if missing) or crisp interactive DOM checkout cards | Empty gray boxes, CSS gradient rectangles pretending to be photography, `placeholder.com`, `picsum.photos`, `"Image here"` |
| **Wallet, Carrier & SSO Identity Marks** | Crisp multi-path `<svg>` identity marks or Phosphor payment/commerce glyphs | Single plain text letters (`"G"`, `"A"`), raw monochrome emojis, or borrowed third-party brand logos |
| **Merchant & Checkout Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`Storefront`, `Package`, `Truck`, `CreditCard`, `Tag`, `ShieldCheck`, `Receipt`) colored with semantic CSS variables | Raw ASCII characters (`->`, `x`), unstyled unicode symbols, or mixed icon libraries |
| **GMV Velocity & Conversion Sparklines** | `<Sparkline />` (`templates/Sparkline.tsx`) bound to `var(--chart-1)` + `tabular-nums` stat tiles | Static broken SVGs or unlabelled decorative shapes |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this exact resolution sequence whenever a storefront or merchant console slot needs visual assets:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `kiosk-*.webp` / `kiosk-*.png` assets so duplicates are never regenerated. NEVER reference external hotlinks or other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="regular"` for navigation and fields, `weight="bold"` for small indicators, `weight="fill"` for confirmed order/status badges). Bind icon colors strictly to semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--primary)]`, `text-[var(--destructive)]`) and add `aria-hidden="true"` on decorative icons adjacent to visible labels.
3. **Tier 3 — Plain Typographic Wordmark & Procedural Commerce Visuals**:
   - Render the `kiosk` (or merchant store like `Northstar Apparel`) wordmark as clean `Inter` typography—zero borrowed third-party emblem SVGs.
   - Use `<StorefrontConversionCard />` for interactive checkout showcases and `<Sparkline />` for GMV velocity strips.
4. **Tier 4 — Dual-Polarity Surface & Photography Pairing**:
   - **Dark Obsidian-Teal Editorial Stages (`#02090a` / `#061a1c`)**: Place matte obsidian POS hardware, dark glass fulfillment graphics, and moody studio photography lit with `#5fd5b6` mint rim accents inside `rounded-[var(--radius-card)]` (`12px`) or `rounded-[var(--radius-panel)]` (`16px`) frames with `border-[var(--border)]`.
   - **Light Express Checkout (`#ffffff` / `#f4f4f5`)**: Place editorial product lookbook items (leather totes, apparel, accessories) photographed on crisp `#f4f4f5` studio seamless paper with soft natural grounding shadows.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - When a required raster visual (hero cover, empty-state spot illustration, product spotlight, hero backdrop, storefront emblem, or OpenGraph card) is absent from `public/`, invoke `image-generator` using the 6 brand-locked Kiosk prompt templates below.
   - Save generated images to `public/generated/kiosk-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` / `height`, and confirm `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so generated visuals preserve Kiosk's obsidian-teal and mint-emerald commerce identity free of generic neon slop, watermarks, or illegible baked text:

> **Shared Style Anchor**: `High-craft editorial commerce studio photography and minimalist hardware design. Strictly constrained palette: deep obsidian-teal (#02090a, #061a1c), emerald shadow (#041e18, #008060), crisp studio paper (#ffffff, #f4f4f5), with subtle mint (#5fd5b6) and lime (#95bf47) optical rim highlights. Clean architectural lighting, crisp 8-12px chamfered product geometry, generous negative space, no purple, no neon magenta, no third-party trademarks, no watermarks, zero baked text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/kiosk-blog-<slug>.webp`)
```text
Minimalist matte obsidian hardware payment terminal depicting {TOPIC_VISUAL} displaying a crisp geometric mint (#5fd5b6) confirmation arc, resting on a deep obsidian-teal (#061a1c) brushed slate counter with soft emerald (#008060) ambient rim lighting. High-craft editorial studio product photography, sharp focus, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/kiosk-empty-<name>.webp`)
```text
Minimalist dark glass prism cube illustrating {EMPTY_CONCEPT} illuminating delicate lime (#95bf47) and mint (#5fd5b6) parcel routing lines suspended inside a clean matte obsidian (#02090a) studio backdrop. Subtle optical refraction, architectural macro composition, balanced negative margin, zero text.
```

### Template 3 — Feature Spotlight / Merch Lookbook (`4:3` → `public/generated/kiosk-feature-<name>.webp`)
```text
Architectural minimal dark espresso leather tote bag and modular retail packaging showcasing {PRODUCT_CONCEPT} photographed against crisp neutral studio paper (#f4f4f5) with a soft natural contact shadow and subtle emerald (#008060) woven tag detail. Editorial commerce lookbook photography, clean lighting, zero text.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/kiosk-hero-bg.webp`)
```text
Abstract architectural dark obsidian-teal (#02090a) backdrop transitioning smoothly into deep emerald slate (#061a1c and #0d3a2d) with an understated radial teal light bloom (#157076) and ultra-fine optical grain. Calm, luxury flagship retail atmosphere, zero geometric clutter, zero text.
```

### Template 5 — Avatar / Storefront Emblem (`1:1` → `public/generated/kiosk-avatar-<name>.webp`)
```text
Minimalist geometric storefront emblem depicting {STORE_MOTIF} crafted in matte brushed mint-emerald (#5fd5b6 and #008060) layered over a deep obsidian-teal (#061a1c) square studio tile. Crisp chamfered precision silhouette, centered with generous padding, zero letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/kiosk-og-card.webp`)
```text
Editorial commerce social preview composition with a deep obsidian-teal (#02090a to #0d3a2d) diagonal gradient backdrop, sculpted dark obsidian POS hardware on the right catching a crisp mint (#5fd5b6) and lime (#95bf47) light reflection, and clean open left negative space. High-contrast studio finish, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero & Product Media**: Always set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or fixed `aspect-[16/9]` / `aspect-[4/3]` wrappers) so Cumulative Layout Shift remains strictly `0`.
- **Below-the-Fold Catalog & Lookbook Images**: Set `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` attributes.
- **Asset Size Targets**: Deliver `.webp` (or `.avif` with `.webp` fallback) under `160 KB` for 16:9 hero hardware visuals and under `50 KB` for 4:3 merch lookbooks and 1:1 empty-state prisms.
- **Accessible Alt Text**: Write concrete commerce descriptions for informative product photography (`alt="Espresso modular leather tote photographed in soft studio light"`) and `alt=""` with `aria-hidden="true"` for purely atmospheric backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

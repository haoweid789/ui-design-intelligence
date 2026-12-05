# ASSETS.md — Chrono Autonomous Media, Icons & Visual Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Editorial / Feature / Avatar visual** | Real verified local `<img>` from `public/media/chrono-*.webp` or `public/generated/chrono-*.webp` (invoke `image-generator` if missing) | Empty gray boxes, CSS gradient rectangles pretending to be photos, stock placeholder image services, external unverified hotlinks |
| **Inline Hero Timepiece Micro-Graphics** | Crisp custom inline `<svg>` minimalist analog dial (warm `#fbfaf7` face, `#242424` hands, `#ef4444` second hand) or verified local `.webp` asset | Pixelated raster clip-art or unlabelled placeholder rectangles |
| **Calendar Sync & Auth Provider Marks** | Crisp multi-path `<svg>` marks (`CalDavSyncIcon`, `PasskeyIcon`, `VideoBridgeIcon`) | Single plain text letters (`"G"`, `"A"`, `"C"`) or raw monochrome emojis |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` exclusively (`CalendarCheck`, `Clock`, `VideoCamera`, `Globe`, `Copy`, `MagnifyingGlass`) | ASCII arrows (`->`, `▾`, `●`), mixed icon packs, or unicode bullets |
| **Booking Throughput & Velocity Charts** | `templates/Sparkline.tsx` SVG + `tabular-nums` weekly booking metrics | Static unlabelled boxes or broken screenshot embeds |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic order whenever a Chrono page or console requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Inspect `public/media/` and `public/generated/` first for existing `chrono-*.webp` or `chrono-*.png` files to prevent duplicate generation. Never reference external hotlinks or another kit's media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="regular"` for controls, `weight="fill"` selectively for status dots/confirmations). Bind icon color strictly to semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--highlight)]`, `text-[var(--destructive-ink)]`) and set `aria-hidden="true"` on decorative icons adjacent to visible labels.
3. **Tier 3 — Bespoke Scheduling SVGs & Sparklines**:
   - Use `templates/Sparkline.tsx` for weekly booking velocity, attendance trend, and utilization cards.
   - Author clean inline SVGs for analog hero clock dials, timezone offset arcs, or host initials monograms (`bg-[var(--cr-avatar-sand)] text-[var(--foreground)]`) using semantic CSS variables so Light and Dark modes adapt cleanly.
4. **Tier 4 — Contrast-Safe Logo & Emblem Treatment**:
   - Monochrome dark wordmarks placed on `--cr-pricing-contrast` (`#242424`) dark bands or `.dark` headers: apply `brightness-0 invert`.
   - Light transparent marks rendered on crisp `#ffffff` or `#fbfaf7` surfaces: apply `invert` so strokes remain sharp `#242424`.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a layout needs raster artwork (editorial cover, empty-state spot illustration, feature spotlight, hero backdrop, host avatar emblem, or OpenGraph card) that does not yet exist locally, invoke `image-generator` using one of the 6 brand-locked Chrono prompt templates below.
   - Save outputs under `public/generated/chrono-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below to preserve Chrono's crisp architectural scheduling identity and prevent neon-purple slop, cluttered stock photography, or third-party trademarks:

> **Shared Style Anchor**: `Minimalist Swiss architectural product design studio photography and editorial graphic style. Strictly constrained palette: crisp pure white (#ffffff), soft neutral slate (#f3f4f6), warm editorial paper (#fbfaf7), matte charcoal (#242424 / #18181b), single emerald confirmation accent (#22c55e), and crisp crimson detail (#ef4444). Tactile anodized aluminum and matte paper surfaces, soft natural studio lighting, clean 8-14px rounded geometry, generous negative space, no purple, no neon cyan, no third-party trademarks, no watermarks, no illegible small text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/chrono-blog-<slug>.webp`)
```text
Minimalist studio tabletop composition illustrating {TOPIC_VISUAL} with an anodized silver precision desk timepiece, warm paper (#fbfaf7) modular calendar tiles, matte charcoal (#18181b) index blocks, and a single crisp emerald (#22c55e) indicator bead arranged on a pure white (#ffffff) architectural surface. Soft directional daylight, clean hairline shadows, zero embedded text.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/chrono-empty-<name>.webp`)
```text
Clean minimalist isometric line-and-paper illustration of {EMPTY_CONCEPT} rendered with fine matte charcoal (#242424) outlines, warm off-white (#fbfaf7) calendar cards, soft slate (#f3f4f6) shadow blocks, and a single subtle emerald (#22c55e) open-slot marker on a crisp pure white (#ffffff) studio background. Calm architectural precision, generous margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/chrono-feature-<name>.webp`)
```text
Minimalist overhead architectural product composition depicting {SYSTEM_CONCEPT}: precision matte charcoal (#18181b) time-slot tiles interlocking cleanly over a warm cream paper (#fbfaf7) grid with fine silver hairline dividers, subtle crimson (#ef4444) current-time needle, and emerald (#22c55e) confirmed slot pins on a crisp neutral (#f3f4f6) surface. Ultra-clean studio lighting, zero text labels.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/chrono-hero-bg.webp`)
```text
Subtle architectural studio surface transitioning smoothly from pure white (#ffffff) through warm cream paper (#fbfaf7) to whisper-soft neutral slate (#f3f4f6), marked with ultra-delicate hairline calendar coordinate grid rules and soft diffused northern window light. Calm, high-key minimalist background with zero visual clutter and zero text.
```

### Template 5 — Avatar / Host Emblem (`1:1` → `public/generated/chrono-avatar-<name>.webp`)
```text
Minimalist geometric host portrait emblem depicting {EMBLEM_MOTIF} crafted in matte charcoal (#242424) and brushed silver geometric forms centered on a warm sand (#e9e3d5) square studio backdrop with subtle soft studio rim lighting and one tiny emerald (#22c55e) status accent. Balanced padding, modern Swiss precision, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/chrono-og-card.webp`)
```text
Crisp minimalist architectural preview graphic over a warm paper (#fbfaf7) and pure white (#ffffff) split canvas featuring an isometric 3-pane matte charcoal (#18181b) and silver scheduling grid across the right half with subtle emerald (#22c55e) confirmed time-slot blocks and fine hairline rules. High contrast, zero baked-in small text, refined Swiss timepiece aesthetic.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Visuals**: Always set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` + `height` (or fixed `aspect-[16/9]` / `aspect-[4/3]` containers) to guarantee zero Cumulative Layout Shift (`CLS === 0`).
- **Below-the-Fold Raster Media**: Set `loading="lazy"` and `decoding="async"` alongside explicit intrinsic dimensions on every non-hero image.
- **File Budget & Formats**: Deliver `.webp` (or `.avif` with `.webp` fallback) compressed below `160 KB` for 16:9 hero visuals and `40 KB` for 1:1 empty states and host emblems.
- **Accessible Alt Text**: Provide concise domain-accurate `alt` text for informative visuals (`alt="Overhead view of synchronized global calendar slots across three timezones"`) and `alt=""` with `aria-hidden="true"` for purely atmospheric textures.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

# ASSETS.md — Canvas — Multiplayer Studio Icons & Autonomous Media Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Artboard Illustrations, Hero Covers & Avatars** | Real local `<img>` from `public/media/canvas-*.webp` or `public/generated/canvas-*.webp`, or live bounded DOM/SVG artboard compositions | Empty gray boxes, CSS gradient rectangles pretending to be photography, `placeholder.com`, `picsum.photos` |
| **Team OAuth / SSO Identity Marks** | Crisp multi-path `<svg>` logos (`Workspace SSO`, `Passkey`, `Repository OAuth`) or verified local brand assets | Single plain text letters (`"G"`, `"A"`) or monochrome raw emojis |
| **Vector Tool Chrome (`12px`–`24px`)** | `@phosphor-icons/react` icons (`Cursor`, `FrameCorners`, `PenNib`, `ChatCircle`, `SlidersHorizontal`, `ArrowsHorizontal`, `ArrowsVertical`) | ASCII arrows (`->`, `x`), unstyled unicode characters, or mixed icon libraries |
| **Design Library Telemetry Charts** | `<Sparkline />` SVG + `font-mono tabular-nums` component adoption counts | Static bordered placeholder divs or broken captures |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a studio layout or marketing gallery requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `canvas-*.webp` / `canvas-*.png` files so duplicates are never generated. Never hotlink external image URLs or reference other kits' `/media/*` asset paths.
2. **Tier 2 — UI & Vector Tool Icons via `@phosphor-icons/react` (`12px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="regular"` for toolbar chrome, `weight="fill"` for active collaborator cursors and semantic badge icons). Bind colors strictly to semantic tokens (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--highlight)]`) and mark decorative icons adjacent to visible labels with `aria-hidden="true"`.
3. **Tier 3 — Live Bounded DOM & SVG Artboard Compositions**:
   Inside feature galleries and workspace previews, prefer crisp interactive DOM/SVG miniature artboards (`16px` rounded `.cv-artboard-card` frames, `--cv-inset-frame`, live `--accent` / `--highlight` / `--success` / `--destructive` swatch chips, and `<MultiplayerStage />` / `<TokenInspectorPanel />`) instead of blurry static screenshots.
4. **Tier 4 — Dual-Mode Surface & Mark Contrast Treatment**:
   - Monochrome dark workspace marks mounted on `#1e1e1e` / `#252526` dark studio rails: apply `brightness-0 invert`.
   - Light marks placed over `#ffffff` / `#fafafa` marketing stages: render directly in `var(--foreground)` (`#111111`).
   - Collaborator presence avatars: pair verified local square avatars (`canvas-avatar-*.webp`) with crisp `1px` `var(--accent)` or `var(--highlight)` rings.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a route requires raster artwork (editorial cover, empty-state spot illustration, feature spotlight, hero backdrop, avatar emblem, or OpenGraph social card) not yet present locally, invoke `image-generator` using the 6 Canvas prompt templates below.
   - Save assets under `public/generated/canvas-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so every generated visual matches Canvas's crisp white gallery and graphite dark studio aesthetic without neon cyber slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Minimalist Swiss multiplayer design-studio visual aesthetic. Strictly constrained palette: crisp pure white (#ffffff), subtle alabaster stage (#fafafa), or neutral graphite studio dark (#1e1e1e / #252526) lit by ultra-soft violet (#4d49fc) and pale lime (#e4ff97) ambient bounce light, accented with precision electric blue (#0d99ff), cursor violet (#a259ff), emerald (#14ae5c), and coral (#f24e1e). Clean 8-16px chamfered artboard geometry, crisp 1px hairlines, generous studio negative space, zero third-party trademarks, zero watermarks, zero illegible small text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/canvas-blog-<slug>.webp`)
```text
Editorial product-design cover composition of {TOPIC_VISUAL}, five translucent frosted minimalist UI artboard frames staggered in clean isometric depth above a crisp #ffffff studio plane lit by soft #4d49fc violet and #e4ff97 lime ambient mesh bounce light, accented by a single #0d99ff electric blue selection outline. Ultra-clean Swiss product render, zero embedded text.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/canvas-empty-<name>.webp`)
```text
Minimalist studio spot illustration of {EMPTY_CONCEPT} composed from crisp hairline vector artboard frames in #111111 ink with a single #0d99ff blue selection anchor handle and subtle #a259ff violet guide node floating over a clean #fafafa light canvas. Balanced centered framing, airy white margin, flat precision vector aesthetic, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/canvas-feature-<name>.webp`)
```text
Macro studio render of {SYSTEM_CONCEPT}: minimalist matte white bezier vector path spline with #0d99ff electric blue square anchor points, #a259ff violet tangent handles, and #14ae5c emerald snap guides hovering over a crisp subtle #fafafa coordinate grid canvas. Soft diffused studio daylight, zero visual clutter, zero text.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/canvas-hero-bg.webp`)
```text
Ultra-subtle architectural studio backdrop on a clean #fafafa alabaster canvas with whisper-soft radial ambient mesh light washes of translucent violet (#4d49fc at 12% opacity) in the lower-left and pale lime (#e4ff97 at 8% opacity) in the upper-right, paired with faint precision 1px coordinate hairline ticks. Calm, spacious, zero text.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/canvas-avatar-<name>.webp`)
```text
Minimalist geometric studio emblem depicting {EMBLEM_MOTIF} built from translucent overlapping glass tiles refracting #0d99ff blue, #a259ff violet, and #14ae5c emerald geometric planes inside a clean #1e1e1e dark graphite square studio frame. Balanced symmetrical padding, crisp modern design-tool mark, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/canvas-og-card.webp`)
```text
Clean studio social preview composition on a #ffffff light stage with soft violet (#4d49fc) and lime (#e4ff97) ambient radial wash, featuring three overlapping crisp UI artboard layers on the right highlighted with #0d99ff selection handles, #a259ff collaborator cursor markers, and soft studio elevation shadows. High contrast, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Visuals**: Always set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` + `height` (or fixed `aspect-video` frame) to guarantee `CLS === 0`.
- **Below-the-Fold Raster Assets**: Always set `loading="lazy"` and `decoding="async"` alongside explicit `width` and `height` attributes.
- **Compression & Format**: Ship `.webp` (or `.avif` with `.webp` fallback) kept under `180 KB` for hero/stage graphics and under `45 KB` for empty-state illustrations and emblems.
- **Accessible Alt Text**: Provide concise spatial descriptions for informative imagery (`alt="Staggered responsive artboards framed with blue selection handles and collaborator presence badges"`) and `alt=""` with `aria-hidden="true"` for purely decorative mesh washes.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

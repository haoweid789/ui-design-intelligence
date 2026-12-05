# ASSETS.md — Canopy Autonomous Media & Asset Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Product / Editorial / Avatar visual** | Real local `<img>` from `public/media/canopy-*.webp` or `public/generated/canopy-*.webp` (auto-invoke `image-generator` if missing) | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com`, `picsum.photos` |
| **OAuth / SSO / Platform identity mark** | Crisp multi-path `<svg>` mark or verified local logo asset | Single plain text letters (`"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI controls (`12px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) colored with semantic CSS variables | ASCII arrows (`->`, `x`), unstyled unicode characters, or mixed icon libraries |
| **Technical wireframes & telemetry curves** | Procedural `<canvas>` (`WireframeCanvas.tsx`), `<NodeGraph />`, `<Sparkline />`, or crisp inline dashed SVGs | Blank bordered placeholder divs or static broken captures |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a layout requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `canopy-*.webp` / `canopy-*.png` assets so duplicates are never created. Never reference external hotlinks or other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`12px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` using `weight="regular"` (or `weight="duotone"` sparingly on 32px+ empty-state badges). Bind icon colors strictly to semantic tokens (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--destructive)]`) and add `aria-hidden="true"` on decorative icons adjacent to text labels.
3. **Tier 3 — Procedural Wireframes & Technical SVGs**:
   - Use `templates/WireframeCanvas.tsx` (`prism`, `hyperboloid`, `torus`, `sphere`, `helix`, `saddle`) for interactive 3D walkthrough stages and technical bento panels.
   - Use `templates/NodeGraph.tsx` and `templates/Sparkline.tsx` for code topologies and metric cards.
   - Author bespoke inline technical diagrams with `stroke="var(--foreground)"` or `stroke="var(--accent)"` and `strokeDasharray="3 3"`.
4. **Tier 4 — Light-on-Dark & Dark-on-Light Logo Treatment**:
   - Monochrome dark SVG marks placed inside `#062314` dark bands (such as footers or split-auth hero panels): apply `brightness-0 invert`.
   - Light-foreground transparent assets placed on `#ffffff` light surfaces: apply `invert` so contours render crisp `#062314`.
   - Light SVG glyphs inside comparison table headers: mount inside a sharp `rounded-[var(--radius)] bg-[var(--accent)] p-1.5` container.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a section requires raster artwork (editorial cover, empty-state spot illustration, feature spotlight, hero backdrop, avatar emblem, or OpenGraph card) that does not yet exist locally, invoke your image-generation tool (`image-generator`) with one of the 6 Canopy prompt templates below.
   - Save assets under `public/generated/canopy-<slug>.webp` (or `.png`), embed via `<img>` with explicit width/height, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below to enforce Canopy's Swiss Forest Technical visual identity and prevent neon-purple cyber slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Minimalist Swiss Forest Technical graphic design. Strictly constrained palette: crisp pure white (#ffffff), pale mint studio canvas (#f6fbf8), or deep forest green (#062314) background with emerald (#118d4f) and luminous mint (#4dea9c) highlights. Fine editorial film grain, razor-sharp 0-2px architectural edges, generous negative space, no purple, no neon pink, no third-party trademarks, no watermarks, no illegible small text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/canopy-blog-<slug>.webp`)
```text
Editorial technical cover illustration of {TOPIC_VISUAL}, ascending stepped halftone dot matrix and dashed emerald (#118d4f) connection vectors over a deep forest green (#062314) matte background with luminous mint (#4dea9c) atmospheric glow. Clean Swiss modernist grid layout, high contrast, zero embedded text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/canopy-empty-<name>.webp`)
```text
Minimalist isometric technical illustration of {EMPTY_CONCEPT} drawn with crisp dark forest (#062314) and emerald (#118d4f) dashed wireframe lines on a pure white (#ffffff) studio background. Single luminous mint (#4dea9c) focal node accent, flat Swiss architectural drafting aesthetic, generous white margin.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/canopy-feature-<name>.webp`)
```text
Clean isometric systems diagram of {SYSTEM_CONCEPT} showing modular crisp white architectural blocks connected by fine dashed emerald (#118d4f) signal paths over a pale mint off-white (#f6fbf8) canvas with subtle mint (#4dea9c) node highlights. Precision engineering blueprint aesthetic, sharp edges, zero visual clutter.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/canopy-hero-bg.webp`)
```text
Abstract atmospheric gradient mesh transitioning smoothly from pure white (#ffffff) at the upper edge through luminous mint (#4dea9c) and emerald (#118d4f) into deep forest ink (#062314) along the base, overlaid with ultra-subtle fine analog film grain and delicate coordinate tick marks. Calm, crisp, architectural backdrop.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/canopy-avatar-<name>.webp`)
```text
Minimalist geometric brand emblem depicting {EMBLEM_MOTIF} constructed from deep forest ink (#062314) and emerald (#118d4f) precision linework on a clean pale mint (#f6fbf8) square studio background. Crisp Bauhaus-inspired technical silhouette, centered with balanced padding, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/canopy-og-card.webp`)
```text
Clean architectural social preview graphic with a deep forest green (#062314) matte canvas, fine dashed coordinate grid lines, and a luminous mint (#4dea9c) halftone node graph sweeping across the right half with emerald (#118d4f) accent brackets. High contrast, zero baked-in small text, Swiss Forest Technical aesthetic.
```

---

## 3. Zero-Dependency Inline Noise Fallback

When a raster noise texture is unavailable in a fresh workspace, apply `.hero-grain-fallback` from `tokens.css` (inline SVG `feTurbulence` fractal noise masked cleanly below `340px`). Never leave dangling `/assets/noise.webp` or unverified relative texture paths that trigger HTTP 404 console errors.

---

## 4. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or fixed `aspect-video` container) to eliminate Cumulative Layout Shift (`CLS === 0`).
- **Below-the-Fold Raster Assets**: Always set `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` attributes.
- **Format Priority**: Prefer `.webp` (or `.avif` with `.webp` fallback) compressed below `180 KB` for hero visuals and `45 KB` for spot illustrations.
- **Accessible Alt Text**: Write concise engineering descriptions for informative figures (`alt="Dependency graph tracing auth-token callers across four workspace packages"`) and `alt=""` with `aria-hidden="true"` for purely atmospheric textures.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

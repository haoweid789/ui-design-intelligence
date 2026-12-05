# ASSETS.md — Monolith Monochrome Architectural Visual Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **3D Hero Prism / Architecture Render / Editorial Cover** | Real local `<img>` from `public/media/` or `public/generated/` (e.g., `/media/monolith-prism-grid.webp`), or auto-invoke `image-generator` first | Empty gray boxes, CSS triangles pretending to be 3D studio renders, `placeholder.com`, `picsum.photos` |
| **OAuth / SSO / Partner Marks** | Crisp official multi-path `<svg>` mark or verified local PNG/SVG | Single plain text characters (`"G"`, `"M"`), unstyled unicode glyphs, or third-party trademark files |
| **UI Controls (`12px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) bound to `var(--foreground)` / `var(--muted-foreground)` | ASCII arrows (`->`, `*`), raw emojis, or mixed icon packs |
| **Edge Latency Charts & Build Logs** | Interactive SVG/React templates (`Sparkline.tsx`, `BuildLogStream.tsx`) or verified captures | Blank bordered `<div>` placeholders |

---

## 1. 5-Tier Asset Resolution Decision Tree

1. **Tier 1 — Inspect Local Workspace Assets (`public/`)**: Always scan `public/media/`, `public/generated/`, and `public/images/` first to reuse verified Monolith assets (such as `/media/monolith-prism-grid.webp`). Never reference legacy or third-party media filenames.
2. **Tier 2 — UI & Navigation Icons (`12px`–`24px`)**: Use `@phosphor-icons/react` exclusively (`weight="regular"` by default, `weight="fill"` only when conveying an active toggle state) colored via semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--destructive)]`).
3. **Tier 3 — Geometric Brand Emblem & Architectural Patterns**:
   - Render the Monolith geometric triangle emblem inline as crisp vector SVG (`<path d="M12 2L2 20h20L12 2z" fill="currentColor" />`) so it adapts seamlessly between Light (`#000000`) and Dark (`#ffffff`) modes.
   - Render orthogonal blueprint grids and diagonal hatched spacer bands with `.mo-blueprint-grid` and `.mo-hatched-band` from `tokens.css` rather than raster background images.
4. **Tier 4 — Light ↔ Dark Partner Wordmarks & Monochrome Marks**:
   - Place neutral monochrome partner marks (`Northstar`, `Canopy`, `Meridian`, `Solstice`, `Forge`) in `currentColor` SVG so they automatically invert cleanly in `.dark` / `[data-theme="dark"]`.
   - For dark-on-transparent raster marks placed inside dark mode panels, apply `dark:brightness-0 dark:invert`.
5. **Tier 5 — Bespoke Raster Generation (`public/generated/monolith-*.webp`)**:
   - Whenever a hero prism, blog cover, empty state illustration, feature spotlight, project avatar, or OpenGraph preview image is missing from `public/`, automatically invoke your image-generation tool (`image-generator`) using the **6 Brand-Locked Prompt Templates** below.
   - Save assets under `public/generated/monolith-<slug>.webp` (or `.png`) and assert `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend this shared style anchor and strictly prohibit purple/pink neon cyber-slop, watermarks, or garbled baked-in text:

> **Shared Style Anchor**: `Stark Swiss monochrome architectural studio rendering. Strictly constrained palette: off-white (#fafafa) and pure white (#ffffff) surfaces, matte obsidian black (#171717 / #000000), crisp hairline gray (#eaeaea), with ultra-restrained precision accents in electric blue (#0070f3) and signal cyan (#50e3c2). Fine industrial grain, razor-sharp geometric edges, generous negative space, zero purple, zero neon pink, zero watermarks, zero illegible text.`

### Template 1 — Blog / Release Notes Cover (`16:9` -> `public/generated/monolith-blog-<slug>.webp`)
```text
Editorial architectural 3D studio cover depicting {TOPIC_VISUAL} crafted from matte obsidian black (#171717) anodized aluminum slabs intersecting a crisp off-white (#fafafa) hairline grid plane, illuminated by a single razor-thin #0070f3 blue optical refraction edge. Minimalist Swiss industrial design, generous negative space, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` -> `public/generated/monolith-empty-<name>.webp`)
```text
Minimalist monochrome isometric line-art illustration of {EMPTY_CONCEPT} drawn with razor-sharp #171717 hairline strokes on a pure #ffffff studio canvas, accented with one tiny #50e3c2 cyan status indicator dot and subtle #eaeaea blueprint coordinate ticks. Flat architectural precision, generous margin, zero text.
```

### Template 3 — Feature Spotlight / Edge Topology (`4:3` -> `public/generated/monolith-feature-<name>.webp`)
```text
Clean isometric architectural diagram of {SYSTEM_CONCEPT} showing matte white (#ffffff) and obsidian (#171717) modular compute cubes arranged on a stark #fafafa orthogonal grid, connected by hairline #0070f3 blue and #50e3c2 cyan signal conduits. Precision hardware manual aesthetic, calm contrast, zero clutter, zero text.
```

### Template 4 — Hero Backdrop / Floating Obsidian Prism (`16:9` -> `public/generated/monolith-hero-prism.webp`)
```text
Minimalist 16:9 monochrome studio 3D render of a razor-sharp matte obsidian black (#000000) triangular prism hovering cleanly above a stark off-white (#fafafa) architectural plane marked with subtle #eaeaea orthogonal blueprint lines and a soft calibrated ambient shadow beneath. High-craft architectural restraint, subtle edge sheen, zero text.
```

### Template 5 — Workspace / Project Avatar Emblem (`1:1` -> `public/generated/monolith-avatar-<name>.webp`)
```text
Minimalist geometric square emblem representing {EMBLEM_MOTIF} rendered in crisp pure black (#000000) and dark graphite (#171717) architectural facets on a clean off-white (#fafafa) backdrop with a single #0070f3 precision hairline accent. Centered Swiss industrial mark, razor-clean edges, zero text.
```

### Template 6 — OpenGraph Social Card (`1200x630` -> `public/generated/monolith-og-card.webp`)
```text
Architectural social preview graphic splitting a pure matte black (#000000) structural left stage and a crisp orthogonal #262626 wireframe grid sweeping across the right half with a glowing precision #0070f3 blue and #50e3c2 cyan edge signal arc. High contrast, zero baked-in small text, stark monochrome cloud aesthetic.
```

---

## 3. Icon Library Contract (`@phosphor-icons/react`)

- Import icons exclusively from `@phosphor-icons/react` (never mix unrelated icon libraries in the same surface).
- Use `weight="regular"` across navigation, toolbars, buttons, and table actions; reserve `14px`–`16px` (`h-3.5 w-3.5` / `h-4 w-4`) for console density and `20px` (`h-5 w-5`) for empty states.
- Always mark decorative icons inside labeled buttons with `aria-hidden="true"` and provide explicit `aria-label` on icon-only controls.

---

## 4. Image Performance & Core Web Vitals

- **Above-the-Fold Hero Artwork**: Always set `fetchPriority="high"` with explicit `width` and `height` attributes (or a locked `aspect-[16/9]` container) to optimize LCP and guarantee `CLS === 0`.
- **Below-the-Fold Media**: Always set `loading="lazy"` and `decoding="async"` alongside explicit dimensions (`width` / `height`) so scrolling remains 60fps with zero layout shift.
- **Format Preference**: Serve `.webp` or `.avif` local assets under `public/media/` or `public/generated/` and verify zero HTTP 404 requests in browser devtools before handoff.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

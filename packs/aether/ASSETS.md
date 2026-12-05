# ASSETS.md — Aether Orbital Canvas & Autonomous Media Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero Radial Particle Backdrop** | Procedural HTML5 `<canvas>` via `templates/OrbitalParticleCanvas.tsx` | Generic blurred purple/indigo CSS gradient blobs (`from-indigo-500 to-pink-500`) |
| **Editorial / Research / Avatar / OG Visual** | Verified local `<img>` from `public/media/aether-*.webp` or `public/generated/aether-*.webp` (auto-invoke `image-generator` if missing) | Empty gray boxes, `placeholder.com`, `picsum.photos`, `"Image here"` blocks |
| **UI & Workspace Icons (`14px`–`24px`)** | `@phosphor-icons/react` (`weight="regular"`) bound to semantic CSS variables | Raw monochrome emojis, ASCII arrows (`->`, `x`), or mixed icon libraries |
| **OAuth / SSO / Platform Identity Marks** | Crisp multi-path `<svg>` mark or verified local brand asset | Single plain text letters (`"G"`, `"A"`, `"S"`) or low-res screenshots |
| **Agent Conversation / Terminal Previews** | Interactive DOM views (`templates/AgentSurfaceSwitcher.tsx`) & `<Sparkline />` | Blurry static captures inside interactive switcher tabs |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic resolution order whenever an Aether interface needs imagery, icons, or graphics:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Inspect `public/media/` and `public/generated/` first for existing `aether-*.webp` or `aether-*.png` assets so duplicate files are never generated. Never hotlink external image domains or reference other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` using `weight="regular"` (and `weight="bold"` only for crisp `14px` checkmarks inside `PlanTierGrid.tsx`). Color every icon with semantic tokens (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--highlight)]`) and mark decorative icons adjacent to visible labels with `aria-hidden="true"`.
3. **Tier 3 — Procedural Canvas & Semantic Atmospheric Surfaces**:
   - Use `templates/OrbitalParticleCanvas.tsx` (`variant="radial" | "arch" | "spectrum"`) for hero and auth atmospheric backdrops.
   - Use `templates/EditorialBentoCard.tsx` semantic tone classes (`.ae-tone-blue`, `.ae-tone-slate`, `.ae-tone-mint`) paired with `.ae-orbital-pulse` halos when cards showcase conceptual research themes without bespoke photography.
   - Use `templates/Sparkline.tsx` and inline SVGs referencing `var(--chart-1)`..`var(--chart-5)` for telemetry visualizations.
4. **Tier 4 — Dual-Mode Logo & Emblem Contrast Treatment**:
   - Place original geometric Aether prism marks in `currentColor` so they switch automatically from `#121317` on light `#ffffff` headers to `#f8f9fc` on dark `#121317` headers.
   - Inside embedded obsidian terminal panes (`bg-[var(--ae-terminal-bg)]`), render glyphs with `text-[var(--ae-terminal-fg)]` or `text-[var(--ae-terminal-success)]`.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a landing section, research article, empty state, feature spotlight, workspace avatar, or OpenGraph card requires raster artwork that is not yet in `public/`, invoke `image-generator` with one of the 6 Aether prompt templates below.
   - Save generated images under `public/generated/aether-<slug>.webp` (or `.png`), render via `<img>` with explicit width/height, and confirm `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so generated visuals preserve Aether's weightless optical clarity and never drift into muddy neon-purple cyber tropes, watermarks, or illegible baked-in text:

> **Shared Style Anchor**: `Ultra-clean weightless frontier AI studio art direction. Strictly constrained palette: optical pure white (#ffffff), cool slate mist (#f8f9fc), or deep obsidian (#121317) ground illuminated by luminous frontier cobalt (#3279f9), soft sky blue (#8ab4f8), and subtle emerald telemetry (#0ebc5f) accents. Smooth architectural glass optics, delicate concentric micro-dot particle halos, generous negative space, crisp 24px soft-curve geometry, zero purple neon slop, zero third-party trademarks, zero watermarks, zero baked-in text.`

### Template 1 — Blog / Research Hero Cover (`16:9` → `public/generated/aether-blog-<slug>.webp`)
```text
Editorial science-lab cover render depicting {TOPIC_VISUAL}, a suspended translucent frosted-glass orbital lens surrounded by delicate concentric rings of frontier cobalt (#3279f9) and soft sky (#8ab4f8) micro-particles floating above an optical white (#ffffff) and cool mist (#f8f9fc) studio horizon. Balanced negative space, crisp optical refraction, zero embedded text.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/aether-empty-<name>.webp`)
```text
Minimalist geometric studio illustration of {EMPTY_CONCEPT}, composed of clean translucent glass planes and delicate frontier cobalt (#3279f9) hairline orbital arcs resting over a pale cool slate (#f8f9fc) background with one subtle emerald (#0ebc5f) beacon dot. Calm architectural symmetry, soft ambient shadow, generous light margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/aether-feature-<name>.webp`)
```text
Clean isometric architectural render of {SYSTEM_CONCEPT} showing smooth rounded-24px white frosted glass modules linked by luminous cobalt blue (#3279f9) optical data filaments over a cool white (#f8f9fc) studio stage with deep obsidian (#121317) precision accents and soft studio lighting. Zero clutter, zero text overlays.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/aether-hero-bg.webp`)
```text
Ultra-clean luminous off-white (#f8f9fc) and pure white (#ffffff) architectural atmosphere illuminated by a gentle ascending arc of concentric cobalt blue (#3279f9), sky blue (#8ab4f8), and faint emerald (#0ebc5f) capsule micro-particles fading softly toward the outer edges. Generous open center for centered headline legibility, weightless clarity, zero text.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/aether-avatar-<name>.webp`)
```text
Minimalist sculpted geometric emblem depicting {EMBLEM_MOTIF} crafted from translucent cobalt glass (#3279f9) and matte obsidian (#121317) facets centered on a clean ice-blue (#e8f0fe) square studio tile. Soft diffuse light, crisp silhouette recognizable at 32px, zero letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/aether-og-card.webp`)
```text
Clean frontier technology social preview visual with a deep obsidian (#121317) matte backdrop, a luminous radial wave of cobalt blue (#3279f9) and sky blue (#8ab4f8) orbital micro-particles arcing smoothly across the right half, and subtle frosted glass depth rings. High contrast, serene studio polish, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or a locked aspect-ratio container) so Cumulative Layout Shift stays at `0`.
- **Below-the-Fold Raster Assets**: Always apply `loading="lazy"` and `decoding="async"` alongside explicit dimensions on every editorial cover, avatar, and spotlight card.
- **File Budgets & Formats**: Prefer `.webp` (or `.avif` with `.webp` fallback) compressed below `160 KB` for 16:9 hero/editorial visuals and `40 KB` for 1:1 spot illustrations and emblems.
- **Accessible Alt Text**: Write concrete engineering alt text for informative figures (`alt="Orbital lens illustration representing multi-surface agent verification across desktop, CLI, and IDE runtimes"`) and `alt=""` + `aria-hidden="true"` for purely atmospheric backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

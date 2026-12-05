# ASSETS.md — Obsidian Autonomous Media & Icon Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero Stage / Product Visual / Cover / Avatar** | Real local `<img>` from `public/media/` (such as `/media/obsidian-glass-stage.webp`) or `public/generated/obsidian-*.webp`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photography, `placeholder.com`, `picsum.photos` |
| **SSO / OAuth / Identity / Partner Mark** | Crisp official multi-path `<svg>` mark or verified local PNG/WebP logo | Single plain text characters (`"S"`, `"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI Controls & Chrome (`12px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) tinted with semantic CSS variables (`var(--muted-foreground)`, `var(--foreground)`, `var(--accent)`) | ASCII glyphs (`->`, `x`, `+`) or unstyled unicode icons |
| **3-Pane App Shells & Data Curves** | Interactive semantic JSX/CSS panels (`WorkspaceShell.tsx`, `Sparkline.tsx`) paired with verified stage renders (`/media/obsidian-glass-stage.webp`) | Unstyled static placeholder boxes or broken hotlinks |

---

## 1. Five-Tier Asset Resolution Decision Tree

Run these tiers strictly in order whenever a page or application surface needs visual media:

1. **Tier 1 — Verified Local Workspace Media (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` first and reuse verified kit assets—specifically `/media/obsidian-glass-stage.webp` for hero spatial glass stages and `/previews/obsidian-hero.webp` for pack previews—before generating new files. Never reference cross-kit or third-party asset slugs.
2. **Tier 2 — UI Icons (`@phosphor-icons/react` Exclusively)**:
   Import icons exclusively from `@phosphor-icons/react` using `weight="regular"` (and `weight="fill"` only on dense checkmarks such as `PricingColumns.tsx` or `weight="bold"` on `12px` workspace emblems). Standard sizes: `14px` (`h-3.5 w-3.5`) inside rows and buttons, `16px` (`h-4 w-4`) in headers and inputs, `20px`–`24px` in empty states. Color via `text-[var(--muted-foreground)]`, `text-[var(--foreground)]`, `text-[var(--accent)]`, or `text-[var(--destructive)]`.
3. **Tier 3 — Structural CSS Luminance & Crisp Inline SVG**:
   Render 3-pane workspace shells, hairline borders (`var(--border)`), top stage sheen (`.ob-stage-glow`), hairline beam dividers (`.ob-beam`), and telemetry sparklines (`templates/Sparkline.tsx`) using semantic CSS and inline `<svg>` rather than rasterized UI screenshots that blur on Retina screens or fail Light/Dark mode toggles.
4. **Tier 4 — Dual-Mode Partner & Monochrome Mark Adaptation**:
   - Monochrome marks placed inside Dark mode (`#08090a` / `#0f1011`): render in `currentColor` (`text-[var(--foreground)]` or `text-[var(--muted-foreground)]`) or apply `dark:brightness-0 dark:invert`.
   - Solid-fill brand emblems placed on Light mode (`#ffffff` / `#fafafa`): verify >= 3:1 contrast against `var(--surface)` and never leave white-on-white marks invisible when toggling `.light`.
5. **Tier 5 — Bespoke Raster Generation (`public/generated/obsidian-*.webp`)**:
   Whenever a hero stage, blog cover, feature spotlight, empty-state artwork, avatar emblem, or OpenGraph card does not exist locally, invoke the `image-generator` tool using one of the **6 Obsidian Brand-Locked Prompt Templates** below. Save outputs under `public/generated/obsidian-<slug>.webp` and verify `img.complete === true && img.naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Every generated image MUST adhere to this shared style anchor—strictly prohibiting neon cyberpunk clutter, rainbow glows, watermarks, or garbled text:

> **Shared Style Anchor**: `Machined Swiss dark-obsidian industrial design render. Strictly constrained palette: pure obsidian canvas (#08090a) and smoked graphite planes (#0f1011, #141516), razor-thin 1px moonlit silver edge highlights (#f7f8f8, #d0d6e0), and a single restrained precision indigo (#5e6ad2 / #828fff) optical glint. Architectural precision, studio rim lighting, clean negative space, zero text overlays, zero watermarks, no neon pink or rainbow gradients.`

### Template 1 — Blog / Changelog / Hero Cover (`16:9` → `public/generated/obsidian-cover-<slug>.webp`)
```text
Minimalist dark obsidian (#08090a) architectural editorial cover depicting {TOPIC_VISUAL} composed of layered smoked-glass graphite planes (#0f1011) with razor-sharp 1px silver edge reflections (#d0d6e0) and a single subtle precision indigo (#5e6ad2) hairline beam across the focal plane. Low-key Swiss studio lighting, generous dark margin, zero text.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/obsidian-empty-<name>.webp`)
```text
Single minimalist brushed-silver wireframe geometric prism symbolizing {EMPTY_CONCEPT} resting calmly on a flat dark graphite (#0f1011) orthogonal hairline grid. Subtle top rim light (#f7f8f8) and faint precision indigo (#5e6ad2) focal vertex, ultra-clean centered studio composition, zero text.
```

### Template 3 — Feature / Cycle Spotlight (`4:3` → `public/generated/obsidian-feature-<name>.webp`)
```text
Isometric dark graphite (#0f1011) precision engineering diagram of {FEATURE_CONCEPT} showing modular obsidian slabs (#141516) linked by razor-thin silver (#d0d6e0) and luminous indigo (#828fff) orthogonal signal filaments over a matte #08090a void. Crisp specular rim lighting, zero labels or text.
```

### Template 4 — Hero Glass Stage Backdrop (`16:9` → `public/media/obsidian-glass-stage.webp`)
```text
Ultra-sharp 3D smoked obsidian glass architectural planes floating at a slight perspective angle over a pure #08090a void, illuminated by a quiet top-center moonlit sheen (rgba 255,255,255,0.04), crisp 1px metallic silver beveled edges (#f7f8f8), and one calibrated #5e6ad2 indigo refractive edge glint. Swiss industrial hardware photography style, zero text.
```

### Template 5 — Workspace / Agent Avatar Emblem (`1:1` → `public/generated/obsidian-avatar-<name>.webp`)
```text
Minimalist machined geometric emblem representing {EMBLEM_MOTIF} forged in luminous silver (#f7f8f8) and matte indigo (#5e6ad2) centered on a dark graphite (#141516) square backdrop with a crisp 1px metallic hairline border. Clean vector-like industrial symmetry, zero letters or text.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/obsidian-og-card.webp`)
```text
Wide architectural social preview graphic anchored on a pure obsidian (#08090a) field with a stepped 4-layer smoked graphite (#0f1011 to #191a1b) geometric perspective cascade on the right, highlighted by a single razor-thin #828fff indigo-silver light rail. High contrast, zero baked-in small text, calm precision aesthetic.
```

---

## 3. Core Web Vitals & Image Performance Rules

- **Above-the-Fold Hero Stage (`/media/obsidian-glass-stage.webp`)**: Always set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or an `aspect-[16/9]` wrapper) to optimize Largest Contentful Paint (LCP) and guarantee `CLS === 0`.
- **Below-the-Fold Editorial & Feature Media**: Always set `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` or `aspect-*` containers.
- **Format & 404 Discipline**: Prefer `.webp` or `.avif` assets under `250 KB` for full-bleed stages. Never reference unverified `/assets/*` or cross-kit `/media/*` paths that return HTTP 404.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

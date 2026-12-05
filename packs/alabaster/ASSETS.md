# ASSETS.md — Alabaster Editorial Ink, Paper & Photography Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Editorial Hero / Studio Photo / Illustration / Avatar** | Real local `<img>` pointing to `/media/alabaster-editorial-desk.webp` or `public/generated/alabaster-*.webp`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com`, `picsum.photos` |
| **OAuth / Identity Provider Logo** | Crisp official multi-path `<svg>` mark or verified local logo asset | Single plain text characters (`"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI Chrome & Controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) bound to semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`) | ASCII glyphs (`->`, `x`) or unstyled unicode symbols |
| **Artifact Previews & Evaluation Visuals** | Live interactive HTML/Markdown artifact cards, `<Sparkline>`, or bespoke paper-toned gouache spot illustrations | Blank placeholder divs or `"Image here"` text labels |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this exact lookup order whenever an Alabaster layout needs visual media:

1. **Reuse Verified Local Editorial Media (`public/media/` & `public/generated/`)**:
   - Primary editorial studio photograph: `/media/alabaster-editorial-desk.webp` (warm daylight desk study with paper notes, fountain pens, and books—ideal for 50/50 auth onboarding panels, marketing heroes, and research headers).
   - Check `public/media/alabaster-*.webp` and `public/generated/alabaster-*.webp` before generating new files. Never reference unrelated kit media paths.
2. **UI Icons (`14px`–`24px`)**:
   - Exclusively use `@phosphor-icons/react` with `weight="regular"` (and `weight="fill"` only for active state badges).
   - Color icons via semantic tokens (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--al-info)]`, `text-[var(--al-verified)]`) so dark mode adapts automatically.
3. **Organic Line Art, Diagrams & Inline SVGs**:
   - For lightweight document icons, empty-thread marks, and data curves (`templates/Sparkline.tsx`), author crisp inline SVGs using `stroke="var(--foreground)"`, `stroke="var(--accent)"`, or `stroke="var(--chart-1)"` with `strokeWidth="1.5"`–`"1.75"`.
4. **Light & Dark Surface Image Harmony**:
   - Frame raster photographs inside `rounded-[14px] border border-[var(--border)] overflow-hidden` so edges meet warm alabaster (`#faf9f5`) and warm obsidian (`#1a1917`) cleanly without harsh contrast halos.
   - For monochrome ink SVG marks on dark surfaces, bind `fill="currentColor"` / `stroke="currentColor"` instead of hardcoded black `#000000`.
5. **Bespoke Brand-Locked Raster Generation (`image-generator`)**:
   - Whenever a required hero, essay cover, empty-state spot illustration, avatar, or OpenGraph card does not yet exist in `public/`, automatically invoke your image-generation tool with one of the **6 Alabaster Brand-Locked Prompt Templates** below, save to `public/generated/alabaster-<slug>.webp`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always preserve this shared style anchor and strictly ban neon purple/pink cyber-slop, cold blue-black studio lighting, watermarks, or garbled text:

> **Shared Style Anchor**: `Warm analog editorial art direction on tactile mineral paper. Strictly constrained palette: warm alabaster paper (#faf9f5), oat parchment (#f0eee6), charcoal ink (#141413), muted terracotta (#d97757), soft slate blue (#6a9bcc), and calm sage olive (#788c5d). Natural overcast daylight, subtle 35mm paper grain, generous calm breathing room, zero neon gradients, zero watermarks, zero illegible text overlays.`

### Template 1 — Blog / Research Essay Cover (`16:9` → `public/generated/alabaster-blog-<slug>.webp`)
```text
Warm analog editorial illustration representing {TOPIC_VISUAL}, composed with matte terracotta (#d97757), dusty slate blue (#6a9bcc), and charcoal ink (#141413) gouache brushstrokes over textured warm alabaster paper (#faf9f5). Quiet mid-century book cover aesthetic, generous negative space, crisp paper fiber grain, zero text overlay.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/alabaster-empty-<name>.webp`)
```text
Minimalist hand-inked spot illustration of {EMPTY_CONCEPT} drawn in fine warm charcoal ink (#141413) with a single restrained terracotta (#d97757) and sage olive (#788c5d) watercolor wash on #f0eee6 parchment paper. Calm literary print aesthetic, centered with generous warm paper margin, zero text.
```

### Template 3 — Feature / Artifact Spotlight (`4:3` → `public/generated/alabaster-feature-<name>.webp`)
```text
Overhead warm editorial studio still-life depicting {FEATURE_CONCEPT} arranged neatly with cream linen notebooks, subtle slate blue (#6a9bcc) index tabs, and a matte terracotta (#d97757) brass pen on warm alabaster linen (#faf9f5). Soft diffused north-facing daylight, shallow depth of field, calm architectural composition, zero logos or text.
```

### Template 4 — Editorial Hero Backdrop (`16:9` → `public/generated/alabaster-hero-bg.webp`)
```text
Soft tactile sunlit shadow study cast gently across warm alabaster cotton paper (#faf9f5) and oat parchment (#f5f4ed), faint botanical window silhouette in muted charcoal shadow (#5e5d59) with the subtlest warm terracotta (#d97757) golden-hour edge glow. Minimalist, serene, fine paper texture, zero text.
```
*(Pair with or prefer the verified local studio desk hero `/media/alabaster-editorial-desk.webp` when a concrete desk-and-notebooks editorial photograph fits the layout.)*

### Template 5 — Workspace / Author Avatar Emblem (`1:1` → `public/generated/alabaster-avatar-<name>.webp`)
```text
Minimalist literary colophon emblem depicting {EMBLEM_MOTIF} crafted in warm charcoal ink (#141413) and muted terracotta (#d97757) centered on a tactile #f0eee6 parchment square backdrop. Clean woodblock-inspired geometric silhouette, calm balance, zero letters or text.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/alabaster-og-card.webp`)
```text
Refined editorial OpenGraph visual split cleanly between warm alabaster paper (#faf9f5) on the left and a layered mid-century ink-and-gouache botanical paper collage in terracotta (#d97757), slate blue (#6a9bcc), and sage olive (#788c5d) on the right, framed by a delicate #dedcd1 hairline border. Zero baked-in small text, calm editorial aesthetic.
```

---

## 3. Iconography Standards (`@phosphor-icons/react`)

- Import icons directly from `@phosphor-icons/react` (e.g., `Sparkle`, `Chat`, `FolderOpen`, `MagnifyingGlass`, `Command`, `Copy`, `Check`, `ArrowUp`, `ArrowRight`, `Info`, `CheckCircle`, `WarningCircle`).
- Default weight is `regular` with `h-3.5 w-3.5` (`14px`) inside compact metadata chips, `h-4 w-4` (`16px`) inside navigation/buttons/inputs, and `h-5 w-5` (`20px`) inside empty states.
- Always pair icon-only buttons (`Send message`, `Close command palette`, `Copy artifact contents`) with explicit `aria-label` attributes.

---

## 4. Image Performance & Core Web Vitals

- **Above-the-fold editorial hero & onboarding images** (e.g., `/media/alabaster-editorial-desk.webp`): Set `fetchPriority="high"` alongside explicit `width` and `height` (or a fixed `aspect-[16/10]` container) so Largest Contentful Paint stays fast with `0` layout shift.
- **Below-the-fold imagery** (essay cards, author avatars, spot illustrations): Always specify `loading="lazy"` and `decoding="async"` plus explicit dimensions and descriptive `alt` text (`alt=""` only for purely decorative texture).
- **Format Preference**: Serve `.webp` or `.avif` assets under `public/media/` and `public/generated/` with crisp `object-cover` framing and zero broken HTTP 404 image requests.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

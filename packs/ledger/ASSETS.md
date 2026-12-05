# ASSETS.md — Ledger Fintech Visual, Media & Illustration Protocol (v2.2.0)

## 1. Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Product Photo / Checkout Item / Hero Visual / Avatar** | Real verified local `<img>` from `public/media/` (e.g., `/media/ledger-studio-kettle.webp`, `/media/ledger-silk-ribbon.webp`) or `public/generated/ledger-*.webp` — invoke `image-generator` first if absent | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com`, `picsum.photos`, bare `"Image here"` blocks |
| **SSO / Wallet / Payment Rail Marks** | Crisp multi-path `<svg>` mark or verified local icon asset | Single plain text characters (`"P"`, `"W"`, `"S"`) or raw monochrome emojis |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"` or `"bold"`) styled with `var(--foreground)`, `var(--muted-foreground)`, or `var(--primary)` | ASCII glyphs (`->`, `x`), raw unicode arrows, or mixed icon libraries |
| **Hero Silk Ribbons & Financial Bento Cards** | Procedural `<canvas>` (`templates/MeshHeroBackdrop.tsx`), live DOM/SVG flows (`templates/BentoFlowCard.tsx`), `<Sparkline />`, or `/media/ledger-silk-ribbon.webp` static fallback | Static `clip-path` polygon stubs or blank bordered placeholders |

---

## 2. 5-Tier Asset Resolution Decision Tree

Follow this strict lookup hierarchy before introducing any visual asset:

1. **Check Local Kit Media First (`public/media/` & `public/generated/`)**:
   Always inspect existing verified local assets before generating new ones:
   - `/media/ledger-studio-kettle.webp` — Curated studio hardware product photo for interactive hosted checkout demos, order summaries, and multi-currency invoice previews.
   - `/media/ledger-silk-ribbon.webp` — High-craft static silk-ribbon backdrop for OpenGraph cards, SSR hero fallbacks, print views, or email templates where `<canvas>` is unavailable.
   - `/generated/ledger-*.webp` — Project-generated bespoke illustrations matching the prompts below.
   - Never reference third-party or cross-kit media prefixes; keep all generated assets strictly under `ledger-*` naming.
2. **UI Icons (`12px`–`24px`)**:
   Use `@phosphor-icons/react` exclusively (`weight="regular"` for navigation/tables, `weight="bold"` for small `14px` chevrons and badges). Frame feature icons inside subtle `rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2` containers tinted with `text-[var(--primary)]` or `text-[var(--foreground)]`.
3. **Interactive Bento Flows, Silk Ribbons & Telemetry Charts**:
   - Use `templates/MeshHeroBackdrop.tsx` (`<canvas>`) for sweeping diagonal hero silk ribbons (`home`, `payments`, `billing`, `connect`).
   - Use `templates/BentoFlowCard.tsx` for live DOM payment routing diagrams and `templates/Sparkline.tsx` for revenue trendlines so numeric figures stay crisp and interactive (`tabular-nums`).
4. **Duotone Case-Study Cards & Light-on-Dark Contrast Treatment**:
   - Over editorial photography inside case-study cards, layer a deep-navy gradient scrim (`linear-gradient(180deg, rgba(6, 27, 49, 0.08) 0%, rgba(6, 27, 49, 0.78) 100%)`) so foreground white copy clears `>= 7:1` contrast.
   - Monochrome dark marks placed on `var(--ld-dark)` (`#0a2540`) surfaces must apply `brightness-0 invert`.
5. **Bespoke Raster Asset Generation (`image-generator`)**:
   Whenever a page requires editorial photography, empty-state artwork, avatars, or social previews not present in `public/media/`, invoke your image-generation tool using the **6 Brand-Locked Prompt Templates** below, save to `public/generated/ledger-<slug>.webp`, and verify `img.complete === true && img.naturalWidth > 0`.

---

## 3. Six Brand-Locked Image-Generation Prompt Templates

Anchor every generated graphic to Ledger's exact visual identity—crisp `#ffffff` / `#f8fafd` studio planes, deep maritime navy `#061b31` / `#0a2540` architecture, electric indigo `#533afd`, luminous cyan `#00d4ff`, warm amber `#ff7a59`, and ruby `#ea2261` glass refractions—with **zero baked-in gibberish text or watermarks**:

> **Shared Style Anchor**: `Precision Swiss fintech editorial studio render. Palette strictly constrained to pure white (#ffffff), cool slate (#f8fafd), deep maritime navy (#061b31 / #0a2540), indigo (#533afd), cyan (#00d4ff), and subtle warm amber (#ff7a59) light refraction. Soft twilight blue-tinted shadows, clean architectural geometry, generous negative space, zero text, zero logos, zero watermarks.`

### Template 1 — Blog / Hero Editorial Cover (`16:9` → `public/generated/ledger-blog-<slug>.webp`)
```text
Minimalist deep maritime navy (#0a2540) translucent glass globe with luminous cyan (#00d4ff) and indigo (#533afd) orbital settlement arcs hovering above a clean pure white (#ffffff) studio plane, soft twilight shadow, crisp fintech editorial photography, generous negative space, zero text or labels.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/ledger-empty-<name>.webp`)
```text
Minimalist isometric frosted acrylic ledger tray representing {EMPTY_CONCEPT} resting on a cool slate (#f8fafd) studio plane, fine deep navy (#061b31) architectural hairlines with a single glowing indigo (#533afd) accent node, soft diffused lighting, generous clean margin, zero text.
```

### Template 3 — Dashboard / Feature Spotlight (`4:3` → `public/generated/ledger-feature-<name>.webp`)
```text
Isometric stack of crisp translucent white and cool slate (#f6f9fc) modular payment cards refracting electric indigo (#533afd), cyan (#00d4ff), and warm amber (#ff7a59) edge light above a pure white (#ffffff) studio plane, precision fintech product photography depicting {FEATURE_CONCEPT}, zero text overlays.
```

### Template 4 — Hero Silk Ribbon Backdrop (`16:9` → `public/media/ledger-silk-ribbon.webp`)
```text
Sweeping diagonal silk-like iridescent gradient ribbons flowing from upper center to lower right across a pure white (#ffffff) architectural background, luminous transitions through indigo (#533afd), magenta-coral (#ea2261), warm amber (#ff7a59), and cyan (#00d4ff), silky soft-focus depth, smooth bottom fade into white, zero text.
```

### Template 5 — Workspace / Organization Avatar Emblem (`1:1` → `public/generated/ledger-avatar-<name>.webp`)
```text
Minimalist geometric treasury emblem depicting {EMBLEM_MOTIF} crafted in deep navy (#061b31) and electric indigo (#533afd) with a crisp cyan (#00d4ff) highlight edge on a soft cool slate (#f8fafd) square backdrop, sharp Swiss geometric silhouette, centered composition, zero text.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/ledger-og-card.webp`)
```text
Clean architectural fintech social card composition with a deep maritime navy (#061b31) left canvas transitioning into sweeping translucent indigo (#533afd), cyan (#00d4ff), and warm amber (#ff7a59) silk ribbons across the right half, subtle dashed architectural coordinate grid lines, high contrast, zero baked-in small text.
```

---

## 4. Iconography Rules (`@phosphor-icons/react`)

- Import icons exclusively from `@phosphor-icons/react` (no mixing icon packs).
- **Sizes**: `14px` (`h-3.5 w-3.5`) for inline chevrons (`CaretRight`), badges, and copy triggers; `16px` (`h-4 w-4`) for sidebar nav and table actions; `20px`–`24px` for empty states and modal headers.
- **Weights**: `weight="regular"` default; `weight="bold"` for `14px` button icons and active workspace marks (`Vault`).
- Always mark decorative icons with `aria-hidden="true"` when adjacent to visible button text.

---

## 5. Image Performance & Core Web Vitals

- **Above-the-Fold Hero & Checkout Imagery** (e.g., `/media/ledger-studio-kettle.webp`, `/media/ledger-silk-ribbon.webp`): Always set `fetchPriority="high"`, explicit `width` and `height` (or fixed `aspect-[...]` container), and `decoding="sync"` / default eager loading to protect LCP and prevent CLS.
- **Below-the-Fold Case Studies, Avatars & Feature Renders**: Always set `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` or aspect-ratio wrappers.
- **Format Preference**: Serve `.webp` (or `.avif`) assets under `public/media/` and `public/generated/` with `object-cover` and verified `naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

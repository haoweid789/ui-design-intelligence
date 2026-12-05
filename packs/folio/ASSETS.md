# ASSETS.md — Folio — Block Workspace Media & Icon Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Page Cover / Editorial Illustration / Feature Visual / Avatar** | Verified local `<img>` from `public/media/folio-*.webp` or `public/generated/folio-*.webp` (invoke `image-generator` if missing) | Empty gray rectangles, CSS gradient boxes pretending to be covers, stock placeholder-image hosts, external hotlinks |
| **OAuth / SSO / Passkey Identity Mark** | Crisp multi-path inline `<svg>` mark or verified local brand mark | Single text letters (`"S"`, `"P"`) or raw monochrome emojis |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`FileText`, `Table`, `Kanban`, `Sparkle`, `CheckSquare`, `MagnifyingGlass`, `Rows`, `List`) | Raw ASCII glyphs (`▾`, `›`, `→`, `●`), unstyled unicode characters, or mixed icon libraries |
| **Workspace Telemetry & Velocity Charts** | `<Sparkline />` SVG + `<DatabaseRollupView />` `tabular-nums` rollups | Static unlabeled screenshots or broken chart stubs |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this strict lookup order whenever a Folio layout requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `folio-*.webp` or `folio-*.png` files to avoid redundant assets. Never reference other kits' media paths or unverified third-party CDN URLs.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`requireIconLibrary: "@phosphor-icons/react"` in `lint.json`). Use `weight="regular"` for navigation, toolbars, and slash commands; use `weight="fill"` sparingly for completed checkboxes (`CheckSquare`), status icons (`CheckCircle`, `Clock`, `Warning`), and active callout accents. Always bind icon colors to semantic CSS variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--fl-tint-*-ink)]`) and set `aria-hidden="true"` when adjacent to visible labels.
3. **Tier 3 — Structured Vector Data-Viz & Block Diagrams**:
   - Use `templates/Sparkline.tsx` for editing-velocity and throughput curves (`var(--chart-1)`).
   - Author lightweight editorial vector dividers or document-tree diagrams inline with `stroke="var(--border)"` and `fill="var(--surface)"` so they adapt seamlessly to `[data-theme="dark"]` / `.dark`.
4. **Tier 4 — Light & Dark Surface Asset Framing**:
   - Frame light-paper spot illustrations inside `rounded-[12px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden` so they sit comfortably on both `#ffffff` Light and `#191918` Dark canvases without harsh floating seams.
   - For dark-mode pages, prefer low-glare warm-stone framing or subtle `dark:brightness-95` calibration so bright paper spot art never blinds dark-mode readers.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a hero banner, blog/doc cover, empty-state spot illustration, feature spotlight, workspace emblem, or OpenGraph graphic is missing from `public/`, invoke your `image-generator` tool using one of the 6 Folio prompt templates below.
   - Save generated images to `public/generated/folio-<slug>.webp` (or `.png`), render them via `<img>` with explicit `width` and `height`, and confirm `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Prepend the shared style anchor below to every image prompt to lock Folio's warm paper, charcoal editorial ink, and restrained pastel identity while blocking neon-purple slop, watermarks, and garbled text:

> **Shared Style Anchor**: `Minimalist editorial stationery and architectural paper illustration. Strictly constrained warm palette: crisp pure white (#ffffff), warm stone paper (#f6f5f4 and #f7f6f3), deep charcoal ink linework (#191918), editorial blue focal accents (#2383e2), and restrained pastel spot washes (#f2f9ff pale blue, #fff5ed warm amber, #fbebf4 soft blush). Tactile matte paper finish, gentle studio daylight, generous negative space, no purple neon gradients, no glossy 3D plastic, no third-party trademarks, no watermarks, zero embedded text.`

### Template 1 — Blog / Document Hero Cover (`16:9` → `public/generated/folio-blog-<slug>.webp`)
```text
Wide editorial cover illustration of {TOPIC_VISUAL} arranged as layered tactile matte stationery sheets in crisp white (#ffffff) and warm stone (#f7f6f3), accented with fine charcoal (#191918) architectural ink lines, a focal editorial blue (#2383e2) bookmark ribbon, and soft #f2f9ff and #fff5ed pastel washes. Clean overhead studio lighting, whisper soft shadows, zero text.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/folio-empty-<name>.webp`)
```text
Minimalist monochrome editorial ink-line spot illustration of {EMPTY_CONCEPT} drawn in warm charcoal (#191918) fine pen strokes on a pure white (#ffffff) studio background, accented by a single soft warm amber (#fff5ed) and editorial blue (#2383e2) geometric note block. Calm modernist stationery aesthetic, centered with generous white margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/folio-feature-<name>.webp`)
```text
Clean isometric editorial studio diagram of {FEATURE_CONCEPT} composed of modular matte white (#ffffff) and warm stone (#f6f5f4) document cards linked by thin charcoal (#191918) thread lines, accented with subtle #f2f9ff blue, #fff5ed amber, and #dbeddb sage highlight tabs. Crisp daylight, refined whisper shadows, zero text labels.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/folio-hero-bg.webp`)
```text
Subtle warm archival paper background texture transitioning softly from pure white (#ffffff) at center to warm stone (#f7f6f3) along the outer perimeter, featuring ultra-delicate architectural dot-grid accents and faint translucent pastel washes of #f2f9ff blue and #fff5ed amber. Serene, high-key editorial backdrop, zero text or clutter.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/folio-avatar-<name>.webp`)
```text
Minimalist geometric editorial studio emblem depicting {EMBLEM_MOTIF} crafted with crisp charcoal ink (#191918) folded-page geometry and a single editorial blue (#2383e2) corner accent on a warm stone (#f6f5f4) square canvas. Balanced modernist printmark proportions, clean edges, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/folio-og-card.webp`)
```text
Refined editorial social preview artwork on a warm stone (#f7f6f3) canvas displaying overlapping crisp white (#ffffff) document sheets and subtle relational grid tiles accented with editorial blue (#2383e2), warm amber (#fff5ed), and blush pink (#fbebf4) index tabs, framed by ultra-fine charcoal (#191918) hairlines. Generous clean left space, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **Above-the-Fold Hero / Document Cover (`LCP`)**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or fixed `aspect-video` / `aspect-[16/5]` banner container) so document text never shifts during load (`CLS === 0`).
- **Below-the-Fold Spot Art, Gallery & Avatars**: Always include `loading="lazy"` and `decoding="async"` paired with explicit dimensions.
- **Compression Targets**: Ship `.webp` (or `.avif` with `.webp` fallback) under `160 KB` for wide covers and `40 KB` for spot illustrations and avatars.
- **Accessible Alt Text**: Provide concise editorial descriptions for informative illustrations (`alt="Diagram of linked project specs flowing into a team roadmap database"`) and `alt=""` with `aria-hidden="true"` for purely decorative paper backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

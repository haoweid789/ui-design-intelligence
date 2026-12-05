# ASSETS.md — Strata — Database Studio Media & Asset Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Architecture / Editorial / Avatar visual** | Real local `<img>` from `public/media/strata-*.webp` or `public/generated/strata-*.webp` (auto-invoke `image-generator` if missing) | Empty gray boxes, CSS gradient rectangles masquerading as photos, `placeholder.com`, `picsum.photos` |
| **OAuth, CLI & Language SDK marks** | Crisp multi-path `<svg>` marks or verified local vector assets | Single plain text letters (`"G"`, `"P"`, `"S"`) or raw monochrome emojis |
| **Studio UI icons (`12px`–`24px`)** | `@phosphor-icons/react` (`Database`, `ShieldCheck`, `TerminalWindow`, `Table`, `LockSimple`, `Play`, `Copy`) bound to semantic CSS vars | ASCII glyphs (`▾`, `›`, `●`), unstyled unicode symbols, or mixed icon sets |
| **Query & Pool Telemetry Visualizations** | `<Sparkline />` SVG + `<StudioMetricCard />` + `tabular-nums` tables | Unlabeled decorative polygons or broken raster screenshots |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a Strata interface requires visual assets:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Inspect `public/media/` and `public/generated/` first for existing `strata-*.webp` / `strata-*.png` files so duplicate renders are never created. Never reference external hotlinks or other kits' media paths.
2. **Tier 2 — UI Icons via `@phosphor-icons/react` (`12px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="regular"` for navigation/chrome, `weight="fill"` selectively for `Play`, `ShieldCheck`, and `<StatusBadge />` status icons). Color icons strictly via semantic variables (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--primary)]`, `text-[var(--destructive)]`) and set `aria-hidden="true"` when paired with visible labels.
3. **Tier 3 — Inline Technical Diagrams & Telemetry SVGs**:
   - Use `templates/Sparkline.tsx` for active connections, WAL throughput, disk IOPS, and p95 query latency.
   - Use `.st-dot-banner` from `tokens.css` for subtle emerald dot-grid strips without external image requests.
   - Author bespoke Postgres branching or replication topologies as crisp inline `<svg>` using `stroke="var(--border)"`, `stroke="var(--primary)"`, and `fill="var(--highlight)"`.
4. **Tier 4 — Light-on-Dark & Dark-on-Light Logo Treatment**:
   - Dark studio banners (`#121212` / `var(--st-code-bg)`) and obsidian auth panels: pair light monochrome SVG wordmarks (`brightness-0 invert`) with luminous `#3ecf8e` emerald accents.
   - Light documentation/marketing surfaces (`#fcfcfc` / `#f4f5f4`): use `#171717` neutral ink marks paired with `#168053` deep emerald accents.
   - Never reuse a white-only transparent mark directly on `#fcfcfc` without an explicit dark badge or invert filter.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a layout requires raster photography or isometric database artwork not yet present in `public/`, invoke `image-generator` with one of the 6 Strata prompt templates below.
   - Save generated images to `public/generated/strata-<slug>.webp` (or `.png`), render via `<img>` with explicit `width` and `height`, and confirm `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so every generated visual matches Strata's Postgres-first dual-luminance aesthetic with zero neon-purple slop, watermarks, or garbled small text:

> **Shared Style Anchor**: `Minimalist technical hardware and database architecture design. Strictly constrained palette: crisp alabaster (#fcfcfc), neutral stone (#f4f5f4), or matte obsidian charcoal (#121212 and #1c1c1c) surfaces with calibrated emerald (#168053) and luminous emerald-mint (#3ecf8e) signal accents. Precision machined bevels (8-10px radius), hairline inset edges, subtle emerald dot-grid accents, clean architectural lighting, no purple, no neon pink, no blue slate tint, no third-party trademarks, no watermarks, no illegible embedded text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/strata-blog-<slug>.webp`)
```text
Minimalist isometric architectural illustration of {TOPIC_VISUAL}, layered matte obsidian dark glass database strata blocks (#1c1c1c) interconnected by crisp luminous emerald (#3ecf8e) replication channels resting over a deep #121212 matte studio canvas with faint emerald dot-grid coordinates. High contrast, studio lighting, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/strata-empty-<name>.webp`)
```text
Clean minimalist isometric technical illustration of {EMPTY_CONCEPT} composed of layered translucent alabaster (#fcfcfc) and soft stone (#f4f5f4) geometric schema tiles with fine charcoal (#171717) hairlines and a single deep emerald (#168053) focal pin on a crisp #fcfcfc background. Balanced negative space, architectural drafting clarity, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/strata-feature-<name>.webp`)
```text
Precision architectural product render of {SYSTEM_CONCEPT} showing modular dark obsidian (#171717) and brushed charcoal (#1c1c1c) Postgres storage nodes linked by subtle luminous emerald (#3ecf8e) optical filaments over a subtle dot-grid surface (#f4f5f4 light or #121212 dark). Soft ambient occlusion, machined 10px corners, zero clutter, zero text.
```

### Template 4 — Hero Architectural Backdrop (`16:9` → `public/generated/strata-hero-bg.webp`)
```text
Subtle architectural surface backdrop transitioning cleanly across matte obsidian (#121212) and deep neutral charcoal (#1c1c1c) planes accented by an ultra-fine #3ecf8e emerald dot-grid matrix fading radially into calm dark negative space. Crisp developer-studio atmosphere, zero purple glow, zero text, zero artifacts.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/strata-avatar-<name>.webp`)
```text
Minimalist geometric workspace emblem depicting {EMBLEM_MOTIF} formed from stacked architectural strata plates in deep charcoal (#171717) and emerald (#168053) with a fine #3ecf8e highlight edge centered on a crisp #f4f5f4 square studio tile. Balanced padding, modern Swiss devtools aesthetic, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/strata-og-card.webp`)
```text
Clean technical developer-platform preview graphic with a matte obsidian (#121212) studio canvas, subtle emerald (#3ecf8e) dot-grid pattern along the right margin, and stacked isometric dark glass database layers (#1c1c1c) rim-lit with #168053 and #3ecf8e hairline accents. High contrast, generous left clear space, zero baked-in small text.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Visuals**: Always apply `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or locked `aspect-video` frame) to guarantee `CLS === 0`.
- **Below-the-Fold Media**: Always apply `loading="lazy"` and `decoding="async"` with explicit dimensions.
- **Asset Size Budgets**: Deliver `.webp` (or `.avif` with `.webp` fallback) compressed under `180 KB` for 16:9 hero/cover renders and under `45 KB` for 1:1 empty states and emblems.
- **Accessible Alt Text**: Provide informative technical descriptions (`alt="Isometric Postgres primary-to-replica branching topology across three regions"`) for meaningful graphics, and `alt=""` with `aria-hidden="true"` for decorative background patterns.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

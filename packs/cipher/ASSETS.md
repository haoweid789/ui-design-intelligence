# ASSETS.md — Cipher Autonomous Media & Asset Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero 3D Studio Render / Editorial / Avatar visual** | Real local `<img>` from `public/media/cipher-*.webp` or `public/generated/cipher-*.webp` (auto-invoke `image-generator` if missing) | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com`, `picsum.photos` |
| **OAuth / SSO / CLI / Integration badges** | Crisp multi-path inline `<svg>` mark or verified local monochrome asset | Single plain text letters (`"G"`, `"A"`, `"S"`) or raw monochrome emojis |
| **Developer UI controls (`12px`–`24px`)** | `@phosphor-icons/react` icons (`PaperPlaneTilt`, `WebhooksLogo`, `Key`, `TerminalWindow`, `CheckCircle`, `ArrowsClockwise`) | ASCII arrows (`->`, `>`), bullet glyphs (`•`), or mixed icon libraries |
| **Delivery telemetry & throughput curves** | `<Sparkline />` SVG bound to `var(--chart-1)` or crisp hairline inline SVGs | Blank bordered placeholder divs or static unlabelled line graphics |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a Cipher surface requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `cipher-*.webp` or `cipher-*.png` assets so duplicate artwork is never created. Never hotlink third-party CDNs or reference any other UI kit's media paths.
2. **Tier 2 — UI Icons Exclusively via `@phosphor-icons/react` (`12px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` using `weight="regular"` (and `weight="fill"` selectively for status checkmarks, send triggers, and alert badges). Bind icon strokes to semantic CSS custom properties (`text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `text-[var(--accent)]`, `text-[var(--success)]`, `text-[var(--destructive)]`) and attach `aria-hidden="true"` to decorative icons paired with text labels.
3. **Tier 3 — Interactive Code Surfaces & Telemetry SVGs**:
   - Mount `templates/SdkEmailTester.tsx` and `templates/WebhookDeliveryTable.tsx` for interactive developer stage proof instead of fake static screenshots.
   - Mount `templates/Sparkline.tsx` for delivery velocity and latency cards.
   - Author bespoke inline architecture diagrams (DKIM/SPF routing, edge failover topology) with `stroke="var(--border)"`, `stroke="var(--foreground)"`, and `stroke="var(--accent)"`.
4. **Tier 4 — Dark & Light Surface Logo & Lighting Discipline**:
   - Monochrome light SVG marks on dark `#000000` / `#141517` cards should invert cleanly under `[data-theme="light"]` via `text-[var(--foreground)]` (`fill="currentColor"`) rather than hardcoded white fills.
   - Hero studio lighting falls back gracefully to `--cp-conic-beam` (`tokens.css`) when purely atmospheric lighting is needed, without ever triggering HTTP 404 texture errors.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a section requires raster studio artwork (blog cover, empty state spot render, feature spotlight, hero studio backdrop, workspace emblem, or OpenGraph preview) that is absent from `public/`, invoke `image-generator` using the 6 brand-locked Cipher prompt templates below.
   - Save outputs to `public/generated/cipher-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below to preserve Cipher's pitch-black anodized aluminum and cyan-ice studio aesthetic while preventing purple cyber slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Ultra-clean dark studio hardware photography and precision developer infrastructure art direction. Strictly constrained palette: pure pitch-black (#000000) studio void, deep obsidian (#0a0a0c), anodized matte graphite (#141517), brushed silver rim highlights (#ebeced), and subtle frosted cyan-ice (#38bdf8 / #d6ebfd) edge reflections. Crisp architectural grain, razor-sharp specular edges, generous negative space, no purple, no magenta neon, no rainbow gradients, no third-party trademarks, no watermarks, no illegible small text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/cipher-blog-<slug>.webp`)
```text
Precision macro studio render of {TOPIC_VISUAL} crafted from matte anodized obsidian aluminum (#141517) floating over a pure pitch-black (#000000) void, illuminated by a crisp top-left brushed silver (#ebeced) rim light and a fine frosted cyan (#38bdf8) optical beam line. Editorial technical minimalism, high contrast, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/cipher-empty-<name>.webp`)
```text
Minimalist dark studio isometric object depicting {EMPTY_CONCEPT} machined from brushed dark graphite (#141517) and smoked glass over a deep obsidian (#0a0a0c) background, accented with a single delicate cyan-ice (#38bdf8) hairline contour and soft silver top edge reflection. Calm centered composition with generous dark margin, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/cipher-feature-<name>.webp`)
```text
Architectural dark-mode hardware visualization of {SYSTEM_CONCEPT} showing modular matte black obsidian glass tiles (#141517) linked by fine silver (#ebeced) and cool cyan (#38bdf8) fiber-optic pulse conduits across a pure pitch-black (#000000) plane. Crisp top-edge specular sheen, precision engineering mood, zero visual clutter, zero text.
```

### Template 4 — Hero Studio Backdrop (`16:9` → `public/generated/cipher-hero-bg.webp`)
```text
Abstract architectural studio lighting backdrop on a pure pitch-black (#000000) canvas featuring an ultra-subtle directional silver conic light falloff from upper center and faint frosted cyan-ice (#d6ebfd) atmospheric horizon haze fading smoothly into #0a0a0c obsidian shadows. Fine micro-grain, calm negative space for editorial serif typography, zero text.
```

### Template 5 — Avatar / Workspace Emblem (`1:1` → `public/generated/cipher-avatar-<name>.webp`)
```text
Precision geometric emblem depicting {EMBLEM_MOTIF} engraved in brushed metallic silver (#ebeced) and subtle cyan (#38bdf8) reflection onto a matte anodized black aluminum (#141517) square tile against a pure black (#000000) edge. Clean architectural symmetry, centered padding, no letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/cipher-og-card.webp`)
```text
High-contrast dark studio social preview graphic on a pure pitch-black (#000000) canvas with a precision anodized black cube and brushed silver hairline grid (#ebeced) positioned on the right half, accented by a crisp cyan-ice (#38bdf8) optical edge sheen and calm negative space on the left. Zero baked-in small text, developer infrastructure aesthetic.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Above-the-Fold Hero Visuals**: Always apply `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or a locked `aspect-video` container) to eliminate Cumulative Layout Shift (`CLS === 0`).
- **Below-the-Fold Media**: Set `loading="lazy"` and `decoding="async"` alongside explicit `width` and `height` attributes on every non-LCP image.
- **Asset Budgets**: Compress `.webp` (or `.avif` with `.webp` fallback) under `180 KB` for hero studio renders and under `45 KB` for empty-state or workspace emblems.
- **Accessible Alt Text**: Provide concrete technical alt text for informative visuals (`alt="Anodized obsidian hardware cube illustrating Cipher DKIM signing infrastructure"`) and `alt=""` paired with `aria-hidden="true"` for purely atmospheric lighting textures.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

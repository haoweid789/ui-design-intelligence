# ASSETS.md — Clarity Iconography, Procedural Visuals & Palette-Locked Media (v2.2.0)

## Mandatory Media Enforcement Rule

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Chrome & Interactive Icons (`14px`–`24px`)** | Verified `@phosphor-icons/react` exports (`weight="regular"` default, `weight="fill"` only for active indicators) colored via semantic CSS variables | Raw ASCII arrows (`->`, `x`), monochrome emojis, or hardcoded `#hex` fills |
| **Editorial Hero / Discovery Lead / Spot Visuals** | Verified local `.webp`/`.avif` raster assets under `public/media/clarity-*` or `public/generated/clarity-*` (`naturalWidth > 0`, explicit dimensions, descriptive `alt`) | External stock placeholder URLs, empty gray boxes, CSS gradient rectangles posing as photos, or empty image-slot labels |
| **Citation Graphs, Sparklines & Diagrams** | Semantic inline `<svg>` or procedural Canvas bound to `var(--chart-1..5)`, `var(--foreground)`, and `var(--border)` (`templates/Sparkline.tsx`) | Static rasterized charts lacking screen-reader table fallbacks |
| **Publisher Domain Marks** | Clean `16px` monochrome `<Globe />` / `<BookOpen />` Phosphor glyph or verified crisp inline `<svg>` monogram pill | Broken remote favicon hotlinks or unaligned 1-letter raw text spans |

---

## 1. `@phosphor-icons/react` Iconography Rules

Import standard verified symbols exclusively from `@phosphor-icons/react`:
- **Search & Prompt Controls**: `MagnifyingGlass`, `ArrowUp`, `Sparkle`, `Compass`, `Paperclip`, `Microphone`, `SlidersHorizontal`, `KeyReturn`, `Command`
- **Citations & Sources**: `BookOpen`, `Books`, `Globe`, `LinkSimple`, `FileText`, `Quotes`, `ArrowUpRight`, `BookmarkSimple`, `ShareNetwork`, `Copy`, `Check`
- **Navigation & Workspace**: `SidebarSimple`, `List`, `Plus`, `Clock`, `FolderSimple`, `GraduationCap`, `Sun`, `Moon`, `X`, `CaretDown`, `CaretRight`
- **Verification & Telemetry**: `CheckCircle`, `ShieldCheck`, `Warning`, `WarningCircle`, `Info`, `ChartLineUp`, `Lightning`, `ArrowCounterClockwise`

**Sizing & Accessibility**:
- Compact citation badges and inline pills: `h-3.5 w-3.5` (`14px`)
- Navigation rail items, toolbar actions, and prompt controls: `h-4 w-4` (`16px`)
- Empty-state emblems and card headers: `h-5 w-5` (`20px`)
- Decorative icons inside labeled buttons MUST set `aria-hidden="true"`. Icon-only controls (submit arrow, copy icon, theme toggle, drawer close) MUST declare explicit `aria-label` attributes.

---

## 2. Procedural SVG & Canvas Visual Guidelines

When illustrating retrieval pipelines, citation graphs, or document corpora procedurally:
1. **Palette Lock**: Pull strokes and fills dynamically from `getComputedStyle(document.documentElement)` (`--accent`, `--foreground`, `--muted-foreground`, `--border`, `--surface`) so canvas/SVG visuals adapt instantaneously between Light (`#fcfcfa`) and Dark (`#14181a`) themes.
2. **Line Craft**: Keep node links crisp at `1.25px`–`1.75px`, use subtle concentric rings or soft radial teal falloff (`rgba(32, 128, 141, 0.14)`), and avoid noisy neon bloom filters.
3. **Reduced-Motion & Offscreen Respect**: Never run `requestAnimationFrame` loops when `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is true or when the canvas container has `[data-offscreen="true"]`.

---

## 3. Six Palette-Locked Image Prompt Templates

Use this shared visual anchor whenever generating bespoke editorial imagery for Discovery stories, onboarding visuals, or social cards (`public/generated/clarity-<slug>.webp`):

> **Shared Style Anchor**: `Quiet contemporary editorial photography and architectural still-life grounded on paper-white (#fcfcfa), soft stone surface (#f3f3ee), deep teal-navy (#13343b), restrained mineral teal (#20808d), and obsidian-slate (#0f172a) tones. Diffused north-facing library daylight, crisp paper grain, clean negative space, zero neon glows, zero watermarks, zero illegible text overlays.`

### Template 1 — Discovery Lead Editorial Photograph (`16:9` → `public/generated/clarity-lead-<slug>.webp`)
```text
Quiet architectural documentary photograph depicting {TOPIC_SUBJECT} photographed in soft diffused overcast daylight, restrained palette of warm paper white (#fcfcfa), pale limestone (#f3f3ee), deep teal-navy shadows (#13343b), and a single subtle oxidized-teal accent (#20808d). Contemporary research journal photography, natural film grain, clean framing, zero text or logos.
```

### Template 2 — Research Library Hero Backdrop (`16:9` → `public/generated/clarity-hero-study.webp`)
```text
Minimalist overhead studio study of archival cotton paper sheets (#fcfcfa), linen-bound monographs in deep teal-navy (#13343b), and a subtle glass prism casting a soft mineral teal light refraction (#20808d) across a quiet limestone desk (#f3f3ee). Calm gallery lighting, generous negative space for editorial typography, zero text or branding.
```

### Template 3 — Feature Showcase Dark Panel Visual (`4:3` → `public/generated/clarity-benchmark-panel.webp`)
```text
Abstract atmospheric light-field study over deep obsidian-slate (#0f172a) with delicate translucent crystalline glass planes catching soft mineral teal (#38b2c2) and pale mist (#eef3f4) refractions. Fine architectural grain, quiet depth, restrained scientific elegance, zero neon grids, zero text.
```

### Template 4 — Discovery Card Thumbnail (`3:2` → `public/generated/clarity-story-<slug>.webp`)
```text
Editorial still-life vignette illustrating {STORY_CONCEPT} composed with matte paper forms (#fcfcfa), pale warm stone (#f3f3ee), and deep teal-navy ceramic accents (#13343b) with a subtle mineral teal highlight (#20808d). Clean natural shadow, high visual clarity at compact card sizes, zero overlaid text.
```

### Template 5 — Empty Collection Spot Illustration (`1:1` → `public/generated/clarity-empty-archive.webp`)
```text
Minimalist fine-line editorial ink illustration of {COLLECTION_MOTIF} rendered in deep teal-navy linework (#13343b) with a delicate translucent teal watercolor wash (#20808d) centered on warm paper (#fcfcfa). Bookish archival print style, generous quiet margin, zero letters or labels.
```

### Template 6 — OpenGraph Share Card (`1200x630` → `public/generated/clarity-og-card.webp`)
```text
Clean editorial split composition combining serene warm paper white (#fcfcfa) on the left with layered architectural paper folios and delicate mineral teal (#20808d) and deep teal-navy (#13343b) refractive geometry on the right, framed by a subtle hairline rule. High-craft research publication aesthetic, zero small baked-in text.
```

---

## 4. Asset Performance Standards

- Above-the-fold editorial hero photography MUST specify `fetchPriority="high"` and explicit `width`/`height` (or fixed `aspect-[16/9]` frame) to maintain zero layout shift.
- Below-the-fold discovery cards and spot illustrations MUST declare `loading="lazy"` and `decoding="async"` with descriptive `alt` text (`alt=""` only for purely decorative ambient textures).
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

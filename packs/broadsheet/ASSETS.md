# ASSETS.md — Broadsheet — Tech Editorial Media, SVG & Icon Protocol (v2.2.0)

## Mandatory Asset Enforcement Matrix

| UI Slot Type | Required Implementation (MUST) | Forbidden Anti-Pattern (BANNED) |
| :--- | :--- | :--- |
| **Feature & Review Photography** | Verified local `<img>` assets (`public/media/broadsheet-*.webp` or `public/generated/broadsheet-*.webp`) framed inside `4px` (`var(--radius-sm)`) `1px` borders (`var(--bs-image-frame)`), or procedural CSS geometric grid swatches in starter cards | External stock placeholder hosts, gray empty boxes, broken `<img>` URLs, or bare empty photo rectangles |
| **UI Controls & Desk Icons (`14px`–`24px`)** | `@phosphor-icons/react` exclusively (`Lightning`, `MagnifyingGlass`, `Star`, `Copy`, `Check`, `ArrowRight`, `BookOpen`, `Code`, `Pulse`, `Sparkle`, `Warning`, `Play`, `Pause`, `Funnel`, `Command`, `SlidersHorizontal`) | Alternative icon packages, raw ASCII symbols (`->`, `x`), or emoji glyphs for interactive controls |
| **Editorial Telemetry & Scores** | `templates/Sparkline.tsx` (`role="img"`, `aria-label`, `--chart-1..5`) + crisp `JetBrains Mono` scorecards | Decorative multi-color rainbow charts or unlabeled shapes |
| **Author & Editor Avatars** | Verified local `1:1` portraits (`rounded-full border border-[var(--border)]`) with explicit `width`/`height` and informative `alt` text | Unverified third-party avatar hotlinks or single-character text placeholders |
| **Publication Wordmark** | Original `Space Grotesk` typographic `BROADSHEET` / `Northstar Press` wordmark | Third-party magazine, newspaper, or CMS SVG brand marks |

---

## 1. `@phosphor-icons/react` Icon Policy

1. **Single Icon Package**: Import every UI icon exclusively from `@phosphor-icons/react` (`requireIconLibrary` enforced in `lint.json`).
2. **Weight Hierarchy**:
   - Use `weight="regular"` for search, copy, filter, navigation, and metadata icons.
   - Use `weight="fill"` for high-signal editorial markers: active `Star` bookmarks, `Lightning` breaking-wire pills, `Sparkle` exclusive badges, `Play`/`Pause` ticker buttons, and `Warning` correction notices.
   - Use `weight="bold"` for `Pulse` live indicators and `Check` clipboard confirmations.
3. **Accessibility**: Set `aria-hidden="true"` on every decorative icon next to visible text, and provide explicit `aria-label` on icon-only buttons (`"Pause live wire ticker"`, `"Bookmark dispatch"`, `"Copy link for ..."`).

---

## 2. Procedural SVG, Canvas & Flat Media Rules

- **Zero Soft Glows or Blur Filters**: Procedural artwork and data visualizations MUST preserve Broadsheet's flat editorial clarity—crisp `1px` lines, diagonal hatch textures (`--bs-media-mint`), vertical print column rules (`--bs-media-violet`), and technical coordinate grids (`--bs-media-grid`).
- **Photography Framing**:
  - Aspect ratios: `16:9` for cover heroes and flagship dispatches, `4:3` for hardware lab reviews, `1:1` for author portraits and compact stream thumbnails.
  - Inner corner radius: Always clip inline imagery to `rounded-[var(--radius-sm)]` (`4px`) inside `border border-[var(--bs-image-frame)]` (`1px` hairline Polaroid-press frame).
  - Hover discipline: Keep photography **100% static** on hover—no image scale zoom or opacity fade; let the `1px` tile border pop and headline color shift carry interaction.
- **Core Web Vitals**: Set `fetchPriority="high"` and explicit dimensions on the cover hero image (`CLS === 0`), and `loading="lazy" decoding="async"` on all below-the-fold StoryStream thumbnails.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Prepend the shared style anchor below whenever invoking `image-generator` for Broadsheet editorial photography or spot graphics so every visual locks onto the dark `#111114` canvas, `#3cffd0` acid-mint, and `#6c2eff` electric violet chromatic voice without watermarks or third-party logos:

> **Shared Style Anchor**: `High-contrast technology magazine editorial photography and Swiss-modernist graphic art direction. Deep near-black studio shadows (#111114), matte gunmetal slate (#1c1c21), crisp specular edge lighting tinted with acid-mint (#3cffd0) and electric violet (#6c2eff), sharp architectural geometry, clean unobstructed composition, zero third-party logos, zero brand trademarks, zero watermarks, zero embedded text.`

### Template 1 — Flagship Cover Story Hero (`16:9` → `public/generated/broadsheet-hero-cover.webp`)
```text
Editorial macro studio photograph of {TECH_SUBJECT}, machined matte black anodized aluminum compute module resting on a dark basalt table (#111114), dramatic crisp rim lighting casting a single sharp acid-mint (#3cffd0) laser reflection along the beveled edge and a subtle electric violet (#6c2eff) bounce highlight in the background. Razor-sharp industrial magazine cover composition, generous upper negative space, zero text or logos.
```

### Template 2 — Hardware Lab Field Review (`4:3` → `public/generated/broadsheet-review-<slug>.webp`)
```text
Overhead technical lab flat-lay photograph of {DEVICE_CONCEPT}, modular portable hardware instrument with knurled rotary encoders and translucent acrylic casing arranged neatly on a dark charcoal cutting mat (#1c1c21) with crisp white grid rulings, illuminated by neutral studio softbox light and a narrow acid-mint (#3cffd0) optical fiber accent. Precision hardware journalism photography, crisp focus corner to corner, zero text.
```

### Template 3 — Headless CMS / Systems Architecture Visual (`16:9` → `public/generated/broadsheet-cms-graph.webp`)
```text
Minimalist geometric isometric art direction illustrating {ARCHITECTURE_CONCEPT}, translucent matte obsidian blocks (#1c1c21) linked by razor-thin crisp white hairlines and luminous acid-mint (#3cffd0) and electric violet (#6c2eff) signal pulses floating over a pure matte dark charcoal field (#111114). Flat Swiss editorial print aesthetic, crisp edges, zero blurred bokeh, zero text.
```

### Template 4 — Breaking Policy & Infrastructure Essay (`16:9` → `public/generated/broadsheet-essay-<slug>.webp`)
```text
Brutalist architectural documentary photograph of {INFRASTRUCTURE_SCENE}, monolithic concrete data-center cooling towers and fiber-optic cable conduits photographed at night under a deep indigo-black sky (#111114), punctuated by crisp violet (#6c2eff) and signal-yellow (#ffd60a) perimeter walkway beacons. High-contrast photojournalism mood, sharp grain-free clarity, zero signage or text.
```

### Template 5 — Empty Stream / Archive Spot Graphic (`1:1` → `public/generated/broadsheet-empty-wire.webp`)
```text
Flat modernist editorial spot illustration of {EMPTY_CONCEPT}, crisp 1px white geometric newspaper fold and minimalist telegraph pulse icon centered on a matte slate square (#1c1c21) with a bold solid acid-mint (#3cffd0) corner block and electric violet (#6c2eff) dashed vertical timeline line. Bold print-zine graphic precision, ample breathing room, zero letters or text.
```

### Template 6 — OpenGraph Social & Issue Share Banner (`1200x630` → `public/generated/broadsheet-og-card.webp`)
```text
Bold graphic magazine cover composition split diagonally between matte near-black (#111114) and a crisp solid acid-mint (#3cffd0) geometric block accented by a vertical electric violet (#6c2eff) band and minimalist dark sculptural hardware silhouette on the right. High-contrast tech editorial identity, razor-sharp edges, zero drop shadows, zero embedded text.
```
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

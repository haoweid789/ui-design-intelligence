# ASSETS.md — Microfeed — Social Stream Media & Icon Protocol (v2.2.0)

## Mandatory Asset & Icon Discipline

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Controls (`14px`–`22px`)** | `@phosphor-icons/react` exclusively (`House`, `At`, `Bell`, `Heart`, `ChatCircle`, `Repeat`, `SealCheck`, `Copy`, `Check`, `MagnifyingGlass`, `PencilSimple`, `GearSix`, `SlidersHorizontal`) | ASCII arrows (`->`, `x`), raw unicode glyphs, or mixed icon sets |
| **Author Avatars (`36px`)** | Verified local `.webp` portraits (`public/media/microfeed-avatar-*.webp`) with explicit `36x36` size and `alt` text, OR crisp monochrome typographic monogram circles (`1px` hairline border) in lightweight starter kits | Unverified remote avatar URLs, external stock placeholder URLs, or crude cartoon `<svg>` faces |
| **Post Media Attachments** | Verified local `.webp` photography (`public/media/microfeed-post-*.webp`) inside an `8px`-rounded frame aligned strictly to the post text column (never full-bleed across the avatar gutter) | External stock placeholder URLs, empty gray boxes, or primitive clipart `<svg>` illustrations |
| **Stream Telemetry & Sparklines** | `<Sparkline />` (`role="img"`, `aria-label`) and precision telemetry SVGs with opaque rounded label pills (`rx="4"`) and `tabular-nums` readouts | Decorative rainbow charts, overlapping SVG text, or empty mock spinner rings |
| **Brand Mark** | Clean monochrome `@`-inspired typographic `<At weight="bold" />` emblem inside a circular `#0a0a0a` pill (`#f5f5f5` dark) | Borrowed third-party social network marks or trademarks |

---

## 1. Anti-Cartoon-SVG Mandate & Precision Technical SVG Craft

1. **Zero Clipart `<svg>` for Real-World Subjects**: Never illustrate people, cityscapes, devices, books, coffee cups, landscapes, or editorial photos using primitive `<svg>` polygons or flat line art. Any real-world photograph attached to a social post MUST use verified local `.webp` photography (`fetchPriority="high"` for hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe scrims if captions overlay).
2. **Precision Technical SVG & Canvas Rules**: Inline `<svg>` or `<canvas>` is reserved exclusively for geometric monograms, conversation velocity sparklines, reply-depth charts, and live stream telemetry:
   - **Specular Hairline Framing**: Frame telemetry cards with `1px solid var(--mf-border-column)` and a subtle inner highlight (`inset 0 1px 0 rgba(255,255,255,0.7)` light / `rgba(255,255,255,0.08)` dark).
   - **Opaque Label Backdrops & Zero Collisions**: Every numeric callout or peak label placed inside an SVG chart MUST sit inside an opaque rounded `<rect rx="4">` backdrop filled with `var(--card)` and stroked with `var(--border)` so labels never collide with plotted lines, grid axes, or neighboring badges.
   - **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums` to all live velocity metrics, axis ticks, and post counts.

---

## 2. Six Palette-Locked Studio Image Prompt Templates

Prepend the shared style anchor below whenever generating editorial photography or avatar portraits for a Microfeed application (`public/generated/microfeed-<slug>.webp`):

> **Shared Style Anchor**: `Editorial monochrome-first contemporary photography harmonized with pure gallery white (#ffffff), soft paper off-white (#fafafa), deep charcoal ink (#0a0a0a), crisp natural daylight, and restrained cobalt blue (#2563eb) environmental detail. Minimalist framing, tactile film clarity, generous breathing room, zero neon gradients, zero watermarks, zero embedded text, zero third-party logos.`

### Template 1 — Author Editorial Portrait (`1:1` → `public/generated/microfeed-avatar-<name>.webp`)
```text
Candid editorial studio portrait of {PERSON_DESCRIPTION} against a clean soft off-white (#fafafa) seamless backdrop, wearing matte charcoal knitwear (#181818), natural side window light, crisp eyes, calm expression, subtle film grain, centered headroom for circular 36px crop, zero text.
```

### Template 2 — Post Attachment: Desk / Notebook Dispatch (`4:3` → `public/generated/microfeed-post-desk.webp`)
```text
Overhead daylight photograph of {WORK_SCENE}, open matte-white architectural sketchbook, black fountain pen, aluminum ruler, and ceramic espresso cup on a pale concrete surface (#f5f5f5), crisp natural window shadow, quiet monochrome composition, zero readable logos or text.
```

### Template 3 — Post Attachment: Urban Architecture Study (`4:3` → `public/generated/microfeed-post-arch.webp`)
```text
Minimalist black-and-white architectural street photograph of {BUILDING_DETAIL}, rhythmic concrete facade grid under overcast daylight with a single deep cobalt-blue (#2563eb) glazed window reflection, crisp vertical hairlines, balanced contrast, zero signage or text.
```

### Template 4 — Verified Creator Feature Banner (`16:9` → `public/generated/microfeed-verified-banner.webp`)
```text
Minimalist monochrome studio still life of {EDITORIAL_OBJECT} arranged on pure matte white (#ffffff) plaster plinths with soft directional shadow and a single small translucent cobalt-blue (#2563eb) glass prism casting a clean highlight. Calm museum minimalism, generous left negative space, zero text.
```

### Template 5 — Empty Stream Quiet Spot Visual (`1:1` → `public/generated/microfeed-empty-stream.webp`)
```text
Minimalist monochrome fine-art photograph of a single folded matte-white stationery sheet resting on a pale stone tray (#fafafa) with one delicate pencil shadow line across the frame. Ultra-clean quiet negative space, natural diffused light, zero text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` → `public/generated/microfeed-og-card.webp`)
```text
Minimalist monochrome editorial banner on pure white (#ffffff) with fine charcoal architectural grid lines (#e5e5e5), a subtle sculpted obsidian matte stone form (#0a0a0a) on the right third, and a pinpoint cobalt-blue (#2563eb) optical glass accent. Clean unobstructed left canvas, zero baked-in text.
```

---

## 3. Core Web Vitals & Delivery Discipline

- **Aspect Ratio Lock**: Set explicit `width` and `height` (or `aspect-[4/3]` / `aspect-[16/9]`) on every attached post image so scrolling the `640px` rail produces `CLS === 0`.
- **Priority & Lazy Loading**: Reserve `fetchPriority="high"` for the first visible post media attachment only; mark all subsequent feed images `loading="lazy" decoding="async"`.
- **Alt Text**: Require concise factual descriptions (`alt="Overhead view of open dot-grid notebook and black pen on concrete desk"`) on user images and `aria-hidden="true"` on purely decorative icons paired with text labels.

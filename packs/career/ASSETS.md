# ASSETS.md — Career — Tasks & Hiring Media, Icon & SVG Protocol (v2.2.0)

## Mandatory Visual Asset Policy

| UI Slot Type | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI & Workflow Icons (`14px`–`24px`)** | `@phosphor-icons/react` exclusively (`ListChecks`, `Briefcase`, `CalendarCheck`, `Flag`, `Check`, `BookmarkSimple`, `MagnifyingGlass`, `Sparkle`, `SlidersHorizontal`, `Sun`, `Moon`) | Raw ASCII symbols (`->`, `x`), inconsistent mixed icon libraries, or generic emojis in control bars |
| **Match Score Gauges & Velocity Charts** | Procedural accessible `<svg>` components (`MatchScoreCard.tsx` circular progress ring + `Sparkline.tsx` trendline) bound to CSS variables (`--highlight`, `--chart-1..5`) | Static rasterized chart screenshots or unlabeled SVG shapes |
| **Editorial Hero, Spot & Portrait Media** | Verified local `<img>` assets under `public/media/career-*.webp` or `public/generated/career-*.webp` (`complete === true && naturalWidth > 0`, explicit `width`/`height` and `alt`) | External stock placeholder URLs, gray empty rectangles, or bare empty image-slot labels |
| **Company / Org Marks in Hiring Cards** | Clean typographic monogram badge (`bg-[var(--secondary)] border border-[var(--border)]`) or original procedural SVG mark for neutral entities (`Northstar`, `Kestrel`, `Vesper`, `Arbor`) | Third-party company logos, trademarks, or unverified external hotlinks |

---

## 1. `@phosphor-icons/react` Iconography Guidelines

1. **Consistent Weight Discipline**:
   - Use `weight="regular"` (default) for navigation rail links, search bars, date chips, copy buttons, and dismiss triggers.
   - Use `weight="bold"` for active checkmarks inside completed `.cr-checkbox-pop` circles and `+` quick-capture triggers.
   - Use `weight="fill"` selectively for P1 terracotta flags (`Flag`), saved bookmarks (`BookmarkSimple`), and semantic `<StatusBadge />` emblems (`CheckCircle`, `Warning`, `Clock`).
2. **Sizing & Alignment**:
   - Standard inline control icons: `h-4 w-4 shrink-0` (`16px`).
   - Compact pill and metadata icons: `h-3.5 w-3.5 shrink-0` (`14px`).
   - Empty-state emblem containers: `h-10 w-10` rounded badge housing a `h-5 w-5` Phosphor icon.
3. **Accessibility**:
   - Add `aria-hidden="true"` to every icon placed alongside visible text.
   - Icon-only controls (bookmark button, copy link button, close modal trigger) MUST provide a concise `aria-label` on the parent `<button>`.

---

## 2. Procedural SVG & Canvas Guidelines

- **Match Score Progress Ring (`MatchScoreCard.tsx`)**:
  - Render a `64×64` crisp `<svg viewBox="0 0 64 64">` with two concentric `<circle>` tracks (`r="26"`, `strokeWidth="5"`, rotated `-90deg` via CSS transform so progress starts cleanly at 12 o'clock).
  - Background track uses `stroke="var(--border)"`; foreground progress stroke uses `stroke="var(--highlight)"` (emerald for `>= 80%`), `stroke="var(--warning)"` (`60%–79%`), or `stroke="var(--muted-foreground)"` (`< 60%`) with `strokeLinecap="round"` and `.cr-ring-stroke` transition.
  - Pair the SVG with `role="img"` and `aria-label="94% career match score"`, and overlay the tabular percentage text centrally using HTML for crisp font rendering.
- **Velocity Sparklines (`Sparkline.tsx`)**:
  - Use `viewBox="0 0 160 36"`, `stroke="var(--chart-1)"`, `fillOpacity="0.16"` translucent area polygon, and a subtle dashed horizontal reference rule (`stroke="var(--chart-grid)"`).
- **Canvas Usage**: Reserve HTML5 `<canvas>` strictly for optional interactive milestone timelines or high-density weekly completion heatmaps (`>= 90` data points), always paired with `devicePixelRatio` scaling, CSS variable color reads via `getComputedStyle`, and a visually hidden `<table className="sr-only">` fallback.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

Whenever a landing page, guide article, empty state, or social card requires raster artwork not yet present in `public/generated/`, prepend this shared style anchor to guarantee harmony with Career's warm paper, charcoal, coral, and spring-mint aesthetic:

> **Shared Style Anchor**: `Warm editorial studio photography and refined minimalist spot illustration. Harmonized with warm off-white paper (#faf8f5), crisp white (#ffffff), deep warm charcoal (#1c1917), tactile terracotta coral (#d93829), spring emerald (#059669), and soft butter highlight (#fde68a). Calm daylight clarity, tactile stationery quality, generous negative space, zero purple neon, zero third-party logos, zero watermarks, zero embedded text.`

### Template 1 — Hero Desk & Planning Scene (`16:9` → `public/generated/career-hero.webp`)
```text
Overhead sunlit editorial photograph of a calm modern workspace on warm pale oak wood, featuring an open cream paper notebook (#faf8f5), a matte charcoal pen (#1c1917), a terracotta ceramic espresso cup (#d93829), and a small sprig of fresh green eucalyptus (#059669). Soft morning window shadows, clean negative space on the left for layout balance, crisp architectural focus, zero readable text.
```

### Template 2 — Empty Task Inbox Spot Illustration (`1:1` → `public/generated/career-empty-tasks.webp`)
```text
Minimalist flat geometric spot illustration of a neatly stacked sheaf of warm off-white index cards (#faf8f5) with a single crisp spring-emerald checkmark badge (#059669) and a fine warm charcoal outline (#1c1917), centered over a soft cream paper backdrop with generous margin. Tactile stationery print aesthetic, zero text or letters.
```

### Template 3 — Career Match & Interview Prep Feature (`4:3` → `public/generated/career-feature-matching.webp`)
```text
Warm daylight editorial still life of layered translucent paper folders in soft mint (#ecfdf5), cream (#faf8f5), and crisp white (#ffffff) arranged cleanly beside a warm terracotta bookmark tab (#d93829) and matte black clip (#1c1917) on a pale linen desk. Calm studio shadows, high-craft minimalist composition, zero text.
```

### Template 4 — Calm Focus Workspace Banner (`16:9` → `public/generated/career-workspace-banner.webp`)
```text
Wide serene architectural interior of a sunlit minimalist home office with pale birch shelving, warm alabaster walls (#faf8f5), linen armchair, indoor olive plant (#059669), and warm afternoon light streaming across a clean desk. Calm editorial magazine photography, uncluttered upper third, zero logos, zero text.
```

### Template 5 — Candidate & Mentor Editorial Portrait (`1:1` → `public/generated/career-avatar-member.webp`)
```text
Natural-light editorial headshot portrait of a friendly product designer in a textured warm charcoal knit sweater (#1c1917) against a softly diffused warm off-white plaster backdrop (#faf8f5). Authentic warm skin tones, crisp eye focus, calm studio framing, zero overlays or watermarks.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` → `public/generated/career-og-card.webp`)
```text
Minimalist editorial stationery composition on a warm off-white paper canvas (#faf8f5) displaying three subtly layered crisp white index cards (#ffffff) accented by a spring-emerald circular ring motif (#059669) and a tactile terracotta coral tab (#d93829) on the right edge. Crisp soft paper shadows, calm generous breathing room, zero embedded small text.
```

---

## 4. Core Web Vitals & Delivery Checklist

- **Hero Media**: Set explicit `width` and `height` (or locked `aspect-[16/9]` wrapper), `fetchPriority="high"`, and `decoding="sync"` so `CLS === 0`.
- **Below-the-Fold Media**: Apply `loading="lazy"` and `decoding="async"`.
- **File Budgets**: Deliver `.webp` under `160 KB` for hero banners, `65 KB` for feature spot frames, and `35 KB` for avatars and empty-state illustrations.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

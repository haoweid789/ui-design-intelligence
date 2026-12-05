# ASSETS.md — Blitz Autonomous Media, Key Art & Icon Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Game Cover Key Art / Hero / Avatar (`16:9`, `4:3`, `1:1`)** | Verified local `<img>` from `public/media/blitz-*.webp` or `public/generated/blitz-*.webp` (auto-invoke `image-generator` if absent) | Empty gray boxes, CSS gradients pretending to be game cover art, `placeholder.com`, `picsum.photos`, or other kits' `/media/*` paths |
| **Portal Brand Wordmark** | Crisp typographic `Blitz` wordmark in `Space Grotesk` paired with `@phosphor-icons/react` `GameController` | Third-party game portal logos, borrowed emblems, or external trademarked SVGs |
| **OAuth / Passkey Identity Marks** | Clean multi-path `<svg>` marks or verified local icons | Single text letters (`"G"`, `"A"`) or raw monochrome emojis |
| **Genre, HUD & Utility Icons (`14px`–`24px`)** | `@phosphor-icons/react` exclusively (`GameController`, `Trophy`, `UsersThree`, `Fire`, `Play`, `WifiHigh`, `ArrowsOut`, `SpeakerHigh`) | Raw ASCII symbols (`->`, `x`) or mixed icon libraries |
| **Live Telemetry & Player Trends** | `<Sparkline />` SVG bound to `var(--chart-1)` + `font-mono tabular-nums` counters | Unlabelled lines or static broken chart screenshots |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup order whenever a Blitz portal route requires visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Always inspect `public/media/` and `public/generated/` first for existing `blitz-*.webp` / `blitz-*.png` artwork so duplicates are never regenerated. Never hotlink third-party CDNs or reference another kit's media slug.
2. **Tier 2 — UI & HUD Icons via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react`. Use `weight="fill"` for active category items, play triggers, fire/trophy badges, and ready checks; use `weight="regular"` for inactive chrome controls. Bind icon colors strictly to semantic CSS tokens (`text-[var(--accent)]`, `text-[var(--highlight)]`, `text-[var(--foreground)]`, `text-[var(--muted-foreground)]`) and attach `aria-hidden="true"` whenever adjacent text labels the action.
3. **Tier 3 — Directional `285deg` Studio Gradients & Vector Telemetry**:
   - Use `--bz-grad-blue`, `--bz-grad-magenta`, `--bz-grad-teal`, `--bz-grad-gold`, and `--bz-grad-green` for compact discovery tile backdrops when pairing with crisp foreground iconography or overlaid transparent game renders.
   - Use `templates/Sparkline.tsx` for concurrent player curves and XP velocity sparklines.
4. **Tier 4 — Contrast & Overlay Framing Rules**:
   - Always overlay game cover artwork with a subtle bottom scrim (`linear-gradient(to top, rgba(15, 17, 23, 0.88), transparent 60%)`) before rendering game titles (`var(--tile-foreground)`) so typography maintains `>= 7:1` contrast regardless of key-art brightness.
   - Keep baked-in title text OUT of generated cover artwork so localized HTML titles, badges (`HOT`, `2P`, `NEW`), and live player counts stay sharp and accessible.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a game cover, empty state, arena spotlight, hero backdrop, player avatar, or OpenGraph preview does not yet exist locally, invoke `image-generator` with one of the 6 Blitz prompt templates below.
   - Save generated images to `public/generated/blitz-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height` (or fixed aspect ratio), and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below to enforce Blitz's OLED-dark electric cyan/lime/violet arcade visual identity and prevent muddied stock photography, watermarks, or garbled text:

> **Shared Style Anchor**: `Stylized high-craft modern browser arcade key art. Anchored on deep OLED midnight slate (#0f1117) and graphite (#17191f) backgrounds with crisp electric cyan (#00e5ff), acid lime (#c7ff5b), and electric violet (#6842ff) rim lighting. Bold dynamic diagonal silhouette, clean stylized 3D shading, glossy arcade contrast, zero text, zero logos, zero third-party trademarks, zero watermarks.`

### Template 1 — Blog / Featured Game Cover (`16:9` → `public/generated/blitz-cover-<slug>.webp`)
```text
Dynamic 16:9 arcade game key art depicting {GAME_CONCEPT}, sleek futuristic vehicle or hero unit banking across a midnight #0f1117 cyber arena bathed in electric cyan (#00e5ff) and acid lime (#c7ff5b) motion trails with electric violet (#6842ff) energy gates in the distance. Vibrant stylized 3D game cover illustration, crisp rim highlights, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/blitz-empty-<name>.webp`)
```text
Clean stylized 3D miniature spot illustration of {EMPTY_CONCEPT} such as a floating obsidian arcade cartridge and sleeping holographic controller resting on a dark #17191f pedestal with soft electric cyan (#00e5ff) and acid lime (#c7ff5b) rim glows. Centered on a matte #0f1117 square backdrop with generous negative space, crisp friendly gaming aesthetic, zero text.
```

### Template 3 — Feature Spotlight / Arena Mode (`4:3` → `public/generated/blitz-feature-<name>.webp`)
```text
Bold isometric 4:3 stylized 3D arena diorama of {ARENA_CONCEPT}, glowing floating hexagonal battleground lit by electric violet (#6842ff) energy shields, electric cyan (#00e5ff) jump pads, and rose (#f43f5e) capture beacons over deep #0f1117 obsidian space. High-readability game thumbnail framing, crisp specular edges, zero text.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/blitz-hero-bg.webp`)
```text
Abstract wide 16:9 OLED dark arcade horizon backdrop built on #0f1117 deep charcoal with sweeping diagonal 285-degree atmospheric light bands in deep teal-blue (#154a6f), electric violet (#6842ff), and subtle electric cyan (#00e5ff) horizon glow plus fine dark perspective grid lines fading cleanly into #0f1117 edges. Calm background depth designed to hold crisp foreground UI, zero text.
```

### Template 5 — Avatar / Player Emblem (`1:1` → `public/generated/blitz-avatar-<name>.webp`)
```text
Tactile glossy obsidian mechanical arcade emblem depicting {AVATAR_MOTIF} glowing with acid lime (#c7ff5b) accents and electric cyan (#00e5ff) edge lighting centered inside a clean #17191f dark square frame. Bold geometric esports badge silhouette readable at 32px and 128px, zero letters or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/blitz-og-card.webp`)
```text
High-impact 1200x630 gaming portal preview graphic on deep OLED midnight #0f1117 background featuring a floating cluster of tilted glowing 3D arcade squircle portals edged in electric cyan (#00e5ff), acid lime (#c7ff5b), and electric violet (#6842ff) light streaks across the right side with clean open dark canvas on the left. Ultra-crisp stylized 3D lighting, zero baked-in small text.
```

---

## 3. Core Web Vitals & Media Delivery Discipline

- **LCP / Above-the-Fold Featured Game Cover**: Always set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or `aspect-video`) so hero discovery tiles achieve `CLS === 0`.
- **Below-the-Fold Discovery Grid Artwork**: Always set `loading="lazy"` and `decoding="async"` alongside explicit dimensions to protect network bandwidth while active WebGL game bundles stream.
- **Asset Budgets**: Compress `.webp` (or `.avif` with `.webp` fallback) covers below `160 KB` for 16:9 hero artwork and below `45 KB` for squircle tiles and player avatars.
- **Accessible Alt Text**: Write concise visual descriptions for playable covers (`alt="Orbit Drift Turbo futuristic racer banking around a neon circuit"`) and `alt=""` + `aria-hidden="true"` for purely atmospheric backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

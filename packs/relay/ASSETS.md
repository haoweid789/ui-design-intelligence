# ASSETS.md — Relay — AI Chatbot & Support Media & Asset Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Editorial / Feature / Avatar Visual** | Real verified local `<img>` from `public/media/relay-*.webp` or `public/generated/relay-*.webp` (auto-invoke `image-generator` if absent locally) | Blank gray circles, CSS gradient rectangles posing as photos, `placeholder.com`, `picsum.photos`, external hotlinks |
| **OAuth / SSO / Channel Identity Marks** | Crisp multi-path `<svg>` marks or verified local vector assets | Single plain text letters (`"G"`, `"M"`) or raw monochrome emojis |
| **Inbox, Copilot & Workflow Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`Robot`, `ChatCircleDots`, `PaperPlaneTilt`, `BookOpen`, `Sparkle`, `ArrowsClockwise`) styled with semantic CSS variables | Raw ASCII glyphs (`->`, `x`) or unapproved icon libraries |
| **Deflection & SLA Sparklines** | `<Sparkline />` SVG (`templates/Sparkline.tsx`) paired with `font-mono tabular-nums` KPI readouts | Unlabelled lines or low-contrast raster chart screenshots |

---

## 1. 5-Tier Asset Resolution Decision Tree

Follow this deterministic lookup sequence whenever a Relay page or console needs visual media:

1. **Tier 1 — Reuse Verified Local Assets (`public/media/` & `public/generated/`)**:
   Inspect `public/media/` and `public/generated/` first for existing `relay-*.webp` or `relay-*.png` files to avoid redundant generation. Never reference external hotlinks or another UI kit's media paths.
2. **Tier 2 — UI Controls via `@phosphor-icons/react` (`14px`–`24px`)**:
   Import exclusively from `@phosphor-icons/react` (`weight="regular"` for navigation/chrome, `weight="fill"` for status indicators, AI `Sparkle`, `Robot`, and `PaperPlaneTilt`). Always bind colors to semantic CSS variables (`text-[var(--primary)]`, `text-[var(--muted-foreground)]`, `text-[var(--rl-navy-accent)]`) and set `aria-hidden="true"` when adjacent to visible text labels.
3. **Tier 3 — Native Support Telemetry & Dialogue Primitives**:
   - Use `<Sparkline />` (`templates/Sparkline.tsx`) for AI ticket deflection velocity and median first-response trends.
   - Use `<AiSupportCopilotThread />` and `<KnowledgeBaseSources />` to showcase live product workflows instead of static screenshot mocks whenever interactivity is feasible.
4. **Tier 4 — Light-on-Dark & Midnight Strip Contrast Treatment**:
   - Monochrome dark workspace marks placed inside `bg-[var(--rl-surface-navy)]` (`#030d26`) headers or footers: apply `brightness-0 invert` so edges stay crisp white.
   - Customer avatars (`24px`–`40px`) in light and dark inbox queues: mount inside `rounded-full border border-[var(--border)] bg-[var(--secondary)] object-cover` so portrait lighting stays balanced across both themes.
5. **Tier 5 — Autonomous Brand-Locked Image Generation**:
   - Whenever a layout needs raster artwork (editorial cover, empty-state spot illustration, feature spotlight, sky backdrop, illustrated customer avatar/emblem, or OpenGraph card) that does not yet exist locally, invoke `image-generator` with one of the 6 Relay prompt templates below.
   - Save files to `public/generated/relay-<slug>.webp` (or `.png`), embed via `<img>` with explicit `width` and `height`, and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Always prepend the shared style anchor below so generated visuals match Relay's airy sky-blue hospitality and crisp omnichannel support aesthetic without neon purple slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Clean modern editorial SaaS illustration with airy sky-blue studio lighting. Strictly constrained palette: pure white (#ffffff), cloud paper (#fcfcfd), soft sky wash (#f0f7ff), airy sky gradient (#89ccf7 to #c6e9fd), electric support blue (#0d66e9), midnight navy (#030d26), crisp slate hairlines (#d9dbe6), and emerald green (#22c55e) status accents. Soft studio rim lighting, clean 8-12px rounded geometry, generous breathing room, zero purple or pink neon gradients, zero third-party trademarks, zero watermarks, zero illegible text.`

### Template 1 — Blog / Hero Cover (`16:9` → `public/generated/relay-blog-<slug>.webp`)
```text
Minimalist frosted crystal and ceramic white (#ffffff) 3D speech bubble sculptures with electric cobalt blue (#0d66e9) glass edges and a tiny emerald (#22c55e) verified check orb hovering gently above an airy sky-blue (#89ccf7 to #c6e9fd) studio horizon with subtle white dot-grid highlights depicting {TOPIC_VISUAL}. Crisp Scandinavian product photography aesthetic, high clarity, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/relay-empty-<name>.webp`)
```text
Friendly minimalist editorial spot illustration of {EMPTY_CONCEPT} rendered as clean matte white (#ffffff) layered inbox cards with fine slate (#d9dbe6) outlines, electric support blue (#0d66e9) accent seal, and a calm emerald (#22c55e) check leaf floating centered on a soft sky-tinted (#f0f7ff) square studio background. Generous white margin, crisp modern vector-sculpt aesthetic, zero text.
```

### Template 3 — Feature Spotlight (`4:3` → `public/generated/relay-feature-<name>.webp`)
```text
Clean isometric product illustration of {SYSTEM_CONCEPT} showing overlapping pure white (#ffffff) help-center sheets and chat workflow cards connected by luminous electric blue (#0d66e9) routing threads and a compact midnight navy (#030d26) status hub floating over a soft sky (#f0f7ff) studio surface. Subtle crisp card shadow, modern Swiss SaaS editorial polish, zero embedded text.
```

### Template 4 — Hero Sky Atmospheric Backdrop (`16:9` → `public/generated/relay-hero-bg.webp`)
```text
Serene luminous sky-blue studio backdrop smoothly transitioning from soft azure (#89ccf7) at the top to pale ice sky (#c6e9fd) and crisp white (#ffffff) along the bottom edge, subtly textured with an ultra-fine translucent white coordinate dot matrix and gentle diffused daylight glow. Calm, welcoming SaaS hero canvas, zero clutter, zero text.
```

### Template 5 — Customer Avatar / Workspace Emblem (`1:1` → `public/generated/relay-avatar-<name>.webp`)
```text
Warm friendly editorial portrait avatar of {CUSTOMER_PERSONA} in a clean modern flat-gouache geometric illustration style wearing midnight navy (#030d26) or crisp cobalt (#0d66e9) attire against a calm pale sky (#f0f7ff) circular studio backdrop. Balanced head-and-shoulders framing, expressive approachable smile, high-contrast clean linework, zero text or watermarks.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/relay-og-card.webp`)
```text
Clean commercial SaaS social preview graphic split gently between an airy sky-blue (#89ccf7 to #c6e9fd) dot-grid studio backdrop and crisp elevated white (#ffffff) chat dialogue cards with electric support blue (#0d66e9) pill accents, emerald (#22c55e) resolved indicator orbs, and a sleek midnight navy (#030d26) bottom horizon accent. Zero baked-in small text, crystal-clear visual hierarchy.
```

---

## 3. Core Web Vitals & Image Delivery Discipline

- **LCP / Hero Visuals**: Always apply `fetchPriority="high"`, `decoding="sync"`, and explicit `width` and `height` (or fixed `aspect-video` container) on above-the-fold hero visuals to guarantee `CLS === 0`.
- **Below-the-Fold & Avatar Media**: Always apply `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` attributes (`width={32} height={32}` on queue avatars, `width={800} height={600}` on feature spotlights).
- **Compression Budgets**: Deliver `.webp` (or `.avif` with `.webp` fallback) under `160 KB` for hero backdrops/covers, `45 KB` for spot illustrations, and `18 KB` for `128×128` retina customer avatars.
- **Accessible Alt Text**: Provide clear domain descriptions for informative figures (`alt="Three-pane Relay omnichannel inbox showing AI copilot draft suggestion and knowledge citations"`) and `alt=""` with `aria-hidden="true"` for purely atmospheric backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

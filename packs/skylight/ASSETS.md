# ASSETS.md — Skylight — Conversational AI Media, Icon & Procedural Graphics Protocol (v2.2.0)

## Mandatory Asset & Icon Policy (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero Cloud Fields & Architectural Grids** | Procedural CSS `.sk-sky-backdrop` (`--sk-sky-halo` + `--sk-sky-grid`) or verified local `<img>` (`/generated/skylight-hero-bg.webp`) | Unstyled gray boxes, external stock placeholder URLs, or bare rectangle labels |
| **Research & Release Cover Media** | Verified local `<img>` from `public/media/skylight-*.webp` or `public/generated/skylight-*.webp` with explicit width/height | Broken `404` URLs, stock watermarked imagery, or generic neon purple art |
| **Persona Emblems & Portraits** | Semantic sky swatch header (`--sk-swatch-1..4`) paired with `@phosphor-icons/react`, or verified local `1:1` avatar (`public/generated/skylight-avatar-*.webp`) | Raw unicode emojis, bare single-letter circles, or third-party character art |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` exclusively (`Sparkle`, `ArrowUp`, `Atom`, `Globe`, `ChatCircleText`, `SidebarSimple`, `MagnifyingGlass`, `Star`, `Copy`, `Check`, `StopCircle`) | ASCII arrows (`->`, `x`), mixed icon libraries, or unverified icon exports |
| **Telemetry & Throughput Visuals** | `<Sparkline />` (`role="img"`, `aria-label`, bound to `--chart-1..5`) | Static decorative sine waves or rainbow multi-hue bars |
| **Brand Wordmark** | Crisp `Sparkle` emblem (`var(--primary)`) + `Plus Jakarta Sans` `Skylight` wordmark | Borrowed third-party AI lab or enterprise trademarks |

---

## 1. `@phosphor-icons/react` Iconography Rules

Import every UI icon exclusively from `@phosphor-icons/react`:
- **Stroke Weight Consistency**: Use `weight="regular"` for standard controls (`MagnifyingGlass`, `SidebarSimple`, `Copy`, `Globe`, `Atom`, `SlidersHorizontal`, `BookOpen`, `Code`, `PenNib`, `Compass`). Use `weight="bold"` for directional submit actions (`ArrowUp`, `Plus`, `Check`) and `weight="fill"` for active states (`Sparkle`, `StopCircle`, pinned `Star`, and `<StatusBadge />` status icons).
- **Sizing Discipline**: `14px` (`h-3.5 w-3.5`) inside pills, chips, and compact table rows; `16px` (`h-4 w-4`) in headers, composer toolbars, and send buttons; `20px` (`h-5 w-5`) inside empty-state circular frames.
- **Accessibility**: Attach `aria-hidden="true"` to every icon placed alongside visible text, and supply a descriptive `aria-label` on icon-only buttons (`aria-label="Send message"`, `aria-label="Collapse conversation sidebar"`).

---

## 2. Procedural SVG & Canvas Guidelines

- **Sky Halo & Dot Grid (`.sk-sky-backdrop`)**: Prefer CSS `radial-gradient` cloud washes (`--sk-sky-halo`) layered over a `24px × 24px` subtle dot grid (`--sk-sky-grid`) rather than heavy background bitmaps. Both invert automatically between Light (`#f4f8ff` + `#dbeafe`) and Dark (`#0d111a` + `#172554`).
- **Lightweight Canvas Ambience (Optional)**: If a research band or about statement uses a subtle floating particle field, cap particles at `<= 28`, keep luminance ultra-low (`<= 14%` opacity), pause completely when `prefers-reduced-motion: reduce` matches or when `IntersectionObserver` marks the container offscreen, and run no WebGL shaders on standard chat screens.
- **Data-Viz SVG Discipline**: Render sparklines and telemetry curves strictly via semantic CSS tokens (`var(--chart-1)` through `var(--chart-5)`), rounding coordinates to one decimal place (`toFixed(1)`) and exposing `role="img"` + `aria-label`.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Prepend the shared style anchor below whenever invoking `image-generator` so generated media harmonizes with Skylight's airy daylight sky and midnight observatory palette with zero purple-pink AI clichés:

> **Shared Style Anchor**: `Minimalist architectural and atmospheric editorial art direction. Palette harmonized with pale sky white (#f4f8ff), pure porcelain white (#ffffff), soft azure mist (#dbeafe), crisp royal sky blue (#2563eb), and deep slate charcoal (#0f172a). Clean diffused daylight, calm geometric balance, subtle frosted glass refraction, generous negative space, zero purple neon, zero third-party trademarks, zero watermarks, zero embedded text.`

### Template 1 — Hero Pale-Sky Atmospheric Backdrop (`16:9` → `public/generated/skylight-hero-bg.webp`)
```text
Expansive minimalist architectural sky study with soft luminous cumulus mist in pale azure (#dbeafe) diffusing smoothly into airy sky white (#f4f8ff), faint sunlight refraction through frosted glass fins along the distant horizon, calm open upper center for typography clarity, serene contemporary studio photography, zero text.
```

### Template 2 — Research & Release Note Cover (`16:9` → `public/generated/skylight-research-<slug>.webp`)
```text
Minimalist still-life studio photograph illustrating {RESEARCH_TOPIC}, layered translucent frosted glass prisms and matte porcelain geometric plates resting on a pale sky (#f4f8ff) stone desk, crisp natural morning light casting delicate cool slate (#0f172a) shadows and a single royal blue (#2563eb) light refraction edge. Editorial clarity, zero text overlays.
```

### Template 3 — Persona Specialist Emblem (`1:1` → `public/generated/skylight-avatar-<name>.webp`)
```text
Refined minimalist abstract geometric emblem for {PERSONA_ROLE}, smooth matte white (#ffffff) ceramic sphere and translucent pale azure (#dbeafe) frosted glass ring floating softly over a pale sky (#f4f8ff) studio backdrop, single crisp royal blue (#2563eb) optical highlight, centered composition, zero letters or logos.
```

### Template 4 — Empty State Spot Illustration (`1:1` → `public/generated/skylight-empty-<name>.webp`)
```text
Clean minimalist isometric studio illustration of {EMPTY_CONCEPT}, fine slate navy (#0f172a) architectural linework forming a floating frosted chat sheet and small compass sparkle over a serene pale sky (#f4f8ff) background with one soft azure (#dbeafe) shadow wash and royal sky blue (#2563eb) focal dot. Generous margin, flat editorial style, zero text.
```

### Template 5 — Workspace Feature Spotlight (`4:3` → `public/generated/skylight-feature-<name>.webp`)
```text
Bright sunlit contemporary design studio interior depicting {WORKFLOW_CONCEPT}, minimalist pale birch table, diffused daylight pouring through tall skylight windows onto frosted white architectural glass dividers, calm slate charcoal (#0f172a) accents and subtle azure reflection. High-clarity editorial photography, zero clutter, zero text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` → `public/generated/skylight-og-card.webp`)
```text
Minimalist social preview artwork featuring an airy pale-sky (#f4f8ff) atmospheric gradient brightening through soft azure cloud haze (#dbeafe) behind three overlapping frosted translucent white glass planes (#ffffff) anchored by a crisp royal blue (#2563eb) light refraction line and subtle slate (#0f172a) horizon bar. Balanced negative space, zero baked-in small text.
```

---

## 4. Image Performance & Core Web Vitals

- **Hero Media**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width` / `height` (or locked `aspect-video` / `aspect-[4/3]` containers) to guarantee `CLS === 0`.
- **Below-the-Fold Media**: Apply `loading="lazy"` and `decoding="async"` on research thumbnails and persona avatars.
- **File Budgets**: Ship `.webp` assets under `160 KB` for hero backdrops, `70 KB` for research covers, and `35 KB` for `1:1` spot illustrations and persona emblems.
- **Accessible Alt Text**: Write concise visual descriptions (`alt="Translucent frosted glass prisms refracting cool azure light on a pale sky surface"`) and use `alt=""` with `aria-hidden="true"` strictly for decorative backdrops.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

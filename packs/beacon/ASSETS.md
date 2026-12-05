# ASSETS.md — Beacon Optical Beam & Glass Visual Protocol (v2.2.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Diagonal Crimson Beams / Desktop Wallpaper / Hero Stage** | Real verified local `<img>` from `public/media/` or `public/generated/` (e.g., `/media/beacon-crimson-beams.webp`), or auto-invoke `image-generator` before finishing | Empty gray boxes, blurry rainbow/purple CSS blobs pretending to be stippled optical rays, `placeholder.com`, `picsum.photos` |
| **Platform / OAuth / Provider Marks (Passkey, GitHub, SSO)** | Crisp official multi-path `<svg>` mark or verified logo asset; clean typography (`Beacon`) for brand headers | Single plain text characters (`"G"`, `"A"`, `"B"`) or unstyled emoji substitutes |
| **UI Controls & Extension Icons (`12px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"` or `"fill"` for status indicators) bound to semantic CSS vars (`var(--foreground)`, `var(--muted-foreground)`, `var(--accent)`, `var(--chart-2..3)`) | Raw ASCII glyphs (`->`, `x`, `*`) or unstyled unicode icons |
| **Keycaps, Command Lists & Telemetry Curves** | Native `<HotkeyChord />`, `<GlassLauncher />`, `<StatusBadge />`, and `<Sparkline />` components | Static non-interactive screenshots dropped inside interactive app screens |

---

## 1. 5-Tier Asset Resolution Decision Tree

1. **Inspect Local Workspace Assets First (`public/`)**: Check `public/media/`, `public/generated/`, `public/previews/`, and `public/icons/` before generating anything new. Reference Beacon-namespaced media paths exclusively (e.g., `/media/beacon-crimson-beams.webp`, `/previews/beacon-hero.webp`). Never reference legacy or third-party-named media slugs.
2. **UI Icons (`12px`–`24px`)**: Import exclusively from `@phosphor-icons/react` (`MagnifyingGlass`, `Command`, `DownloadSimple`, `CheckCircle`, `Sparkle`, `Warning`, `Lightning`, `ArrowsClockwise`, `SlidersHorizontal`, `Key`, `TerminalWindow`). Keep stroke weights consistent (`weight="regular"` for nav/actions, `weight="fill"` for active status pips).
3. **Interactive UI Previews & Data Visualization**: Never fake a launcher or chart with a static raster image when `<GlassLauncher />`, `<ExtensionCard />`, `<ProPricingGlass />`, and `<Sparkline />` belong there. Render interactive DOM/SVG components with full keyboard and screen-reader support.
4. **Monochrome / Dual-Mode Logo Adaptation**:
   - Use `currentColor` inside inline SVGs so marks inherit `var(--foreground)` automatically across Obsidian Dark (`#ffffff`) and Alabaster Light (`#111215`).
   - If integrating a dark-on-transparent raster partner badge on obsidian glass, wrap it in a light frosted badge container or apply `dark:brightness-0 dark:invert` intentionally after checking legibility.
5. **Bespoke Raster Imagery Generation (`image-generator`)**:
   - Whenever a hero backdrop, blog cover, empty-state spot visual, feature spotlight, avatar emblem, or OpenGraph card does not exist locally in `public/`, **automatically invoke `image-generator`** using the **6 Brand-Locked Prompt Templates** below, save to `public/generated/beacon-<slug>.webp` (or `.png`), and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Brand-Locked Image-Generation Prompt Templates

Every generated asset MUST inherit this shared visual anchor and strictly exclude third-party logos, neon purple/cyan cyber-slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Ultra-clean dark obsidian (#07080a) desktop utility aesthetic with frosted dark glass (#111215) optical depth, crisp specular white rim catchlights, and disciplined luminous crimson-coral (#ff6363) diagonal light shafts accented by subtle utility sky (#58a6ff) glints. Fine analog stippled film grain, generous negative space, razor-sharp geometric craft, zero watermarks, zero illegible text, no purple or rainbow gradients.`

### Template 1 — Blog / Release Notes Cover (`16:9` -> `public/generated/beacon-blog-<slug>.webp`)
```text
Minimalist dark obsidian (#07080a) editorial release cover illustrating {TOPIC_VISUAL} as translucent smoked glass planes intersecting a sharp diagonal crimson-coral (#ff6363) optical light beam with subtle cool sky (#58a6ff) edge reflections and fine stippled film grain. Centered focal composition, generous dark negative space, zero text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` -> `public/generated/beacon-empty-<name>.webp`)
```text
Minimalist studio object study of {EMPTY_CONCEPT} crafted from matte obsidian glass (#111215) with a delicate white specular top edge and a single quiet crimson (#ff6363) focal beacon dot floating over a pitch dark (#07080a) canvas. Clean precision industrial geometry, calm generous margin, zero text.
```

### Template 3 — Feature Spotlight Visual (`4:3` -> `public/generated/beacon-feature-<name>.webp`)
```text
Precision isometric product composition depicting {SYSTEM_CONCEPT} as layered frosted dark glass tiles (#111215) with crisp hairline specular borders, tactile matte keycap geometry, and thin crimson (#ff6363) and verified mint (#59d499) optical signal traces over an obsidian (#07080a) studio surface. Fine film grain, no clutter, zero text.
```

### Template 4 — Hero Diagonal Crimson Beam Backdrop (`16:9` -> `public/media/beacon-crimson-beams.webp`)
```text
Ultra-dark pitch obsidian (#07080a) minimalist abstract desktop wallpaper slashed diagonally by three sharp luminous crimson-coral (#ff6363 to #e11d48) optical light shafts with fine stippled analog film grain, crisp dark falloff, whisper-thin cool sky (#58a6ff) rim glints, wide dark negative space in the upper center for typography, zero text.
```

### Template 5 — Avatar / Extension Store Emblem (`1:1` -> `public/generated/beacon-avatar-<name>.webp`)
```text
Matte obsidian (#111215) rounded squircle app emblem featuring a minimal geometric metallic coral-crimson (#ff6363) {EMBLEM_MOTIF} illuminated from directly above by a razor-crisp white specular rim catchlight on a dark (#07080a) studio backdrop. Precision desktop utility icon craft, centered silhouette, zero text.
```

### Template 6 — OpenGraph Social Preview Card (`1200x630` -> `public/generated/beacon-og-card.webp`)
```text
Sleek dark obsidian (#07080a) widescreen social preview graphic featuring a smoked frosted glass command frame silhouette on the right pierced by two diagonal luminous crimson-coral (#ff6363) optical light beams with crisp stippled grain and deep quiet negative space on the left. High contrast, zero baked-in small text.
```

---

## 3. Optical Fallback & Core Web Vitals

- **Hero Beam Layer**: Render `/media/beacon-crimson-beams.webp` with `fetchPriority="high"`, explicit `width={1920}` and `height={1080}` (or an `aspect-[16/9]` container), and `alt=""` (decorative background) paired with `.bc-beam-pulse` and offscreen pause observer.
- **Below-the-Fold Media**: Every extension banner, blog cover, spotlight visual, and avatar MUST include `loading="lazy"`, `decoding="async"`, meaningful `alt` text, and explicit `width` / `height` (or CSS `aspect-*`) so Cumulative Layout Shift remains `0`.
- **Zero-404 Guarantee**: Never ship an `<img src="/media/...">` unless the file exists in `public/` or has been generated and saved before final verification.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

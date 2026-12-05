# ASSETS.md — Inboxzero Media, Icon & Visual Prompt Protocol (v2.2.0)

## Mandatory Media & Icon Enforcement Matrix

| Slot Type | Required Implementation (MUST) | Prohibited Pattern (BANNED) |
| :--- | :--- | :--- |
| **UI Controls, Rail & Triage Chrome (`12px`–`24px`)** | Exclusively `@phosphor-icons/react` icons tinted via semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--iz-violet-ink)`, `var(--iz-highlight-ink)`) | Raw ASCII symbols (`->`, `x`, `+`), unstyled emoji chrome, or mixed icon packs |
| **Async Video Waveform, Sparklines & Crown Stage** | Procedural crisp inline `<svg>` (`Sparkline.tsx`), semantic CSS waveform bars (`.iz-clip-wave`), and calibrated radial CSS washes (`.iz-crown-stage`) | Blurry raster screenshots of UI panels or heavy animated GIFs |
| **Hero Stages, Covers & Editorial Spotlights** | Verified local `.webp`/`.avif` media (`public/media/inboxzero-*.webp` or `public/generated/inboxzero-*.webp`) with explicit `width`/`height` and verified `naturalWidth > 0` | External stock placeholder URLs, blank gray rectangles, or bare placeholder text blocks |
| **SSO / Workspace Emblems** | `@phosphor-icons/react` (`Lightning`, `ShieldCheck`, `Key`) or crisp multi-path `<svg>` geometric marks using `currentColor` | Plain single-letter characters pretending to be logos |

---

## 1. `@phosphor-icons/react` Usage Contract

Import icons exclusively from `@phosphor-icons/react` using verified standard exports:
- **Navigation & Inbox Chrome**: `Tray`, `Hash`, `VideoCamera`, `Clock`, `CheckCircle`, `GearSix`, `List`, `X`, `MagnifyingGlass`, `Command`, `Keyboard`, `SlidersHorizontal`.
- **Triage & Composer Actions**: `Archive`, `ArrowBendUpLeft`, `PaperPlaneTilt`, `PencilSimple`, `Plus`, `Star`, `PushPin`, `Trash`, `Copy`, `Check`, `Bell`, `BellSlash`, `Lightning`.
- **Async Clip Recorder & Playback**: `Play`, `Pause`, `Record`, `Stop`, `Microphone`, `Waveform`, `FilmStrip`, `ShareNetwork`.
- **Weights & Sizing**:
  - Default `weight="regular"` across navigation, toolbars, and list chrome (`14px` / `h-3.5 w-3.5` in dense rows and buttons; `16px` / `h-4 w-4` in headers and inputs; `20px`–`36px` in empty states).
  - Use `weight="fill"` selectively for active recording dots, filled play triangles, and starred indicators.
  - Use `weight="bold"` for small `12px` brand emblems inside `20×20` or `24×24` workspace badges.
- **Color Binding**: Always tint via semantic variables (`text-[var(--muted-foreground)]`, `text-[var(--foreground)]`, `text-[var(--iz-violet-ink)]`, `text-[var(--iz-highlight-ink)]`, `text-[var(--iz-destructive-ink)]`) so every icon adapts automatically between Dark and Light modes.

---

## 2. Procedural SVG & Canvas Guidelines

1. **Ambient Violet Crown Glow**: Render via pure CSS `.iz-crown-stage` (`--iz-crown-glow`) rather than raster PNG overlays so dark/light transitions stay crisp across ultrawide and Retina monitors with zero network cost.
2. **Async Clip Waveforms**: Render 12 vertical rounded bars (`rounded-full`) driven by `scaleY` CSS transforms (`.iz-clip-wave`) inside `AsyncClipRecorderCard.tsx`. Keep bars paused when idle or offscreen (`[data-offscreen="true"]`).
3. **Response-Time & Triage Sparklines**: Use inline `<svg>` (`templates/Sparkline.tsx`) consuming `var(--chart-1)`..`var(--chart-5)` with `role="img"` and descriptive `aria-label`.
4. **Canvas / HiDPI Rule**: When rendering custom audio waveform visualizers on `<canvas>`, scale the backing buffer by `window.devicePixelRatio`, read live CSS custom properties via `getComputedStyle(el).getPropertyValue("--iz-violet")`, and re-paint on `data-theme` mutations.

---

## 3. Six Palette-Locked Image Prompt Templates

Every generated raster visual saved under `public/generated/inboxzero-*.webp` MUST lock to the Inboxzero palette and strictly avoid garbled text, watermarks, or neon clutter:

> **Shared Style Anchor**: `Ultra-clean dark plum-obsidian industrial product photography and editorial lighting. Strictly locked palette: deep plum-obsidian void (#0c0b10), smoked plum-charcoal planes (#16151d, #1e1c28), crisp lilac-white rim highlights (#f4f3f8), one restrained overhead luminous violet (#8b5cf6) crown glow, and a crisp cobalt (#3b82f6) optical signal edge. Calm architectural clarity, zero text overlays, zero watermarks, no neon pink or rainbow washes.`

### Prompt 1 — Hero Spatial Stage (`16:9` → `public/generated/inboxzero-hero-stage.webp`)
```text
Minimalist dark plum-obsidian (#0c0b10) studio composition featuring layered matte smoked-glass acoustic and keyboard slabs (#16151d, #1e1c28) angled cleanly in perspective beneath a soft overhead luminous violet (#8b5cf6) crown light and one thin cobalt (#3b82f6) refractive horizon edge. Tactile precision hardware lighting, generous dark upper margin, zero text.
```

### Prompt 2 — Empty State Emblem (`1:1` → `public/generated/inboxzero-empty-zero.webp`)
```text
Centered minimalist translucent smoked-crystal ring symbolizing calm completion resting on a flat plum-charcoal (#16151d) plane with razor-thin lilac-white (#f4f3f8) top rim light and a subtle violet (#8b5cf6) inner glow. Serene studio macro photography, clean negative space, zero text or letters.
```

### Prompt 3 — Async Video-Thread Spotlight (`4:3` → `public/generated/inboxzero-clip-studio.webp`)
```text
Editorial dark studio close-up of a sleek matte-obsidian camera lens aperture and brushed aluminum microphone wave-ring resting on #0c0b10 obsidian glass, bathed in a calm violet (#8b5cf6) top rim light and a single sharp cobalt (#3b82f6) optical reflection ring. High-precision industrial render, zero text.
```

### Prompt 4 — Split-Inbox Editorial Cover (`16:9` → `public/generated/inboxzero-editorial-split.webp`)
```text
Abstract architectural triptych of three vertical smoked-plum glass partitions (#16151d, #1e1c28, #272434) aligned cleanly over a deep #0c0b10 ground, connected by one fine luminous violet (#8b5cf6) light filament and a secondary cobalt (#3b82f6) specular line. Quiet minimalist lighting, zero labels or text.
```

### Prompt 5 — Workspace / Bot Avatar Emblem (`1:1` → `public/generated/inboxzero-avatar-mark.webp`)
```text
Precision geometric lightning-prism sculpture forged in brushed lilac-silver (#f4f3f8) and deep anodized violet (#7c3aed) centered on a dark plum-obsidian (#16151d) tile with a subtle 1px hairline border. Clean balanced symmetry, studio rim lighting, zero letters or text.
```

### Prompt 6 — OpenGraph Social Card (`1200x630` → `public/generated/inboxzero-og-card.webp`)
```text
Wide minimalist product preview backdrop on a deep plum-obsidian (#0c0b10) canvas with a soft top-center luminous violet (#8b5cf6) crown sheen and stepped translucent smoked-plum acoustic wave planes (#16151d to #272434) sweeping softly along the right third, accented by a crisp cobalt (#3b82f6) edge glint. Zero baked-in text.
```

---

## 4. Image Delivery & Performance Discipline

- **Above-the-Fold Hero Assets**: Set `fetchPriority="high"`, `decoding="sync"`, and explicit `width`/`height` or `aspect-[16/9]` wrappers so `CLS === 0`.
- **Below-the-Fold Assets**: Set `loading="lazy"`, `decoding="async"`, and keep `.webp`/`.avif` payloads under `220 KB`.
- **Broken Asset Gate**: Never reference unverified paths that return HTTP 404; verify every `<img>` meets `complete === true && naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

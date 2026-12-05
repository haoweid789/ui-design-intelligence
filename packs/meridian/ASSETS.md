# ASSETS.md — Meridian — Enterprise Ops Media, Icon & Procedural Graphics Policy (v2.2.0)

Meridian achieves industrial authority through **precision vector iconography**, **procedural telemetry visuals**, and **disciplined dark architectural photography**. Stock placeholders, generic SaaS cartoons, and broken remote URLs are strictly forbidden.

---

## 1. Mandatory Icon Library (`@phosphor-icons/react`)

- **Exclusive Source**: Import all UI icons from `@phosphor-icons/react` (enforced by `lint.json` `"requireIconLibrary": "@phosphor-icons/react"`).
- **Stroke Weight**: Default to `weight="regular"` (`1.5px` optical stroke) at `14px`–`16px` (`h-3.5 w-3.5` / `h-4 w-4`) inside dense toolbars and tables; use `weight="bold"` only for `12px` micro indicators.
- **Accessibility**: Decorative icons paired with visible labels MUST carry `aria-hidden="true"`. Icon-only controls (zoom buttons, copy buttons, drawer toggles) MUST set an explicit `aria-label`.
- **Standard Verified Exports for Meridian**:
  - Navigation & Chrome: `Command`, `MagnifyingGlass`, `SlidersHorizontal`, `X`, `CaretDown`, `ArrowRight`, `Moon`, `Sun`, `Globe`, `FolderSimple`, `BookOpen`
  - Operations & Telemetry: `Pulse`, `Gauge`, `ChartBar`, `TrendUp`, `TrendDown`, `Lightning`, `ShieldCheck`, `Warning`, `CheckCircle`, `TerminalWindow`, `Code`, `FileCode`, `GitBranch`, `Compass`, `RocketLaunch`
  - Actions & Filters: `Check`, `Copy`, `Plus`, `Minus`, `Funnel`, `ArrowsClockwise`, `Play`, `Pause`, `LockSimple`, `Users`, `Calendar`

---

## 2. Procedural SVG & Canvas Visual Rules

When building ontology graphs, telemetry plots, or tactical maps:
- **Zero Hardcoded Hexes**: Bind every SVG stroke, fill, grid hairline, and text node strictly to semantic CSS variables (`var(--foreground)`, `var(--muted-foreground)`, `var(--border)`, `var(--primary)`, `var(--highlight)`, `var(--destructive)`, `var(--chart-1)`..`var(--chart-5)`).
- **Crisp Geometry**: Render graph nodes as `2px`-beveled rectangles (`rx="2"`) rather than soft organic blobs; use `1px`–`1.5px` dashed strokes (`strokeDasharray="4 3"`) for inactive dependencies and solid `2px` `var(--highlight)` or `var(--primary)` strokes for selected pathways.
- **Accessible Fallbacks**: Every informational `<svg>` MUST carry `role="img"` + descriptive `aria-label`, and complex topology graphs MUST output a visually hidden `<table className="sr-only">` summary.
- **Canvas Offscreen Guard**: Any `<canvas>` visualization MUST pause `requestAnimationFrame` via `IntersectionObserver` and `document.visibilityState === "hidden"`, and honor `prefers-reduced-motion: reduce` by rendering a static high-resolution frame.

---

## 3. Raster Media & Core Web Vitals Rules

- Store local assets under `/media/meridian-*.webp` or `/generated/meridian-*.webp`.
- Always specify explicit `width` and `height` (or aspect-ratio containers) to hold `CLS < 0.02`.
- Apply `fetchPriority="high"` on the hero LCP image and `loading="lazy" decoding="async"` below the fold.
- Render imagery inside `2px` sharp frames (`rounded-[var(--radius)] border border-[var(--border)]`)—never circular crops or soft `16px+` frames.
- **Strictly Banned**: External stock placeholder domains, random stock-photo generators, bare empty media text boxes, or unverified third-party image URLs.

---

## 4. Six Palette-Locked Image Generation Prompt Templates

When generating visual assets for a Meridian product or marketing page, use these six brand-locked prompt templates calibrated to `#0b0d10` carbon, `#13171d` steel, `#f5b700` Signal Amber, and `#4da6ff` Ice Blue:

### Prompt 1 — Sovereign Operations Command Hero (`/generated/meridian-hero-ops.webp`)
> Wide architectural photograph of an ultra-clean industrial network operations control room at night, matte anodized black carbon console desks (#0b0d10), subtle slate metallic panels (#13171d), crisp ice-blue (#4da6ff) and signal-amber (#f5b700) optical telemetry readouts on recessed flat displays, sharp rectilinear geometry, restrained chiaroscuro lighting, 35mm architectural lens, zero text logos, zero people, 16:9 aspect ratio.

### Prompt 2 — Global Supply-Chain Logistics Terminal (`/generated/meridian-supply-port.webp`)
> Overhead twilight architectural photograph of an automated deep-water container terminal, dark asphalt and cold steel cranes bathed in deep charcoal shadows (#0b0d10), precise rows of illuminated amber sodium gantry beacons (#f5b700) and cool blue dock floodlights (#4da6ff), crisp geometric grid alignment, documentary industrial photography, sharp focus, zero trademarks, 16:9 aspect ratio.

### Prompt 3 — Distributed Server & OLAP Compute Rack (`/generated/meridian-compute-hall.webp`)
> Symmetrical one-point perspective photograph inside a high-density bare-metal data center corridor, matte carbon black server cabinets (#0b0d10), brushed dark aluminum structural rails (#13171d), tiny pinpoints of amber (#f5b700) and ice-blue (#4da6ff) optical fiber status LEDs, razor-sharp architectural lines, zero neon purple or cyan fog, 3:2 aspect ratio.

### Prompt 4 — Satellite Ground Station Telemetry Dish (`/generated/meridian-ground-station.webp`)
> Minimalist monochrome-leaning night photograph of a precision parabolic telemetry antenna array against an overcast dark steel sky (#0b0d10), matte titanium ribs (#13171d), single warm signal-amber aircraft warning light (#f5b700) at apex, stark technical editorial composition, ultra-sharp metallic textures, zero watermarks, 4:3 aspect ratio.

### Prompt 5 — Industrial Grid Substation & Power Telemetry (`/generated/meridian-grid-substation.webp`)
> Low-angle architectural photograph of high-voltage grid transformers and steel busbars at blue hour, deep carbon shadows (#0b0d10), crisp cool ice-blue specular reflections (#4da6ff) on galvanized steel trusses, subtle warm amber safety gauge glow (#f5b700), clean geometric structure, technical documentary style, zero logos, 16:9 aspect ratio.

### Prompt 6 — Precision Circuit & Optical Interconnect Macro (`/generated/meridian-optical-macro.webp`)
> Macro studio photograph of a matte-black server backplane with gold-amber optical transceiver latches (#f5b700) and ice-blue fiber status indicators (#4da6ff) arranged in a strict rectilinear grid on dark carbon PCB (#0b0d10, #13171d), sharp shallow depth of field, high-precision engineering aesthetic, zero brand text, 16:9 aspect ratio.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

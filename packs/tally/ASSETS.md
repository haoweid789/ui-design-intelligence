# ASSETS.md — Iconography, Procedural Visuals & Palette-Locked Media Prompts (v2.2.0)

## 1. Mandatory Icon Policy (`@phosphor-icons/react`)

All UI icons in **Tally — Corporate Spend** MUST be imported from `@phosphor-icons/react`. Never mix second icon libraries, hand-draw crude 1-path placeholders, or substitute single-letter text squares for product icons.

| Context | Weight | Size | Color Token |
| :--- | :--- | :--- | :--- |
| Navigation, toolbar & ledger controls | `regular` | `16px` (`h-4 w-4`) | `var(--muted-foreground)` -> `var(--foreground)` on hover |
| Primary acid-lime CTA trailing arrow | `regular` | `16px` (`h-4 w-4`) | `var(--primary-foreground)` (`#0c0a08`) |
| Status badges (`CheckCircle`, `Warning`, `LockSimple`) | `fill` | `12px` (`h-3 w-3`) | Paired status token (`--success`, `--warning`, `--destructive`) |
| Card chassis & section headers (`CreditCard`, `ShieldCheck`, `Coin`) | `regular` | `18px`–`20px` | `var(--foreground)` or `var(--tl-on-charcoal)` |

**Standard Verified Icon Exports for Tally Workflows**:
`ArrowRight`, `ArrowsClockwise`, `BookOpen`, `Calendar`, `CaretDown`, `ChartBar`, `Check`, `CheckCircle`, `Code`, `Coin`, `Command`, `Copy`, `CreditCard`, `FileCode`, `FolderSimple`, `Funnel`, `Gauge`, `Globe`, `Lightning`, `LockSimple`, `MagnifyingGlass`, `Minus`, `Moon`, `Plus`, `Pulse`, `RocketLaunch`, `ShieldCheck`, `SlidersHorizontal`, `Sparkle`, `Sun`, `Swap`, `TerminalWindow`, `TrendDown`, `TrendUp`, `Users`, `Warning`, `X`.

---

## 2. Procedural SVG & Canvas Asset Rules

- **Data Visuals (`Sparkline.tsx`, Policy Bars, Cashflow Funnels)**: Render crisp resolution-independent inline `<svg>` elements bound strictly to `var(--chart-1)`..`var(--chart-5)`, `var(--chart-grid)`, and `var(--border)` so Light and Dark modes adapt with zero bitmap artifacts.
- **Metallic Card Chip & Contactless Glyphs**: Render geometric card details (EMV chip lines, micro-dot grid, contactless waves) with clean semantic inline SVG using `currentColor` and opacity `0.22`–`0.45` — zero raster PNGs.
- **Zero Placeholder Media**: Never reference external placeholder image generators, hotlinked stock photo URLs, or empty mock-image gray rectangles. Every `<img>` MUST carry explicit `width`/`height` or `aspect-*` geometry and meaningful `alt` text (`alt=""` only if purely decorative).

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

When generating bespoke photography or editorial hero illustrations for a `tally` deployment, lock every prompt to warm stone (`#f4f2f0`), pure white (`#ffffff`), brushed charcoal (`#1a1919`), warm ink (`#0c0a08`), and restrained acid-lime (`#d9f018`) accents:

### Prompt 1 — Hero Editorial Corporate Card Still Life
> Minimalist studio macro photograph of a matte brushed-charcoal anodized aluminum corporate card resting edge-up on a carved warm travertine stone slab (`#f4f2f0`), subtle razor-thin acid-lime (`#d9f018`) bevel edge catching soft north-window architectural daylight, clean white cyclorama background (`#ffffff`), ultra-sharp focus, zero logos or text, Swiss financial editorial photography, 16:10 composition.

### Prompt 2 — CFO & Treasury Desk Architectural Portrait
> Calm documentary editorial portrait of a finance director reviewing quarterly cashflow reports at a pale limestone desk in a sunlit minimalist concrete-and-oak office, wearing tailored charcoal knitwear (`#1a1919`), soft warm neutral tones (`#f4f2f0` and `#ffffff`), subtle architectural grid shadows on the back wall, natural film grain, zero visible computer brand marks, 4:3 framing.

### Prompt 3 — Warm Stone Geometric Treasury Sculpture (Feature Banner)
> Abstract architectural 3D render of precision-milled warm limestone blocks (`#f4f2f0`) stacked into an ascending stepped ledger bar chart on a matte white plane (`#ffffff`), one narrow vertical seam illuminated with crisp acid-lime light (`#d9f018`), soft studio ambient occlusion, restrained shadows, zero clutter, 16:9 composition.

### Prompt 4 — Multi-Entity Global Wire Architecture (Enterprise Band)
> High-craft isometric architectural diagram rendered in matte ceramic white (`#ffffff`), warm stone (`#f4f2f0`), and graphite charcoal (`#1a1919`) showing three clean modular vaults connected by fine hairline channels with a single electric acid-lime (`#d9f018`) flow pulse, orthographic studio lighting, museum-grade industrial design aesthetic, 16:10 aspect ratio.

### Prompt 5 — Dark-Mode Treasury Yield Vault Visual
> Moody minimalist still life on a deep warm obsidian matte surface (`#0e0e0d`), layered dark slate architectural louvers (`#181816`) revealing a razor-clean glowing acid-lime (`#e4f222`) horizon slit representing automated treasury yield accrual, crisp precision metalwork edges, zero neon haze or fog, 16:9 aspect ratio.

### Prompt 6 — Customer Finance Team Story Card (Square Crop)
> Authentic candid editorial photograph of two operations controllers collaborating over printed audit binders in a bright modern warehouse office, warm stone plaster wall (`#f4f2f0`), understated charcoal attire (`#1a1919`), soft natural window illumination, balanced negative space at top left, zero third-party logos, 1:1 square crop.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

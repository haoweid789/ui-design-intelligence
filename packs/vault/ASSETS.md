# ASSETS.md — Iconography, Procedural Visuals & Media Prompts for `uikit-vault` (v2.2.0)

Vault forbids external placeholder image hosts, bare mock-image text blocks, and unlicensed third-party crypto exchange screenshots. Every visual asset MUST come from verified `@phosphor-icons/react` glyphs, token-driven procedural SVG/Canvas primitives, or palette-locked generated artwork.

---

## 1. Icon Policy (`@phosphor-icons/react`)

- **Exclusive Library**: Import icons solely from `@phosphor-icons/react`.
- **Weights**:
  - `weight="regular"` (default): Navigation items, toolbar actions, form affixes, empty-state emblems (`16px`–`20px`).
  - `weight="bold"`: Dense `12px`–`14px` ticker icons, directional chevrons, and bullion header badges.
  - `weight="fill"`: Compact status glyphs inside `<StatusBadge />` (`CheckCircle`, `Warning`, `LockSimple`, `Star`).
- **Accessibility**: Decorative icons accompanying text MUST set `aria-hidden="true"`. Standalone icon-only buttons MUST supply a descriptive `aria-label`.
- **Verified Standard Exports**:
  `ArrowRight`, `ArrowsClockwise`, `BookOpen`, `CaretDown`, `ChartBar`, `Check`, `CheckCircle`, `Code`, `Coin`, `Command`, `Copy`, `CreditCard`, `FileCode`, `FolderSimple`, `Funnel`, `Gauge`, `Globe`, `Lightning`, `LockSimple`, `MagnifyingGlass`, `Minus`, `Moon`, `Pause`, `Play`, `Plus`, `Pulse`, `RocketLaunch`, `ShieldCheck`, `SlidersHorizontal`, `Sparkle`, `Star`, `Sun`, `Swap`, `TerminalWindow`, `TrendDown`, `TrendUp`, `Users`, `Warning`, `X`.

---

## 2. Procedural SVG & Canvas Primitives

Use lightweight procedural SVG or HTML5 Canvas driven by CSS variables for all technical market surfaces:

1. **Inline 7-Day Sparklines (`templates/Sparkline.tsx`)**: Single `<polyline>` (`1.75px` stroke) + translucent area `<polygon>` (`0.14` fill opacity) mapped dynamically to `var(--vt-bid)` (positive), `var(--vt-ask)` (negative), or `var(--chart-1)` (neutral/NAV).
2. **Cumulative Depth Curve**: Twin stepped SVG paths (`var(--vt-bid)` left bid wall, `var(--vt-ask)` right ask wall) meeting at the live mid-price dashed vertical rule (`var(--border-strong)`), zero gradients or soft drop glows.
3. **Reserve Allocation Ring**: Crisp `4px`-stroke SVG donut segmenting Cold Vault (`var(--chart-1)`), Hot Settlement (`var(--chart-4)`), and Liquidity Reserve (`var(--chart-2)`), paired with tabular legend percentages.
4. **Asset Ticker Emblems**: Circular `24px`/`28px` monogram plates using `var(--vt-surface-2)` background, `1px solid var(--border)` border, and crisp bold `JetBrains Mono` ticker letters (`BTC`, `ETH`, `SOL`, `USDC`) when proprietary asset SVGs are not bundled.

---

## 3. Six Palette-Locked Image Generation Prompt Templates

When editorial hero scenes, custody infrastructure photography, or security illustrations are needed, generate custom static WebP/AVIF assets locked to the Vault palette (`#0b0e11` slate, `#161a1e` graphite, `#f0b90b` bullion gold accents, `#0ecb81` emerald telemetry).

### Prompt 1 — Institutional Trading Floor Architecture (Hero Backdrop)
> Minimalist architectural photography of a dark anodized matte-slate institutional financial hardware rack (`#0b0e11` and `#161a1e`) with razor-thin precision brushed-gold chamfer edges (`#f0b90b`) and faint emerald optical fiber indicator points (`#0ecb81`), dramatic directional rim lighting, crisp geometric symmetry, zero text, zero logos, editorial studio shot, 16:9 aspect ratio.

### Prompt 2 — Cold-Storage Hardware Security Module (Custody Band)
> Macro product photography of a machined dark graphite titanium cryptographic vault key (`#161a1e`) resting on matte black slate stone (`#0b0e11`), subtle recessed gold contact pins (`#f0b90b`), clinical low-key studio lighting, crisp micro-textures, ultra-sharp depth of field, zero brand markings or text, 4:3 aspect ratio.

### Prompt 3 — Multi-Region Liquidity Optical Backbone (Infrastructure Card)
> Abstract architectural 3D still of parallel dark charcoal glass prisms (`#161a1e`) arranged on a precision orthogonal grid over `#0b0e11` matte background, fine internal hairline gold light refraction (`#f0b90b`) and restrained emerald signal lines (`#0ecb81`), clean industrial aesthetic, no neon glow clouds, no text, 16:9 aspect ratio.

### Prompt 4 — Proof-of-Reserves Cryptographic Lattice (Audit Section)
> Minimal technical isometric sculpture of interlocking matte obsidian cubes (`#161a1e` with `#2b3139` beveled edges) balanced in exact geometric equilibrium, one central gold-anodized precision core cube (`#f0b90b`), dark `#0b0e11` studio backdrop, crisp architectural lighting, zero text or watermarks, 1:1 aspect ratio.

### Prompt 5 — Light-Mode Institutional Settlement Desk (Transactional Feature)
> High-key architectural interior photograph of a quiet modern institutional treasury briefing room, crisp white alabaster stone table (`#ffffff` and `#fafafa`), matte charcoal aluminum hardware display frame (`#1e2329`), single subtle brass-gold desk weight (`#c99400`), soft natural daylight, zero people, zero logos, 16:9 aspect ratio.

### Prompt 6 — Low-Latency Matching Engine Colocation Rack (API Docs Banner)
> Clean documentary-style macro photograph of neatly dressed dark charcoal fiber-optic patch cables (`#1e2329`) entering a matte slate server chassis (`#0b0e11`), single gold-plated coaxial timing connector (`#f0b90b`) in sharp focus, cool neutral studio lighting, precision engineering aesthetic, zero text or brand labels, 21:9 aspect ratio.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

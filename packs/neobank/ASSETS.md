# Neobank — Metal Banking Assets & Media Rules (`ASSETS.md`)

## 1. Exclusive Iconography (`@phosphor-icons/react`)

Every icon across templates, navigation bars, FX widgets, and card controls MUST come from `@phosphor-icons/react`:

| Domain | Verified Icons | Recommended Weight |
| :--- | :--- | :--- |
| **Banking & Vaults** | `Wallet`, `Vault`, `Bank`, `Coins`, `PiggyBank` | `regular` / `duotone` |
| **Cards & Security** | `CreditCard`, `Lock`, `LockSimple`, `LockOpen`, `ShieldCheck`, `Eye`, `EyeSlash`, `WifiHigh` | `regular` / `bold` |
| **FX & Transfers** | `ArrowsLeftRight`, `ArrowsClockwise`, `Swap`, `Globe`, `PaperPlaneTilt`, `Receipt` | `bold` / `regular` |
| **Status & Telemetry** | `CheckCircle`, `Warning`, `XCircle`, `TrendUp`, `TrendDown`, `ChartLineUp`, `Lightning` | `fill` / `regular` |
| **Navigation & System** | `MagnifyingGlass`, `CaretDown`, `ArrowRight`, `ArrowUpRight`, `GearSix`, `BookOpen`, `Copy`, `Sun`, `Moon`, `List`, `X` | `bold` / `regular` |

Never mix competing icon packs or hand-code generic UI icon paths when an exact Phosphor icon exists.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **Zero Clipart SVGs for Real-World Subjects**: NEVER draw buildings, cities, people, wallets, globes with cartoon continents, physical retail terminals, or lifestyle scenes using primitive `<svg>` polygons or flat clipart paths.
- **Photography & 3D Hardware Standard**: When marketing pages showcase physical brushed-steel cards in hand, countertop card readers, or lifestyle travel scenes, embed verified bespoke local `/media/*.webp` studio photography or 3D renders with:
  - `fetchPriority="high"` on the hero LCP image
  - Explicit locked `aspect-ratio` (`CLS === 0`)
  - Calibrated dark/light gradient scrims maintaining >= `4.5:1` WCAG AA contrast for any overlaid text
  - Descriptive `alt` attributes (or `alt=""` for purely decorative textures)
  - ZERO external stock placeholder URLs or bare empty boxes.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering financial telemetry charts, FX rate curves, sparklines, or geometric card EMV contact pads in `<svg>` or `<canvas>`:

1. **Opaque Label Backdrops**: Every text callout plotted near an SVG curve or axis MUST sit inside an opaque rounded pill backdrop (`<rect rx="4" fill="var(--nb-surface-raised)" stroke="var(--nb-border-strong)" />`) with at least `8px` clearance from lines and neighboring labels—zero text-on-line or text-on-text collisions.
2. **Coordinate Grid & Tabular Units**: Render crisp `1px` dashed horizontal gridlines (`var(--chart-grid)`), explicit units (`USD/EUR`, `bps`, `APY %`), and `font-variant-numeric: tabular-nums`.
3. **Specular Framing**: Enclose hero telemetry cards inside `1px` structural hairlines with specular top-edge illumination (`inset 0 1px 0 rgba(255,255,255,0.14)`).
4. **Offscreen Pause**: Pause any animated SVG dash-offset sweeps, card shimmer highlights, or `<canvas>` tick loops via `IntersectionObserver` (`[data-offscreen="true"]`) and freeze them cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe art direction prompts when generating local `.webp` assets for `Neobank — Metal Banking`:

1. **Hero Obsidian Titanium Card**: *"Macro studio product photograph of an unbranded matte obsidian brushed-titanium payment card floating at a 14-degree angle above a dark slate plinth `#0b0d12`, razor-sharp specular edge light, subtle royal cobalt `#2563eb` rim reflection, clean minimalist EMV metallic chip, zero logos or readable text, 16:10 horizontal aspect."*
2. **Multi-Currency Metallic Trio**: *"Editorial overhead studio still life of three minimalist brushed metal cards in obsidian black, gunmetal titanium, and warm muted bronze `#b8947a` arranged in a staggered fan on matte charcoal stone `#151923`, soft directional key light, crisp hairline reflections, zero text or brand marks."*
3. **Global Travel Lounge Scene**: *"Architectural evening photography of a quiet luxury airport lounge overlooking rain-slicked runway lights, deep midnight slate shadows `#0b0d12`, subtle emerald `#10b981` and cool cobalt ambient reflections on glass, editorial depth of field, zero people facing camera, zero logos."*
4. **Private Treasury Desk**: *"Minimalist architectural desk surface in dark anodized aluminum `#151923` with a frameless matte glass display reflecting subtle blue-slate light, soft studio rim illumination, uncluttered luxury fintech mood, zero readable UI text or third-party hardware branding."*
5. **Brushed Metal Surface Texture**: *"Ultra-high-resolution macro photograph of horizontally brushed anodized dark titanium metal grain `#151923` with a gentle diagonal specular sheen, low noise, ideal for subtle background banner texture, zero text."*
6. **Daylight Companion Card Tile**: *"Clean bright studio photograph of a sleek matte-silver and cobalt-edged contactless payment card resting on cool alabaster stone `#f5f7fa`, soft architectural shadows, minimalist fintech gallery aesthetic, zero brand marks or printed numbers."*

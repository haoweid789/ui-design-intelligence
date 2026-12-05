# Ratewise — Finance Compare Assets & Media Rules (`ASSETS.md`)

## 1. Exclusive Iconography (`@phosphor-icons/react`)

Every icon across comparison matrices, calculators, editorial badges, and disclosures MUST come from `@phosphor-icons/react`:

| Domain | Verified Icons | Recommended Weight |
| :--- | :--- | :--- |
| **Comparison & Rates** | `Scales`, `Percent`, `Calculator`, `ChartLineUp`, `TrendUp`, `TrendDown` | `bold` / `regular` |
| **Finance Products** | `PiggyBank`, `House`, `Bank`, `CreditCard`, `Coins`, `Wallet`, `Vault` | `regular` / `duotone` |
| **Editorial & Trust** | `Star`, `Medal`, `Certificate`, `ShieldCheck`, `CheckCircle`, `Info`, `BookOpen` | `fill` / `regular` |
| **Controls & System** | `MagnifyingGlass`, `SlidersHorizontal`, `Funnel`, `CaretDown`, `ArrowRight`, `ArrowUpRight`, `Copy`, `Sun`, `Moon`, `List`, `X` | `bold` / `regular` |

Never mix competing icon sets or hand-code generic UI icons when an exact Phosphor icon exists.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **Zero Clipart SVGs for Real-World Subjects**: NEVER draw cartoon houses, piggy banks, coin stacks, banknotes, families, or storefronts using primitive `<svg>` polygons or flat vector clipart.
- **Photography & Editorial Media Standard**: When editorial articles or rate guides include residential architecture, personal-finance lifestyle imagery, or portrait avatars, embed verified bespoke local `/media/*.webp` studio photography framed inside `.rw-mint-frame` (`background: var(--rw-surface-mint-100)`, `border-radius: 12px`) with:
  - `fetchPriority="high"` on hero LCP images
  - Explicit locked `aspect-ratio` (`CLS === 0`)
  - Calibrated contrast scrims (`>= 4.5:1` WCAG AA) for any overlaid captions
  - Descriptive `alt` text and ZERO external stock placeholder URLs.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering APY vs National Average benchmark charts, compound growth trajectories, or mortgage amortization breakdowns in `<svg>` or `<canvas>`:

1. **Opaque Label Backdrops**: Every numeric rate or dollar callout plotted near an SVG bar or curve MUST sit inside an opaque rounded backdrop pill (`<rect rx="4" fill="var(--rw-surface-card)" stroke="var(--rw-border-strong)" />`) with clear margins—zero text-on-bar, text-on-line, or text-on-text collisions.
2. **Coordinate Grid & Tabular Units**: Include `1px` dashed horizontal gridlines (`var(--chart-grid)`), explicit units (`APY %`, `APR %`, `USD`), and `font-variant-numeric: tabular-nums`.
3. **Hairline Framing**: Enclose hero telemetry cards inside crisp `1px` borders (`var(--rw-border-strong)`) with whisper-light layered settling shadows (`var(--rw-shadow-hero-card)`).
4. **Offscreen Pause**: Pause any animated pulse dots or SVG progress indicators via `IntersectionObserver` (`[data-offscreen="true"]`) and freeze them cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe art direction prompts when generating local `.webp` assets for `Ratewise — Finance Compare`:

1. **Editorial Personal Finance Desk**: *"Overhead architectural photograph of a sunlit white oak desk with a matte deep-spruce notebook `#0c6b48`, brass fountain pen, and clean linen journal on soft mint-tinted paper `#eef6f2`, crisp natural daylight, editorial calm, zero text or brand logos, 16:10 aspect."*
2. **Residential Mortgage Guide Lead**: *"Clean architectural daylight photograph of a modern timber-and-glass craftsman house surrounded by deep evergreen spruce foliage `#074730`, crisp white exterior trim, soft overcast editorial lighting, zero signs or logos, 16:9 aspect."*
3. **Savings Compound Growth Still Life**: *"Minimalist architectural still life of stepped frosted-glass blocks arranged in ascending height on pale mint plaster `#eef6f2`, subtle emerald `#10b981` refracted light edges, calm museum-grade lighting, zero text or numbers."*
4. **Editorial Analyst Portrait Frame**: *"Warm natural-light editorial portrait of a financial researcher in a tailored charcoal blazer standing against a soft sage-mint architectural wall `#dff1e8`, shallow depth of field, trustworthy magazine style, zero logos."*
5. **Credit Card Trio Studio Flatlay**: *"Clean overhead studio photograph of three unbranded matte minimalist cards in deep forest spruce `#074730`, crisp alabaster `#ffffff`, and pale sage `#c3e4d4` resting on white stone, soft diffused shadows, zero printed digits or marks."*
6. **Spruce Dark-Mode Editorial Banner**: *"Architectural macro photograph of dark fluted emerald-spruce stone `#0b1411` illuminated by a subtle cool mint rim light `#34d399`, tranquil refined texture suitable for dark-mode financial banners, zero text."*

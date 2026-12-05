# Payflow — Assets, Iconography & Visual Craft Standard (v2.2.0)

---

## 1. Icon Library Mandate (`@phosphor-icons/react`)

Import ALL UI icons exclusively from `@phosphor-icons/react`.

### Recommended Payments Icon Set (Verified Exports)
- **Wallet & Cards**: `Wallet`, `CreditCard`, `ContactlessPayment`, `QrCode`, `Coins`, `LockSimple`, `ShieldCheck`
- **Send, Split & Global Rails**: `PaperPlaneTilt`, `UsersThree`, `ArrowsLeftRight`, `Globe`, `Lightning`, `ArrowUpRight`, `ArrowDownLeft`, `ArrowRight`
- **Activity & Controls**: `Receipt`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `GearSix`, `BookOpen`, `Copy`, `Check`, `CheckCircle`, `Clock`, `WarningCircle`, `X`, `CaretDown`, `List`, `Sun`, `Moon`, `Plus`, `Minus`, `DownloadSimple`, `TrendUp`

### Icon Weight Discipline
- **Satellite micro-CTAs & capsule buttons**: `16px`–`18px` (`weight="bold"`).
- **Receipt list & metadata**: `14px`–`16px` (`weight="regular"` or `"fill"` for status indicators).

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **BANNED**: Never draw human hands holding smartphones, shopping bags, physical coffee cups, merchants, or city skylines using primitive `<svg>` polygons or clipart outlines.
- **Mandatory Media Rule for Physical Subjects**: When presenting lifestyle checkout photography, tactile cards, or mobile devices, embed verified local `.webp` studio assets under `/media/` (`fetchPriority="high"` on LCP hero assets, locked `aspect-ratio` for `CLS === 0`, contrast-safe scrims, and descriptive `alt` text). Never use external stock placeholder URLs or bare `"Image here"` frames.

---

## 3. Precision Orbital SVG & Telemetry Craft Rules

Payflow's orbital routing arcs, wallet telemetry cards, and sparklines follow strict precision vector engineering:

1. **Curved Orbital Trajectories**: Draw single-weight (`1.5px`) dashed or solid cubic Bézier curves (`var(--pf-highlight)` / `var(--pf-border-strong)`) connecting liquidity hubs without cluttering the frame.
2. **Opaque Node Label Pills (Zero Collisions)**: Every hub or value label inside an SVG MUST sit inside a solid `<rect rx="4" fill="var(--card)" stroke="var(--border)" />` backdrop pill with verified padding so text NEVER collides with curved orbital paths or neighboring labels.
3. **Tabular Numerals & Specular Framing**: Use `font-family: var(--font-mono)` + `font-variant-numeric: tabular-nums` on every latency, FX rate, and balance figure; apply specular top-edge hairlines (`inset 0 1px 0 rgba(250,247,242,0.10)`) on dark cards.
4. **Accessible Data Tables**: Pair every `<Sparkline />` with `role="img"`, explicit `aria-label`, and an `sr-only` summary `<table>`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe prompts when producing studio photography for Payflow marketing campaigns (save locally as `.webp` under `public/media/`):

1. **Warm Cream Card Tap Hero (16:9)**:
   > Close-up editorial studio photograph of an anodized matte-black minimalist payment card with subtle warm burnt-orange edge chamfer hovering over a ceramic tap terminal on a warm putty-cream (#faf7f2) travertine counter, soft directional daylight, ultra-clean composition, zero text, zero logos.
2. **Circular Service Portrait — Peer-to-Peer Dining (1:1)**:
   > Overhead daylight lifestyle photograph of ceramic espresso cups and linen napkins on a warm cream stone cafe table, crisp editorial color grading in warm ivory, charcoal, and subtle terracotta orange accents, framed centrally for circular masking, zero trademarks.
3. **Obsidian Media Band — Mobile Checkout Vitrine (4:5)**:
   > High-contrast studio product photograph of a sleek matte-black bezel-less smartphone standing vertically on a pure charcoal obsidian plinth (#111111), subtle soft rim lighting, neutral monochrome screen surface, zero third-party logos or text.
4. **Global Merchant Countertop (16:9)**:
   > Modern independent ceramics boutique checkout counter in warm plaster and walnut timber, natural afternoon window shadows, minimalist black payment reader, airy editorial magazine atmosphere matching #faf7f2 cream and #111111 ink, zero logos.
5. **Circular Service Portrait — Travel Multi-Currency (1:1)**:
   > Editorial still life of a leather travel wallet, brushed aluminum boarding pass sleeve, and espresso saucer resting on warm sand limestone (#f2ede4), subtle warm amber sunlight edge, centered for circular portrait crop, zero text.
6. **Hardware & Packaging Detail (4:3)**:
   > Minimalist overhead flat-lay of heavy uncoated cream cotton card packaging (#faf7f2) embossed with a subtle blind geometric circle alongside a warm obsidian metallic card, soft studio shadow, zero brand names or text.

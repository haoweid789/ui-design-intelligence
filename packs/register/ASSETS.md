# Register — Point of Sale — Asset, Icon & Media Policy (v2.2.0)

Every visual asset inside a `uikit-register` interface follows strict editorial restraint, brand-safety hygiene, and high-craft geometry rules.

---

## 1. Exclusive `@phosphor-icons/react` Iconography

All interface icons MUST be imported from `@phosphor-icons/react`. Never mix disparate icon packs or hand-author generic UI icon SVGs.

| Domain Surface | Verified `@phosphor-icons/react` Exports | Weight & Size |
| :--- | :--- | :--- |
| **Navigation & Shell** | `Storefront`, `CashRegister`, `Receipt`, `DeviceTablet`, `GearSix`, `BookOpen`, `List`, `X` | `regular` / `bold`, `16–18px` |
| **Checkout & Payments** | `ContactlessPayment`, `CreditCard`, `Coins`, `Money`, `Calculator`, `Backspace`, `Plus`, `Minus`, `Trash` | `regular` / `bold`, `16–20px` |
| **Hardware & Connectivity** | `Printer`, `Barcode`, `QrCode`, `WifiHigh`, `ShieldCheck`, `Package`, `Tag` | `regular` / `fill`, `16–20px` |
| **Telemetry & Status** | `CheckCircle`, `Clock`, `Warning`, `XCircle`, `TrendUp`, `ChartLineUp`, `Sparkle` | `fill` / `bold`, `13–16px` |
| **Utilities & Command** | `MagnifyingGlass`, `Command`, `CaretDown`, `Copy`, `Sun`, `Moon`, `ArrowRight`, `ArrowUpRight`, `ArrowCounterClockwise` | `regular` / `bold`, `14–16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **NEVER** draw physical-world subjects — countertop POS terminals, card readers, buildings, retail storefronts, espresso machines, baked goods, people, garments, or vehicles — using primitive clipart `<svg>` polygons, stacked rectangles, or flat vector outlines.
- **Physical Subjects Require Verified Studio Media**: Whenever a storefront hero or hardware showcase displays physical photography or 3D hardware renders, serve verified local `.webp` studio assets from `public/media/`:
  - Apply `fetchPriority="high"` on the hero LCP image.
  - Lock an explicit `aspect-ratio` (`16 / 10` for editorial heroes, `1 / 1` for hardware catalog tiles, `4 / 3` for feature frames) so `CLS === 0`.
  - Apply a calibrated contrast scrim whenever white text overlays photography so text stays `>= 4.5:1 AA` across bright highlights.
  - Ensure zero baked-in text, third-party logos, or watermarks inside images.
- **NEVER** reference external stock placeholder URLs or empty box labels anywhere in templates, docs, or preview screens.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering Register's **Countertop POS Workbench Hero Card**, hourly sales sparklines, or deposit charts via inline `<svg>` or `<canvas>`:

1. **Zero Text Collisions**: Every chart callout or peak-hour annotation MUST render inside an opaque rounded backdrop pill (`rx="4"`, explicit fill matching `var(--card)` or `var(--foreground)` with `1px` border) positioned clear of grid lines and polyline strokes so labels NEVER collide with paths or adjacent figures.
2. **Tabular Readouts & Axes**: Format every currency coordinate and chart metric with `.toLocaleString("en-US")` and `font-variant-numeric: tabular-nums`.
3. **Specular Hairline Framing**: Give workbench hero cards crisp `1px solid var(--border)` boundaries (`inset 0 1px 0 rgba(255, 255, 255, 0.08)` top specular hairline in Dark mode) and real interactive state — never empty dotted rings or fake spinner loops.
4. **Offscreen Pause**: Pause any pulsing status beacon or animated canvas via `IntersectionObserver` (`data-offscreen="true"`) and render crisp static strokes under `prefers-reduced-motion: reduce`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these clean, brand-safe studio prompts when commissioning or generating `.webp` media for commercial Register storefronts:

1. **Editorial Coffee Counter Hero (`16:10`)**:
   > Minimalist sunlit specialty coffee counter in Portland, warm pale oak bar, matte ceramic cups and unbranded minimalist white dual-display countertop checkout stand, natural morning window daylight, shallow depth of field, clean architectural editorial photography, no text, no logos, balanced clean composition.
2. **Dual-Screen Countertop Hardware Plinth (`1:1`)**:
   > Studio industrial design product photograph of an unbranded matte-white and brushed-aluminum dual-screen point-of-sale counter terminal floating softly on a neutral #f5f5f5 studio seamless backdrop, crisp softbox key light, subtle contact shadow, pure minimalism, no branding, no screen text clutter.
3. **Cordless Handheld Receipt Terminal (`1:1`)**:
   > Clean commercial studio product shot of a sleek unbranded matte-white cordless handheld checkout terminal with subtle dark glass bezel and thermal paper slot, angled 30 degrees on a flat #f5f5f5 light neutral plinth, crisp diffused studio illumination, zero logos.
4. **Pocket Contactless Tap Reader (`1:1`)**:
   > Macro studio photograph of a minimal unbranded matte-white pocket contactless card reader beside a clean brushed matte-charcoal payment card on a pure #f5f5f5 studio surface, sharp architectural lighting, zero brand marks or embossed text.
5. **Bakery & Provisions Checkout Moment (`4:3`)**:
   > Overhead candid editorial photograph of artisan cardamom croissants on linen paper, a ceramic espresso cup, and a customer tapping a contactless card near a minimal unbranded counter reader on pale stone, crisp daylight, neutral #ffffff and #121212 tonal balance, no logos.
6. **Multi-Location Retail Boutique Counter (`16:9`)**:
   > Modern independent ceramics and botanical goods boutique interior, clean white plaster shelving, warm wood sales counter with an unbranded tablet stand and neat kraft shopping bags, natural gallery light, calm editorial restraint, no signage text or trademarks.

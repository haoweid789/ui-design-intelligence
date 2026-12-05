# ASSETS.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

Use verified exports from `@phosphor-icons/react` exclusively across navigation, drink customizers, store pickers, and loyalty badges:

- **Navigation & Storefront**: `Coffee`, `Storefront`, `MapPin`, `MagnifyingGlass`, `List`, `X`, `ArrowRight`, `ArrowUp`, `SlidersHorizontal`, `BookOpen`
- **Ordering & Customizer**: `ShoppingBag`, `Plus`, `Minus`, `Flame`, `Drop`, `Leaf`, `Clock`, `Receipt`, `Trash`
- **Loyalty & Ceremony**: `Star`, `Sparkle`, `Crown`, `Gift`, `Trophy`, `CheckCircle`, `WarningCircle`, `Sun`, `Moon`, `Copy`, `Check`

Stroke weight guidance: `weight="regular"` (`18px–20px`) for nav and menu actions, `weight="fill"` strictly for active loyalty Stars (`#cba258`), and `weight="bold"` (`13px–14px`) for small badges and carets.

---

## 2. STRICT Anti-Cartoon-SVG Mandate (Real-World Photography Only)

**NEVER** draw coffee cups, espresso machines, ceramic pitchers, latte art, croissants, pastries, cafés, or people using primitive `<svg>` polygons, circles, or outline clipart.

- Every physical beverage, roast bag, bakery item, and café interior MUST render verified local `.webp` studio photography stored under `/media/`.
- **Hero LCP Image Standard**: Embed `/images/hero-pour.webp` via `<img>` with `fetchPriority="high"`, explicit `width`/`height` or locked CSS `aspect-ratio: 4 / 3` (`CLS === 0`), `object-fit: cover`, descriptive `alt` text, and a calibrated bottom dark-espresso scrim (`rgba(18, 34, 29, 0.82)`) wherever caption badges overlay the photograph.
- **Zero Stock Placeholders**: Never embed external stock placeholder URLs or empty dashed image boxes anywhere in templates or previews.

---

## 3. Precision Technical SVG & Canvas Craft Rules

Vector `<svg>` and `<canvas>` elements in `coffeehouse` are strictly limited to calibrated UI data visualizations (loyalty progress rings and order-trend sparklines):
1. **Opaque Label Backdrops**: Every numeric annotation rendered inside an SVG MUST sit inside an opaque rounded backdrop pill (`rx="4"`) with generous coordinate margins so text never touches gridlines, paths, or neighboring labels.
2. **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")` formatting on all displayed figures.
3. **Specular Framing & Offscreen Pause**: Wrap telemetry charts in `1px` crisp warm borders (`--border`) and pause repeating animations offscreen via `IntersectionObserver` (`data-offscreen="true"`).

---

## 4. Palette-Locked Studio Photography Prompts (6 Templates)

Use these prompts when generating additional verified local `.webp` assets for `coffeehouse` storefronts (16:9 or 4:3, no text/logos):

1. **Flagship Hero Pour-Over**: *"Sunlit artisanal oak café counter at morning golden hour, hand-thrown matte cream stoneware pitcher with delicate natural steam beside a ceramic cappuccino cup with rosetta latte art on a deep forest-green glazed saucer, warm shallow depth of field, espresso machine softly blurred in background, natural window light, editorial hospitality photography, no text or logos."*
2. **Iced Botanical Cold Brew**: *"Tall crystal-clear glass of layered cold brew coffee with oat milk cascading in slow ribbons on a warm travertine stone surface, condensation droplets, muted sage botanical leaf shadow, soft daylight studio lighting, editorial beverage photography, no text."*
3. **Single-Origin Whole-Bean Bag**: *"Minimalist matte kraft-cream and deep forest-green `#1e3932` unbranded craft coffee pouch resting beside scattered medium-roast coffee beans and a brass scoop on warm oak wood, soft directional morning sun, studio product photography, no text or logos."*
4. **Ceremonial Matcha Latte**: *"Handcrafted stoneware bowl and clear glass iced matcha oat latte displaying rich botanical emerald `#00754a` foam over oat cream on warm oat-linen `#f7f5f0` tabletop, clean overhead 45-degree angle, soft natural light, editorial food photography."*
5. **Morning Bakery Pairing**: *"Flaky cardamom knot pastry and pistachio croissant on matte off-white ceramic plates next to a small espresso demitasse on warm walnut counter, crisp crumbs, gentle morning window lighting, editorial café photography, no logos."*
6. **Neighborhood Roastery Interior**: *"Warm inviting contemporary specialty coffeehouse interior with light oak tables, deep forest-green `#1e3932` ceramic tile counter, soft brass pendant lamps, indoor ficus greenery, quiet morning sunbeams, architectural hospitality photography, no signage text."*

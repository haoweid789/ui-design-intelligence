# ASSETS.md — Dealpulse — Community Deals (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

Import all icons exclusively from `@phosphor-icons/react` (verified named exports only).

| Domain Concept | Verified Phosphor Export | Recommended Size |
| :--- | :--- | :--- |
| Hot Vote / Trending Flame | `Flame` | `15px`–`18px` |
| Cold Vote / Downvote | `ThermometerCold` | `15px`–`18px` |
| Price Drop / Savings Tag | `Tag`, `TrendDown`, `Percent` | `16px` |
| Price Alerts & Notifications | `BellRinging`, `Clock`, `CheckCircle` | `16px` |
| Post Deal / Voucher Copy | `Plus`, `Copy`, `Ticket`, `ArrowSquareOut` | `15px`–`16px` |
| Navigation, Search & Filters | `MagnifyingGlass`, `Command`, `CaretDown`, `SlidersHorizontal`, `Funnel` | `16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

1. **NEVER draw physical retail items with clipart `<svg>` polygons**: Do not draw headphones, laptops, coffee machines, shopping bags, gift boxes, or price-tag mascots with primitive SVG outlines/polygons.
2. **External Stock Placeholders Forbidden**: Never embed external stock placeholder domains or bare placeholder rectangles.
3. **Photographic Media Rule**: Any product thumbnail photography MUST use verified local `.webp` studio assets (`fetchPriority="high"` for Hero LCP, locked `aspect-ratio`, `CLS === 0`, descriptive `alt`).

---

## 3. Precision Technical SVG & Canvas Craft Rules

Dealpulse's core visual graphics are **30-day price-history charts and temperature trend sparklines**:

1. **Opaque Callout Pills (ZERO Text Collisions)**: Every price callout (`$319 MSRP`, `$189 LOW`, `-41%`) on an SVG curve MUST sit inside an opaque rounded `<rect rx="4">` backdrop filled with `var(--card)` and stroked with `var(--border)` so numbers never collide with grid lines or plotted curves.
2. **Specular Workbench Framing**: Wrap Hero Workbench cards with `1px solid var(--border-strong)` and subtle top specular edge (`inset 0 1px 0 rgba(255,255,255,0.96)` Light / `inset 0 1px 0 rgba(255,255,255,0.12)` Dark).
3. **Tabular Telemetry Alignment**: All currency labels, discount percentages, and temperatures inside SVGs use `font-family: var(--font-mono)` and `font-variant-numeric: tabular-nums`.
4. **Offscreen Pause & Reduced Motion**: Pause repeating `.dp-hot-pulse` indicators offscreen (`[data-offscreen="true"]`) and disable animations under `prefers-reduced-motion: reduce`.

---

## 4. Palette-Locked Studio Image Prompt Templates (6 Prompts)

1. **Studio Audio Drop Card**: *"Minimalist studio product photograph of matte charcoal over-ear studio headphones resting on a crisp cool-white plinth, soft diffused daylight, clean shadow, no logos or text, 4:3 aspect ratio."*
2. **Espresso & Home Deal Card**: *"Clean industrial studio photograph of brushed stainless steel manual coffee grinder on pale slate surface, crisp studio key light, minimal composition, zero branding or text, 4:3 aspect ratio."*
3. **Mechanical Keyboard Drop**: *"Overhead studio photograph of compact matte-slate aluminum mechanical keyboard with subtle forest-green escape keycap on pure white seamless sweep, crisp soft lighting, no legends or logos, 16:9 aspect ratio."*
4. **Travel Carry-On Deal**: *"Minimalist studio photograph of anodized matte-silver hardshell carry-on case angled on light cool-grey stone plinth, clean editorial shadows, zero brand badges, 4:3 aspect ratio."*
5. **Optics & Monitor Drop**: *"Architectural studio render of ultra-thin matte black 27-inch creator display seen at a clean three-quarter angle over a cool light-grey desk, neutral ambient light, blank dark glass, no logos, 16:9 aspect ratio."*
6. **Verified Merchant Header**: *"Abstract tactile studio arrangement of matte white porcelain price blocks with one glossy emerald-green cylindrical weight on a cool mist grid plinth, diffused daylight, no text, 16:9 aspect ratio."*

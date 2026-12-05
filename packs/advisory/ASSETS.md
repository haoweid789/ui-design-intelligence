# Advisory — Consulting Hub — Asset, Media & Iconography Guidelines (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

- Use **`@phosphor-icons/react` exclusively** across all navigation, benchmark controls, drawers, and status indicators.
- Default stroke weight is `regular` (`16px–20px`) for navigation and prose pairings; use `bold` (`12px–14px`) for small directional carets and checkmarks; reserve `fill` sparingly for active bookmark pins and compact semantic badges.
- Verified core icon set: `ArrowRight`, `ArrowUpRight`, `BookOpen`, `BookmarkSimple`, `Briefcase`, `Buildings`, `ChartBar`, `ChartLineUp`, `Check`, `CheckCircle`, `ClipboardText`, `Clock`, `Command`, `Copy`, `CurrencyDollar`, `CurrencyEur`, `FileText`, `Funnel`, `GearSix`, `Globe`, `Handshake`, `Info`, `List`, `MagnifyingGlass`, `Moon`, `Newspaper`, `Scales`, `ShieldCheck`, `SlidersHorizontal`, `Sun`, `TrendDown`, `TrendUp`, `Warning`, `X`.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw real-world architectural or physical subjects with primitive clipart `<svg>` polygons, rectangles, or flat outlines.**
- Prohibited `<svg>` subjects: office towers, boardrooms, skylines, architectural facades, executive portraits, garments, hardware enclosures, vehicles, food, or cinema stills.
- Mandatory replacement: embed verified local `.webp` architectural studio photography in `public/media/` using semantic `<img>` elements with:
  1. `fetchPriority="high"` on the flagship Hero LCP image.
  2. Locked `aspect-ratio` (`16 / 9` or container-matched ratio) so `CLS === 0`.
  3. `object-fit: cover` and calibrated `var(--av-scrim)` charcoal gradient overlay ensuring `>= 7:1` AAA contrast for overlaid white display headlines.
  4. Descriptive, domain-accurate `alt` text (never empty on editorial photography).
- Verified flagship asset included in the host web app:
  - `/images/hero-boardroom.webp` — Minimalist architectural travertine boardroom with dark structural skylight beams and natural morning shafts of light.

---

## 3. Precision Technical SVG & Data Chart Rules

When rendering quantitative sparklines, margin charts, or benchmark axes in `<svg>`:
1. **Opaque Label Backdrops**: Any coordinate label or data callout placed near gridlines or polylines MUST sit inside an opaque rectangular (`rx="0"` for sharp Advisory geometry) backdrop matching `var(--surface)` or `var(--card)` with explicit horizontal and vertical separation so text NEVER collides with strokes or neighboring numbers.
2. **Tabular Numerals**: Always apply `font-family: var(--font-mono)` and `font-variant-numeric: tabular-nums` on every axis tick, margin percentage, and KPI figure.
3. **Hairline Structural Framing**: Frame charts with `1px solid var(--border)` rules and a `2px` teal lead border — zero blurred drop shadows.
4. **Screen-Reader Parity**: Pair every SVG visualization with a descriptive `aria-label` and an `sr-only` HTML summary table.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe prompts when generating additional `.webp` architectural or editorial photography for Advisory screens (always zero embedded text, zero logos, neutral limestone/charcoal/teal grading):

1. **Flagship Hero Boardroom (`16:9`)**:
   > Architectural photograph of a serene modernist executive boardroom clad in honed warm travertine limestone and matte charcoal steel ceiling beams, dramatic morning skylight shadows across a monolithic stone table, minimalist black leather armchairs, crisp wide-angle perspective, zero text or logos, editorial architectural photography.
2. **Energy Transition Practice Lead (`16:9`)**:
   > Minimalist architectural aerial photograph of sleek matte-slate offshore wind turbine foundations rising from calm deep-teal coastal waters under soft overcast morning light, high tonal restraint, crisp horizon line, zero text or logos.
3. **Banking & Capital Markets Atrium (`16:9`)**:
   > Symmetrical interior photograph of an institutional financial headquarters atrium featuring pale limestone piers, brushed dark bronze mullions, subtle glass reflections, and quiet geometric daylight shadows, zero people, zero signage or logos.
4. **Global Logistics Corridor (`16:9`)**:
   > High-altitude editorial photograph of an automated deep-water intermodal port terminal at dawn, geometric charcoal gantry cranes aligned along clean concrete quays beside muted steel-teal water, sharp architectural grid composition, zero logos.
5. **Healthcare Research Pavilion (`16:9`)**:
   > Daylight architectural photograph of a contemporary life-sciences courtyard pavilion crafted from travertine concrete, floor-to-ceiling clear glass, and dark charcoal louvers overlooking calm reflecting water, austere clinical elegance, zero signage.
6. **Partner Portrait Studio Background (`4:3`)**:
   > Minimalist architectural backdrop of soft warm-stone plaster wall meeting a matte charcoal structural pilaster under diffused north-facing studio daylight, subtle natural limestone grain, balanced neutral exposure for executive editorial portraits, zero text.

---

## 5. Forbidden Media Patterns

- Never reference external stock placeholder URLs or unverified third-party image CDNs.
- Never render bare empty media rectangles or broken `<img>` placeholders.
- Never list binary `.webp`, `.png`, or `.ico` files inside `meta.json` `files` (keep `meta.json` `files` strictly UTF-8 text).

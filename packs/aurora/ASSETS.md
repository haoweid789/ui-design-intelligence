# Aurora — Electric Mobility — Assets, Media & Iconography (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

All showroom controls, battery configurators, and regional hub locators MUST use verified exports from `@phosphor-icons/react`:

| Role | Verified Export | Default Weight / Size |
| :--- | :--- | :--- |
| Electric Propulsion / Fast Charge | `Lightning`, `BatteryCharging` | `fill` / `16px` |
| Performance / Speed | `Gauge`, `Compass` | `regular` / `16px` |
| Hub Locations / Deliveries | `MapPin`, `Globe`, `CalendarBlank` | `regular` / `16px` |
| Search & Navigation | `MagnifyingGlass`, `ArrowRight`, `ArrowUpRight`, `CaretDown`, `X` | `bold` / `14px` |
| Configurator & Actions | `SlidersHorizontal`, `Check`, `CheckCircle`, `Copy`, `Sun`, `Moon` | `bold` / `14px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw automobiles, wheel rims, interiors, buildings, or charging stations using primitive clipart `<svg>` polygons.** Physical automotive subjects MUST embed verified local `.webp` studio renders or automotive photography (`fetchPriority="high"` on Hero LCP, `object-fit: cover`, locked `16:9` aspect ratio so `CLS === 0`, contrast-safe dark scrims, zero watermarks).

- **Verified Local Hero Asset**: `/images/hero-ev.webp` — matte dark electric fastback profile positioned beneath a luminous cyan-to-amber studio aurora light ribbon against pure obsidian cyclorama.

---

## 3. Precision Technical SVG Telemetry Rules

When rendering 800V DC charging curves or range comparison charts:
1. Enforce `0px` sharp container frames with `1px solid var(--border)` and subtle top specular edge.
2. Enclose every SVG callout inside an opaque `0px` dark backdrop box (`fill="#141620"`, `stroke="rgba(56,189,248,0.4)"`) with clear coordinate separation so labels never collide with curves or axes.
3. Enforce `font-variant-numeric: tabular-nums` across all kW, km, mi, and price telemetry.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

1. **Flagship Side Profile Under Aurora Ribbon (16:9)**:
   `Minimalist automotive studio photography of a sleek matte obsidian electric fastback sedan in pure side silhouette on a dark charcoal floor #0a0b10 beneath a single curved overhead light tube shifting from cool cyan #38bdf8 to warm amber #f59e0b, radical subtraction composition, zero logos, zero text.`
2. **800V Fast-Charge Port Macro (4:3)**:
   `Architectural macro photography of a flush matte dark aluminum electric vehicle charge port illuminating a thin ice-cyan #38bdf8 status light strip in a dim studio, crisp engineering precision, zero branding.`
3. **Minimalist Cabin Cockpit View (16:9)**:
   `Ultra-clean minimalist electric vehicle interior studio photograph, matte slate wool upholstery, dark anodized trim, panoramic glass roof reflecting soft amber twilight glow, zero distracting screens or text.`
4. **21-Inch Aero Turbine Wheel Detail (4:3)**:
   `Studio close-up of a dark satin forged aero wheel assembly with concealed flush spokes against matte obsidian studio floor, subtle cyan rim highlight, ultra-sharp depth of field, zero emblems.`
5. **Nordic Architectural Fast-Charge Canopy (16:9)**:
   `Dusk architectural photograph of a minimalist brutalist concrete and dark steel electric charging canopy glowing with warm amber #f59e0b linear soffit light along a misty mountain highway, zero corporate signage.`
6. **Daylight Showroom White Cyclorama Profile (16:9)**:
   `Clean daylight studio photography of a glacier-white aerodynamic electric sedan on a seamless bright alabaster #fafafa floor, razor-sharp studio shadows, quiet negative space, zero badges.`

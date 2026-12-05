# Touring — German Motorsport — Assets, Media & Iconography (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

All motorsport controls, chassis configurators, and circuit lap sheets MUST use verified exports from `@phosphor-icons/react`:

| Role | Verified Export | Default Weight / Size |
| :--- | :--- | :--- |
| Tachometer / Powertrain | `Gauge`, `Lightning` | `bold` / `16px` |
| Track Days / Circuit Lap | `FlagCheckered`, `Timer` | `fill` / `16px` |
| Chassis Hardware / Atelier | `Wrench`, `SlidersHorizontal` | `regular` / `16px` |
| Search & Navigation | `MagnifyingGlass`, `ArrowRight`, `ArrowUpRight`, `CaretDown`, `X` | `bold` / `14px` |
| Status & Controls | `Check`, `CheckCircle`, `WarningCircle`, `Copy`, `Sun`, `Moon` | `bold` / `14px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw sports cars, wheels, brake calipers, interiors, or tracks using primitive clipart `<svg>` polygons.** Physical automotive subjects MUST embed verified local `.webp` studio renders or motorsport photography (`fetchPriority="high"` on Hero LCP, `object-fit: cover`, locked `16:9` aspect ratio so `CLS === 0`, contrast-safe dark scrims, zero watermarks).

- **Verified Local Hero Asset**: `/images/hero-motorsport.webp` — satin dark-graphite widebody GT coupe with forged multi-spoke wheels, cobalt brake calipers, and carbon-fiber aero splitter on a dark studio plinth.

---

## 3. Precision Tachometer & Telemetry SVG Rules

When rendering the semicircular RPM tachometer or lap delta sparklines:
1. Frame the module inside a `2px` (`0.125rem`) machined border (`1px solid var(--border)`) with top specular lighting (`inset 0 1px 0 rgba(255,255,255,0.12)`).
2. Enclose every digital RPM/mode badge inside an opaque `2px` dark backdrop (`fill="#101319"`, `stroke="rgba(56,189,248,0.35)"`) so text NEVER overlaps dial ticks or arcs.
3. Enforce `font-variant-numeric: tabular-nums` on RPM, HP, Nm, kg, and lap-time figures.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

1. **Satin-Graphite Widebody Coupe Front Three-Quarter (16:9)**:
   `Dark studio automotive photography of a matte satin-graphite track-engineered widebody coupe with forged matte black multi-spoke wheels, cobalt blue #1c69d4 brake calipers, carbon-fiber front splitter, and razor-sharp white LED blades on a wet dark concrete studio floor #0c0e12, crisp rim lighting, zero badges, zero logos.`
2. **Carbon-Ceramic Rotor & Cobalt Caliper Macro (4:3)**:
   `Macro motorsport studio photography of a cross-drilled carbon-ceramic brake disc with a machined cobalt blue #1c69d4 six-piston monoblock caliper behind forged dark spokes, dramatic graphite key lighting, zero logos.`
3. **Alcantara & Exposed Carbon Cockpit (16:9)**:
   `Editorial interior photography of a motorsport cockpit with matte dry-weave carbon-fiber center console, dark charcoal suede bucket seats, and a single subtle crimson #e11d48 twelve-o-clock steering wheel marker, low-key studio lighting, zero emblems.`
4. **Active Carbon Rear Wing Aerodynamics (16:9)**:
   `Architectural rear three-quarter close-up of a swan-neck exposed carbon-fiber motorsport rear wing illuminated against dark graphite studio haze #0c0e12, crisp specular weave highlights, zero text.`
5. **Pit-Lane Wet Asphalt Dusk (16:9)**:
   `Moody European endurance circuit pit lane at twilight, dark damp asphalt reflecting cool cobalt #1c69d4 and crimson #e11d48 overhead bay lights, geometric concrete architecture, zero sponsor banners.`
6. **Daylight Wind-Tunnel Inspection Bay (16:9)**:
   `Bright industrial German wind-tunnel bay #f4f5f7 with crisp overhead linear diffuser panels and brushed aluminum floor grates ready for aerodynamic calibration, razor-sharp architectural symmetry, zero trademarks.`

# Kinetic — Motion Web Studio — Assets, Media & Iconography (v2.2.0)

## 1. Exclusive Icon Library (`@phosphor-icons/react`)

All studio toolbars, breakpoint selectors, keyframe rails, and deployment logs MUST use verified exports from `@phosphor-icons/react`:

| Role | Verified Export | Default Weight / Size |
| :--- | :--- | :--- |
| Play / Pause Motion | `Play`, `Pause` | `fill` / `14px` |
| Responsive Breakpoints | `Desktop`, `DeviceTablet`, `DeviceMobile` | `regular` / `15px` |
| Inspector & Guides | `SlidersHorizontal`, `GridFour`, `CornersOut` | `regular` / `15px` |
| Publishing & Git | `RocketLaunch`, `GitBranch`, `ClockCounterClockwise` | `bold` / `15px` |
| Search & Navigation | `MagnifyingGlass`, `ArrowRight`, `ArrowUpRight`, `CaretDown`, `X` | `bold` / `14px` |
| Status & Feedback | `CheckCircle`, `WarningCircle`, `Check`, `Copy`, `Sparkle` | `fill` / `15px` |
| Theme Toggle | `Sun`, `Moon` | `regular` / `15px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw real-world objects (hardware enclosures, monitors, buildings, furniture, garments, vehicles, food, people, or photographic scenes) using primitive clipart `<svg>` polygons.** Physical product visuals embedded inside Kinetic studio showcase tiles MUST use verified local `.webp` photography or 3D renders (`fetchPriority="high"` on LCP, locked `aspect-ratio`, `CLS === 0`, contrast-safe scrims).

---

## 3. Precision Technical SVG & Canvas Craft Rules

When rendering spring physics curves, keyframe timelines, or responsive coordinate grids inside Kinetic's Hero Workbench or Canvas Inspector:
1. **Specular Framing**: Enclose hero telemetry cards inside `1px solid var(--border)` with subtle specular top lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.14)` in Dark mode).
2. **Opaque Coordinate Pill Backdrops**: Every SVG node label (`Peak 1.06`, `Settle 280ms`, `60 fps`) MUST sit inside an opaque rounded pill (`rx="6"`, fill matching `#141926`, `stroke="rgba(255,255,255,0.16)"`) with ample spacing so text NEVER collides with curve paths, axes, or adjacent pills.
3. **Tabular Numerals**: Always apply `font-variant-numeric: tabular-nums` on timing axes, pixel widths, stiffness values, and frame rates.
4. **Zero Empty Hero Halves**: Never leave the hero visual area as faint dotted circles or mock spinners; render interactive live controls and real responding spring telemetry.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

1. **Dark Studio Glass Motion Plinth (16:10)**:
   `Architectural dark studio 3D render of sleek matte obsidian geometric slabs intersected by a razor-thin luminous electric blue #0066ff and ice cyan #38bdf8 optical light beam on #08090c seamless cyclorama, subtle specular rim reflections, museum studio lighting, zero text, zero logos.`
2. **Spatial Interface Showcase Backdrop (4:3)**:
   `Minimalist dark graphite studio backdrop #12151e with subtle diffused cobalt blue refraction glow along the upper horizon, ultra-clean matte anodized aluminum texture, crisp negative space for foreground UI overlays, zero text.`
3. **Optical Prism Spring Light Trail (16:9)**:
   `Long-exposure abstract studio photography of a single crisp electric-blue #0066ff and cyan #38bdf8 light ribbon tracing a smooth damped harmonic wave against pure void black #08090c, sharp optical focus, zero text.`
4. **Anodized Dark Hardware Macro (4:3)**:
   `Macro studio photography of CNC-milled matte black anodized aluminum dial edge catching a thin cyan specular highlight, shallow depth of field, precision industrial craft, zero logos.`
5. **Daylight Studio Architecture Panel (4:3)**:
   `Bright minimalist studio interior surface of matte cool alabaster #f7f8fa stone tiles with a subtle recessed cobalt blue light channel, crisp architectural shadows, zero text.`
6. **Kinetic Exhibition Monolith (4:5)**:
   `Sculptural frosted smoked-glass monolith floating over a dark charcoal #12151e pedestal illuminated from beneath by subtle electric-blue edge lighting #0066ff, ultra-sharp editorial lighting, zero watermarks.`

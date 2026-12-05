# ASSETS.md — Apex — Aerospace & Mobility (v2.2.0)

## 1. Iconography Policy (`@phosphor-icons/react`)

**Apex — Aerospace & Mobility** uses `@phosphor-icons/react` exclusively across all navigation bars, telemetry headers, configurators, command palettes, and status indicators.

### Styling Contract
- **Weight**: `regular` (default `1.5px` optical stroke) for UI navigation, form actions, and telemetry labels; `bold` only inside `12px–14px` dense status badges where extra stroke contrast is needed.
- **Sizes**:
  - `14px` (`h-3.5 w-3.5`): Inline badges, keyboard shortcut cues, table sort controls.
  - `16px` (`h-4 w-4`): Ghost CTA directional arrows, toolbar toggles, search inputs, rail navigation items.
  - `20px` (`h-5 w-5`): Empty-state glyphs, alert headers, mobile menu triggers.
- **Color Binding**: Inherit foreground (`currentColor`) or bind strictly to semantic tokens (`text-[var(--muted-foreground)]`, `text-[var(--ax-crimson-text)]`, `text-[var(--ax-cyan)]`, `text-[var(--success)]`). Never hardcode hex strokes.
- **Accessibility**: Decorative icons paired with visible text MUST carry `aria-hidden="true"`. Icon-only buttons MUST carry an explicit `aria-label`.

### Verified Standard Phosphor Exports for Apex
`RocketLaunch`, `Gauge`, `Compass`, `Pulse`, `ChartBar`, `SlidersHorizontal`, `Command`, `MagnifyingGlass`, `ArrowRight`, `Check`, `CheckCircle`, `Warning`, `Play`, `Pause`, `X`, `Plus`, `Minus`, `Copy`, `Moon`, `Sun`, `ShieldCheck`, `TerminalWindow`, `Globe`, `Calendar`, `MapPin`, `LockSimple`, `Funnel`, `ArrowsClockwise`, `CaretDown`, `Lightning`, `Code`, `BookOpen`, `TrendUp`, `TrendDown`.

---

## 2. Procedural SVG & Canvas Engineering Rules

When live photographic assets are unavailable or when displaying live flight telemetry, render deterministic procedural SVG/Canvas graphics styled through CSS variables:

1. **Zero Hardcoded Hex in SVG/Canvas**:
   - In inline `<svg>`, bind `stroke` and `fill` to `var(--chart-1)`, `var(--chart-2)`, `var(--foreground)`, `var(--border)`, and `var(--surface)`.
   - In `<canvas>`, read computed custom properties via `getComputedStyle(el).getPropertyValue(...)` on mount and theme change so Dark and Daylight Hangar themes re-tint automatically.
2. **Sharp Reticle Grammar**:
   - Use crisp `1px` orthogonal crosshair lines (`strokeWidth="1"`), `0px` rectangular waypoint markers, and `JetBrains Mono` coordinate callouts (`tabular-nums`).
   - Avoid blurred neon outer glows or soft radial haze overlays.
3. **OAuth / Hardware Key Marks**:
   - Render passkey or SSO identity marks with crisp multi-path geometric `<svg>` icons (`16px × 16px`), never raw emoji or single text letters.
4. **Zero Placeholder Media**:
   - Never link external stock placeholder generators, broken URLs, or empty grey media boxes. Every `<img>` MUST specify explicit `width`/`height` (or aspect-ratio lock) and descriptive `alt` text.

---

## 3. Six Palette-Locked Image-Generation Prompt Templates

Use these brand-safe prompts when generating local `.webp` assets (`/media/apex-*.webp` or `/generated/apex-*.webp`) for production aerospace or electric mobility showcases. All prompts lock to the cinema-black `#050507`, graphite `#101116`, stark white `#f7f8fa`, and sparse motorsport crimson `#e11d2e` color system with zero third-party logos.

### Prompt 1 — Launch Vehicle Night Pad Hero (`apex-hero-launch.webp`)
> Wide 16:9 cinema photograph of a sleek reusable orbital launch vehicle standing vertically on a coastal concrete launch pad at astronomical twilight, matte carbon-graphite and brushed titanium hull, crisp white cryogenic vapor venting from the umbilical tower, cinema-black sky `#050507` occupying the left two-thirds for clean white overlay typography, single subtle red aviation warning beacon `#e11d2e` at the tower peak, architectural symmetry, ultra-clean editorial lighting, zero text, zero logos, zero lens flare clutter.

### Prompt 2 — Electric Flagship Studio Profile (`apex-mobility-profile.webp`)
> Ultra-sharp 16:9 side three-quarter studio photograph of an original aerodynamic electric grand tourer parked on dark matte basalt concrete inside a minimalist black `#050507` cyclorama studio, sculpted satin obsidian-silver bodywork with razor creases, precision white LED blade daytime running light, subtle crimson brake caliper glint `#e11d2e` behind forged matte-black turbine wheels, overhead softbox strip light sculpting the roofline, zero brand emblems, zero license plate text.

### Prompt 3 — Cockpit & Telemetry Steering Interface (`apex-cockpit-console.webp`)
> Close-up architectural interior photograph of a next-generation performance vehicle cockpit at night, matte dry-weave carbon fiber dashboard `#101116`, anodized aluminum toggle switches, crisp flat zero-bezel digital instrument cluster showing sharp white and sparse red `#e11d2e` geometric speed ticks on pure black `#050507`, Alcantara steering yoke, moody directional rim lighting, photorealistic industrial design photography, no recognizable trademarks or readable third-party text.

### Prompt 4 — Wind-Tunnel Aerodynamic Flow Study (`apex-aero-tunnel.webp`)
> Technical photography of a matte-graphite composite aerospace lifting body suspended inside a dark `#050507` wind tunnel test chamber, fine crisp white laminar smoke streamlines flowing cleanly across the upper airfoil and wingtips, calibrated overhead laser grid lines in faint ice-cyan `#38bdf8` and crimson `#e11d2e` pressure stagnation point, ultra-crisp engineering documentation aesthetic, sharp focus, zero logos.

### Prompt 5 — Cryogenic Thruster Static-Fire Chamber (`apex-propulsion-test.webp`)
> High-shutter-speed wide photograph of an original liquid-propellant rocket engine nozzle mounted horizontally in a dark concrete test stand `#050507`, crisp shock-diamond exhaust Mach plume glowing pure white-hot transitioning to cool cyan-blue `#38bdf8`, illuminated metallic piping and pressure manifolds in graphite `#101116`, austere high-contrast documentary cinematography, zero branding, zero watermarks.

### Prompt 6 — Daylight Hangar Engineering Bay (`apex-hangar-daylight.webp`)
> Clean architectural photograph of a bright daylight aerospace assembly hangar `#f7f8fa`, white epoxy floor reflecting overhead skylights, matte-carbon satellite fairing shell resting on precision steel gantry stands `#090a0d`, crisp crimson `#c81626` safety floor boundary tape and tooling accents, uncluttered Swiss industrial composition, balanced natural daylight matching Apex Light Mode, zero logos or readable signage.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

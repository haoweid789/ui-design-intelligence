# Telecom — Global Carrier · Assets, Iconography & Precision SVG Standard (v2.2.0)

---

## 1. Verified `@phosphor-icons/react` Icon Library

All icons across `templates/` and standalone previews MUST import exclusively from `@phosphor-icons/react`. Never mix icon libraries or load unverified icon fonts.

| Semantic Role | Verified Export | Default Weight | Size |
| :--- | :--- | :---: | :---: |
| Carrier Brand / Cell Infrastructure | `CellTower`, `Broadcast`, `CellSignalFull` | `bold` | `16–20px` |
| 5G Mobile & eSIM Plans | `SimCard`, `WifiHigh`, `Lightning` | `regular` / `bold` | `16–18px` |
| Global Roaming & Regions | `GlobeHemisphereWest`, `Globe`, `MapPin` | `regular` | `15–18px` |
| Telemetry & Latency Metrics | `Gauge`, `Pulse`, `Clock`, `ArrowsClockwise` | `bold` | `14–16px` |
| SLA Operational Status | `CheckCircle`, `Warning`, `XCircle`, `ShieldCheck` | `fill` / `bold` | `13–16px` |
| Navigation & Controls | `ArrowRight`, `ArrowUpRight`, `CaretDown`, `List`, `X`, `Plus`, `Minus` | `bold` | `13–16px` |
| Search, Palette & Settings | `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `GearSix`, `Sun`, `Moon` | `regular` / `bold` | `14–16px` |
| Docs & Provisioning Code | `BookOpen`, `Code`, `TerminalWindow`, `Copy`, `Check` | `regular` / `bold` | `14–16px` |

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **NEVER draw physical-world subjects using primitive `<svg>` clipart**: Do NOT draw cell towers, smartphones, routers, buildings, vehicles, portraits, or cityscapes with flat `<polygon>` / `<rect>` outlines.
- **NEVER use external stock placeholder URLs or bare `"Image here"` blocks**: Every photographic surface MUST load a verified bespoke local `.webp` asset (`fetchPriority="high"` on hero LCP, locked `aspect-ratio`, `CLS === 0`, contrast-safe scrims) or a high-craft precision telemetry instrument.

---

## 3. Precision Technical SVG & Canvas Craft Rules

When building carrier telemetry instruments (such as the Landing **5G Throughput & Latency Hero Card** or **Sparkline**):

1. **Specular Instrument Framing**: Mount technical SVGs inside `#121216` charcoal frames with `1px solid #2e2e38` outer borders and `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14)`.
2. **Labeled Coordinate Grid**: Always include explicit axis labels (`0`, `2.0`, `4.0 Gbps`; `00:00`–`24:00 UTC`) in `JetBrains Mono` (`tabular-nums`) with faint hairline grid lines (`rgba(255, 255, 255, 0.10)`).
3. **Zero Text-on-Line & Text-on-Text Collisions**: Every dynamic callout badge inside an SVG MUST sit inside an opaque `0px` `<rect>` backdrop (`fill="#121216"` or `"#1b1b21"`, `stroke="#3a3a46"`) positioned cleanly above or away from data curves so no glyph ever intersects a polyline, axis tick, or adjacent label.
4. **Sharp Line Geometry**: Use `strokeLinejoin="miter"`, `strokeLinecap="butt"`, and `0px` square endpoint markers (`<rect width="6" height="6" />`) matching the system's sharp geometry.
5. **Accessible Companion Data**: Provide `role="img"` + descriptive `aria-label` on telemetry SVGs, and pair `<Sparkline />` with an `sr-only` tabular summary.

---

## 4. Six Palette-Locked Studio Media Prompt Templates

When a production deployment replaces or augments telemetry chapters with bespoke photography, generate verified local `/media/*.webp` assets locked to the Telecom palette (`#d9001b` signal red, `#121216` charcoal, `#ffffff` clean studio light, zero third-party logos):

1. **Hero Editorial Portrait (16:9)**:
   > Tight editorial architectural portrait of a network engineer inspecting a matte-black mobile handheld in a modern glass metro atrium, dramatic natural side lighting, crisp `#121216` charcoal shadows, single subtle `#d9001b` red architectural reflector strip in out-of-focus background, clean negative space on left for uppercase display typography, Leica 50mm documentary photography, no text, no logos.
2. **Fiber Core Datacenter Corridor (16:9)**:
   > Symmetrical one-point perspective inside a spotless high-security optical fiber core room, matte dark `#121216` server cabinets, disciplined bundles of signal-red `#d9001b` and cool silver `#f4f4f6` fiber patch cables, sharp architectural ceiling light strips, ultra-clean commercial photography, zero brand marks.
3. **Urban 5G Skyline Dusk (16:9)**:
   > High-contrast minimalist architectural photograph of a modern glass financial district at blue hour, deep `#121216` charcoal facades, crisp `#ffffff` geometric window grids, single thin signal-red `#d9001b` aviation beacon accent on the central roof mast, sharp rectilinear framing, no text.
4. **Enterprise Fiber Router Hardware Still Life (4:3)**:
   > Minimalist industrial product photography of an unbranded matte-anodized `#121216` rectangular 5G enterprise edge gateway resting on a flat `#f4f4f6` concrete plinth, single razor-thin `#d9001b` LED status slit, crisp directional studio softbox lighting, zero drop clutter, no logos.
5. **Global Roaming Transit Scene (4:3)**:
   > Clean editorial photograph of a business traveler seated in an architectural airport lounge overlooking a runway at dawn, muted neutral `#f4f4f6` stone and `#121216` steel beams, minimal dark laptop and matte phone on table, subtle red luggage tag accent, crisp high-contrast documentary tone, no brand identifiers.
6. **Subsea Optical Trunk Infrastructure (16:9)**:
   > Macro studio photograph of a cross-sectioned armored submarine fiber-optic trunk cable on a pure `#ffffff` cyclorama, concentric matte-charcoal `#121216` steel shielding rings surrounding luminous signal-red `#d9001b` optical buffer tubes, razor-sharp technical lighting, zero labels or watermarks.

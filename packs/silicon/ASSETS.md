# ASSETS.md — Silicon Studio Media, Iconography & Technical SVG Protocol (v2.2.0)

## Mandatory Media Enforcement Matrix

| Asset Slot | Required Implementation (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **GPU Hardware / Server Rack / Compute Blade** | Verified bespoke local `.webp` studio render in `public/media/silicon-*.webp` (`fetchPriority="high"` on hero, locked `aspect-ratio`, `CLS === 0`) | Primitive clipart `<svg>` polygons, CSS gradient boxes pretending to be hardware, or external stock placeholder URLs |
| **UI Icons (`12px`–`24px`)** | `@phosphor-icons/react` (`weight="regular"` or `weight="bold"` on badges) colored strictly with semantic `var(--...)` tokens | Mixed icon libraries, raw ASCII arrows (`->`), or monochrome emojis |
| **Benchmark Charts & Telemetry Curves** | Semantic `TflopsBenchmarkStage`, `Sparkline`, or precision inline SVG / `<canvas>` with tabular numerals and opaque label pills | Static rasterized chart screenshots or overlapping SVG labels |
| **Brand & Platform Marks** | Crisp geometric multi-path `<svg>` monogram bound to `currentColor` | Single plain-text letters or borrowed third-party logos |

---

## 1. Anti-Cartoon-SVG Mandate (Non-Negotiable)

Never draw physical real-world subjects—GPU shrouds, vapor chambers, fin stacks, PCIe brackets, server racks, liquid-cooling manifolds, workstations, buildings, garments, vehicles, food, or people—using primitive `<svg>` polygons or flat clipart line art. Physical hardware visuals MUST render verified local `.webp` studio photography or 3D renders with calibrated directional scrims ensuring WCAG AA/AAA text contrast over the frame.

---

## 2. Precision Technical SVG & Canvas Craft Rules

When authoring telemetry sparklines, interconnect topology graphs, or thermal curves in inline `<svg>` or `<canvas>`:

1. **Specular Framing**: Mount charts inside `.si-rack-panel` cards with `1px solid var(--border)` and `box-shadow: var(--si-specular-edge)` plus dashed coordinate grid hairlines (`var(--chart-grid)`).
2. **Zero Text Collisions**: Every SVG axis tick or node label MUST sit inside an opaque rectangular backdrop (`rx="2"`) with explicit coordinate clearance so glyphs never overlap connector lines or neighboring labels.
3. **Tabular Numerals**: Apply `font-variant-numeric: tabular-nums` and `JetBrains Mono` to all TFLOPS, Watt, GB/s, and latency labels.
4. **Offscreen Pause**: Pause animated `<canvas>` or CSS edge beams via `IntersectionObserver` (`data-offscreen="true"`) and `visibilitychange`.

---

## 3. `@phosphor-icons/react` Icon Discipline

- Import exclusively from `@phosphor-icons/react` (verified by `lint.json`).
- Recommended hardware icon set: `Cpu`, `Lightning`, `ChartBar`, `Gauge`, `TerminalWindow`, `HardDrives`, `SlidersHorizontal`, `Command`, `MagnifyingGlass`, `CheckCircle`, `Warning`, `Clock`, `Copy`, `Check`, `CaretDown`, `CaretUp`, `ArrowRight`, `ArrowUp`, `ArrowUpRight`, `Sun`, `Moon`, `X`, `List`, `BookOpen`, `Stack`.
- Always mark decorative icons adjacent to visible labels with `aria-hidden="true"`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Prepend this shared anchor to every generated hardware asset to maintain Silicon's carbon-and-lime studio identity:

> **Shared Style Anchor**: `Ultra-crisp industrial hardware studio product photography on a deep matte carbon black (#0a0c0a) stage. Machined anodized dark charcoal aluminum and carbon-fiber geometry with razor-sharp chamfered edges and subtle luminous kinetic lime (#76b900) edge light channels. Zero text, zero watermarks, zero third-party logos, zero purple or cyan neon slop, crisp specular rim lighting, studio reflection on matte dark acrylic plinth.`

### Template 1 — Flagship GPU Hero Plinth (`16:9` → `public/images/hero-gpu.webp`)
```text
Three-quarter studio hero shot of an enterprise datacenter GPU accelerator card floating over a dark reflective matte obsidian plinth (#0a0c0a). Black anodized aluminum fin arrays, precision beveled carbon shroud, razor-thin #76b900 lime light channels tracing the upper and lower chamfers, clean PCIe bracket on left, dual power header on top right, dramatic studio rim light, zero logos or text.
```

### Template 2 — 8-Way Compute Rack Blade (`16:9` → `public/media/silicon-rack-blade.webp`)
```text
Precision front-three-quarter studio render of an 8-way liquid-cooled AI compute server blade in anodized matte dark graphite (#141814) with brushed dark titanium handles, copper-black quick-disconnect manifold couplers, and subtle #76b900 lime status LED micro-bars along the right bezel. Stark #0a0c0a studio backdrop, zero text or brand marks.
```

### Template 3 — Interconnect Switch Fabric (`4:3` → `public/media/silicon-fabric-switch.webp`)
```text
Macro architectural studio photograph of high-density dark optical transceiver cages and brushed black aluminum heat-sink fins arranged in strict geometric alignment, subtle #76b900 lime laser accent reflections inside the beveled edges, shallow depth of field, matte #0a0c0a shadow background, zero labels.
```

### Template 4 — Bare Silicon Compute Die Macro (`1:1` → `public/media/silicon-die-macro.webp`)
```text
Overhead macro studio render of a dual-reticle dark silicon compute die package surrounded by eight stacked HBM3e memory cubes on a dark matte charcoal substrate (#141814). Ultra-fine gold and pale lime (#a3e635) metallic trace reflections catching directional rim light, surgical symmetry, zero text overlays.
```

### Template 5 — Datacenter Cooling Aisle (`16:9` → `public/media/silicon-datacenter-aisle.webp`)
```text
Symmetrical one-point perspective architectural photograph of a modern dark-chassis AI supercomputer corridor with matte carbon server cabinets (#0a0c0a), fine perforated steel doors, and restrained recessed #76b900 lime vertical status light strips along rack bays. Crisp industrial lighting, zero signage or logos.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/media/silicon-og-card.webp`)
```text
Minimalist dark carbon (#0a0c0a) technical presentation banner featuring the corner silhouette of a machined black anodized GPU fin stack on the right third catching a sharp #76b900 kinetic lime edge highlight, paired with subtle 1px engineering grid hairlines on the left half. Zero baked-in text, razor-sharp 2px technical aesthetic.
```

---

## 5. Core Web Vitals & Delivery Targets

- **Hero LCP**: `fetchPriority="high"`, `decoding="sync"`, locked `aspect-ratio: 16 / 9` (or fixed min-height container) ensuring `CLS === 0`.
- **Below-the-Fold Media**: `loading="lazy"`, `decoding="async"`, explicit dimensions, compressed `< 180 KB` in `.webp`.
- **Alt Text**: Concise technical descriptions of the physical hardware; `alt=""` + `aria-hidden="true"` for purely atmospheric textures.

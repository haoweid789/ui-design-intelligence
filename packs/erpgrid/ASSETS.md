# Erpgrid — Enterprise Suite — Asset, Media & Iconography Guidelines (v2.2.0)

## 1. Iconography Standard (`@phosphor-icons/react`)

- Use **`@phosphor-icons/react` exclusively** across all application chrome, tables, hierarchy trees, and audit drawers.
- Default stroke weight is `regular` (`15px–18px`) for toolbar buttons and navigation; use `bold` (`12px–14px`) for small directional carets and checkmarks; reserve `fill` strictly for compact status badges (`CheckCircle`, `Warning`, `XCircle`).
- Verified core icon set: `ArrowRight`, `ArrowUp`, `ArrowUpRight`, `Buildings`, `Calculator`, `CaretDown`, `CaretRight`, `Check`, `CheckCircle`, `ClipboardText`, `Clock`, `Coins`, `Command`, `Copy`, `Database`, `Factory`, `FileText`, `Funnel`, `Gauge`, `GearSix`, `Globe`, `Lock`, `MagnifyingGlass`, `Moon`, `Package`, `Plus`, `Receipt`, `ShieldCheck`, `Stack`, `Sun`, `Table`, `TreeStructure`, `Truck`, `Warning`, `X`, `XCircle`.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

**NEVER draw physical-world facilities, vehicles, or people with primitive clipart `<svg>` polygons.**
- Prohibited `<svg>` subjects: warehouses, factories, container ships, delivery trucks, office campuses, server racks, or human silhouettes.
- For Erpgrid's technical/data domain, showcase live interactive **Application-Frame Telemetry & Ledger Visualizations** rather than cartoon graphics; whenever physical supply-chain photography is introduced in case studies, embed verified local `.webp` studio/editorial photography (`fetchPriority="high"` on LCP, locked `aspect-ratio`, descriptive `alt`).

---

## 3. Precision Technical SVG & Telemetry Craft Rules

Every radial close-readiness gauge, sparkline, and cash-flow coordinate chart in `<svg>` MUST follow these 4 precision engineering rules:
1. **Opaque Label Backdrop Pills (`rx="4"`)**: Every numerical readout or series callout placed inside a chart coordinate space MUST sit inside an opaque `var(--surface)` rounded pill (`rx="4"`, `stroke="var(--border)"` or series stroke) with generous horizontal and vertical separation so digits NEVER touch gridlines, curves, or neighboring labels.
2. **Specular Hairline Frame**: Enclose hero telemetry frames with `1px solid var(--border)` and `var(--ep-shadow-frame)` (`0 1px 0 rgba(255,255,255,0.9) inset` in Light mode; `0 1px 0 rgba(255,255,255,0.08) inset` in Dark mode).
3. **Tabular Monospace Alignment**: Set every axis tick, gauge percentage, and chart callout in `JetBrains Mono` with `font-variant-numeric: tabular-nums` and `.toLocaleString("en-US")`.
4. **Screen-Reader Parity**: Include a descriptive `aria-label` on every `<svg role="img">` plus a companion `<table className="sr-only">` summarizing min, average, max, and latest figures.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe prompts whenever bespoke `.webp` photography is added for Erpgrid executive briefs or case-study banners (always warm neutral stone, brushed steel, and understated enterprise cobalt grading, zero logos or embedded text):

1. **Automated Distribution Center (`16:9`)**:
   > Clean architectural wide-angle photograph of a modern automated logistics fulfillment aisle with pale warm-concrete flooring, matte charcoal racking steel, subtle overhead daylight skylights, restrained enterprise blue floor safety lines, crisp geometric perspective, zero logos or readable text.
2. **Executive Finance Operations Room (`16:9`)**:
   > Minimalist daylight photograph of a warm oak and brushed-aluminum corporate finance control room overlooking an overcast skyline, soft neutral stone walls, clean uncluttered desk geometry, muted architectural lighting, zero brand marks or screen text.
3. **Precision Manufacturing Floor (`16:9`)**:
   > High-clarity industrial editorial photograph of a spotless precision assembly bay with warm light-grey epoxy floors, brushed stainless steel equipment frames, and subtle cobalt status indicator strips under even diffused lighting, zero people or signage.
4. **Global Intermodal Rail Hub (`16:9`)**:
   > Elevated documentary photograph of neat parallel steel rail tracks and warm-grey concrete intermodal loading platforms under calm morning overcast light, subtle slate-blue accents on crane beams, balanced structural symmetry, zero text or trademarks.
5. **Corporate Treasury Vault Architecture (`4:3`)**:
   > Minimalist architectural detail photograph of honed warm limestone wall panels meeting precision matte-charcoal anodized aluminum reveals under soft studio lighting, quiet institutional restraint, zero logos.
6. **Hardware Supply Component Flatlay (`4:3`)**:
   > Overhead studio product photograph of precision milled aluminum industrial brackets and ceramic insulators arranged on a warm off-white drafting surface with soft architectural shadow lines, zero text or engravings.

---

## 5. Forbidden Media Patterns

- Never include external stock placeholder URLs or unverified image CDNs.
- Never render bare empty media containers.
- Never include binary files (`.webp`, `.png`, `.ico`) in `meta.json` `files`.

# DESIGN.md — Hypercar — Bespoke Cathedral (v2.2.0)

## 1. Visual Atmosphere & Architectural Philosophy

**Hypercar — Bespoke Cathedral** frames ultra-luxury engineering inside a quiet nocturnal vault. Darkness (`#050506`) functions as architectural gallery space rather than mere background fill: monolithic `0px` plinths (`#101013`), hairline `1px` dividers, wide-tracked `Barlow Condensed` uppercase typography, and full-bleed studio photography create unmistakable gravity without drop shadows, soft pill chrome, or decorative clutter.

**Champagne Gold (`#d4af37`)** is the lone chromatic instrument—deployed strictly for primary commission actions, active aerodynamic telemetry traces, and deliberate hairline rules. Every other element stays within an austere warm-ivory and obsidian register so studio photography carries the emotional voltage.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 Contrast Audit

### Cinema-Black Cathedral (Default Dark Mode)

| Token | Hex / Value | Role | Contrast Pair | Ratio & Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#050506` | Primary cathedral canvas | `#f6f5f0` on `#050506` | **19.1:1 (AAA)** |
| `--surface` | `#101013` | Architectural plinth & card floor | `#f6f5f0` on `#101013` | **17.5:1 (AAA)** |
| `--hc-plinth-raised` | `#18181d` | Inspector, active telemetry well | `#f6f5f0` on `#18181d` | **16.0:1 (AAA)** |
| `--foreground` | `#f6f5f0` | Warm ivory display & primary ink | — | — |
| `--muted-foreground` | `#a5a299` | Serial numbers, captions, metadata | `#a5a299` on `#101013` | **7.1:1 (AAA)** |
| `--primary` | `#d4af37` | Champagne-gold primary CTA fill | `#050506` on `#d4af37` | **10.1:1 (AAA)** |
| `--primary-foreground` | `#050506` | Ink on champagne-gold CTA (mandatory dark ink) | — | — |
| `--border` | `rgba(246, 245, 240, 0.14)` | 1px structural hairline | Non-text divider | Compliant |
| `--hc-ok` | `#4ade80` | Verified provenance indicator | `#4ade80` on `#101013` | **10.7:1 (AAA)** |
| `--destructive` | `#f87171` | Validation error & thermal limit | `#050506` on `#f87171` | **7.5:1 (AAA)** |

### Limestone Gallery (Companion Light Mode)

| Token | Hex / Value | Role | Contrast Pair | Ratio & Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#f7f6f2` | Warm limestone gallery floor | `#09090b` on `#f7f6f2` | **18.4:1 (AAA)** |
| `--surface` | `#ffffff` | Pure white exhibit plinth | `#09090b` on `#ffffff` | **19.9:1 (AAA)** |
| `--hc-plinth-raised` | `#efede6` | Recessed telemetry tray | `#09090b` on `#efede6` | **17.1:1 (AAA)** |
| `--foreground` | `#09090b` | Obsidian gallery primary ink | — | — |
| `--muted-foreground` | `#55534d` | Gallery captions & serial metadata | `#55534d` on `#f7f6f2` | **7.1:1 (AAA)** |
| `--primary` | `#7c6112` | Burnished bronze-gold primary CTA | `#ffffff` on `#7c6112` | **5.7:1 (AA)** |
| `--highlight` | `#9a7b1c` | Decorative hairline gold accent | Non-text rule | Compliant |
| `--destructive` | `#b91c1c` | Light validation alert | `#ffffff` on `#b91c1c` | **6.4:1 (AA)** |

---

## 3. Typography Scale & Three-Voice Hierarchy

Never mix typographic roles. Emphasis comes from architectural scale, uppercase cadence, and wide letter-spacing rather than excessive bold weight.

| Role | Family | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Cathedral Hero H1** | `Barlow Condensed` | `clamp(2.75rem, 6vw, 5rem)` | `500` | `0.94` | `0.06em` | Uppercase model reveal titles |
| **Section Display H2** | `Barlow Condensed` | `clamp(1.85rem, 3.6vw, 3rem)` | `500` | `1.04` | `0.05em` | Uppercase chapter heads |
| **Model / Card Title** | `Barlow Condensed` | `1.5rem–1.75rem` | `500` | `1.15` | `0.04em` | Commission & chassis titles |
| **Wordmark** | `Barlow Condensed` | `0.9375rem` | `600` | `1.0` | `0.32em` | Top bar atelier identity |
| **Body Prose** | `Inter` | `0.9375rem` (`15px`) | `400` | `1.62` | `-0.005em` | Narrative copy, FAQs, specs |
| **Machined CTA** | `JetBrains Mono` | `0.75rem` (`12px`) | `600` | `1.0` | `0.16em` | Uppercase 0px buttons & nav tabs |
| **Telemetry / Serial** | `JetBrains Mono` | `0.6875rem` (`11px`) | `500` | `1.35` | `0.14em` | Chassis numbers, axes, `tabular-nums` |

---

## 4. Surfaces, Borders & Elevation

Depth is sculpted exclusively through **brightness-step plinth layering** (`#050506` → `#101013` → `#18181d`), `1px` structural hairlines, and subtle specular top-edge lighting (`inset 0 1px 0 rgba(246, 245, 240, 0.14)`).

- **Border Radius**: Strictly `0px` (`--radius: 0px`) across every card, button, input, modal, badge, and SVG label backdrop.
- **No Drop Shadows**: Traditional blurred drop shadows vanish on cinema-black and dilute monolithic crispness. Use a `1px solid var(--border)` frame plus `--hc-specular` top sheen instead.
- **Input Framing**: Form inputs sit inside stark `0px` dark wells (`var(--surface)`) or bottom-hairline underlines that transition to `var(--primary)` champagne gold on focus.

---

## 5. Hero Card & Visual Centerpiece Architecture

The flagship hero pairs two complementary visual anchors on a single monolithic stage:

1. **Full-Bleed Cathedral Studio Plate (Primary Visual)**:
   - Renders `/images/hero-cathedral.webp` via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio: 16 / 9`, zero CLS).
   - Framed with a `1px` architectural hairline and calibrated cinema-black directional scrim (`rgba(5, 5, 6, 0.88)` bottom-left to transparent center-right) so warm ivory headlines achieve `> 12:1` AAA legibility without obscuring the sunlit carbon monocoque.
2. **Interactive Aerodynamic Telemetry Card (Secondary Workbench)**:
   - Sits directly beneath or beside the hero plate with specular top hairline (`inset 0 1px 0 rgba(246, 245, 240, 0.14)`).
   - Lets visitors switch live aero regimes (`Vmax`, `Corsa`, `Track`) to update downforce (`kgf`/`lbf`), drag coefficient (`Cd`), wing incidence (`deg`), and SVG coordinate curves in real time.
   - Every SVG data readout sits inside an opaque `rx="0"` chamfer-free plinth pill with generous vertical clearance so labels never collide with curves or grid axes.

---

## 6. Component Archetypes

- **Primary Commission CTA**: Solid champagne gold (`var(--primary)`), cinema-black ink (`var(--primary-foreground)`), `0px` corners, `44px` minimum height, uppercase `JetBrains Mono`.
- **Austere Outline CTA**: Transparent fill, `1px solid var(--hc-hairline-strong)`, warm ivory text, inverts cleanly to solid ivory/obsidian on hover (`160ms`).
- **Commission Plinth**: `var(--surface)` fill, `1px solid var(--border)`, `24px` internal padding, horizontal `1px` spec dividers separating each engineering metric.
- **Provenance Drawer**: Right-anchored `0px` panel (`isolation: isolate`) displaying numbered chassis certificate, material weave manifest, and direct commission handoff.

---

## 7. Do & Don't

### Do
- Keep every single interactive surface at `0px` corners.
- Pair `#d4af37` champagne gold strictly with `#050506` dark ink.
- Reserve generous dark cathedral breathing room (`64px–96px`) between chapters.
- Format all prices, power figures, and serial metrics with `tabular-nums` and `.toLocaleString("en-US")`.

### Don't
- Never draw hypercar exteriors with primitive `<svg>` polygons or clipart silhouettes.
- Never place white text on `#d4af37` gold buttons.
- Never introduce soft pill radii (`rounded-xl`, `rounded-2xl`) or neon purple gradients.
- Never crowd the header at drawer widths (`720px–1120px`); switch cleanly to a two-row layout via `@container`.

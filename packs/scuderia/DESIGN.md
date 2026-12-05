# DESIGN.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Visual Atmosphere & Chiaroscuro Polarity

**Scuderia — Chiaroscuro Auto** treats automotive engineering as a gallery monograph. Pages alternate with surgical restraint between **Chiaroscuro Dark (`#0a0a0a`)** cinema chapters and **Gallery White (`#ffffff`)** archival dossiers, anchored by stark `0px` hairlines and sculptural `Cormorant Garamond` serif display titles.

**Racing Crimson (`#d61f1f` dark / `#c41818` light)** is rationed with extreme discipline—appearing strictly on the single primary action per viewport, thin `2px` chapter sweep rules, and active race-position or redline telemetry markers. Because 95% of the viewport remains pure black, charcoal, stone, and white, every square millimeter of crimson reads as unmistakable voltage.

---

## 2. Dual-Mode Color Matrix & WCAG 2.2 Contrast Audit

### Chiaroscuro Dark (Default Editorial Mode)

| Token | Hex / Value | Role | Contrast Pair | Ratio & Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#0a0a0a` | Primary chiaroscuro canvas | `#ffffff` on `#0a0a0a` | **19.8:1 (AAA)** |
| `--surface` | `#151515` | Archive plate & dossier plinth | `#ffffff` on `#151515` | **18.2:1 (AAA)** |
| `--sd-plinth-raised` | `#1f1f1f` | Active telemetry header & drawer | `#ffffff` on `#1f1f1f` | **16.5:1 (AAA)** |
| `--foreground` | `#ffffff` | Pure white serif & primary ink | — | — |
| `--muted-foreground` | `#a8a8a8` | Plate indices, years, captions | `#a8a8a8` on `#151515` | **7.6:1 (AAA)** |
| `--primary` | `#d61f1f` | Extreme-sparseness racing crimson CTA | `#ffffff` on `#d61f1f` | **5.3:1 (AA)** |
| `--primary-foreground` | `#ffffff` | Crisp white ink on racing crimson | — | — |
| `--border` | `rgba(255, 255, 255, 0.14)` | 1px editorial hairline | Non-text divider | Compliant |
| `--sd-ok` | `#4ade80` | Classiche certified restoration | `#4ade80` on `#151515` | **11.1:1 (AAA)** |

### Gallery White (Companion Archival Light Mode)

| Token | Hex / Value | Role | Contrast Pair | Ratio & Grade |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | Pure gallery museum floor | `#0a0a0a` on `#ffffff` | **19.8:1 (AAA)** |
| `--surface` | `#f5f5f3` | Archival plinth & dossier frame | `#0a0a0a` on `#f5f5f3` | **18.1:1 (AAA)** |
| `--sd-plinth-raised` | `#ebebea` | Table header & recessed metric bar | `#0a0a0a` on `#ebebea` | **16.7:1 (AAA)** |
| `--foreground` | `#0a0a0a` | Stark ink display & body foreground | — | — |
| `--muted-foreground` | `#525252` | Plate footnotes & year stamps | `#525252` on `#f5f5f3` | **7.1:1 (AAA)** |
| `--primary` | `#c41818` | Gallery racing crimson CTA | `#ffffff` on `#c41818` | **5.9:1 (AA)** |
| `--border` | `rgba(10, 10, 10, 0.14)` | 1px archival hairline | Non-text divider | Compliant |

---

## 3. Typography Scale & Serif Editorial Hierarchy

Light-to-medium `Cormorant Garamond` headlines provide dramatic chiaroscuro elegance while `JetBrains Mono` enforces motorsport timing discipline.

| Role | Family | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Chapter Hero H1** | `Cormorant Garamond` | `clamp(2.6rem, 6vw, 4.75rem)` | `400` | `0.98` | `-0.015em` | Editorial monograph lead title |
| **Era Display H2** | `Cormorant Garamond` | `clamp(1.85rem, 3.6vw, 3rem)` | `400` | `1.08` | `-0.01em` | Section & decade chapter heads |
| **Plate Title H3** | `Cormorant Garamond` | `1.5rem–1.85rem` | `500` | `1.15` | `0` | Vehicle dossiers & patronage tiers |
| **Masthead Wordmark** | `JetBrains Mono` | `0.8125rem` | `600` | `1.0` | `0.26em` | Uppercase top-bar house identity |
| **Editorial Body** | `Inter` | `0.9375rem` (`15px`) | `400` | `1.62` | `0` | Chronicle essays, FAQ answers |
| **Primary CTA** | `JetBrains Mono` | `0.75rem` (`12px`) | `600` | `1.0` | `0.15em` | Uppercase `0px` buttons |
| **Chronometry / Plate** | `JetBrains Mono` | `0.6875rem` (`11px`) | `500` | `1.35` | `0.14em` | Lap splits, chassis IDs, `tabular-nums` |

---

## 4. Surfaces, Hairlines & Elevation

- **Zero Radius**: Every surface, card, button, badge, input, and drawer maintains `0px` corners.
- **Brightness-Step Plinths**: Elevation is expressed through `#0a0a0a` → `#151515` → `#1f1f1f` (dark) and `#ffffff` → `#f5f5f3` → `#ebebea` (light), separated by crisp `1px solid var(--border)` rules and subtle top specular lighting (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`).
- **No Heavy Shadows**: Omit blurred drop shadows; let photographic contrast and architectural framing carry depth.

---

## 5. Hero Card & Visual Centerpiece Architecture

1. **Full-Bleed Chiaroscuro Heritage Plate**:
   - Embeds `/images/hero-heritage.webp` via `<img>` (`fetchPriority="high"`, `object-fit: cover`, locked `aspect-ratio: 16 / 9`, zero CLS).
   - Paired with a calibrated dark editorial scrim along the bottom and upper-left bands so stark white `Cormorant Garamond` headlines stay effortlessly legible while keeping the diagonal architectural sunbeam and crimson coachwork completely unobstructed.
   - Anchored by an animated `2px` racing crimson rule sweep (`sd-crimson-rule-sweep`).
2. **Interactive Circuit Sector Telemetry Card**:
   - Features specular top hairline framing, selectable endurance era benchmarks (`1964 Berlinetta`, `1987 Twin-Turbo`, `2026 Hybrid LMH`), labeled velocity/distance coordinate axes, and opaque `rx="0"` sector readout pills with zero overlapping text.

---

## 6. Component Archetypes

- **Primary Racing Crimson CTA**: Solid `#d61f1f` (dark) / `#c41818` (light), pure white uppercase `JetBrains Mono`, `0px` corners, `44px` height. Limit to one primary crimson action per visual block.
- **Monochrome Editorial Outline CTA**: Transparent fill, `1px solid var(--sd-hairline-strong)`, clean high-contrast solid inversion on hover.
- **Heritage Era Plate**: High-contrast plinth card combining `Cormorant Garamond` model title, horizontal torque & RPM telemetry bars, and provenance serial index.
- **Silk Dossier Drawer**: Right-anchored `0px` panel (`isolation: isolate`) presenting full restoration pedigree, matching-numbers engine stamps, and direct archive handoff.

---

## 7. Do & Don't

### Do
- Ration racing crimson to sparse focal cues (primary CTA, chapter rule, active race position).
- Maintain `0px` architectural corners on every UI component.
- Pair `Cormorant Garamond` display headlines with `JetBrains Mono` `tabular-nums` chronometry.
- Support live toggling between Chiaroscuro Dark and Gallery White polarities.

### Don't
- Never paint large card grids or entire section backgrounds in red.
- Never draw heritage grand tourers using primitive clipart `<svg>` polygons.
- Never apply `rounded-xl` / `rounded-2xl` pills or heavy drop shadows.
- Never let header tabs collide inside `720px–1120px` slide-over drawers.

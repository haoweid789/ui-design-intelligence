# ASSETS.md — Letterpress Iconography, Stationery Media & Prompt Protocol (v2.2.0)

## Mandatory Asset & Anti-Clipart Policy

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **UI Chrome & Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`weight="regular"` default; `weight="fill"` only for active pins/bookmarks) bound to semantic CSS variables | Raw ASCII arrows (`->`, `x`), inconsistent icon packs, hardcoded hex fills |
| **Typographic Hero Letter & Signatures** | Crisp HTML letter sheets with specular hairline edges, ruled margins, `tabular-nums` badges (`rx="4"`), and calligraphic SVG signature paths (`stroke="currentColor"`) | Empty right-hand hero voids, fake loading spinners, colliding SVG text |
| **Editorial Photography / Still-Life** | Verified local `.webp` studio imagery (`public/media/letterpress-*.webp` or `public/generated/letterpress-*.webp`) with locked `aspect-ratio` and `fetchPriority="high"` on LCP hero | External stock placeholder URLs, gray empty boxes, bare text blocks pretending to be photos |
| **Physical-World Subjects** | Bespoke palette-locked `.webp` photography or editorial print renders | Primitive cartoon clipart `<svg>` polygons drawing desks, buildings, notebooks, cups, garments, vehicles, or people |

---

## 1. STRICT Anti-Cartoon-SVG Mandate

1. **Zero Clipart SVGs for Physical Subjects**: Never draw architectural exteriors, writing desks, open hardcover books, coffee mugs, garments, hardware enclosures, vehicles, food, or portraits using flat `<svg>` polygons or outline clipart. Whenever a page calls for physical editorial scenes, serve verified local `.webp` studio photography with explicit dimensions (`CLS === 0`) and contrast-safe scrims if text overlaps photography.
2. **Precision Technical SVG & Calligraphic Craft**: Reserve inline `<svg>` strictly for:
   - Brand colophons and geometric press marks (`<= 28px`)
   - Calligraphic handwritten signature strokes (`stroke="currentColor"`, `strokeLinecap="round"`, animated via `stroke-dashoffset` with `prefers-reduced-motion` completion)
   - Accessible data sparklines (`templates/Sparkline.tsx`) and coordinate-labeled editorial charts where every node label sits inside an opaque rounded pill backdrop (`rx="4"`) with generous spacing so text NEVER overlaps edges or neighboring labels.

---

## 2. `@phosphor-icons/react` Standards

- Import verified exports exclusively from `@phosphor-icons/react` (`Feather`, `Highlighter`, `Notebook`, `BookOpen`, `Archive`, `MagnifyingGlass`, `Command`, `SlidersHorizontal`, `PaperPlaneTilt`, `Check`, `Copy`, `CaretDown`, `ArrowRight`, `ArrowUp`, `X`, `Plus`, `Sun`, `Moon`, `Sparkle`, `Info`, `WarningCircle`, `CheckCircle`).
- Sizing ladder:
  - `14px` (`h-3.5 w-3.5`) for badges, keycaps, and metadata stamps
  - `16px` (`h-4 w-4`) for buttons, navigation tabs, and form controls
  - `20px` (`h-5 w-5`) for empty states and modal headings
- Every icon-only button MUST supply a clear `aria-label` (for example, `aria-label="Close letter preview"`).

---

## 3. Six Palette-Locked Studio Image Prompt Templates

Preserve this shared style anchor whenever generating editorial visuals for `public/generated/letterpress-*.webp`:

> **Shared Style Anchor**: `Tactile printmaker and literary studio photography on warm cream cotton rag paper (#fbf8f1), crisp white letterpress sheets (#ffffff), pale pastel stationery (mint #f4faf5, lilac #faf5ff, peach #fff7f0, sky #f2f7ff), deep charcoal ink (#1f1d1a), a single cobalt blue (#1d4ed8) fountain-pen accent, and warm yellow highlighter (#fde047) accent detail. Soft north-facing window daylight, subtle cotton fiber grain, serene negative space, zero neon colors, zero watermarks, zero illegible text overlays.`

### Prompt 1 — Editorial Manifesto Hero Study (`16:9` → `public/generated/letterpress-hero-desk.webp`)
```text
Overhead daylight studio photograph of clean cream cotton rag paper sheets (#fbf8f1) stacked neatly beside a brass fountain pen with a subtle cobalt blue (#1d4ed8) cap and a matte yellow highlighter (#fde047) on a warm pale oak table. Soft window shadows, crisp paper grain, calm generous whitespace on the left for editorial composition, zero logos or printed text.
```

### Prompt 2 — Pastel Stationery Collection (`4:3` → `public/generated/letterpress-pastel-sheets.webp`)
```text
Minimalist still-life arrangement of four overlapping uncoated cotton stationery cards in pale mint (#f4faf5), soft lilac (#faf5ff), warm peach (#fff7f0), and pale sky (#f2f7ff) resting on warm cream rag paper (#fbf8f1) with delicate shadow edges. Natural diffused daylight, tactile matte paper fibers, zero text or graphics.
```

### Prompt 3 — Long-Form Handbook Cover (`16:9` → `public/generated/letterpress-handbook-cover.webp`)
```text
Mid-century letterpress bookbinding study showing an open cream linen notebook resting on #f4efe4 warm linen cloth, accented with a thin cobalt silk ribbon bookmark (#1d4ed8) and soft charcoal ink (#1f1d1a) debossed geometric rule lines. Quiet natural sunlight, shallow depth of field, zero legible words.
```

### Prompt 4 — Empty Archive Spot Illustration (`1:1` → `public/generated/letterpress-empty-folio.webp`)
```text
Delicate hand-drawn charcoal ink (#1f1d1a) spot illustration of a neatly tied linen folder and nib pen with a single soft wash of warm yellow (#fde047) and pale mint (#f4faf5) on cream cotton paper (#fbf8f1). Centered with wide calm margins, authentic printmaker texture, zero text.
```

### Prompt 5 — Pressroom Colophon Avatar (`1:1` → `public/generated/letterpress-colophon.webp`)
```text
Minimalist woodblock print colophon emblem depicting a stylized quill nib and folded sheet in rich charcoal ink (#1f1d1a) accented with a single cobalt dot (#1d4ed8) centered on warm cream rag paper (#fbf8f1). Clean balanced geometry, subtle ink-press grain, zero letters.
```

### Prompt 6 — OpenGraph Editorial Card (`1200x630` → `public/generated/letterpress-og-card.webp`)
```text
Refined print editorial composition splitting warm cream paper (#fbf8f1) on the left and neatly stacked pastel linen index sheets (#f4faf5, #faf5ff, #fff7f0, #f2f7ff) with a single crisp yellow marker stroke (#fde047) and cobalt seal (#1d4ed8) on the right, bordered by a hairline #e4dccb frame. Calm studio lighting, zero small text.
```

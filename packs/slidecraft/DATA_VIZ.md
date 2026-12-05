# DATA_VIZ.md — Slidecraft — AI Decks (v2.2.0)

Data visualization specification for slide completion curves, audience dwell charts, and deck library sparklines.

---

## 1. Five-Series Deck Analytics Palette

| Token | Dark Hex | Light Hex | Semantic Assignment |
| :--- | :--- | :--- | :--- |
| `--chart-1` | `#38bdf8` | `#0369a1` | Primary completion rate & active audience trend |
| `--chart-2` | `#a78bfa` | `#6d28d9` | AI-assisted slide engagement & secondary benchmark |
| `--chart-3` | `#4ade80` | `#15803d` | Conversion clicks & shared link retention |
| `--chart-4` | `#fbbf24` | `#b45309` | Average dwell time per slide (seconds) |
| `--chart-5` | `#fb7185` | `#be123c` | Exit drop-off highlights & review alerts |

---

## 2. Colorblind Safety & Multi-Encoding

- Never encode status or chart series by hue alone. Pair `--chart-1..5` with distinct stroke dash patterns (`solid`, `6 4` dashed, `2 3` dotted), numeric badges, or explicit icon glyphs.
- Gridlines remain low-chroma (`--chart-grid`) so primary data curves stand out at `>= 3:1` graphical contrast against `--surface`.

---

## 3. Sparklines, Curves & Tables

- **Sparklines (`Sparkline.tsx`)**: Render crisp `1.75px` rounded stroke curves with `16%` area wash, accessible `role="img"` + descriptive `aria-label`, and tabular trailing metric (`84%`).
- **Hero Engagement SVG**: Include labeled horizontal gridlines (`100%`, `50%`, `0%`), slide markers (`S1`–`S5`), and opaque pill value badges (`rx="6"`) centered safely above peaks with zero line-through collisions.
- **Analytics Tables**: Right-align numeric columns (`Views`, `Completion`, `Avg Dwell`) with `font-mono tabular-nums`; left-align deck titles and tags.

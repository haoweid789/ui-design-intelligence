# CONTENT.md — Sportline — Athletic Retail (v2.2.0)

## 1. Brand Voice & Tone

Sportline writes like a **precision biomechanics lab paired with a stark editorial lookbook**: clipped, high-impact uppercase headlines (`STRIDE CARBON 01`), exact material metrics (`184 G`, `39 MM PEBAX STACK`, `FULL-LENGTH CARBON PLATE`), and zero inflated hype.

- **Crisp Action Verbs**: `Add to Bag`, `Select Size`, `Reserve Drop`, `Inspect Tech Spec`, `Open Bag`.
- **Exact Sizing Clarity**: Always prefix numeric sizes with the active scale (`US 10` or `EU 44`) controlled consistently across Drops and Bag.

---

## 2. Numerals, Sizing & Telemetry Rules

1. **Tabular Monospace Everywhere**: Use `.sp2-mono` (`tabular-nums`) for countdown timers (`02:14:38`), gram weights (`184 g`), heel-to-toe drops (`8 mm`), sizes (`US 10.5` / `EU 44.5`), SKUs (`SL-CRB-01`), and prices (`$245`).
2. **Locale Grouping**: Format bag subtotals and pair allocations >= 1,000 with `.toLocaleString("en-US")` (`$1,240`, `1,500 pairs`).

---

## 3. Microcopy Templates (Empty, Error, Confirmation)

| State | Headline | Body Copy | Action CTA |
| :--- | :--- | :--- | :--- |
| **Empty Releases Search** | `No matching drops scheduled` | `Clear your search or switch sport filter to view the full seasonal launch calendar.` | `Reset filters` |
| **No Size Selected** | `Choose a size first` | `Select an available US or EU size tile before adding this silhouette to your bag.` | — |
| **Added to Bag Toast** | `Added to Bag` | `Stride Carbon 01 (US 10) added — bag subtotal updated.` | `Open Bag` |
| **Empty Bag Drawer** | `Your bag is empty` | `Select a size on any live drop to reserve pairs for this preview session.` | `Browse Drops` |
| **Settings Saved Toast** | `Storefront preferences saved` | `Size system and drop countdown badges updated across Drops and Releases.` | `Dismiss` |

---

## 4. Neutral Sample Silhouettes & Labs

- Silhouettes: `Stride Carbon 01`, `Tempo Knit Pro`, `Apex Trail GTX`, `Kestrel Track Spike`, `Vesper Wind Shell`, `Arbor Recovery Slide`.
- Domain: `drops.sportline.example.com`.

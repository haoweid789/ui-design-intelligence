# CONTENT.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Hospitality Voice & Tone

Coffeehouse copy sounds like a knowledgeable neighborhood head roaster: **warm, specific, unhurried, and concrete**.

- **Lead with craft details**: Name origin notes (`Toasted hazelnut, wildflower honey, cacao nibs`), roast level (`Medium Roast`), and preparation time (`Ready in 4 min`).
- **Avoid corporate buzzwords**: Never write "synergistic beverage experience", "disruptive coffee ecosystem", or robotic AI filler.
- **Keep CTAs direct and inviting**: `Customize Drink`, `Add to Pickup Bag`, `Redeem 150 ★`, `Save Preferences`, `Start Weekly Roast`.

---

## 2. Tabular Figures & Formatting Rules

All quantitative hospitality data uses `JetBrains Mono` (`font-variant-numeric: tabular-nums`):
- **Prices**: Always 2 decimals with `.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })` — e.g., `$5.85`, `$1,240.00`.
- **Calories**: Explicit integer unit — e.g., `210 kcal`, `15 kcal`.
- **Loyalty Stars**: Explicit integer + star glyph — e.g., `340 ★`, `+12 ★`, `1,250 ★`.
- **Pickup Estimates**: Concise range or point value — e.g., `4 min`, `6–8 min`.
- **Order IDs**: Prefixed uppercase ticket codes — e.g., `#CF-4082`.

---

## 3. Microcopy Templates (Empty, Error & Confirmation)

- **Bag Added Toast**: `"Added Grande Arbor Oat Latte (2 shots) · +12 ★ on checkout"`
- **Settings Saved**: `"Café preferences saved for this preview session. Order customizer & Rewards updated."`
- **Empty Search Result**: `"No orders match your filter. Reset filters to view all recent café visits."`
- **Clipboard Fallback**: `"Clipboard access is blocked in this frame — select the command text above to copy manually."`
- **Order Confirmation**: `"Pickup ticket #CF-4091 queued for Alder St. Flagship — ready in 4 min."`

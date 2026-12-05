# CONTENT.md — Publisher — Independent Press

## 1. Editorial Voice & Tone

Independent press writing is **direct, confident, literate, and uncluttered**. Write like an experienced managing editor addressing serious independent journalists, essayists, and specialist analysts:

- **Short Declarative Headlines**: Keep hero and chapter headings under 10 words, often structured as two crisp statements (`Own your readers. Keep every dollar.`).
- **Concrete Numbers Over Adjectives**: Replace vague praise (`blazing fast`, `seamless growth`) with verifiable operational facts (`0% platform transaction fees`, `64.8% 30-day paid open rate`, `99.98% newsletter deliverability`).
- **Neutral Original Naming**: Use original publication and organization names (`Publisher Press`, `Northstar Review`, `Kestrel Dispatch`, `Vesper Quarterly`, `Arbor Press`, `Meridian Notes`) and RFC 2606 domains (`example.com`).

---

## 2. Numerical Formatting & Tabular Rules

- Always apply `.pb-mono` (`font-variant-numeric: tabular-nums`) to currency amounts, member totals, open rates, LTV, and identifiers.
- Always format numbers `>= 1,000` with explicit locale grouping: `.toLocaleString("en-US")` -> `$420,000`, `3,500 members`, `$34,820/mo`.
- Use unambiguous prefix codes for IDs: `ISS-241` (issues), `MEM-4081` (subscribers), `PUB-01` (publications).

---

## 3. Microcopy & Action Labels

| Surface | Recommended Copy | Avoid |
| :--- | :--- | :--- |
| Primary CTA | `New issue`, `Publish issue`, `Open issue studio` | `Submit`, `Click here`, `Let's go!` |
| Secondary CTA | `Save draft`, `Explore creator plans`, `Reset defaults` | `Cancel action`, `Maybe later` |
| Paywall Toggle | `Free Public` / `Paid Members` | `Unlocked` / `Pro VIP` |
| Validation Alert | `Both a headline and preview excerpt are required before saving.` | `Invalid input!` |
| Empty Directory | `No subscribers match your current tier filter or search query.` | `Nothing found :(` |
| Clipboard Fallback | `Clipboard unavailable — select and copy the command manually.` | Silent failure |
| Session Settings Note | `Saved locally for this preview session. No data is transmitted.` | Ambiguous save state |

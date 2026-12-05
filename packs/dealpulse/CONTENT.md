# CONTENT.md — Dealpulse — Community Deals (v2.2.0)

## 1. Brand Voice & Tone

Dealpulse sounds like a **sharp, transparent deal-hunting community**: zero marketing fluff, exact prices first, shipping fees disclosed up front, and honest crowd ratings. If a deal expires or runs cold, say so plainly.

- **Crisp Action Verbs**: `Go to Deal`, `Post Deal`, `Copy Code`, `Track Price`, `Vote Hot`, `Vote Cold`.
- **Transparent Price Context**: Always pair sale price with MSRP and percentage saved (`$189 · was $319 · -41%`).

---

## 2. Numerals, Currencies & Temperature Rules

1. **Tabular Numerals Everywhere**: Use `.dp-mono` (`tabular-nums`) for temperatures (`+412°`, `-20°`), prices (`$1,249`), discounts (`-38%`), and vote tallies (`14,820`).
2. **Locale Grouping**: Format all numbers >= 1,000 via `.toLocaleString("en-US")` (`$1,249`, `14,820 votes` — never `$1249`).
3. **Explicit Thermal Signs**: Always include `+` on positive temperatures (`+412°`), `-` on cold temperatures (`-10°`), and `°` degree symbol consistently.

---

## 3. Microcopy Templates (Empty, Error, Confirmation)

| State | Headline | Body Copy | Action CTA |
| :--- | :--- | :--- | :--- |
| **Empty Feed Filter** | `No deals match your filters` | `Reset your search query, category, or expired toggle to see active offers.` | `Reset filters` |
| **Post Deal Validation** | `Sale price must be below MSRP` | `Check that the deal price is lower than the original retail price before posting.` | — |
| **Voucher Copied** | `Voucher code copied` | `NORTH20 copied to clipboard — apply at merchant checkout.` | — |
| **Clipboard Fallback** | `Clipboard blocked` | `Select the voucher code manually and press Cmd/Ctrl+C.` | — |
| **Settings Saved** | `Feed preferences updated` | `Default sort, expiry filter, and category applied to Feed and Alerts.` | `Dismiss` |

---

## 4. Neutral Sample Merchants

Use only fictional brand-safe merchants and RFC 2606 domains:
- `Northstar Gear`, `Kestrel Audio`, `Vesper Home`, `Arbor Tech`, `Helios Optics`, `Cinder Outdoor`, `Loomis Travel` (`deals.northstar.example.com`).

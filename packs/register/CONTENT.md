# Register — Point of Sale — Content & Microcopy Guide (v2.2.0)

Register speaks with calm, direct merchant clarity: confident editorial headlines on storefronts, and crisp scannable action labels at the checkout counter.

---

## 1. Voice Principles

- **Human & Grounded**: Write for independent cafe owners, retail teams, and floor managers — clear verbs (`Charge`, `Refund`, `Close Shift`, `Add to Sale`) over abstract jargon.
- **Editorial Above, Operational Below**: Pair concise evocative serif statements (`Every counter, run with quiet precision.`) with plain factual subcopy (`No monthly minimum. Flat 2.6% + 10¢ on every tap or chip card.`).
- **Transparent Numbers**: Never hide fees, tax percentages, or deposit timing in footnotes. Show processing rates and exact local tax math directly alongside every checkout action.

---

## 2. Tabular Currency, Tax & ID Formatting

- Always format currency and counts with `.toLocaleString("en-US")` (`$1,846.40`, `42 tickets`, `$799`) — never unformatted strings like `$1846.4`.
- Always apply `.rg-mono` (`font-variant-numeric: tabular-nums`) to prices, tax lines, tip percentages, SKU codes (`NR-101`), receipt IDs (`RG-48219`), and fee rates (`2.6% + 10¢`).
- Express tax rates explicitly beside the label: `Sales Tax (8.5%)`, `Gratuity (18%)`.

---

## 3. Standard Action & State Microcopy

| Context | Preferred Copy | Avoid |
| :--- | :--- | :--- |
| **Primary Charge CTA** | `Charge $22.74` | `Submit Payment Transaction` |
| **Custom Keypad Submit** | `Add Amount to Current Sale` | `Push Custom Entry` |
| **Empty Ticket** | `Register ticket is empty — Tap an item tile or enter a custom amount to begin checkout.` | `No data found` |
| **Empty Sales Filter** | `No matching receipts — Try clearing your search term or resetting the payment method filter.` | `0 rows` |
| **Payment Approved** | `Payment Approved · Receipt #RG-48219 · Tap to Pay` | `Success!` |
| **Saved Settings** | `Store settings saved for this session. Live tax and SKU preferences updated.` | `Updated` |
| **Clipboard Failure** | `Clipboard blocked by browser — select the command text above and copy manually.` | `Error copying` |
| **Simulated Action Notice** | `Simulated checkout — no real card is charged in this preview.` | Silent fake checkout |

---

## 4. Brand-Safe Neutral Sample Entities

When demonstrating merchant lists, store selectors, or multi-location reports, use original neutral merchant names (`Northstar Roasters`, `Kestrel Goods`, `Vesper Floral`, `Arbor Market`, `Helios Studio`, `Loomis Cafe`) and RFC 2606 domains (`northstar-counter.example.com`, `support@register-pos.example.com`).

# CONTENT.md — Kiosk — Commerce Platform Voice & Sample Fixtures (v2.2.0)

Kiosk editorial and merchant console copy balances flagship retail poise with crisp, falsifiable operational precision—confident, conversion-focused, and free of empty hype.

---

## 1. Editorial Voice & Microcopy Guidelines

- **Flagship Clarity Over Buzzwords**: Lead marketing bands with decisive merchant ambition (`"Be the next commerce all-star"`, `"One-tap checkout built for conversion"`) backed immediately by measurable proof (`98.7% completion`, `310 ms median pay latency`, `140+ currencies`).
- **Action-First Merchant Verbs**: Every button and command starts with an exact operational verb (`Express Pay · $77.00`, `Dispatch Labels`, `Apply`, `Create Discount`, `Issue Refund`, `Retry Capture`). Avoid vague `Submit` or `Click here` copy.
- **Scannable Storefront Hierarchy**:
  - Eyebrow tags: 2–3 words in `JetBrains Mono` uppercase (`Fast Checkout`, `Checkout Conversion`, `Fulfillment Queue`).
  - Display headlines: 3–6 crisp words scaled in `300`-weight tight-tracked `Inter`.
  - Supporting copy: Concise 1–2 sentence statements highlighting speed, security, or inventory clarity.

---

## 2. Monetary, SKU & Telemetry Formatting

Every numerical string renders in `font-mono tabular-nums`:
- **Currency & Subtotals**: Fixed two-decimal precision (`$48.00`, `$77.00`, `-$19.00`) or grouped thousands for GMV (`$128,490`).
- **Order & SKU Identifiers**: Prefix order numbers with `#KSK-` (`#KSK-4092`, `#KSK-4091`) and promo codes in uppercase mono (`KIOSK20`, `WELCOME10`).
- **Conversion & Latency Metrics**: Include explicit signs on deltas (`+15.4%`, `-12 ms`) and spaced units (`310 ms`, `98.7%`).

---

## 3. UI State Copy Templates

| UI State | Kiosk Copy Pattern |
| :--- | :--- |
| **Empty Fulfillment Queue** | Title: `All orders fulfilled` · Body: `Every paid order in this view has carrier labels dispatched. Reset filters to inspect shipped parcels.` · CTA: `Reset filters` |
| **Promo Validation Error** | `Promo code not recognized. Try KIOSK20 for 20% off eligible studio goods.` |
| **Payment Gateway Error** | `GATEWAY_TIMEOUT_504: Authorization vault did not confirm within 5 s. No charge was captured.` · CTA: `Retry Capture` |
| **Order Confirmed (`aria-live`)** | `Order #KSK-4092 Confirmed` |
| **Batch Dispatch Toast** | `Dispatched 2 carrier labels for #KSK-4092 and #KSK-4090.` |

---

## 4. Brand-Safe Sample Entities & Overflow Hygiene

- **Approved Sample Stores & Products**: `Kiosk`, `Northstar Apparel`, `Meridian Goods`, `Modular Leather Tote`, `Espresso Finish`, `Canvas Field Jacket`.
- **Approved Sample Customers & Domains**: `Elena Rostova`, `Marcus Chen`, `Sora Takahashi`, `Devon Vance`, `merchant@example.com`, `store.example.com` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party commerce trademarks, payment brand names, or borrowed proof points anywhere in templates, docs, or seed data.
- **Truncation Hygiene**: Apply `truncate` / `min-w-0` to long customer names, SKU titles, and navigation breadcrumbs so `390px` mobile screens never overflow horizontally.

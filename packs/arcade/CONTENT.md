# CONTENT.md — Arcade — Creator Commerce Voice, Formatting & Fixtures (v2.2.0)

Arcade copywriting speaks directly to independent makers, designers, musicians, and indie developers: punchy, candid, transparent about money, and zero corporate filler.

---

## 1. Editorial Voice & Microcopy Rules

- **Maker-Direct Clarity**: Open with concrete creator outcomes (`"Go from 0 to $1."`, `"Ship digital downloads and keep 90% of every sale."`, `"Instant license keys, zero monthly gatekeeping."`). Avoid inflated buzzwords (`synergy`, `disruptive`, `next-gen ecosystem`).
- **Action-First CTAs**: Pair short imperative verbs with immediate tactile feedback (`Buy Now` → `In Bag`, `Request Payout` → `Sent $6,863`, `Reset Filters`, `Publish First Drop`, `Download ZIP`).
- **Scannable Hierarchy**:
  - Hero Display H1: 3–6 bold words (`"Sell what you make."`, `"Go from 0 to $1."`).
  - Product Titles: Asset format + concrete scope (`"3D Geometry Pack · 140 Assets"`, `"Tape Synth One-Shot Kit"`, `"Vector Wireframe Kit PRO"`).
  - Creator Quotes (`.ar-bubble`): 1–2 grounded sentences attributed to `@handle` with verified weekly or monthly payout figures.

---

## 2. Currency, Sales & Handle Formatting

Every quantitative value uses `font-mono tabular-nums`:
- **Product Prices**: Whole USD (`$19`, `$29`, `$49`) or `Free` / `$0+` pay-what-you-want tags.
- **Payout Totals & Fee Math**: Comma-grouped currency with explicit percentage splits (`GROSS $7,625 · PLATFORM 10% (-$763) · NET $6,863.00`).
- **Ratings & Sales Counts**: One-decimal rating paired with comma-grouped buyer tally (`4.9 (1,420)`).
- **Creator Handles**: Lowercase snake_case prefixed with `@` (`@studio_north`, `@dev_atelier`, `@grid_lab`, `@type_foundry`).

---

## 3. UI State Copy Templates

| UI State | Arcade Copy Pattern |
| :--- | :--- |
| **Empty Catalog Search** | `No creator products match "<query>".` · CTA: `Reset Filters` |
| **Empty New Store** | `Your shelf is empty.` · Body: `Upload a ZIP, icon set, audio pack, or boilerplate to publish your first drop.` · CTA: `Publish First Drop` |
| **Validation Error** | `Set a valid price of $0 or at least $1 USD before publishing.` |
| **Payout Hold Error** | `PAYOUT_HOLD_402: Verify bank routing details to release $6,863.00.` · Action: `Retry` |
| **Danger Zone Confirm** | `Unpublishing @studio_north hides 12 active products from buyers. Type "@studio_north" to confirm.` |

---

## 4. Brand-Safe Sample Entities & Overflow Hygiene

- **Approved Sample Brand & Creators**: `Arcade`, `@studio_north`, `@dev_atelier`, `@grid_lab`, `@type_foundry`, `@meridian_sound`, `creator@example.com`, `shop.example.com` (RFC 2606 domains only).
- **Approved Sample Product Names**: `3D Geometry Pack · 140 Assets`, `CLI Starter Boilerplate v4`, `Tape Synth One-Shot Kit`, `Vector Wireframe Kit PRO`.
- **Strict Brand Safety**: Never include third-party company names, trademarks, or borrowed creator proof points anywhere in UI, seed data, or documentation.
- **Truncation**: Apply `truncate` / `min-w-0` to header store names, long product titles, and payout IDs so `390px` viewports never suffer horizontal scroll.

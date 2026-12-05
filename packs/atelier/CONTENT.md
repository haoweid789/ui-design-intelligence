# CONTENT.md — Atelier — Luxury Gallery Voice, Microcopy & Formatting (v2.2.0)

Atelier speaks with calm architectural economy. Copy behaves like a woven garment label or museum wall placard: brief, exact, unhurried, and free of exclamation marks, promotional hype, or conversational filler.

---

## 1. Editorial Voice & Tone Principles

- **Measured & Concrete**: Name the material, weave, finish, and provenance (`DOUBLE-FACED CASHMERE COAT — MILAN ATELIER`) rather than generic superlatives (`Amazing ultra-soft coat!`).
- **One-Word Action Discipline**: Editorial links beneath campaign plates use crisp single or two-word imperatives (`DISCOVER`, `VIEW ARCHIVE`, `ADD TO BAG`, `RESERVE`, `INQUIRE`).
- **Typography-Driven Case Rules**:
  - **Title / Sentence Case** for `Cormorant Garamond` display headlines (`Autumn Study in Obsidian`, `Private Client Access`) and extended provenance paragraphs.
  - **Uppercase `11px` (`0.12em` tracking)** for navigation links, packshot captions, button labels, form labels, accordion titles, and footer lists.
- **Zero Promotional Clutter**: Never display countdown timers, flashing sale banners, `"HURRY! ONLY 2 LEFT!"` urgency badges, or emoji icons. Communicate limited allocation quietly (`LIMITED EDITION · 04 REMAINING`).

---

## 2. Tabular Numeric, Currency & Edition Formatting

Every numeric value renders in `JetBrains Mono` with `tabular-nums` (`.at-tabular`) so price columns, bag subtotals, and inventory counts stay vertically aligned without horizontal jitter:

| Data Type | Canonical Format | Example |
| :--- | :--- | :--- |
| **Catalog Pricing** | Currency symbol + thousands separator; omit `.00` on whole gallery prices | `$2,450` · `€1,980` · `£1,720` |
| **Bag Subtotals & Taxes** | Exact decimal parity when fractional tax/shipping applies | `$4,900.00` · `COMPLIMENTARY` |
| **Numbered Editions** | Zero-padded uppercase prefix | `NO. 014/150` · `EDITION 09` |
| **SKU / Archive Code** | Two-letter house prefix + year + 3-digit piece index | `MV-26-014` · `KS-26-108` |
| **Dimensions & Weight** | Millimeters or grams in uppercase mono | `380 × 290 × 110 MM` · `640 G` |
| **Bag & Filter Counts** | Parenthetical or uppercase suffix | `BAG (2)` · `12 PIECES` |

---

## 3. Microcopy Patterns (Buttons, Forms, Empty & Error States)

| Context | Approved Atelier Copy | Avoid |
| :--- | :--- | :--- |
| **Primary Add Action** | `ADD TO BAG` / `ADDED TO BAG` | `Buy Now!`, `Grab Yours` |
| **Sold Out / Allocation** | `JOIN PRIVATE WAITLIST` | `Out of stock :(` |
| **Search Placeholder** | `SEARCH ARCHIVE, SKU, OR MATERIAL` | `What are you looking for today?` |
| **Empty Filter Result** | Headline: `No silhouettes match your selection.` · CTA: `RESET FILTERS` | `Oops! Nothing found here.` |
| **Empty Bag Drawer** | Headline: `Your bag is empty.` · Subcopy: `Explore the current season archive or private object editions.` · CTA: `VIEW COLLECTION` | `Your cart looks lonely!` |
| **Inline Field Error** | `ENTER A VALID CLIENT EMAIL ADDRESS` | `Invalid email!` |
| **Network / Sync Failure** | `UNABLE TO RETRIEVE ALLOCATION STATUS. TRY AGAIN.` · Action: `RETRY` | `Something went wrong, oops!` |
| **Clipboard Confirmation** | `ARCHIVE LINK COPIED` (reverts after `1.8s`) | `Copied to clipboard!!` |
| **Privacy / Packaging Note** | `COMPLIMENTARY ARCHIVAL BOX AND INSURED COURIER DELIVERY.` | `FREE SHIPPING ON ALL ORDERS!` |

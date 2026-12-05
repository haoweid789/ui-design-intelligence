# CONTENT.md — Haven — Hospitality & Stays Voice & Copy Guide (v2.2.0)

Haven's voice is warm, human, and transparent—grounded in concrete places, architectural materials, and honest all-in pricing rather than marketing superlatives or hidden resort jargon.

---

## 1. Voice & Tone Principles

- **Place-First Specificity**: Lead stay titles and descriptions with architectural materials, natural surroundings, and practical amenities (`"Cedar Glass Pavilion overlooking Arbor Ridge"`, `"Limestone courtyard cottage, 4-minute walk to Northstar Cove"`). Avoid inflated hype (`"ultimate dream getaway"`, `"world's best luxury escape"`).
- **Transparent Fee Language**: State nightly rates, cleaning fees, and local taxes plainly (`"Display total with taxes"`, `"$248 night · $809 before taxes"`, `"$906 total (3 nights incl. taxes)"`, `"You won't be charged yet"`). Never obscure mandatory charges until final checkout.
- **Human Microcopy & Sentence Case**: Keep headlines, navigation tabs, and buttons in approachable sentence case (`"Homes"`, `"Retreats"`, `"Local Guides"`, `"Reserve"`, `"Reset search filters"`, `"Message host"`). Reserve uppercase strictly for tiny `NEW` chips and `10px` popover eyebrows (`POPULAR DESTINATIONS`).

---

## 2. Tabular Numeric & Pricing Formatting

Apply `font-mono tabular-nums` to every numeric value so toggling `"Display total with taxes"` or adjusting guest steppers never jitters card geometry:

| Datum | Required Format | Example |
| :--- | :--- | :--- |
| **Nightly Rate** | Currency symbol + whole integer + `night` | `$248 night` |
| **Stay Total (Incl. Taxes)** | Currency symbol + comma total + explicit night count | `$906 total (3 nights incl. taxes)` |
| **Star Rating & Count** | Two decimal places paired with ink star | `★ 4.94 (186)` |
| **Date Windows** | Compact en-dash range + night shorthand | `May 14–16 · 2n` |
| **Guest & Bed Capacity** | Concise pluralized count | `4 guests · 2 beds` |
| **Occupancy & Host Metrics** | Whole percent or `< X hr` response | `84% occupancy · < 1 hr reply` |

---

## 3. UI State Copy Patterns

| State / Event | Approved Haven Microcopy |
| :--- | :--- |
| **Empty Search Grid** | Headline: `No stays match your dates and filters.` · Helper: `Try broadening your destination or switching to flexible weekend dates.` · CTA: `Reset search filters` |
| **Empty Wishlist** | Headline: `Save stays as you explore.` · Helper: `Tap the heart on any home or retreat to compare nightly rates side by side.` · CTA: `Browse stays` |
| **Clipboard Copy Success** | Icon toggles `Copy` → `Check` for `1.8s` + toast: `Stay link copied to clipboard.` |
| **Clipboard Fallback Error** | `Clipboard unavailable in this browser context.` |
| **Availability Feed Error** | `Live availability feed timed out (503). Showing last verified rates.` · CTA: `Retry` |
| **Pricing Form Validation** | `Enter a nightly rate between $35 and $12,000.` |
| **Archive Listing Confirm** | `Archiving removes this home from public search while keeping past payout receipts intact. Type ARCHIVE LISTING to confirm.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Brand & Host Names**: `Haven`, `Arbor Stays`, `Northstar Coast Cottages`, `Vesper Cliff Retreats`, `Kestrel Ridge Cabins`, `Helios Cove Houses`, `Cinder Pine Lodge`, `Meridian House`.
- **Approved Destinations**: `Northstar Coast`, `Arbor Ridge`, `Vesper Cliffs`, `Kestrel Valley`, `Helios Cove`, `Alder Harbor`.
- **Approved RFC 2606 Domains & Emails**: `stays.example.com`, `host@example.com`, `guest@example.com`.
- **Zero Trademark Policy**: Never reference external hospitality platforms, mobility brands, or third-party product trademarks anywhere in fixtures, screenshots, or documentation.
- **Overflow Protection**: Apply `truncate` and `min-w-0` on stay titles, location lines, and command-palette labels so long destination names never force horizontal scroll on `390px` viewports.

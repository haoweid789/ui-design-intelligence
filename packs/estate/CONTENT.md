# CONTENT.md — Estate — Real Estate & Property Voice & Copy Guide (v2.2.0)

Estate copywriting combines residential warmth with transparent financial rigor—bright, neighborhood-grounded, scannable, and completely free of vague brokerage clichés or borrowed third-party proof points.

---

## 1. Editorial Voice & Microcopy Principles

- **Neighborhood Clarity Over Hype**: Lead with concrete architectural and location facts (`"3 Bed Architectural Townhouse · North Hill District · 1,840 sq ft"`) instead of inflated filler (`"dream luxury paradise"`, `"once-in-a-lifetime opportunity"`).
- **Action-First Controls**: Label interactive buttons with clear residential actions (`"Schedule Viewing"`, `"Clear Search Filters"`, `"Save Property"`, `"Calculate Monthly Payment"`, `"Copy Listing Link"`). Avoid vague `"Submit"` or `"Learn More"` links.
- **Scannable Hierarchy**:
  - Hero display tagline: Short, welcoming, memorable (`"Believe in finding it"`).
  - Listing titles: Bed count + architectural style (`"Riverfront Glass Terrace Loft"`, `"Garden Courtyard Timber Villa"`).
  - Subtitles & helper copy: Single sentence clarifying fee assumptions (`"Includes estimated 1.1% annual property tax and $145/mo HOA."`).

---

## 2. Numeric, Currency & Property Spec Formatting

Every quantitative field MUST render in `font-mono tabular-nums`:
- **Purchase Prices**: Whole dollars with comma separators (`$685,000`, `$1,120,000`).
- **Monthly Leases & Mortgage Totals**: Prefix `$`, comma separators, explicit `/mo` suffix (`$4,200/mo`, `$3,845/mo`).
- **Floor Area & Lot Specs**: Explicit units (`1,840 sq ft`, `0.24 acres`, `$372/sq ft`).
- **Loan Terms & Rates**: Fixed two-decimal APR (`5.50%`, `6.25%`, `7.00%`) and explicit year units (`15 yr`, `30 yr`).
- **Neighborhood Scores & Beds/Baths**: Compact tabular counts (`★ 4.96`, `3` beds / `2` baths).

---

## 3. UI State Copy Templates

| UI State | Estate Copy Pattern |
| :--- | :--- |
| **Empty Search Results** | Heading: `No properties match those filters.` · CTA: `Clear Search Filters` |
| **Viewing Validation Error** | `Enter a valid email address (for example, buyer@example.com) to confirm your tour slot.` |
| **Clipboard Fallback** | `Clipboard access denied in this browser context.` |
| **Feed Unavailable Error** | `Listing feed temporarily unavailable (503). Showing last saved neighborhood rates.` · Action: `Retry` |
| **Delete Shortlist Confirm** | `Clearing your saved shortlist permanently removes 14 bookmarked properties and 3 price-drop alerts. Type DELETE SHORTLIST to confirm.` |
| **Copy Link Success** | Icon swaps `Copy` → `Check` for `1.8s` + toast `Listing link copied to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Brokerages & Brands**: `Estate`, `Northstar Homes`, `Meridian Realty`, `Alder Residential`, `Harborlight Properties`.
- **Approved Sample Districts & Streets**: `North Hill District`, `Harbor Quays`, `Meadowbrook Lane`, `Cedar Ridge`, `Oakview Terrace`.
- **Approved Sample Domains & Contacts**: `homes.example.com`, `agents@example.com`, `buyer@example.com` (RFC 2606 domains strictly).
- **Strict Brand Safety**: Never include third-party property portals, brokerage names, hospitality trademarks, or borrowed listing feeds anywhere in UI, seed JSON, or documentation.
- **Truncation Safety**: Apply `truncate` and `min-w-0` on listing titles, neighborhood addresses, and header tabs so long street names never trigger horizontal scroll on `390px` viewports.

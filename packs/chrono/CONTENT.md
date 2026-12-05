# CONTENT.md — Chrono Scheduling Voice, Formatting & Fixtures (v2.2.0)

Chrono copywriting is calm, concise, and time-respecting—designed to remove back-and-forth scheduling friction without hype or cluttered marketing jargon.

---

## 1. Editorial Voice & Microcopy Guidelines

- **Clarity Over Cleverness**: Lead with concrete scheduling outcomes (`"Where people find the time to meet."`, `"Zero double-bookings across four calendars."`, `"15-minute buffers enforced automatically."`) rather than vague buzzwords (`revolutionary`, `AI-powered magic`, `seamless synergy`).
- **Verb-First Action Labels**: Buttons and command palette entries begin with specific scheduling verbs (`Confirm Slot`, `Copy Mon to M–F`, `Jump to next available day`, `Reschedule booking`, `Connect CalDAV calendar`). Avoid generic `Submit` or `Click here`.
- **Compact Scannability**:
  - Eyebrow badges: 2–3 words (`Scheduling Engine`, `Working Hours`, `Round-Robin Routing`).
  - Card titles: Short noun phrases (`Architecture Sync`, `Product Discovery`, `Quarterly Review`).
  - Helper text: One concise sentence explaining timezone or notice-buffer behavior.

---

## 2. Time, Duration & Numeric Formatting

Apply `font-mono tabular-nums` across every quantitative and temporal label:
- **12h & 24h Slot Formats**: Zero-pad hours so slot rows align vertically (`09:30 AM`, `10:30 AM`, `01:00 PM` in `12h`; `09:30`, `10:30`, `13:00` in `24h`).
- **Durations & Buffers**: Use compact units (`15 min`, `30 min`, `45 min` in metadata; `0m`, `15m`, `30m` on compact buffer toggles).
- **Timezones**: Always show full IANA identifiers (`Asia/Ho_Chi_Minh`, `America/New_York`, `Europe/London`, `UTC`) rather than ambiguous abbreviations like `CST` or `BST`.
- **Booking Confirmation Readouts**: Combine date, slot, and timezone cleanly (`Confirmed for Dec 11, 10:30 AM · Asia/Ho_Chi_Minh`).

---

## 3. UI State Copy Patterns

| UI State | Approved Chrono Microcopy |
| :--- | :--- |
| **Empty Date** | Heading: `No open slots on this date` · Helper: `All windows for Dec 14 are reserved or outside host hours.` · CTA: `Jump to next available day` |
| **Validation Error** | `End time must be later than start time for Wednesday.` |
| **Calendar Sync Error** | `CALENDAR_SYNC_409: Primary CalDAV feed timed out after 8s. Busy events may be stale.` · Action: `Retry sync` |
| **Destructive Confirm** | `Deleting elena/30min cancels 4 upcoming links and invalidates embedded widgets. Type elena/30min to confirm.` |
| **Clipboard Action** | Button toggles `Copy link` → `Copied` for `1.8s` + toast `Booking link copied to clipboard.` |

---

## 4. Brand-Safe Sample Entities & Overflow Hygiene

- **Approved Sample Names & Orgs**: `Chrono`, `Northstar Product`, `Meridian Ops`, `Elena Rostova`, `Marcus Chen`, `Sora Takahashi`.
- **Approved Sample Links & Emails**: `chrono.example.com/elena/30min`, `elena@example.com`, `ops@example.com` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party trademarks or brand assets in booking links, integration lists, testimonials, or docs.
- **Mobile Truncation**: Apply `truncate` / `min-w-0` to long booking slugs, timezone selects, and confirmation banners so `390px` mobile layouts never overflow horizontally.

# APP_PATTERNS.md — Scuderia — Chiaroscuro Auto (v2.2.0)

All 11 screens follow a cohesive editorial and motorsport archive workflow for **Scuderia Valenti**: reading a chiaroscuro feature chapter, exploring four eras of coachbuilt heritage, auditing endurance paddock and restoration dossiers, and configuring editorial polarity and telemetry units.

---

## 1. Landing Page (Editorial Monograph)

- **Masthead Header**: Sticky `0px` bar featuring the wide-tracked `SCUDERIA VALENTI` masthead, 6 editorial view tabs, `Cmd+K` index trigger, and Chiaroscuro Dark / Gallery White polarity switch. Wraps cleanly to a two-row header at `@container (max-width: 1160px)` and compacts gracefully at `<= 520px`.
- **Chiaroscuro Hero Plate**: Full-bleed 16:9 `/images/hero-heritage.webp` studio render framed by a calibrated scrim, sweeping `2px` racing crimson rule, `Cormorant Garamond` display H1 (`THE 1964 BERLINETTA ARCHIVE`), sparse racing crimson primary CTA (`Explore Heritage`), and monochrome outline CTA (`Open Paddock Log`).
- **Interactive Circuit Telemetry Card**: Embedded `TrackTelemetryCard` switching live between `1964 Berlinetta`, `1987 Twin-Turbo`, and `2026 Hybrid LMH` lap traces on **Circuito Valenti**, updating sector splits, peak velocity, and redline RPM instantaneously.
- **Editorial Chapters, Palette Strip & FAQ**: Three numbered gallery essays, click-to-copy chiaroscuro palette swatches, smooth CSS-grid FAQ accordions, and direct install links.

## 2. Workspace (Heritage Era Timeline)

- **Era Selector Rail**: Four architectural tabs (`1960s`, `1980s`, `2000s`, `Hybrid Era`) switching the featured coachbuilt monograph live.
- **Interactive Engineering Profile**: Displays chassis designation, dry weight, peak output, torque & rev-ceiling comparison meters (`tabular-nums`), collector provenance summary, and a **Log Archive Dossier** form appending a custom inspection request directly into the Paddock ledger.

## 3. List / Activity (Paddock Endurance & Restoration Log)

- **Filter Toolbar**: Search input across chassis serial, event, driver/restorer, or notes + custom keyboard `ScuderiaSelect` category filter (`All Categories`, `Endurance`, `Restoration`, `Coachbuilt`, `Telemetry`) + active result tally.
- **Archival Ledger Table**: Monochrome `0px` hairline rows with sparse crimson position markers (`P1`, `P2`) and status badges (`Certified`, `Race Ready`, `In Restoration`, `Telemetry Logged`).
- **Empty State**: Clean bordered notice with `Reset Paddock Filters` primary CTA.

## 4. Detail View (Chassis Dossier Drawer)

- Slide-over `0px` silk drawer (`role="dialog" aria-modal="true"`, `isolation: isolate`) presenting stamped engine block matching number, circuit best lap split, curatorial restoration notes, and a button (`Inspect Era in Heritage`) linking straight back to the corresponding decade in Heritage.

## 5. Settings (Live Editorial & Telemetry Preferences)

- Grouped by target screens with draft, save confirmation, and default reset:
  - **Editorial Polarity** (Affects all screens): `Chiaroscuro Dark (#0a0a0a)` vs `Gallery White (#ffffff)`.
  - **Telemetry Units** (Affects Editorial, Heritage & Paddock): `Metric (km/h · Nm · kg)` vs `Imperial (mph · lb-ft · lb)`.
  - **Chapter Rules** (Affects Editorial & Heritage): Toggle racing crimson `2px` chapter rule accents (`On` / `Off`).
  - **Default Paddock Filter** (Affects Paddock): Custom `ScuderiaSelect` setting default category filter.

## 6. Docs / Archival Reference

- CLI and shadcn registry install boxes with live copy feedback (`Copied` for `1.8s`) and accessible clipboard error handling.
- Summary of all 27 UTF-8 pack files and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

## 7. Pricing (Concierge & Patronage Tiers)

- Three `0px` patronage tiers: **Archive Patron**, **Classiche Restoration** (accented by a single top crimson rule), and **Corse Clienti Program**, with Annual / Multi-Year retainer switch.

## 8. Auth (Archivist & Patron Credentials)

- Minimalist `0px` plinth sign-in card with patron dossier ID, passphrase field, inline validation messaging, and explicit simulated-auth notice.

## 9. Create / Edit Form (Paddock Dossier Request)

- Validated entry form inside Heritage allowing archivists to register a new chassis inspection or endurance bench record straight into Paddock state.

## 10. Empty, Loading & Error States

- **Loading**: Sharp monochrome plinth skeletons matching card proportions.
- **Empty**: Centered `0px` bordered plinth with `Archive` icon and reset button.
- **Error**: `1px solid var(--primary)` crimson alert frame with actionable retry or manual-copy guidance.

## 11. Footer

- Persistent `0px` hairline footer carrying the `SCUDERIA VALENTI` masthead, version badge (`v2.2.0`), 6 screen links, and a `Back to top` button.

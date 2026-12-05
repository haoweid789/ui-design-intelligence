# Showcase — Masonry Gallery — Content & Microcopy Guide (v2.2.0)

## 1. Editorial Voice

Showcase speaks like a calm museum curator paired with a sharp creative director:
- **Concise & Gallery-Led**: Keep UI labels short (`Explore`, `Talent`, `Save`, `Inspect Palette`) so copy never crowds artwork.
- **Specific Craft Vocabulary**: Name real design disciplines (`3D Sculpture`, `Type Systems`, `Packaging`, `Brand Identity`, `Spatial UI`, `Motion Study`) rather than vague marketing slogans.
- **Respectful Neutral Attribution**: Use original neutral studio and creator names (`Sora Atelier`, `Northstar Studio`, `Kestrel Type`, `Vesper Labs`, `Arbor Craft`, `Helios Motion`, `Cinder Foundry`, `Loomis Objects`) and RFC 2606 domains (`studio@northstar.example.com`).

---

## 2. Numeric Formatting & Tabular Rules

- Always apply `.sh-mono` (`font-variant-numeric: tabular-nums`) to likes, saves, impressions, hex swatches, aspect ratios, and studio rates.
- Format all counts `>= 1,000` cleanly with `.toLocaleString("en-US")` (`1,482`, `24,900`, `$145/hr`, `$2,400/mo`) — never unformatted numeric strings.
- Uppercase hex codes inside palette inspectors (`#D92B6B`, `#0D0C22`, `#F8F7F4`) with one-click copy confirmation (`Copied #D92B6B`).

---

## 3. Microcopy Patterns (Empty, Loading, Error, Confirmations)

- **Search Placeholder**: `Search shots, studios, or hex palettes...`
- **Empty Discovery State**:
  - Title: `No shots match those filters`
  - Body: `Try clearing a discipline tag or broadening your search term to explore all curated work.`
  - CTA: `Reset filters`
- **Clipboard Fallback**: `Clipboard blocked in this frame — select and copy #D92B6B manually.`
- **Settings Confirmation**: `Gallery preferences applied to Explore and Home for this session.`
- **Error Recovery**: `Could not load curated shots right now. Check your connection and retry.` + `Retry feed`

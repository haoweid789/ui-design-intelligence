# CONTENT.md — Obsidian Precision Voice, Microcopy & Sample Data (v2.2.0)

## 1. Editorial Voice & Tone Principles
- **Terse, High-Signal, Engineering-Native**: Say more with fewer words. Lead with concrete operational reality (`94.2% cycle velocity`, `14 ms sync latency`, `12 issues triaged`) rather than vague promotional adjectives (`revolutionary`, `seamless`, `game-changing`).
- **Active Verb Imperatives**: Actions start with direct verbs (`Create issue`, `Retry sync`, `Copy branch`, `Filter assigned`, `Save changes`). Keep button labels to 1–3 words.
- **Sentence Case Everywhere**: Headings, sidebar nav labels, badges, and button copy use sentence case (`Active cycle`, `Billed yearly`, `Inbox zero achieved`). Reserve ALL CAPS strictly for `10px`–`11px` monospace keycaps (`ESC`, `CMD`) and micro eyebrow telemetry labels.

## 2. Numeric & Technical Formatting
- **Monospace Tabular Alignment**: Every issue identifier (`NOR-412`, `ENG-884`), cycle count (`14 / 18`), latency (`18 ms p95`), pricing figure (`$11`, `$19`), percentage (`94.2%`), and relative timestamp (`4m ago`, `2026-12-04`) MUST render with `font-mono tabular-nums`.
- **Canonical Microcopy Patterns**:
  - **Empty Queue**: Title `Inbox zero achieved` · Subtitle `All assigned cycle issues have been triaged.` · Action `Create issue` (`C`).
  - **Sync Error**: `Sync connection interrupted (HTTP 503)` · Action `Retry sync`.
  - **Command Palette Prompt**: `Type a command or search issues...` · Empty `No matching commands.`
  - **Toast Feedback**: `Issue NOR-412 moved to Done` · Inline link `Revert`.

## 3. Brand-Safety & Sample Data Hygiene
- Use neutral, original workspace and organization names (`Northstar Core`, `Northstar`, `Meridian`, `Canopy`, `Vertex`) and RFC 2606 placeholder domains (`example.com`, `northstar.example.com`, `team@example.com`).
- Never embed third-party trademarks, company names, copyrighted product screenshots, or borrowed customer metrics in templates, seed fixtures, or documentation.

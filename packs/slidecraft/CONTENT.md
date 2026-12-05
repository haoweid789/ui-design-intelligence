# CONTENT.md — Slidecraft — AI Decks (v2.2.0)

Slidecraft copy is calm, confident, and focused on clarity of narrative—never bloated with hype words or filler.

---

## 1. Editorial Voice & Tone

- **Direct & Craft-Led**: Lead with what the presenter accomplishes (*"Draft a 5-slide board deck in minutes"*), not vague buzzwords.
- **Concise Slide Headlines**: Keep cover headlines under 9 words (`"Northstar Q4 Expansion"`) and slide subtitles under 18 words so 16:9 and 4:3 stages stay breathable.
- **Neutral Original Entities**: Always use brand-safe sample workspaces (`Northstar Studio`, `Kestrel Cloud`, `Arbor Health`, `Helios Energy`, `Meridian Labs`) and RFC 2606 links (`decks.example.com/northstar-q4`).

---

## 2. Tabular Telemetry & Number Formatting

- Format every integer >= `1,000` with `.toLocaleString("en-US")` (`1,420 views`, `$24,800 ARR`).
- Pad slide indices with a leading zero (`01 / 05`, `04 / 05`) in `JetBrains Mono`.
- Express deck durations with concise units (`2m 14s`, `84% completion`, `+18.4% QoQ`).

---

## 3. Microcopy Patterns

| Surface | Example Copy |
| :--- | :--- |
| Primary CTA | `Open slide editor`, `Start new deck`, `Present deck` |
| Search Input | `Search by deck ID, title, or owner...` |
| Empty Library State | `No decks match "Launch" and your current search.` + button `Reset filters` |
| Clipboard Success | `Copied share link decks.example.com/d/DECK-204` |
| Clipboard Failure | `Clipboard blocked — select the command text below to copy manually.` |
| Settings Save | `Settings saved to this preview session — Editor updated to 4:3 Classic.` |
| Sync Error Banner | `Could not refresh viewer analytics. Check network state and retry.` + button `Retry sync` |

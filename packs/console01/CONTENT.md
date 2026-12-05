# CONTENT.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Portal Voice & Editorial Personality

Console01 copy captures the **enthusiastic, technical, hardware-literate voice** of a 2001 enthusiast gaming portal:
- **Concrete specs over fluff**: Lead with frame rates (`60 FPS Locked`), memory block costs (`3 BLK`), player counts (`1–4P Split-Screen`), and clear unlock criteria.
- **Crisp hardware labels**: Keep tab names and badges tight (`CARTRIDGES`, `GUIDES`, `CLUB PASS`, `MEMORY CARD`, `64-BIT BUS`).
- **Direct action labels**: `Save to Memory Card`, `Eject Save`, `Open Guide Reader`, `Copy Cheat Code`, `Save Configuration`.

---

## 2. Tabular Formatting Rules

All quantitative console HUD values use `JetBrains Mono` (`font-variant-numeric: tabular-nums`):
- **Memory Blocks**: `7 / 16 BLK`
- **Review Scores**: `9.6 / 10`
- **Release Serials**: `C01-048`, `C01-092`
- **Large Counts / Prices**: Formatted via `.toLocaleString("en-US")` — e.g., `12,480 saves`, `$14.00 / mo`
- **Controller Combos**: Separated by middle dots in uppercase mono — e.g., `UP · UP · L1 · R1 · START`

---

## 3. Microcopy Templates (Empty, Error & Status)

- **Saved to Memory Card**: `"Starlight Rally 2001 saved to Memory Card (10 / 16 BLK used)."`
- **Memory Card Full Warning**: `"Memory Card full — eject a saved cartridge to free at least 3 BLK."`
- **Empty Guide Search**: `"No strategy guides match your current filter. Reset filters to view all codes."`
- **Settings Saved**: `"Faceplate configuration saved — halftone grid, LED glow & default genre updated."`
- **Clipboard Fallback**: `"Clipboard unavailable in this frame — highlight the code line above to copy manually."`

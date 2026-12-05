# APP_PATTERNS.md — Console01 — Y2K Chrome Web (v2.2.0)

Eleven production screen blueprints organized around one consistent 2001 gaming portal workflow: inspecting the `C01-X` cartridge library, managing 16-block Memory Card save slots, reading strategy guides and cheat codes, and customizing faceplate LED/halftone settings.

---

## 1. Landing Page & Circuit-Board Hero Card Blueprint

- **Beveled Carbon Header**: Glowing amber LED status dot, `CONSOLE01` bold condensed mark + `v2.2.0` badge, 6 nav tabs (`Home`, `Cartridges`, `Guides`, `Club Pass`, `Settings`, `Docs`), `⌘K` search switch, Dark/Light chrome toggle, and live Memory Card slot indicator (`7/16 BLK`).
- **Flagship Split Hero**:
  - Left column: Hardware release badge (`C01-X SYSTEM · 64-BIT PORTAL`), uppercase `Barlow Condensed` display headline, concise system narrative, glowing amber primary switch (`Browse Cartridges` — `#f59e0b` fill, `#120d00` dark ink), outlined chrome switch (`Strategy Archive`), and a 3-cell hardware spec strip (`64-BIT BUS`, `60 FPS LOCK`, `16 BLK SRAM`).
  - Right column: **Circuit-Board Cartridge Showcase Hero Card** featuring directional brushed-periwinkle bevel lighting, orthogonal schematic PCB traces (`#818cf8` / `#38bdf8`, paused offscreen), zero-collision opaque `rx="4"` hardware status pills, interactive 4-cartridge quick selector (`Starlight Rally 2001`, `Vesper Mecha Zero`, `Northstar Tactics DX`, `Kestrel Drift 64`), and 1-click `Save to Memory Card` button updating slot occupancy live.

## 2. Workspace — Interactive Cartridge Shelf & Memory Card Bay (`Cartridges`)

- **Genre Filter Strip**: Crisp 4px beveled tabs (`All`, `Racing`, `RPG`, `Tactics`, `Arcade`) initialized from saved Settings `Default genre`.
- **Selectable Cartridge Grid (`BevelCartridgeGrid`)**: Clicking any cartridge (`Starlight Rally 2001`, `Vesper Mecha Zero`, `Northstar Tactics DX`, `Kestrel Drift 64`, `Arbor Quest Chronicles`, `Helios Pinball DX`) highlights its slot and updates the right-hand **Cartridge Telemetry Inspector** (release serial `C01-048`, memory blocks required, players `1–4P`, review score `9.6 / 10`, frame rate, and `Save to Memory Card` / `Eject Save` toggle).
- **16-Block Memory Card HUD**: Visual 16-cell amber/indigo block array preventing overflow beyond 16 blocks with clear inline alert feedback.

## 3. Activity — Searchable Cheat & Strategy Archive (`Guides`)

- **Filter Toolbar**: Search input filtering by guide title, cartridge serial, or cheat code + custom keyboard **`Console01Select`** genre filter (`All`, `Racing`, `RPG`, `Tactics`, `Arcade`) initialized from Settings `Default genre` + live match counter.
- **Guide Ledger**: Scannable rows displaying Guide ID (`#GD-104`), cartridge title, genre chip, difficulty tag, button code preview in `.c1-mono`, and click-to-read trigger. Empty search states include a single amber `Reset Filters` button.

## 4. Detail — Strategy Guide & Code Reader Drawer

- Clicking any guide row opens a right slide-over beveled drawer displaying full walkthrough notes, exact directional/button combo block (`UP · UP · L1 · R1 · START`) with copy action, unlock reward description, and a `Load Cartridge in Vault` jump CTA. Closing with `Escape` preserves active filters.

## 5. Settings — Faceplate & Portal Preferences (Live Cross-Screen Propagation)

- Grouped by target screens (`Faceplate`, `Cartridges & Guides`) with draft controls, `Save Configuration` amber switch, and `Restore Defaults`:
  - **Show Halftone Dot Grid** (`true` / `false`): Immediately toggles `.c1-halftone` carbon dot texture across the entire portal.
  - **Amber LED Glow** (`true` / `false`): Immediately toggles glowing amber LED box-shadows and blink pulse across header & Hero HUD.
  - **Default Genre Filter** (`All` / `Racing` / `RPG` / `Tactics` / `Arcade`): Propagates live to both `Cartridges` and `Guides`.
  - **Faceplate Theme** (`Carbon Dark` / `Brushed Chrome Light`): Persists across all 6 screens.

## 6. Docs & Skill Pack Integration (`Docs`)

- CLI & shadcn install commands with live clipboard copy & graceful error fallback when clipboard access is restricted.
- Standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation, beveled palette swatch inspector, and 7-template catalog.

## 7. Pricing — Console01 Club Pass (`Club Pass`)

- Cadence toggle (`Monthly` / `Annual · Save 20%`) updating pass totals live across 3 beveled membership tiers (`Player Club`, `Gold Cartridge Club` highlighted with amber LED rim, `Arcade Cabinet Pass`).

## 8. Auth — Player Profile & Memory Sync Sign-In

- Compact beveled sign-in card with labeled Handle & Passcode inputs, inline validation feedback, and clear preview-mode simulation notice.

## 9. Create / Edit Form — Submit Speedrun Time or Cheat Tip

- Structured form with cartridge selector, category (`Any%`, `100%`, `Time Trial`), tabular time input (`01:42.38`), validation, and confirmation toast.

## 10. Empty, Loading & Error States

- **Loading**: Brushed-indigo inset pulse blocks matching exact cartridge slot geometry.
- **Empty**: Clear message naming active query/genre + amber `Reset Filters` bevel button.
- **Error**: Crisp coral-bordered alert bar (`--destructive`) with `Retry` switch and zero stack noise.

## 11. Footer Faceplate

- Deep carbon `#10121d` faceplate footer with beveled top edge, `Console01 — Y2K Chrome Web` version badge (`v2.2.0`), direct links to all 6 preview screens, standard internal documentation routes (`/docs/quickstart`, `/docs/tokens`), top-jump switch, and neutral metadata (`console01.example.com`).

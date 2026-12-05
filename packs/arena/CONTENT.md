# Arena — Console Store Content & Microcopy Guide (`CONTENT.md` v2.2.0)

Arena speaks with **crisp hardware precision and player-first clarity**: technical where frame pacing and acoustics matter, restrained where imagery carries the story, and completely free of exaggerated hype clichés.

---

## 1. Voice & Copy Principles

- **Show Real Numbers, Not Vague Adjectives**: Prefer `"4K Native · 120 Hz VRR · 0.8 ms wireless polling"` over `"blazing-fast next-level performance"`.
- **Action-First Pill Labels**: Keep pill CTAs to 2–3 decisive words (`Explore Library`, `Reserve Bundle`, `Inspect Title`, `Save Preferences`, `Reset Filters`).
- **Neutral Original World-Building**: Use clean, non-trademarked titles (`Helios Drift`, `Kestrel Protocol`, `Valkyrie Zero`, `Solstice Tactics`, `Ironclad Rally`, `Aurelia Sanctum`, `Cinder Horizon`, `Echo Sector 9`) and studios (`Northstar Interactive`, `Vesper Foundry`, `Arbor Works`, `Loomis Games`, `Meridian Soft`, `Helios Forge`) plus RFC 2606 addresses (`support@example.com`).
- **Hardware Terminology Hygiene**: Describe tactile features accurately as `"adaptive resistance triggers"`, `"dual-actuator haptics"`, `"2.4 GHz low-latency wireless"`, and `"USB-C direct mode"`.

---

## 2. Regional Pricing & Tabular Formatting

All numeric telemetry and currency figures MUST use `JetBrains Mono`, `font-variant-numeric: tabular-nums`, and `.toLocaleString("en-US")`:

| Store Region | Currency Format | Console Base Example | Full-Price Title Example |
| :--- | :--- | :---: | :---: |
| `US` (United States) | `$X,XXX` (`USD`) | `$549` | `$69` |
| `EU` (Europe) | `€X,XXX` (`EUR`) | `€579` | `€74` |
| `JP` (Japan) | `¥XX,XXX` (`JPY`) | `¥79,980` | `¥9,680` |

- Never render unformatted concatenated strings like `$79980` or `1000Hz`—always write `¥79,980` and `1,000 Hz`.

---

## 3. Standard State Microcopy

| State | Headline | Body Copy | Primary Action |
| :--- | :--- | :--- | :--- |
| **Empty Search** | `No titles match your filters` | `Try clearing the genre filter or searching by release ID (for example, AR-104).` | `Reset Filters` |
| **Settings Saved** | `Storefront preferences updated` | `Active region, frame-rate badges, and default genre filter now apply across Library and Releases for this session.` | `Open Library` |
| **Bundle Reserved** | `Bundle reservation ready` | `Simulated preview checkout recorded for your selected NX-9 console and add-ons. No live order was placed.` | `Reset Bundle` |
| **Clipboard Blocked** | `Clipboard permission blocked` | `Select the CLI command directly and copy with your keyboard shortcut.` | `Dismiss` |
| **Error State** | `Catalog sync interrupted` | `Unable to refresh launch dates right now. Retry to reload the release calendar.` | `Retry Sync` |

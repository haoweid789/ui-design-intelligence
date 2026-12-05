# CONTENT.md — Blitz Arcade Voice, Telemetry Copy & Sample Fixtures (v2.2.0)

Blitz copywriting delivers punchy, zero-friction arcade immediacy paired with verifiable, monospace gameplay telemetry.

---

## 1. Arcade Voice & Microcopy Rules

- **Instant-Play Clarity**: Lead with direct action verbs and frame-ready specs (`"PLAY INSTANTLY"`, `"READY UP & JOIN MATCH"`, `"60FPS WEBGL CONTAINER · ZERO INSTALL"`). Avoid sluggish corporate phrasing (`"Proceed to launch experience"`, `"Submit request"`).
- **Scannable HUD Labels**:
  - Genre / rarity badges: 1–2 uppercase words (`HOT`, `2P`, `NEW`, `EPIC`, `RANKED`).
  - Section headings (`Space Grotesk`): Concise 2–4 word arcade headers (`Trending Arenas`, `Quick Match Lobbies`, `Weekend Drift Cup`).
  - Helper text: Single crisp sentence explaining keyboard/controller support or squad limits.

---

## 2. Telemetry, Numeric & Code Formatting

Every quantitative HUD value uses `font-mono tabular-nums`:
- **Player Counts**: Comma-separated integers (`2,840`, `3,180`, `14,820 online`).
- **Network Latency**: Compact unit suffix without wrapping (`18ms`, `34ms`, `22ms`).
- **Room & Invite Codes**: Uppercase alphanumeric hyphenated tokens (`ORBIT-882`, `HEXA-409`, `DRIFT-71K`).
- **Player Progression**: Compact prefixed level tags (`LVL 12`, `RANK #14`, `+240 XP`).

---

## 3. UI State Copy Templates

| UI State | Blitz Copy Pattern |
| :--- | :--- |
| **Empty Favorites** | Title: `No favorite arenas pinned yet` · Body: `Star any browser game during play to pin instant 1-click relaunch tiles here.` · CTA: `Browse Trending Games` |
| **Room Code Validation** | `Room code must follow WORD-000 format (letters, digits, and one hyphen).` |
| **Server Disconnect Error** | `SOCKET_DROP (1006): Matchmaking relay na-east-2 timed out after 5s.` · Action: `Reconnect` |
| **Clipboard Confirmation** | Inline toggle `ROOM: ORBIT-882` → `COPIED` for `1.8s` (or `COPY FAILED` if clipboard permissions are blocked). |
| **Destructive Reset** | `Resetting local saves clears guest high scores, favorites, and custom keybinds on this browser. Type RESET to confirm.` |

---

## 4. Brand-Safe Sample Entities & Overflow Hygiene

- **Approved Portal & Game Titles**: `Blitz`, `Orbit Drift Turbo`, `Hexa Siege .IO`, `Prism Shift Logic`, `Neon Courier`, `Solar Rally X`, `Pulse Breaker`.
- **Approved Player Handles & Domains**: `ApexDrift`, `NovaPixel`, `KiteVector`, `VeloSpark`, `player@example.com`, `portal.example.com` (RFC 2606 domains only).
- **Strict Brand Safety**: Never reference third-party game portals, third-party publisher franchises, or external trademarks in UI copy, docs, or sample arrays.
- **Mobile Truncation**: Apply `truncate` and `min-w-0` to game titles, player handles, and room headers so long handles never trigger horizontal scroll on `390px` viewports.

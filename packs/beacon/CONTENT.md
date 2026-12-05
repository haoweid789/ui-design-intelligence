# CONTENT.md — Beacon Voice, Microcopy & Sample Data (v2.2.0)

Beacon copy sounds like a **sharp, keyboard-obsessed systems engineer**: brief, factual, zero marketing bloat, anchored in measurable latency, exact shortcut chords, and clear utility outcomes.

---

## 1. Editorial Voice & Tone Principles

- **Lead with Speed & Keyboard Mechanics**: Favor direct verbs and verifiable figures (`11ms cold start`, `142k weekly installs`, `42 active extensions`, `Zero-knowledge E2E sync`) over vague superlatives (`revolutionary`, `game-changing`, `seamless magic`).
- **Keep Copy Compact**: Hero headlines stay at `3–7` punchy words; hero subtitles stay under `54ch` (`1–2` sentences); extension card descriptions clamp cleanly to `2` concise lines.
- **Format Technical Data Consistently**:
  - Hotkey chords: Always display standard modifier symbols inside `<HotkeyChord />` (`⌘ Space`, `⌘ K`, `⌥ ↵`, `⇧ ⌘ V`, `Esc`)—never inline raw text brackets like `[Cmd+K]`.
  - Numbers & telemetry: Always apply `font-mono tabular-nums` (`14,820`, `11ms`, `$16 / month`, `v2.2.0`).
  - CLI commands: Present in copyable monospace blocks (`npx uikits-md add beacon --platform all --out .`).

---

## 2. Canonical Microcopy Patterns

| Surface | Preferred Copy | Avoid |
| :--- | :--- | :--- |
| **Search Placeholder** | `Type to filter entries...` | `Search everything here!` |
| **Empty Search State** | `No matching entries. Press Escape to clear filters.` | `Oops! Nothing found :(` |
| **Hotkey Conflict Alert** | `Shortcut ⇧ ⌘ V is already bound to Clipboard History.` | `Invalid shortcut error.` |
| **Extension Install CTA** | `Install` -> `Installed` | `Get Started Now!` |
| **Sync Error Banner** | `Extension registry sync timed out after 5s.` + `Retry Sync` | `Something went wrong.` |
| **Destructive Confirmation** | `Type DELETE WORKSPACE to purge local hotkeys and cloud presets.` | `Are you sure?` |

---

## 3. Strict Brand-Safety & Approved Sample Catalog

All templates, demos, and previews MUST remain 100% free of third-party trademarks, external product names, or borrowed proof points. Use neutral original entities and RFC 2606 domains:
- **Approved Product / Extension Names**: `Beacon`, `Canopy Index`, `Northstar Sync`, `Meridian Notes`, `Harbor Snippets`, `Prism Swatch`, `Relay Window Grid`.
- **Approved Handles & Domains**: `@beacon`, `@northstar`, `@meridian`, `hello@example.com`, `https://docs.example.com`.
- **Approved Local Media Paths**: `/media/beacon-crimson-beams.webp`, `/previews/beacon-hero.webp`, `/generated/beacon-*.webp`.

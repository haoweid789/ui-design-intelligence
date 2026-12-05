# CONTENT.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Brand Voice & Tone

Workgrid's voice is **crisp, structured, and action-oriented**—built for product managers, engineering leads, and operations coordinators who need immediate clarity without fluff. Status labels are always `1–2` words (`Working`, `Stuck`, `Done`, `Review`, `Planned`) so narrow table cells never wrap awkwardly.

- **Clear Board Action Verbs**: `Add Item`, `Cycle Status`, `Switch View`, `Post Update`, `Save Settings`.
- **Specific Operational Descriptions**: Prefer *"4 of 7 deliverables complete across Q4 Platform Launch"* over *"Boost team productivity"*.
- **Explicit Sample Boundaries**: Mark preview forms and board mutations as session-local demo data.

---

## 2. Numerals, Budgets & Formatting Rules

1. **Tabular Numerals Everywhere**: Wrap item IDs (`WG-401`), budgets (`$18,500`), sprint points (`13 pts`), counts (`7 items`), and completion ratios (`57%`) in `.wg-mono` (`font-variant-numeric: tabular-nums`).
2. **Locale Formatting**: Always format currency and integers >= 1,000 via `.toLocaleString("en-US")` (`$148,500`, `1,240 items` — NEVER `$148500`).
3. **Zero Truncated Status Labels**: Status cell pills maintain `white-space: nowrap` and `min-width` sufficient for `Working`, `Review`, `Stuck`, and `Done`.

---

## 3. Microcopy Templates (Empty, Error, Confirmation)

| State | Headline | Body Copy | Action CTA |
| :--- | :--- | :--- | :--- |
| **Empty Board Filter** | `No items match this view` | `Adjust your search text or switch status filters to view all group items.` | `Reset filters` |
| **Inline Add Validation** | `Enter an item title` | `Give the deliverable a concise title before adding it to the board.` | — |
| **Sync Error Banner** | `Board update paused` | `Could not confirm latest row order. Local edits are preserved.` | `Retry sync` |
| **Status Cycled Live Note** | `Status updated to Done` | `Group completion rollup recalculated automatically.` | — |
| **Settings Saved Toast** | `Workspace preferences saved` | `Row height, avatar visibility, and default filter updated across Boards and Updates.` | `Dismiss` |
| **Clipboard Fallback** | `Clipboard unavailable` | `Copy the highlighted command manually with Cmd/Ctrl+C.` | — |

---

## 4. Neutral Sample Entities

Use only clean, brand-safe fictional organizations and RFC 2606 domains:
- Organizations & Teams: `Northstar Product`, `Kestrel Infra`, `Vesper Growth`, `Arbor Finance`, `Helios Design`, `Cinder Retail`, `Loomis Support`.
- Contacts: `maya@northstar.example.com`, `devon@kestrel.example.com`, `priya@vesper.example.com`.

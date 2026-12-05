# CONTENT.md — Folio — Block Workspace Voice, Microcopy & Fixtures (v2.2.0)

Folio copywriting reads like an attentive team editor: calm, structured, plainspoken, and free of exaggerated marketing buzzwords.

---

## 1. Editorial Voice & Scannable Structure

- **Human-First Clarity**: Lead with direct utility (`"A shared brain for your team and agents."`, `"Write once, query anywhere."`) rather than hollow hype (`revolutionary`, `game-changing`, `hyper-synergistic`).
- **Action-Oriented Controls**: Use concise verb phrases on buttons and slash commands (`Insert block`, `New database item`, `Publish to teamspace`, `Retry sync`, `Export markdown`). Avoid vague `Submit` or `Click here`.
- **Hierarchy Discipline**:
  - Document titles: Concrete nouns and dates (`Q1 Product Spec & Agent Notes`, `Release Readiness Rollup`).
  - Callout blocks: One concise sentence summarizing key context or a guardrail (`<= 18` words).
  - Prose width: Keep reading paragraphs under `68ch` (`~2–4` lines per block) so pages stay calm and skimmable.

---

## 2. Numeric, Timestamp & Identifier Formatting

Apply `font-mono tabular-nums` to every quantitative string or metadata token:
- **Rollups & Progress**: Format cleanly (`COUNT: 4 pages`, `SUM POINTS: 21`, `2/3 done`, `142 workspace pages`).
- **Timestamps**: Use compact relative markers (`Edited 2m ago`, `Synced 14s ago`) or ISO-8601 dates (`2026-12-04`) in audit tables.
- **Record IDs & Slash Commands**: Prefix database items (`DB-101`, `PG-042`) and slash actions (`/callout`, `/todo`, `/code`) in monospace chips.

---

## 3. UI State Copy Templates

| UI State | Folio Copy Pattern |
| :--- | :--- |
| **Empty Database** | Title: `No pages in this view` · Body: `Add a spec, task, or meeting note to start tracking progress and point rollups.` · CTA: `Create first item` |
| **Empty Search (`⌘K`)** | `No matching pages or commands. Try searching by tag, owner, or slash action.` |
| **Validation Error** | `Workspace slug must use lowercase letters, numbers, and hyphens only.` |
| **Sync Error Banner** | `SYNC_INTERRUPTED: Changes are saved locally and could not reach Northstar Cloud.` · Action: `Retry Sync` |
| **Danger Zone Confirm** | `Archiving northstar-wiki moves 142 pages and 6 linked databases to read-only storage. Type northstar-wiki to confirm.` |

---

## 4. Brand-Safe Sample Entities & Truncation Hygiene

- **Approved Sample Workspaces & Teams**: `Folio`, `Northstar Wiki`, `Meridian Docs`, `Alder Studio`, `Boreal Handbook`.
- **Approved Sample Contributors & Domains**: `Elena`, `Marcus`, `Sora`, `Devon`, `alex@example.com`, `docs.example.com` (RFC 2606 domains exclusively).
- **Strict Brand Safety**: Never include third-party trademarks, company names, or borrowed product proof points anywhere in sample rows, headings, or docs.
- **Overflow Hygiene**: Apply `truncate` and `min-w-0` on breadcrumbs, topbar workspace titles, and page tree items so long document names never trigger horizontal scroll on `390px` viewports.

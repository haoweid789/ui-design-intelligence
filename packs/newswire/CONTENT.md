# CONTENT.md — Newswire Editorial Voice & Microcopy Guide (v2.2.0)

## 1. Editorial Voice & Tone

Newswire writes with **wire-service clarity**: factual, clipped, active-voice journalism free of marketing hyperbole or casual filler.

- **Headlines**: Present-tense, specific, and scannable in 6–12 words. Lead with the actor and action (`"Central banks hold corridor rates as trade volumes rebound"`).
- **Decks / Subheads**: One concise sentence supplying verified quantitative context or geographic scope.
- **Section Eyebrows**: Short 1–2 word uppercase desk identifiers (`TOP STORIES`, `LIVE WIRE`, `WORLD`, `ECONOMY`, `MOST READ`).
- **Buttons & Actions**: Direct verbs (`Read dispatch`, `Save story`, `Open Live Wire`, `Reset filters`, `Subscribe`). Avoid clever puns or exclamation marks.

---

## 2. Datelines, UTC Timestamps & Tabular Numerals

Every dispatch metadata strip follows a strict, machine-scannable syntax in `JetBrains Mono` with `.nw-tabular`:

- **Dateline Format**: `CITY / BUREAU CODE · HH:MM UTC` (example: `GENEVA · NW-GVA-04 · 14:22 UTC`).
- **Most Read Numerals**: Zero-padded two-digit indices (`01`, `02`, `03`, `04`, `05`) aligned left of headlines.
- **Counts & Metrics**: Always format integers `>= 1,000` with explicit locale grouping (`.toLocaleString("en-US")`, e.g. `14,820 readers`, `$144/yr`)—never unformatted digits like `14820`.
- **Relative Recency**: Pair exact UTC time with concise recency (`2m ago`, `14m ago`, `1h ago`) so global desks share one reference clock.

---

## 3. Sample Entities & Brand-Safe Naming

Never use real third-party publications, wire agencies, or real breaking tragedies in sample data. Use neutral fictional bureaus and institutions:

- **Brand**: `Newswire Global` (`newswire.example.com`, `desk@newswire.example.com`)
- **Bureaus & Desks**: `Northstar Bureau (London)`, `Meridian Desk (Geneva)`, `Kestrel Markets (Singapore)`, `Arbor Climate Lab (Oslo)`, `Helios Policy Desk (Ottawa)`
- **Correspondents**: `Nadia Farouk`, `Kenji Takahashi`, `Tomasz Kowalski`, `Claire Beaumont`, `Samuel Osei`, `Elena Morales`

---

## 4. Empty, Confirmation & Error Microcopy

- **Empty Filter**: `"No dispatches match your current search and desk filter."` + CTA `"Reset filters"`.
- **Bookmark Saved**: `"Saved to reading list · 4 stories"` (announced via polite live region).
- **Clipboard Success**: `"Command copied to clipboard."`
- **Clipboard Fallback Error**: `"Clipboard access unavailable—select and copy the command manually."`
- **Feed Sync Error**: `"Live wire feed interrupted. Showing cached dispatches from 14:18 UTC."` + CTA `"Retry sync"`.

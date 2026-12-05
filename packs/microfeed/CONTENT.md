# CONTENT.md — Microfeed — Social Stream Voice & Microcopy Guide (v2.2.0)

## 1. Editorial Voice & Tone

Microfeed gets out of the reader's way. Interface copy is calm, concise, lowercase-friendly where natural, and completely free of hype adjectives or robotic exclamation marks.

- **Direct over clever**: Use `"Publish"`, `"Reply"`, `"Mentions"`, `"Reset filters"`, and `"Save preferences"` rather than bloated promotional verbs.
- **No shouty uppercase chrome**: Keep headings, navigation labels, and pill buttons in crisp sentence case (`"Home"`, `"New post"`, `"Verified Pro"`). Reserve uppercase tracking (`0.06em`) strictly for tiny `11px` monospace metadata labels (`"ATTACHED DISPATCH NOTE"`).
- **Neutral sample world**: Always author realistic community copy using neutral fictional personas (`Nora Lin @nora.lin`, `Tomas Reed @tomas.reed`, `Sana Khoury @sana.khoury`, `David Okafor @david.okafor`, `Keiko Mori @keiko.mori`, `Arbor Labs @arbor.labs`, `Northstar Design @northstar.design`) and `example.com` links.

---

## 2. Tabular Numeric Formatting Rules

Every metric in Microfeed uses `JetBrains Mono` with `font-variant-numeric: tabular-nums` (`.mf-tabular`):

| Metric Type | Formatting Standard | Example |
| :--- | :--- | :--- |
| **Engagement Counts** | Always format `>= 1,000` with `.toLocaleString("en-US")` | `1,420` (never `1420`) |
| **Relative Timestamps** | Compact single-unit suffixes (`just now`, `4m`, `2h`, `1d`) | `14m` |
| **Exact Timestamps** | ISO-adjacent 24h UTC clock (`HH:MM UTC`) | `14:22 UTC` |
| **Character Budget** | Live countdown integer (`280` → `0`, negative in red) | `248` / `-12` |
| **Pricing & Velocity** | Clear currency symbol + unit, comma-grouped thousands | `$9 / mo`, `1,840 posts/hr` |

---

## 3. Microcopy Recipes for Core States

| State | Headline / Label | Supporting Copy | Primary Action |
| :--- | :--- | :--- | :--- |
| **Inline Composer Placeholder** | — | `"What are you shipping or reading today?"` | `"Publish"` |
| **Empty Search / Filter** | `"No matching posts in this stream"` | `"Try a broader keyword or clear your active activity filter."` | `"Reset filters"` |
| **Composer Empty Error** | — | `"Write a short note before publishing to the stream."` | Focus textarea |
| **Character Limit Exceeded** | — | `"Keep posts within 280 characters."` | Highlight count |
| **Post Published Toast** | `"Published to stream"` | `"Visible at the top of Home and Following."` | — |
| **Settings Saved Toast** | `"Preferences applied"` | `"Hairline density, timestamps, and theme updated for this session."` | — |
| **Clipboard Fallback** | `"Copy unavailable"` | `"Select the command text manually to copy."` | — |
| **Sync Error Banner** | `"Could not refresh stream"` | `"Showing cached entries from 2 minutes ago."` | `"Retry sync"` |

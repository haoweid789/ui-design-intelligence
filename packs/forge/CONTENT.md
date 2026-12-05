# CONTENT.md — Forge — AI Code IDE Voice, Tone & Microcopy (v2.2.0)

## 1. Editorial Voice & Engineering Tone

Forge speaks like a senior systems engineer writing crisp commit messages and RFCs: direct, grounded, calm, and verifiable. Copy respects developer time and never relies on hype adjectives or vague marketing fluff.

- **Quiet Authority**: Favor concrete verbs and measurable outcomes (`Review multi-file patches hunk by hunk`, `Run commands in isolated blocks`) over inflated claims (`Revolutionary AI magic`, `10x your coding overnight`).
- **Sentence-Case Precision**: Use sentence case across navigation links, pane titles, button labels, and tooltips (`Apply accepted hunks`, `Copy command output`, `Show unchanged context`). Reserve uppercase strictly for `10.5px`–`11px` monospace eyebrows (`PATCH QUEUE`, `EXIT 0`, `BRANCH`).
- **Brand-Safe Examples**: Use original neutral repository and team names (`northstar-engine`, `kestrel-cli`, `vesper-runtime`, `arbor-sdk`, `helios-worker`, `cinder-ui`) and RFC 2606 domains (`api.forge.example.com`, `dev@northstar.example.com`).

---

## 2. Microcopy & Action Button Grammar

| Surface | Good Copy | Avoid |
| :--- | :--- | :--- |
| Primary diff button | `Apply 3 accepted hunks` | `Submit` / `Do it` |
| Hunk accept / reject | `Accept` · `Reject` | `Approve AI change!` · `No thanks` |
| Terminal copy confirmation | `Copied` (reverts after `1.6s`) | `Successfully copied to clipboard!` |
| Command palette placeholder | `Jump to file, hunk, or command...` | `Ask anything...` |
| Terminal prompt placeholder | `Run command (e.g. npm test, git status)...` | `Type here...` |
| Theme toggle label | `Switch to light theme` / `Switch to dark theme` | `Toggle` |

---

## 3. Tabular Numbers, Timestamps & Technical Formatting

- **Always set numeric telemetry in `font-mono tabular-nums`**:
  - Line numbers: right-aligned `3–4ch` columns (`42`, `43`, `108`) inside `--fg-gutter`.
  - Diff counts: compact signed pairs (`+18 / -4`), never spelled out as `"18 additions and 4 deletions"` inside tight toolbars.
  - Durations: `142 ms` under 1 second, `1.84 s` at or above 1 second, keeping a single space between number and unit.
  - Exit codes: `EXIT 0` (emerald pass), `EXIT 1` / `EXIT 2` (rose fail).
  - Commit SHAs: 7-character lowercase hex (`a9f4c12`).
  - Percentages & rates: single decimal (`94.2%`, `99.98%`).

---

## 4. Empty, Loading & Error Copy Patterns

- **Loading**: State the exact active operation (`Indexing workspace symbols…`, `Running unit test suite…`) rather than `"Loading..."`.
- **Empty Queue**: Calm title + actionable recovery (`No pending patch hunks` — `Run an agent task or switch branches to inspect staged diffs.` + `New Agent Task`).
- **No Search Results**: Echo the missing scope cleanly (`No matching files or commands for "foo". Press Esc to clear.`).
- **Actionable Errors**: Identify the failing subsystem, status/code, and direct recovery action (`TypeScript worker exited with code 2 · Check tsconfig path or restart the language service.` + `Restart Worker`).

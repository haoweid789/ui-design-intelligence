# CONTENT.md — Synthesizer (`uikit-synthesizer` v2.2.0)

## 1. Editorial Voice & Tone

Synthesizer speaks like an experienced mastering engineer writing concise liner notes: calm, precise, concrete, and unhurried.

- **Direct & Acoustic**: Prefer `"Generate Speech"`, `"48.0 kHz PCM"`, `"118 ms time to first byte"`, and `"Sculpt stability and vocal clarity"` over hype phrases like `"Revolutionary AI magic"` or `"Supercharge your audio"`.
- **Sentence-Case Titles**: Set `Instrument Serif` headlines in sentence case with short, rhythmic clauses (`"Human timbre, streamed in milliseconds."`, `"Sculpt vocal delivery in real time."`).
- **Neutral Original Entities**: Use original studio names (`Synthesizer`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`) and RFC 2606 domains (`api.synthesizer.example.com`). Never reference external real-world brands or copyrighted scripts.

---

## 2. Tabular Numerals & Formatting Rules

Apply `.sy-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`) to every changing metric:

- **Timecodes**: Zero-padded `MM:SS.d` (`00:08.4`, `01:12.0`).
- **Latency**: Integer milliseconds (`118 ms`, `94 ms TTFB`).
- **Sample Rates**: Fixed precision (`44.1 kHz`, `48.0 kHz`).
- **Large Counts & Pricing**: Always format integers `>= 1,000` with `.toLocaleString("en-US")` (`150,000 chars`, `1,000,000 chars/mo`, `$29/mo`). Never run raw concatenated digits like `$150000`.

---

## 3. Microcopy Patterns

| Surface | Good Microcopy | Avoid |
| :--- | :--- | :--- |
| Primary Hero CTA | `Open Voice Lab` | `Get Started Free Now!` |
| Synthesis Action | `Generate Speech` | `Submit` |
| Empty Generations Search | `No renders match "German" in your studio archive.` + `Reset filters` | `No data found.` |
| Synthesis Error | `Audio synthesis timed out at 48 kHz. Retry or reduce script length.` + `Retry render` | `Something went wrong (500).` |
| Settings Saved Toast | `Studio settings applied — 48.0 kHz PCM active across Voice Lab and Generations.` | `Saved!` |
| Clipboard Fallback | `Clipboard access blocked. Select the command above to copy manually.` | Silent failure |

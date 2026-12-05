# CONTENT.md — Tempo — Audio Studio Voice, Microcopy & Formatting (v2.2.0)

## 1. Studio Voice & Tone

Tempo speaks like a calm mastering engineer: direct, tactile, and free of hype. Let the tracks, stems, and sound quality carry the emotion while UI labels stay short, scannable, and exact.

- **Active & Concrete**: Prefer `"Play queue"`, `"Isolate vocals"`, `"Export 24-bit FLAC"`, and `"Normalize to -14 LUFS"` over vague slogans like `"Unleash sonic magic"` or `"Supercharge your audio workflow"`.
- **Compact Label Economy**: Navigation items stay 1–2 words (`Listen`, `Queue`, `Stems`, `Analytics`, `Settings`). Primary pill CTAs stay 2–3 words (`Open Studio`, `Play Session`, `Bounce Stems`).
- **Achromatic Honesty**: Report real studio metrics—sample rate, bit depth, BPM, integrated loudness, and duration—without exclamation marks or promotional superlatives.

---

## 2. Tabular Numeric & Audio Metadata Formatting

Every numerical audio metric MUST use `font-mono tabular-nums` (`.tm-mono`) and follow strict unit formatting:

| Metric | Format Pattern | Good Example | Avoid |
| :--- | :--- | :--- | :--- |
| **Track Duration / Timecode** | `MM:SS` (zero-padded) | `03:42` · `01:18 / 04:05` | `3:42`, `3m 42s` |
| **Tempo (BPM)** | Integer + `BPM` | `118 BPM` | `118.0 bpm` |
| **Integrated Loudness** | Signed 1-decimal + `LUFS` | `-14.0 LUFS` | `-14 lufs` |
| **True Peak / Gain** | Signed 1-decimal + `dBTP` / `dB` | `-1.1 dBTP` · `+2.4 dB` | `1.1db` |
| **Sample Rate / Bit Depth** | Integer + `kHz` · `bit` | `48 kHz · 24-bit` | `48000hz/24b` |
| **Stream Counts** | Compact comma or `K`/`M` | `42,810` · `1.4M plays` | `42810.00` |
| **Queue Row Index** | Two-digit zero-padded | `01`, `02`, `12` | `#1`, `1.` |

---

## 3. Microcopy Recipes (Empty, Loading, Error & Confirmation)

- **Search Placeholder**: `"Filter by track, artist, or stem tag..."`
- **Command Palette Placeholder**: `"Jump to track, stem room, or studio action..."`
- **Empty Filtered Queue**:
  - Title: `"No tracks match your filter"`
  - Body: `"Try another artist, BPM range, or clear active stem filters."`
  - Action Pill: `"Reset Filters"`
- **Audio Stream Error**:
  - Banner: `"Stream buffer interrupted on the studio node. Your queue position is saved."`
  - Action Pill: `"Reconnect Stream"`
- **Stem Bounce Confirmation (Toast)**:
  - `"Exported 4 lossless stems for Midnight Tape Loop (48 kHz · 24-bit)."`
- **Destructive Confirmation**:
  - Title: `"Remove track from session queue?"`
  - Confirm CTA: `"Remove Track"` (never `"Yes"` or `"OK"`).

---

## 4. Original Naming & Brand Hygiene

Always author sample tracks, studios, playlists, and endpoints with original fictional names (`Northstar Audio`, `Kestrel Quartet`, `Vesper & Northstar`, `Arbor Modular`, `Helios Ensemble`, `Cinder Trio`, `Late Session IV`, `Acoustic Studies`) and RFC 2606 domains (`studio@tempo.example.com`, `https://api.tempo.example.com/v1`). Never include real-world copyrighted song titles, commercial artists, or third-party service brands.

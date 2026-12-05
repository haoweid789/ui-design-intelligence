# CONTENT.md — Modelhub — Open ML Registry Voice, Tone & Microcopy (v2.2.0)

## 1. Editorial Voice & Open-Science Tone

Modelhub writes like a clear model card author and systems maintainer: factual, compact, reproducible, and free of hype. Developers visit an ML registry to inspect parameter budgets, verify SHA checksums, check licenses, copy CLI commands, and benchmark latency — every word should shorten the path to running weights.

- **Artifact-First Clarity**: Lead with exact repository slugs, parameter counts, context lengths, quantization formats, and license terms (`7.2B · Q4_K_M · 128k ctx · Apache-2.0`) rather than vague promotional adjectives (`Next-gen magical AI`).
- **Sentence-Case Controls**: Keep navigation links, buttons, and filter chips in crisp sentence case (`Use this model`, `Copy pull command`, `Run inference`, `Clear filters`). Reserve uppercase strictly for technical acronyms (`CLI`, `JSON`, `GGUF`, `FP8`, `VRAM`, `SHA-256`) and compact `10.5px`–`11px` mono column headers.
- **Brand-Safe Neutral Corpus**: Use fictional open-science organizations and model families (`northstar/kestrel-7b-instruct`, `vesper/helios-14b-code`, `arbor/cinder-embed-v2`, `boreal/solstice-32b-reasoner`) and RFC 2606 domains (`registry.modelhub.example.com`, `api.modelhub.example.com`).

---

## 2. Microcopy & Action Button Grammar

| Surface | Good Copy | Avoid |
| :--- | :--- | :--- |
| Primary repo action | `Use this model` · `Pull weights` | `Get started now!` |
| CLI pull copy button | `Copy pull` → `Copied` (`1.6s`) | `Click to copy command to clipboard` |
| Inference submit CTA | `Run inference` / `Stop stream` | `Ask AI` / `Generate magic` |
| Search trigger | `Search models, datasets, or SHA...` | `Search anything...` |
| Filter reset | `Clear filters (3)` | `Reset` without scope |
| Theme toggle `aria-label` | `Switch to dark theme` / `Switch to light theme` | `Toggle` |

---

## 3. Tabular Figures, Checksums & Technical Formatting

Set all numerical metrics and technical identifiers in `IBM Plex Mono` (`font-mono tabular-nums`):

- **Repository Slugs**: Strict lowercase `org/model-name` format (`northstar/kestrel-7b-instruct`), never split across unrelated fonts.
- **SHA-256 Digests**: Display 7-character prefixed hashes (`sha256:9f4a2e1`) in dense rows with the full 64-character digest available on copy or detail view.
- **Parameter & Shard Sizes**: Compact SI suffixes with single decimal precision (`3.1B`, `7.2B`, `14.8B`, `4.68 GB`, `128k ctx`).
- **Quantization Tags**: Standard uppercase identifiers (`Q4_K_M`, `Q8_0`, `FP8`, `BF16`, `INT4`).
- **Downloads & Likes**: Abbreviated compact totals (`1.42M`, `84.6k`, `7,180`) that never wrap across lines.
- **Inference Telemetry**: Single-decimal throughput (`84.6 tok/s`), integer millisecond TTFT (`118 ms`), and single-decimal memory (`4.8 GB VRAM`).

---

## 4. Empty, Loading & Error Copy Patterns

- **Loading**: Name the active registry task (`Indexing open-weight checkpoints…`, `Verifying shard manifests…`) rather than generic `"Loading..."`.
- **Empty Catalog Filter**: Concise title + active filter context + single recovery button (`No models match "fp8" under Vision-Language` + `Clear all filters`).
- **Empty Command Palette**: Echo the unmatched string (`No repositories or CLI commands match "xyz". Press Esc to clear.`).
- **Actionable Errors**: State the exact subsystem, expected vs. actual value, and direct recovery (`Checksum verification failed on shard 02 (expected sha256:9f4a2e1). Re-pull the corrupted shard.` + `Retry Pull`).

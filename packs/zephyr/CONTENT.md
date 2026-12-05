# CONTENT.md — Zephyr — Inference Cloud Voice, Microcopy & Numeric Formatting (v2.2.0)

Zephyr speaks like a principal inference systems engineer publishing live benchmark telemetry: terse, empirical, verifiable, and devoid of marketing hype. Every headline states a concrete latency, throughput, or architectural capability; every label uses standardized systems units.

---

## 1. Editorial Voice & Copy Rules

- **Lead with Measured Telemetry, Never Adjectives**:
  - **Good**: `"412.8 tok/s sustained on 8x Z900-141G with FP8 speculative decode."`
  - **Bad**: `"Blazingly fast, revolutionary next-gen AI magic at hyperscale!"`
- **Bracketed Monospace Eyebrows**: Format major section eyebrows in uppercase `IBM Plex Mono` with an index prefix (`[01] SERVERLESS ENDPOINTS`, `[02] GPU CLUSTER TOPOLOGY`, `[03] API BENCHMARKS`). Keep eyebrows to 2–4 words.
- **Sentence-Case Display Headlines**: Keep `Space Grotesk` headlines sentence-case (`"Bare-metal token throughput without cold starts."`). Reserve uppercase strictly for `IBM Plex Mono` buttons, eyebrows, status badges, and table column headers.
- **Explicit Action Verbs on Buttons**: Use concrete engineering actions (`DEPLOY ENDPOINT`, `COPY CURL`, `DRAIN NODE`, `RESET FILTERS`, `SAVE CONFIGURATION`) instead of vague labels (`Submit`, `Click Here`, `Learn More`).

---

## 2. Standardized Tabular Metrics & Units (`font-mono tabular-nums`)

Always format numerical telemetry consistently with `font-variant-numeric: tabular-nums` and non-breaking unit spacing:

| Metric | Format | Example |
| :--- | :--- | :--- |
| **Output Throughput** | `0.0 tok/s` | `412.8 tok/s` |
| **Aggregate Fleet Velocity** | `0.00M tok/s` | `1.84M tok/s` |
| **Time to First Token (TTFT)** | `00 ms` | `64 ms` |
| **Inter-Token Latency (ITL)** | `0.0 ms` | `2.4 ms` |
| **Token Pricing** | `$0.00 / 1M` | `$0.18 / 1M` |
| **VRAM Residency** | `00.0 / 141 GB` | `118.4 / 141 GB` |
| **Die Temperature** | `00°C` | `68°C` |
| **Context Window** | `128K` / `256K` | `128K` |
| **UTC Event Timestamps** | `HH:MM:SS.mmmZ` | `16:04:12.084Z` |

---

## 3. Microcopy Templates (Empty, Loading, Error & Confirmations)

- **Empty Benchmark Search**:
  - Title: `"No endpoints match the active filter set."`
  - Body: `"Query 'fp4-eu' returned 0 models across 3 precision tiers."`
  - CTA: `RESET BENCHMARK FILTERS`
- **Loading State**:
  - Screen-reader live label: `"Sampling cluster telemetry from KESTREL-US-W2..."` paired with razor `.zp-skeleton` bars matching exact table row geometry.
- **Error Banner**:
  - Header: `PROBE FAILED · HTTP 503`
  - Body: `"Region US-W2 telemetry collector timed out after 3000 ms (trace req_01J9ZP8K)."`
  - Action: `RETRY PROBE`
- **Clipboard Confirmation**:
  - Swap button label from `COPY` to `COPIED` (with `Check` icon) for `1800ms` and announce `"Copied endpoint slug northstar-72b-instruct to clipboard"` in a polite live region.
- **Destructive Action Copy (Node Drain)**:
  - Confirm impact explicitly: `"Drain Z800-04? 14 active streams will migrate to Z800-05 within 1.2s."` -> Primary action `CONFIRM DRAIN`.

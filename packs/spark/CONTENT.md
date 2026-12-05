# CONTENT.md — Spark Voice, Microcopy & Tabular Data Guidelines (v2.2.0)

## 1. Editorial Voice & Developer-Tool Register

- **Direct, Measured, Engineering-First**: Lead with verifiable architectural capabilities (`14 ms median HMR`, `Zero-config TypeScript & ESM`, `38.4 kB gzipped runtime`) rather than empty marketing hype (`revolutionary`, `magic`, `next-level`).
- **Dual Prose Rhythm**:
  - **Marketing & UI Chrome (`Plus Jakarta Sans`)**: Crisp, sentence-case headlines and concise 1–3 word action labels (`Get Started`, `Re-run benchmark`, `Copy config`, `Inspect module`).
  - **Editorial Docs & Essays (`.sp-serif-band` `Georgia`)**: Calm, technical-manual clarity explaining *why* a compiler decision works before showing the `spark.config.ts` implementation.
- **Monospace Precision (`JetBrains Mono`)**: Reserve uppercase tracked labels (`+0.08em`, `12px`) strictly for `.sp-eyebrow` section tags, `<kbd>` keys (`⌘K`, `ESC`), and compact CLI status chips.

---

## 2. Tabular Figures & Technical Formatting

Every numeric readout, latency comparison, bundle metric, version stamp, and weekly install count MUST set `font-mono tabular-nums` (`.sp-mono`):
- **Latencies**: Always include an explicit space before the unit (`14 ms`, `118 ms`, `1.42 s`) and round consistently within a single benchmark column.
- **Bundle Sizes**: Use `kB` with one decimal place (`4.2 kB`, `38.4 kB`).
- **Speedup Multipliers**: Pair raw milliseconds with explicit relative factors (`18.4x faster`).
- **Versions & Commands**: Prefix releases with lowercase `v` (`v4.2.0`) and keep CLI install snippets copy-paste ready without leading `$` characters copied into the clipboard.

---

## 3. Canonical Microcopy & 4-State Strings

| State / Surface | Recommended Spark Microcopy |
| :--- | :--- |
| **Hero Announcement Pill** | `Spark 4.2 · Native ESM module graph & 14 ms HMR` |
| **Install Copy Button** | Idle: `Copy` · Active (`1.8s`): `Copied` |
| **Benchmark Replay Button** | Idle: `Re-run benchmark` · Running: `Measuring...` |
| **Command Palette Placeholder** | `Search docs, config options, or CLI commands...` |
| **Command Palette Empty** | `No matching docs or commands found.` |
| **Module Grid Empty** | Title: `No matching modules` · Body: `Clear your search or category filter to inspect all core and ecosystem modules.` · Action: `Reset filters` |
| **Build Error Banner** | `Build transform failed in src/routes/index.tsx (line 28)` · Action: `Retry build` |
| **Settings Saved Toast** | `Compiler settings saved — workspace target updated to ES2024.` |

---

## 4. Brand-Safety & Synthetic Fixture Policy

- Use original neutral names for sample apps, plugins, and teams: `Spark`, `Northstar`, `Kestrel`, `Vesper`, `Arbor`, `Helios`, `Cinder`, `Loomis`.
- Use RFC 2606 domains (`example.com`, `spark.example.com`, `docs.example.com`, `team@example.com`).
- Never cite third-party frameworks, bundlers, cloud hosts, or competitor benchmarks by name anywhere in templates, docs, or sample tables—label comparative baselines neutrally (`Legacy Bundler A`, `Legacy Bundler B`, `Full Rebuild Baseline`).

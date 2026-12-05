# CONTENT.md — Silicon Engineering Voice & Microcopy Guide (v2.2.0)

## 1. Editorial Voice & Tone

Silicon speaks like a **principal systems architect presenting verified lab silicon**: crisp, quantitative, direct, and devoid of vague marketing hype.

- **Lead with measured capacity**: `"20,480 FP4 TFLOPS across 8-way Kestrel-X4 modules"` instead of `"Blazing-fast next-generation AI performance"`.
- **Name exact precisions and units**: Always attach explicit units (`TFLOPS`, `TB/s`, `GB HBM3e`, `W TDP`, `ms`, `tok/s`).
- **Keep CTAs short and imperative**: `"Explore Benchmarks"`, `"Inspect Release"`, `"Compare Architectures"`, `"Save Settings"`.

---

## 2. Numeric & Tabular Formatting Rules

- Format every integer `>= 1,000` with explicit locale grouping via `.toLocaleString("en-US")` (e.g., `20,480`, `$14,800`, `1,240 W`)—never concatenated unformatted numbers (`20480` or `$14800`).
- Maintain consistent decimal precision inside columns:
  - Speedup multipliers: `2` decimal places (`3.84x`, `1.00x`).
  - Memory & fabric bandwidth: `1` decimal place (`8.4 TB/s`, `1.8 TB/s`).
  - Efficiency ratios: `2` decimal places (`20.48 TF/W`).
- Pair every tabular column with `font-mono tabular-nums` so decimal points and thousands separators align vertically.

---

## 3. Standard Neutral Naming Lexicon (100% Brand-Safe)

Use original hardware identifiers across demos and documentation:
- **Accelerators**: `Kestrel-X4 288GB`, `Vesper-B2000 192GB`, `Vesper-B1000 144GB`, `Arbor-H800 80GB`.
- **Interconnect & Runtime**: `Helios Fabric 5`, `TensorLink 5.0`, `Silicon Compute SDK`, `Cinder Rack`, `Northstar Labs`.
- **Domains**: `example.com`, `compute.example.com`, `docs.example.com`.

---

## 4. Microcopy Templates for Async & Edge States

- **Empty Search Result**: `"No driver releases match your current branch and search criteria."` + Button: `"Reset Filters"`.
- **Clipboard Success**: `"Copied"` (persists `1.8s` with `Check` icon).
- **Clipboard Blocked Fallback**: `"Clipboard unavailable — select and copy command manually."`
- **Settings Saved**: `"Preferences saved for this preview session — Benchmarks and Drivers updated."`
- **Telemetry Sync Error**: `"Unable to reach local telemetry feed. Showing cached lab baseline."` + Button: `"Retry Sync"`.

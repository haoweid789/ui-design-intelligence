# CONTENT.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Editorial Voice & Monograph Tone

Write like a **curated European motorsport monograph**—literary, historically grounded, and uncluttered. Contrast poetic `Cormorant Garamond` chapter titles against crisp, matter-of-fact `JetBrains Mono` mechanical chronometry.

- **Chapter Headlines**: Measured, evocative, title or uppercase (`The 1964 Berlinetta Archive`, `Four Eras of Coachbuilt Velocity`, `Endurance Paddock & Restoration Ledger`).
- **Chronometry & Specs**: Exact and unsentimental (`1:42.814`, `8,400 RPM`, `312 km/h`, `690 Nm`, `Chassis #SV-064`).
- **Avoid**: Exclamation points, generic SaaS jargon, inflated claims, or any reference to real-world third-party automotive houses or racetracks.

---

## 2. Tabular Numerals & Chronometry Standards

- Always apply `font-variant-numeric: tabular-nums` and `JetBrains Mono` to lap splits, RPM ceilings, horsepower/torque ratings, dry weights, and patronage fees.
- Format numbers `>= 1,000` with `.toLocaleString("en-US")` (`9,200 RPM`, `$145,000`, `1,180 kg`).
- Keep lap split notation zero-padded (`1:42.814`, `-0.342s`).
- Respect live Metric (`km/h`, `Nm`, `kg`) vs Imperial (`mph`, `lb-ft`, `lb`) settings everywhere telemetry appears.

---

## 3. Microcopy Patterns (Actions, Empty & Error States)

| Context | Approved Microcopy |
| :--- | :--- |
| **Primary Crimson CTA** | `Explore Heritage`, `Log Archive Dossier`, `Save Editorial Settings` |
| **Secondary Outline CTA** | `Open Paddock Log`, `Inspect Era in Heritage`, `Restore Defaults` |
| **Copy Feedback** | `Copy` → `Copied` (`1.8s` confirmation + manual copy fallback alert on clipboard error) |
| **Empty Paddock Filter** | *"No endurance or restoration dossiers matched your current query or category."* + `Reset Paddock Filters` |
| **Validation Alert** | *"Provide a chassis designation and curator note (at least 3 characters) to record a dossier."* |
| **Session Scope Notice** | *"Settings update Editorial, Heritage, and Paddock live in this browser preview session."* |

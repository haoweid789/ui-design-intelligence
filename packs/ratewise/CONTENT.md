# Ratewise — Finance Compare Content & Microcopy Guide (`CONTENT.md`)

## 1. Voice & Editorial Standards

Ratewise communicates with **impartial consumer-advocate clarity**: plain language, verifiable numbers, explicit partner compensation disclosures, and zero promotional exaggeration. Put the headline rate (`5.15% APY`) and the qualifying conditions (`$0 min deposit · $0 monthly fee`) side-by-side so readers make informed comparisons at a glance.

- **Action Labels**: Direct, high-clarity verbs (`Compare rates`, `Calculate yield`, `Open brief`, `Save settings`).
- **Editorial Independence**: Always label editorial picks (`Editor's Pick`, `Top APY`) separately from advertiser notes, and link clearly to the Partner Disclosure section.

---

## 2. Tabular Rate & Currency Formatting Rules

1. **Percentages**: Display APY and APR consistently to two decimal places (`5.15% APY`, `6.12% APR`, `0.46% Nat. Avg.`).
2. **Dollar Projections**: Format deposits, loan amounts, and compound earnings with `.toLocaleString("en-US")` (`$50,000`, `+$2,638`, `$2,428/mo`). Never output unformatted integers like `$50000`.
3. **Tabular Numerals**: Wrap all rates, dollar returns, minimums, fees, and score badges in `.rw-mono` (`JetBrains Mono` + `tabular-nums`) so side-by-side matrix columns remain vertically aligned when sliders move.
4. **Effective APR Transparency**: When `Show effective APR breakdown` is active in Settings, display compounding cadence (`Daily compounding`) and annual fee drag (`$0/yr fee -> 5.15% net APY`) directly beneath the headline figure.

---

## 3. Canonical Empty, Loading & Error Microcopy

- **Empty Guides Search**:
  - Title: `No financial rate briefs match your filter`
  - Body: `Clear your search keywords or reset the topic selector to All to inspect our latest APY and mortgage guides.`
  - CTA: `Reset filters`
- **Partner Disclosure Summary**:
  - Text: `Ratewise rankings are scored independently using published APY/APR schedules, minimum balance thresholds, and fee disclosures. Partner referrals never alter editorial scores.`
- **Clipboard Fallback**:
  - Notice: `Clipboard access was blocked by the browser. Select the install snippet manually to copy.`

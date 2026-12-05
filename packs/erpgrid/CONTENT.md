# Erpgrid — Enterprise Suite — Controller Voice & Content Standards (v2.2.0)

## 1. Operational Voice Principles

Erpgrid copy speaks with the precision of a global corporate controller — objective, unambiguous, auditable, and zero fluff.

- **Exact accounting nouns**: Write *Purchase Order*, *General Ledger*, *Cost Center*, *Period Close*, *SOX Control Hash*, *Committed Spend*, and *Policy Hold* consistently across every screen.
- **Actionable verb-object labels**: Use *Approve PO*, *Place on Hold*, *Inspect Journal*, *Create Purchase Order*, *Save Settings*, and *Reset Filters*.
- **Zero marketing exaggeration**: Avoid *"effortless"*, *"blazing"*, *"seamless magic"*, or casual exclamation points.

---

## 2. Monetary Amounts, GL Account Codes & Identifiers

1. **Tabular Monospace Numerals**: Render every currency value, debit/credit total, variance percentage, and close-readiness score with `.ep-mono` (`JetBrains Mono` + `font-variant-numeric: tabular-nums`).
2. **Locale-Formatted Figures**: Always format quantities above `999` with `.toLocaleString("en-US")` (e.g., `$1,428,500`, `4,820 posted journals`) — never emit raw digits like `$1428500`.
3. **Structured Identifiers**:
   - Purchase Orders: `PO-8401`, `PO-8402`
   - General Ledger Accounts: `GL 6120-04` (Infrastructure Capex), `GL 5210-12` (Raw Materials), `GL 6480-01` (Freight & Intermodal)
   - Journal Entries: `JRN-9041`, `JRN-9042`
   - Legal Entities: `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`, `Arbor LATAM`

---

## 3. Standard UI Microcopy Patterns

| Surface | Good Copy | Avoid |
| :--- | :--- | :--- |
| Primary Ledger Action | `Approve PO` / `Hold` | `Looks Good!` / `Nope` |
| Empty Audit Filter | `No journal entries match "GL 9999" for Kestrel EMEA. Reset filters to view all entries.` | `Nothing found!` |
| PO Created Notice | `PO-8409 created for Northstar NA ($42,800) and queued for controller approval.` | `Created!` |
| Settings Saved | `Settings saved for this session — Compact density and GL codes applied to Ledger and Audits.` | `Updated!` |
| Clipboard Failure | `Clipboard access was blocked by this browser. Select the command text manually to copy.` | *(silent failure)* |
| Form Validation | `Enter a valid GL account code (format: GL 6120-04) and positive USD amount.` | `Invalid field` |

---

## 4. Brand-Safe Entities & Sample Data

Use exclusively fictional, brand-safe entities and RFC 2606 domains:
- **Entities**: `Erpgrid Cloud`, `Northstar NA`, `Kestrel EMEA`, `Vesper APAC`, `Arbor LATAM`, `Helios Components`, `Cinder Precision`, `Loomis Freight`.
- **Domains**: `erpgrid.example.com`, `northstar.example.com`, `kestrel.example.com`.

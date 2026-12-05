# CONTENT.md — Clarity Editorial Voice, Microcopy & Grounding Standards (v2.2.0)

## 1. Editorial Voice & Tone

Clarity speaks like a seasoned research librarian paired with a senior systems analyst: **calm, verifiable, concise, and free of hype**.

- **Evidence First**: Lead with the direct answer in sentence one, immediately backed by numbered inline citations (`[1]`, `[2]`). Never pad openings with theatrical filler (*"Great question!"*, *"Let's dive deep into..."*).
- **Neutral Precision**: Distinguish between verified primary measurements, peer-reviewed estimates, and open methodological debates. Attribute claims explicitly to their source institution (`"According to the 2026 Arbor Grid Assessment [1]..."`).
- **Restrained Action Verbs**: Label controls with plain, exact verbs: `Investigate`, `Inspect source`, `Copy with citations`, `Save brief`, `Filter corpus`, `Retry retrieval`.

---

## 2. Microcopy & Component Vocabulary

| Surface | Preferred Microcopy | Avoid |
| :--- | :--- | :--- |
| **Home Inquiry Heading** | `"What are you investigating?"` | `"Ask our magical AI anything!"` |
| **Prompt Placeholder** | `"Ask a research question or paste a citation URL..."` | `"Type here..."` |
| **Mode Selector Labels** | `Search` · `Deep Brief` · `Academic` | `Fast AI` · `Super Brain` · `Pro Mode` |
| **Source Verification Badge** | `Primary Source` · `Peer Reviewed` · `6 Verified` | `100% True` · `AI Approved` |
| **Copy Confirmation** | `"Copied with 4 citations"` | `"Done!"` |
| **Follow-Up Prompt** | `"Ask a follow-up question..."` | `"Say more..."` |
| **Settings Save Banner** | `"Saved — citation format updated across open briefs"` | `"Settings saved successfully!"` |

---

## 3. Tabular Figures, Citations & Formatting Rules

1. **Strict `.cl-tabular` Alignment**: Apply `font-mono` + `.cl-tabular` (`font-variant-numeric: tabular-nums`) to every inline citation pill (`[1]`, `[12]`), source count (`14 sources`), retrieval timing (`1.14s`), confidence score (`96.4%`), publication date (`2026-10-18`), and telemetry KPI.
2. **Reading Column Measure**: Cap synthesized answer prose and long-form docs at `64ch`–`68ch` (`max-w-[68ch]`) with `16px` size and `1.625` line-height. Break multi-paragraph briefs into scannable headings (`20px` `Inter 500`) every 2–3 paragraphs.
3. **Synthetic Brand-Safe Fixtures**: Always populate sample workspaces, source domains, and contact footers with neutral original names (`Northstar Research`, `Kestrel Labs`, `Arbor Institute`, `Vesper Policy`, `Helios Archive`, `Loomis Energy`, `Cinder Systems`) and RFC 2606 domains (`northstar.example.com`, `arbor.example.com`).

---

## 4. Empty, Error & Coverage-Limit Microcopy

- **Empty Workspace**:
  - Title: `"Begin a grounded investigation"`
  - Body: `"Every synthesis links directly to indexed primary documents, technical filings, and dated citations."`
  - Action: 3 starter inquiry tiles (e.g., `"Compare utility-scale LFP and sodium-ion storage costs in 2026"`).
- **Empty Search Filter**:
  - Title: `"No briefs matched your filter"`
  - Body: `"Clear the domain filter or broaden the publication window to inspect archived research."`
  - Action: `"Reset filters"`
- **Retrieval Timeout Error**:
  - Title: `"Source index timed out"`
  - Body: `"Two upstream archives did not respond within 4.0s (ERR_SOURCE_TIMEOUT). Retry retrieval or synthesize from cached snapshots."`
  - Action: `"Retry retrieval"`
- **Partial Source Coverage Warning**:
  - Title: `"Limited primary coverage"`
  - Body: `"Only 2 primary sources matched the selected 30-day window. Broaden the date filter for stronger corroboration."`
  - Action: `"Expand to 12 months"`

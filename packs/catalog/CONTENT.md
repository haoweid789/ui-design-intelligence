# CONTENT.md — Catalog Component Workshop Voice, Microcopy & Fixtures (v2.2.0)

Catalog copy sounds like a **pragmatic design-systems engineer**: exact, measurable, calm under pressure, and grounded in pixel dimensions, prop signatures, contrast ratios, and regression diffs—never inflated marketing filler.

---

## 1. Editorial Voice & Formatting Principles

- **Lead with Concrete Specifications**: State measurable engineering facts (`390 × 540px mobile bezel`, `4.60:1 AA primary contrast`, `14ms stage mount`, `0 visual diffs across 148 stories`) rather than vague slogans (`magical`, `effortless`, `next-gen`).
- **Keep Labels Scannable & Compact**:
  - Hero headlines: `4–8` direct words in `Space Grotesk`.
  - Hero leads: `<= 54ch` (`1–2` tight sentences).
  - Addon and catalog tile descriptions: clamp cleanly to `2` lines.
  - Toolbar controls: `1–2` words (`Grid`, `Copy JSX`, `Reset Props`, `Portrait`).
- **Tabular Figures Everywhere**: Apply `font-mono tabular-nums` on every viewport width (`768 × 520px`), zoom percentage (`100%`), action log timestamp (`14:20:02`), story count (`148`), visual diff delta (`+1.42%`), bundle footprint (`4.2 kB`), and pricing figure (`$24 / seat`).

---

## 2. Canonical Workshop Microcopy

| UI Surface | Preferred Copy | Avoid |
| :--- | :--- | :--- |
| **Story Filter Input** | `Filter stories...` | `Search anything in your whole app!` |
| **Command Palette Input** | `Jump to story, viewport preset, or addon check...` | `What are you looking for today?` |
| **Empty Search State** | `No matching stories or controls. Clear the query or press Esc to show all workshop entries.` | `Uh oh, nothing here!` |
| **Copy Snippet Confirmation** | `Copied` (emerald check for `1.8s`) | `Successfully copied to your clipboard!!` |
| **Visual Diff Pending Badge** | `3 visual diffs` / `Pending review` | `Changes detected!` |
| **Runner Error Banner** | `Visual snapshot runner timed out after 8s.` + `Retry Build` | `Something went wrong. Try later.` |
| **Destructive Reset Prompt** | `Type RESET WORKSHOP to clear saved viewport presets and local baselines.` | `Are you sure you want to delete?` |

---

## 3. Strict Brand-Safety & Approved Sample Fixtures

All templates, demos, and documentation MUST stay 100% free of third-party trademarks, external product names, or borrowed proof points. Use neutral original organizations and RFC 2606 domains:
- **Approved Sample Workspaces & Kits**: `Northstar Workshop`, `Kestrel UI`, `Vesper Design`, `Arbor Controls`, `Helios Mobile`, `Cinder Tokens`, `Alder Core`.
- **Approved Handles & Domains**: `@northstar-ui`, `@kestrel-sys`, `design-ops@example.com`, `https://northstar.example.com/preview`, `https://docs.example.com`.
- **Approved Local Media Paths**: `/previews/catalog-hero.webp`, `/generated/catalog-*.webp`.

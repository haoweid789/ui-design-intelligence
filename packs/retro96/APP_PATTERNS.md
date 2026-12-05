# Retro96 — Application Screen Patterns (v2.2.0)

Every application screen built with **Retro96 — 1996 Web Catalog** shares one unified direct-order enterprise computing workflow (`Retro96 Computing`, `1-800-555-0196`, `retro96.example.com`) across 11 documented patterns.

---

## 1. Framed Portal Landing (`Home`)

- **Outer Chrome**: Literal `8px` black outer frame (`.r9-page-frame`), black masthead banner (`BUILD YOUR OWN WORKSTATION. DIRECT.`), yellow `ORDER DIRECT` bevel tab, crimson phone callout (`1-800-555-0196`), and 6-tab catalog bar.
- **Two-Column Portal Hero**:
  - **Left Rail (~32%)**: Singular crimson direct-order CTA panel (`--r9-crimson`), quick-jump hypertext links (`#0000cc`), and Readers' Choice award seal.
  - **Right Stage (~68%)**: Four stacked pastel ribbon directory cards (`Kestrel Workstation` salmon, `Northstar Tower` peach, `Vesper Portable` sage, `Arbor Server` sky) with white uppercase title bars, optional angled `NEW!` stickers, interactive quick-spec switcher (`166MHz` / `200MHz`), and a framed **Precision 1996 Benchmark Bar SVG** comparing throughput with opaque `0px` label boxes.
- **Below the Fold**: 3-step direct-order process strip (`Select Chassis` → `Configure RAM & Bus` → `Factory Burn-In & Ship`), color token strip, and framed FAQ list.

---

## 2. Workstation Configurator Workspace (`Configure`)

- **Layout**: Split two-column 0px table frame: interactive component selector on the left, live sticky Order & Specification Sheet on the right.
- **Interactive Controls**:
  - **Chassis Line**: `Kestrel Workstation`, `Northstar Tower`, `Vesper Portable`, `Arbor Server` (switches header ribbon tint live).
  - **Processor**: `R96-Pro 166MHz` (base) vs. `R96-Pro 200MHz` (`+$340`) vs. `R96-Pro Dual 200MHz` (`+$890`).
  - **EDO DRAM**: `16MB EDO` (base), `32MB EDO` (`+$180`), `64MB EDO` (`+$460`).
  - **CRT Display**: `15-inch Shadow-Mask CRT` (base) vs. `17-inch Flat-Square CRT` (`+$320`) vs. `None / Chassis Only` (`-$240`).
  - **Communications**: `33.6k V.34 Data/Fax Modem` toggle (`+$115`) and `10/100 PCI Ethernet` toggle (`+$85`).
- **Observable Output**: Recalculates live catalog total (`$2,499` formatted with `.toLocaleString("en-US")`), estimated watt draw, factory ship lead time, and prints a formatted specification sheet with `Add to Direct Order` confirmation flash (`.r9-frame-flash`).

---

## 3. Searchable SKU Directory (`Catalog` / Activity List)

- **Toolbar**: Crisp `0px` bordered search input matching SKU ID, model name, or processor; custom keyboard `<Retro96Select>` line filter (`All Lines`, `Workstations`, `Towers`, `Portables`, `Servers`); live result count (`Showing 8 of 8 systems`) and one-click `Reset Filters` button.
- **Table Chrome**: Hard `1px solid var(--border)` cell borders, uppercase mono column headers, pastel line swatch cell markers, stock `<StatusBadge>`, tabular MHz/RAM/price columns, and row-level `Inspect Spec` button.

---

## 4. Specification Sheet Modal / Detail Drawer

- **Trigger**: Clicking any SKU row in `Catalog` or ribbon item on `Home`.
- **Content**: SKU code (`R96-KST-200`), pastel line eyebrow banner, full hardware matrix (CPU, Cache, EDO RAM, Disk Controller, Video, Expansion Slots, Warranty), 6-month benchmark `<Sparkline>`, `Load in Configurator` primary button, and `Close (Esc)` control.
- **Keyboard Rule**: `Escape` dismisses the modal cleanly and restores focus to the triggering row button.

---

## 5. Preferences & Display Settings (`Settings`)

Grouped strictly by target screen with explicit session-persistence disclosure, draft editing, `Save Settings` confirmation banner, and `Restore Defaults` action:
- **Show `NEW!` burst seals** (affects `Home` ribbons & `Catalog` rows immediately).
- **Show literal black page frame** (toggles `.r9-page-frame` 8px black outer border across the entire preview).
- **Default Catalog line filter** (sets active filter when opening `Catalog`).
- **CRT Dark companion mode** (switches `data-theme="light"` ↔ `data-theme="dark"` immediately across all 6 screens).

---

## 6. Technical Docs & Pack Reference (`Docs`)

- Quickstart CLI install strip (`npx uikits-md add retro96 --platform all --out .`) with real copy-to-clipboard state (`Copied` for `1.8s`, graceful error fallback when clipboard is restricted).
- Palette & contrast verification strip, 7-template inventory, and standard internal documentation links (`/docs/tokens`, `/docs/components`) using in-app navigation.

---

## 7. Direct Orders & Fleet Pricing (`Direct Orders`)

- Three 0px pricing tiers in a framed 3-column grid: **Departmental Single-Unit**, **Enterprise Fleet Direct** (polarity-inverted black fill with crimson badge & white ink), and **Campus / Lab Volume**.
- Each card lists warranty SLA, burn-in hours, toll-free dispatch priority, and a direct CTA launching `Configure`.

---

## 8. Customer Direct-Account Sign-In (`Auth`)

- Framed 0px login card with clear `<label>` bindings for `Direct Account ID` (`AC-96042`) and `Access Passcode`, inline `var(--destructive)` validation messages, simulated-auth disclosure banner, and keyboard-accessible submit state.

---

## 9. Custom Quote / RFQ Form (`Create & Edit`)

- Structured 0px form fields (`Organization`, `Purchase Order #`, `Chassis Line`, `Quantity`, `Delivery Dock Notes`), strict client-side validation with `aria-describedby` errors, `Submit Quote` confirmation appending the new entry to the active quote list, and `Cancel` reset.

---

## 10. Loading, Empty & Error States

- **Loading**: Stepped `.r9-skeleton` rectangular bars matching exact table row heights (`0px` corners).
- **Empty**: Framed `var(--surface)` card stating zero matching SKUs with an immediate `Reset Filters` button.
- **Error**: `2px solid var(--destructive)` alert box with diagnostic code, human explanation, and `Retry Catalog Sync` action.

---

## 11. Universal 1996 Icon-Label Footer

- Four crisp horizontal icon-label shortcuts (`FIND`, `HOME`, `CONFIGURE`, `CATALOG`) joined by a `2px` solid catalog rule, followed by a classic hypertext blue (`--r9-link`) `Catalog Terms` & `Back to Top` anchor row and neutral edition notice (`Retro96 Computing · Edition 2.2.0 · Best viewed on any standards-compliant browser`).

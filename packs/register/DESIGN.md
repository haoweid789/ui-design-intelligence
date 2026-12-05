# Register — Point of Sale — Design Specification (v2.2.0)

Register is a humanistic omni-commerce and point-of-sale design language built around editorial typographic authority, flat brightness-step clarity, and unmistakable single-accent action hierarchy. It pairs high-contrast `Cormorant Garamond` display headings with crisp `Plus Jakarta Sans` UI chrome and tabular `JetBrains Mono` monetary readouts over alternating gallery-white (`#ffffff`), studio-neutral (`#f5f5f5`), and deep-obsidian (`#0d0d0f`) architectural bands.

---

## 1. Dual-Mode Color Matrix & Verified WCAG 2.2 Contrast Ratios

### Gallery Light Mode (Default — `:root, [data-theme="light"], .light`)

| Token | Hex | Surface / Pairing | Verified Ratio | WCAG Level | Role |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `--background` / `--rg-bg` | `#ffffff` | — | — | — | Pure gallery canvas, nav bar, pricing & checkout sheets |
| `--surface` / `--rg-surface` | `#f5f5f5` | — | — | — | Studio hardware tiles, keypad keys, muted filter rails |
| `--foreground` / `--rg-ink` | `#121212` | on `#ffffff` / `#f5f5f5` | `18.73:1` / `17.18:1` | AAA | Primary headings, item names, active register totals |
| `--rg-ink-secondary` | `#333333` | on `#ffffff` | `12.63:1` | AAA | Feature descriptions, fee notes, FAQ answers |
| `--muted-foreground` | `#595959` | on `#ffffff` / `#f5f5f5` | `7.00:1` / `6.42:1` | AAA / AA+ | SKU codes, timestamps, receipt labels, table headers |
| `--rg-faint` | `#6e6e6e` | on `#ffffff` / `#f5f5f5` | `5.10:1` / `4.68:1` | AA | Input placeholders and subtle chart axis ticks |
| `--primary` / `--accent` | `#005ad9` | `#ffffff` text on `#005ad9` | `6.06:1` | AA+ | Single-accent Register Cobalt pill CTA, active tabs, featured `2px` border |
| `--rg-primary-hover` | `#0046ad` | `#ffffff` text on `#0046ad` | `8.47:1` | AAA | Hover / pressed primary cobalt pill CTA |
| `--highlight` | `#121212` | `#ffffff` text on `#121212` | `18.73:1` | AAA | Companion jet-dark pill CTA (`.rg-btn-dark`) |
| `--success` | `#007a33` | on `#ffffff` / `#f5f5f5` | `5.48:1` / `5.03:1` | AA | Approved contactless payments & online terminal badges |
| `--warning` | `#a65600` | on `#ffffff` / `#f5f5f5` | `5.31:1` / `4.87:1` | AA | Pending tip capture & low-inventory counter notices |
| `--destructive` | `#c4142c` | on `#ffffff` / `#f5f5f5` | `6.03:1` / `5.53:1` | AA | Refunded tickets, void actions, declined card notices |
| `--rg-rose` | `#a8385c` | on `#ffffff` | `6.20:1` | AA | Illustrative hospitality & beverage category indicator |
| `--rg-plum` | `#7c3680` | on `#ffffff` | `7.79:1` | AAA | Illustrative gift card & refunded receipt indicator |
| `--border` | `#d9d9d9` | on `#ffffff` | `1.42:1` | Non-text | Crisp `1px` card outlines, ledger row dividers, FAQ rules |
| `--rg-surface-inverse` | `#0d0d0f` | `#c2c2c8` links / `#ffffff` ink | `10.95:1` / `19.44:1` | AAA | Deep obsidian CTA band, inverted dark inputs, multi-column footer |

### Obsidian Dark Mode Companion (`[data-theme="dark"], .dark`)

| Token | Hex | Surface / Pairing | Verified Ratio | WCAG Level | Role |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `--background` | `#0e0e10` | — | — | — | Counter obsidian dark canvas |
| `--surface` / `--card` | `#18181c` | — | — | — | Elevated dark terminal cards, keypad, hardware tiles |
| `--foreground` | `#f5f5f7` | on `#0e0e10` / `#18181c` | `17.71:1` / `16.26:1` | AAA | Primary ivory-white ink across dark counter surfaces |
| `--rg-ink-secondary` | `#d1d1d8` | on `#0e0e10` | `12.69:1` | AAA | Secondary prose and hardware specifications |
| `--muted-foreground` | `#a0a0ad` | on `#0e0e10` / `#18181c` | `7.46:1` / `6.85:1` | AAA / AA+ | SKUs, shift timestamps, secondary metadata |
| `--primary` | `#2563eb` | `#ffffff` text on `#2563eb` | `5.17:1` | AA | Dark-mode calibrated cobalt pill CTA |
| `--accent` | `#3b82f6` | on `#0e0e10` / `#18181c` | `5.24:1` / `4.81:1` | AA | Featured `2px` tier border, icons, active tab edge |
| `--rg-blue-link` | `#60a5fa` | on `#0e0e10` / `#18181c` | `7.59:1` / `6.96:1` | AAA / AA+ | Inline text links and focus-visible rings on dark surfaces |
| `--success` | `#22c55e` | on `#18181c` | `7.77:1` | AAA | Approved payment and live contactless link |
| `--warning` | `#f59e0b` | on `#18181c` | `8.24:1` | AAA | Pending tip & offline queue status |
| `--destructive` | `#f87171` | on `#18181c` | `6.40:1` | AA | Refunded or declined transaction status |
| `--border` | `#2a2a33` | on `#0e0e10` | `1.39:1` | Non-text | Crisp `1px` graphite hairline dividers |

---

## 2. Dual-Voice Typography Scale & Discipline

Register separates editorial storytelling from functional POS velocity through a strict size boundary between serif and sans:

- **Display Serif (`Cormorant Garamond`)**: Used ONLY at `>= 36px` (`--font-display`) with tight negative tracking (`-0.035em` at hero scale, `-0.025em` at section scale) and tight `1.00–1.08` line-height. Never use below `36px`.
- **Geometric Sans (`Plus Jakarta Sans`)**: Handles every navigation link, catalog tile name, pill button, card heading (`<= 28px`), and body paragraph (`15–16px / 1.50`).
- **Tabular Mono (`JetBrains Mono`)**: Mandatory (`font-variant-numeric: tabular-nums`) for all prices (`$1,846.40`), tax calculations, tip percentages, SKU labels (`NR-101`), receipt IDs (`RG-48219`), processing fee schedules (`2.6% + 10¢`), and uppercase eyebrow kickers (`letter-spacing: 0.09em`).

| Role | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **Hero Serif** | `Cormorant Garamond` | `clamp(42px, 5.4vw, 76px)` | `500` | `1.00` | `-0.035em` | Landing hero statement |
| **Section Serif** | `Cormorant Garamond` | `clamp(36px, 3.8vw, 52px)` | `500` | `1.06` | `-0.025em` | Hardware, rates & workflow chapter titles |
| **Card Title** | `Plus Jakarta Sans` | `20px–24px` | `600` | `1.22` | `-0.02em` | Hardware kit names, workspace panels |
| **Body Lead** | `Plus Jakarta Sans` | `17px–18px` | `400` | `1.55` | `0` | Hero subcopy, section introductions |
| **Body Default** | `Plus Jakarta Sans` | `15px–16px` | `400` | `1.50` | `0` | Descriptions, FAQ answers, settings notes |
| **Button Label** | `Plus Jakarta Sans` | `14px–15px` | `600` | `1.20` | `0` | Pill primary CTAs & outlined controls |
| **Mono Eyebrow** | `JetBrains Mono` | `11px` | `600` | `1.40` | `+0.09em` | Uppercase section kickers & table headers |
| **Mono Figure** | `JetBrains Mono` | `14px–30px` | `600` | `1.15` | `-0.02em` | Register subtotals, KPIs, hourly sparkline values |

---

## 3. Geometry, Flat Elevation & Shape-Coded Controls

| Element | Radius Token | Pixel Size | Visual Rationale |
| :--- | :--- | :---: | :--- |
| **Primary Cobalt & Dark CTAs** | `--radius-pill` | `9999px` | Signature thumb-friendly pill shape for every primary merchant action |
| **Secondary Outlined Buttons** | `--radius-sm` | `5px` | Deliberately sharper `2px` cobalt outline signals subordinate action hierarchy |
| **Keypad Keys & Dark Inputs** | `--radius-md` | `10px` | Tactile mechanical keycap comfort and inverted newsletter inputs |
| **Terminal & Hardware Cards** | `--radius` / `--radius-lg` | `12px` | Balanced default module geometry (`0.75rem`) |
| **Pricing & Receipt Sheets** | `--radius-xl` | `20px` | Generous outer sheet curvature for tier comparisons and dialogs |
| **Keycaps & SVG Label Pills** | `--radius-xs` | `4px` | Crisp micro-containers preventing text collisions inside charts |

**Elevation Philosophy**: Register avoids heavy drop shadows (`shadow-2xl` is banned in `lint.json`). Depth is communicated by brightness-stepped surfaces (`#ffffff` card over `#f5f5f5` studio band) and `1px solid var(--border)` rules. Elevated drawers and command modals add a crisp outer hairline border with restrained backdrop dimming. On Obsidian Dark surfaces, elevated workbench cards carry a subtle `inset 0 1px 0 rgba(255, 255, 255, 0.08)` top specular hairline.

---

## 4. Hero Card & Visual Centerpiece Architecture

Because Register is a merchant checkout and countertop POS platform, the Hero centerpiece is a live interactive **Countertop POS Register Workbench Hero Card** (never primitive cartoon SVG drawings of physical hardware or buildings):

1. **Framing & Specular Hairline**: Framed inside a crisp `1px solid var(--border)` white card (`16px–20px` outer radius, `inset 0 1px 0 rgba(255,255,255,0.12)` in Dark mode) with a recessed `#f5f5f5` (`#121216` dark) readout tray.
2. **Interactive Quick-Tap Checkout**: Lets visitors tap 4 real merchant items (`Oat Cortado $5.25`, `Cardamom Croissant $5.75`, `Single Origin Bag $19.50`, `Ceremonial Matcha $6.50`), increment/clear the live ticket, see real-time tax calculation, and press `Tap to Charge` for immediate approved receipt feedback.
3. **Labeled Hourly Sales Sparkline**: Embedded directly below the checkout tray with explicit Y-axis currency scale, X-axis hour ticks, subtle dashed baseline grid, and opaque rounded SVG label pills (`rx="4"`) that sit cleanly off the curve with zero text-on-line or text-on-text overlap.
4. **Live Reader Telemetry Strip**: Top status strip showing `Northstar Flagship · REG-02`, contactless EMV readiness pill (`.rg-status-dot` paused offscreen), and current daily gross total formatted with `.toLocaleString("en-US")`.

---

## 5. Component Archetypes & Do / Don't

### Do
- Keep filled Register Cobalt (`#005ad9` light / `#2563eb` dark) exclusive to primary pill CTAs, active indicators, featured `2px` card borders, and focus outlines.
- Pair a primary cobalt pill (`.rg-btn-primary`) with either a jet dark pill (`.rg-btn-dark`) on hero canvases or a sharper `5px` outlined button (`.rg-btn-outline`) in hardware & terminal toolbars.
- Mark the recommended hardware kit or rate plan with `2px solid var(--rg-featured-border)` on pure white so all tiers remain cohesive.
- Anchor every full page with the deep obsidian (`#0d0d0f`) CTA/footer block using inverted dark inputs (`.rg-input-inverse`).

### Don't
- Do not mix multiple bright action colors on buttons; rose (`#a8385c`) and plum (`#7c3680`) belong solely to category tags and data series.
- Do not place `Cormorant Garamond` on labels under `36px` or numeric keypad digits.
- Do not add heavy drop shadows or neon multi-stop gradients behind hardware cards or checkout panels.
- Do not tint the background of a featured pricing card when a `2px` cobalt border communicates hierarchy cleanly.

# Bankline — Assets, Iconography & Visual Craft Standard (v2.2.0)

---

## 1. Icon Library Mandate (`@phosphor-icons/react`)

Import ALL UI icons exclusively from `@phosphor-icons/react`. Never mix icon packs or paste arbitrary inline icon SVGs.

### Recommended Banking Icon Set (Verified Exports)
- **Navigation & Accounts**: `Bank`, `CreditCard`, `PiggyBank`, `Wallet`, `Buildings`, `House`, `Vault`
- **Transfers & Transactions**: `ArrowsLeftRight`, `ArrowUpRight`, `ArrowDownLeft`, `PaperPlaneTilt`, `Receipt`, `Calendar`, `Clock`
- **Security & Privacy**: `ShieldCheck`, `LockSimple`, `LockKey`, `Eye`, `EyeSlash`, `Key`, `Fingerprint`
- **Controls & Feedback**: `MagnifyingGlass`, `SlidersHorizontal`, `GearSix`, `BookOpen`, `Copy`, `Check`, `CheckCircle`, `WarningCircle`, `XCircle`, `X`, `CaretDown`, `CaretRight`, `Sun`, `Moon`, `List`, `Funnel`, `DownloadSimple`, `TrendUp`, `ChartLineUp`, `Info`

### Sizing & Weight Discipline
- **Inline controls & badges**: `14px`–`16px` (`weight="regular"` or `"bold"` for carets/checks).
- **Account deck headers**: `20px`–`22px` (`weight="duotone"` or `"regular"`).
- **Never** use decorative `48px+` cartoon SVG blobs in place of clean Phosphor icons or real photography.

---

## 2. STRICT Anti-Cartoon-SVG Mandate

- **BANNED**: Never draw bank branches, residential houses, families, coins, vaults, physical debit cards with cartoon scenery, or human avatars using primitive `<svg>` polygons, paths, or flat clipart.
- **Mandatory Media Rule for Physical Subjects**: When showcasing families, homebuyers, neighborhood branches, or tactile cards, embed verified local `.webp` studio photography inside `/media/` (`fetchPriority="high"` for LCP hero images, locked `aspect-ratio` such as `16 / 9` or `4 / 3` for `CLS === 0`, contrast-safe scrims, and descriptive `alt` text). Never use external stock placeholder URLs or empty `"Image here"` blocks.

---

## 3. Precision Technical SVG & Telemetry Craft Rules

Bankline's balance telemetry charts, APY growth curves, and spend sparklines use precision data `<svg>` elements strictly governed by:

1. **Specular & Hairline Framing**: Every technical hero card sits inside a crisp `1px solid var(--border)` frame (`box-shadow: var(--bk-shadow-card)` in light mode, `inset 0 1px 0 rgba(241, 245, 249, 0.12)` specular rim in dark mode).
2. **Zero Text Collisions**: Every SVG axis label or data callout MUST sit inside an opaque rounded backdrop pill (`<rect rx="4" fill="var(--card)" stroke="var(--border)" />`) positioned with verified coordinate clearance so text NEVER touches polylines, grid rules, or neighboring labels.
3. **Tabular Numerals & Explicit Units**: All currency ticks (`$12k`, `$24k`, `$36k`) and rate labels (`4.35% APY`) use `font-family: var(--font-mono)` and `font-variant-numeric: tabular-nums`.
4. **Accessible Fallbacks**: Pair every SVG chart with `role="img"`, descriptive `aria-label`, and a visually hidden (`sr-only`) HTML summary `<table>`.

---

## 4. Six Palette-Locked Studio Image Prompt Templates

Use these brand-safe art-direction prompts when commissioning photography for Bankline marketing pages (export locally as `.webp` under `public/media/`):

1. **Household Checking Hero (16:9)**:
   > Natural daylight editorial photograph of a young couple reviewing kitchen renovation plans at a bright oak dining table, clean modern home interior, subtle slate-blue linen accents, crisp white walls, authentic candid warmth, shot on 50mm lens, f/2.8, zero text, zero logos.
2. **First-Home Mortgage Feature (4:3)**:
   > Architectural daylight photograph of a welcoming contemporary craftsman home entrance with warm cedar porch, freshly trimmed greenery, clear morning sky, balanced neutral tones complementary to deep trust blue (#0b5ed7) and forest green (#0f7b4c), zero text or signage.
3. **Savings & Retirement Calm (16:9)**:
   > Multigenerational family walking along a sunlit coastal boardwalk in crisp morning light, understated navy and ivory knitwear, calm natural photography with clean left negative space for copy, zero watermarks or logos.
4. **Small Business Banking Story (4:3)**:
   > Authentic editorial portrait of an independent bakery founder inspecting morning espresso inventory behind a white marble counter, natural window lighting, clean neutral stone and subtle forest-green apron accents, shallow depth of field, zero trademarks.
5. **Advisor Consultation Scene (4:3)**:
   > Bright modern architectural advisory office with floor-to-ceiling glass, warm ash wood conference table, two professionals discussing financial charts on paper notes, clean daylight, uncluttered white and cool slate palette, zero logos.
6. **Card & Mobile Desk Detail (3:4)**:
   > Minimalist overhead studio photograph of a matte slate-blue anodized metallic card with no logos resting cleanly on cool alabaster stone (#f3f6fa) beside a black fountain pen, soft directional daylight, razor-sharp focus, zero baked-in text.

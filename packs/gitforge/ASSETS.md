# ASSETS.md — Gitforge Iconography, Procedural Diagrams & Media Protocol (v2.2.0)

## 1. Visual Asset Hierarchy (Strict Enforcement)

| UI Slot | Required Asset Approach | Forbidden Approach |
| :--- | :--- | :--- |
| **UI Controls & Repo Actions (`14px`–`24px`)** | Exclusively `@phosphor-icons/react` (`weight="regular"` default, `"bold"` for `12px–14px` badges/chevrons, `"fill"` for passed/failed status dots) | Mixing icon libraries, ASCII arrows (`->`), raw emoji chrome |
| **Diff Views, Pipeline Graphs & Telemetry** | Live interactive DOM/SVG templates (`PullRequestDiffCard`, `PipelineChecksPanel`, `Sparkline`) over `.gf-graph-paper` | Static blurry screenshots, blank bordered rectangles |
| **Architectural Backdrops & Grids** | CSS `.gf-graph-paper` (`24px` hairline grid) or crisp procedural inline `<svg>` node/branch graphs consuming `var(--border)`, `var(--primary)`, and `var(--highlight)` | Heavy neon blur orbs (`blur-3xl`), generic rainbow blobs |
| **Editorial Covers, Avatars & OG Cards** | Verified local `.webp` assets under `public/generated/gitforge-*.webp` with explicit dimensions and `complete === true && naturalWidth > 0` | External stock placeholder URLs, empty gray boxes, or bare empty media labels |

---

## 2. `@phosphor-icons/react` Discipline

- **Approved Core Set**: `GitBranch`, `GitPullRequest`, `GitMerge`, `GitCommit`, `GitDiff`, `Code`, `FileCode`, `TerminalWindow`, `ShieldCheck`, `CheckCircle`, `XCircle`, `Clock`, `WarningCircle`, `MagnifyingGlass`, `List`, `X`, `Copy`, `Check`, `CaretRight`, `CaretDown`, `Folder`, `GearSix`, `Key`, `Lock`, `Play`, `ArrowClockwise`, `SlidersHorizontal`, `Plus`, `Sun`, `Moon`, `TrendUp`, `TrendDown`, `Tag`.
- **Sizing**:
  - `12px–14px` (`h-3 w-3` / `h-3.5 w-3.5`): inline badges, branch pills, diff gutter triggers, copy icons.
  - `16px` (`h-4 w-4`): repository tabs, sidebar file tree, command palette items, check rows.
  - `20px–24px` (`h-5 w-5` / `h-6 w-6`): empty state emblems, security callouts, section header marks.
- **Accessibility**: Every decorative icon paired with visible text MUST carry `aria-hidden="true"`. Every icon-only button MUST expose an explicit `aria-label`.

---

## 3. Procedural SVG & Canvas Guidelines

When illustrating commit topologies, branch merge trees, or multi-stage CI DAGs:
- Bind every stroke and fill to semantic CSS variables (`var(--border)`, `var(--primary)`, `var(--highlight)`, `var(--gf-purple)`, `var(--destructive)`, `var(--foreground)`) so Light and Dark modes stay crisp without duplicate asset variants.
- Align SVG node strokes to `1.5px–2px` on integer viewBox coordinates for razor-sharp hairline rendering on `1x` and `2x` displays.
- If using `<canvas>` for animated commit-graph telemetry, cap backing resolution at `Math.min(window.devicePixelRatio || 1, 2)`, pause animation via `IntersectionObserver` and `visibilitychange`, and draw a single static frame when `prefers-reduced-motion: reduce` is active.

---

## 4. Six Palette-Locked Image-Generation Prompt Templates

Lock every generated editorial graphic to Gitforge's drafting-paper precision—pure white (`#ffffff`) and cool surface (`#f6f8fa`) planes, crisp `#d0d7de` hairlines, `#0d1117` / `#000000` obsidian panels, engineering blue (`#0969da` / `#2f81f7`), merge emerald (`#1a7f37` / `#3fb950`), and zero baked-in text or logos:

> **Shared Style Anchor**: `Swiss architectural software engineering render on precision graph paper. Strictly constrained palette: pure white (#ffffff), cool drafting grey (#f6f8fa), fine 1px slate grid lines (#d0d7de), deep charcoal ink (#1f2328), saturated engineering blue (#0969da), and emerald green (#1a7f37) verification highlights. Flat geometric clarity, crisp hairline depth, generous negative space, zero text, zero watermarks, zero logos.`

### Template 1 — Hero Showcase Backdrop (`16:9` → `public/generated/gitforge-hero-grid.webp`)
```text
Precision architectural isometric drafting sheet on pure white (#ffffff) and cool grey (#f6f8fa) with subtle 1px engineering grid lines (#d0d7de), interlocking matte charcoal (#1f2328) modular blocks connected by crisp engineering blue (#0969da) and emerald (#1a7f37) precision node lines representing versioned software branches, clean studio lighting, zero text or labels.
```

### Template 2 — Pure-Black DevSecOps Band Visual (`16:9` → `public/generated/gitforge-security-dark.webp`)
```text
Minimalist dark technical engineering composition on pure black (#000000) and charcoal (#0d1117) planes with faint #30363d architectural grid lines, layered translucent obsidian glass verification shields illuminated by fine luminous blue (#2f81f7) and emerald (#3fb950) hairline edges, crisp geometric symmetry, generous negative space, zero text.
```

### Template 3 — Empty State Spot Illustration (`1:1` → `public/generated/gitforge-empty-repo.webp`)
```text
Minimalist isometric drafting tray depicting {EMPTY_CONCEPT} on a clean cool grey (#f6f8fa) studio background, fine #1f2328 technical ink lines, single saturated engineering blue (#0969da) branch node, crisp shadows, abundant negative space, zero text.
```

### Template 4 — Feature Card Technical Diagram (`4:3` → `public/generated/gitforge-feature-pipeline.webp`)
```text
Clean architectural isometric diagram of modular container runner blocks arranged on a white (#ffffff) engineering grid surface (#d0d7de hairlines), connected by fine engineering blue (#0969da) and emerald (#1a7f37) conduit channels illustrating {FEATURE_CONCEPT}, matte industrial material finish, zero text overlays.
```

### Template 5 — Organization Emblem Avatar (`1:1` → `public/generated/gitforge-avatar-org.webp`)
```text
Minimalist geometric engineering monogram mark depicting {EMBLEM_MOTIF} crafted in deep charcoal (#1f2328) and engineering blue (#0969da) with an emerald (#1a7f37) geometric accent node centered on a clean cool grey (#f6f8fa) backdrop, crisp vector-inspired precision, zero text.
```

### Template 6 — OpenGraph Social Preview (`1200x630` → `public/generated/gitforge-og-card.webp`)
```text
High-contrast architectural code-platform banner splitting a pure-black (#000000) left panel with faint #30363d graph-paper lines and a luminous blue (#2f81f7) plus emerald (#3fb950) precision geometric branch structure sweeping across the right half, sharp minimalist drafting aesthetic, zero small baked-in text.
```

---

## 5. Image Delivery & Core Web Vitals

- **Above-the-Fold Media**: Set `fetchPriority="high"`, explicit `width` / `height` (or fixed `aspect-*` box), and eager loading to preserve LCP and eliminate CLS.
- **Below-the-Fold Media**: Set `loading="lazy"` and `decoding="async"` alongside explicit aspect ratios.
- **Format**: Store generated raster media as `.webp` under `public/generated/` and verify `img.complete && img.naturalWidth > 0`.
---

## Hero Card, Studio Media & Precision SVG Craft Standard

1. **Zero Cartoon / Clipart SVGs for Real-World Subjects**: Never draw architecture, interiors, garments, hardware enclosures, vehicles, food, people, or cinema frames using primitive `<svg>` polygons or flat line art. Physical subjects MUST use bespoke, palette-locked local `.webp` photography or 3D studio renders (`fetchPriority="high"` on hero LCP media, locked `aspect-ratio` for `CLS === 0`, contrast-safe gradient scrims for overlaid copy, zero baked-in text or logos).
2. **Precision Technical SVG & Canvas Discipline**: Use inline `<svg>` or `<canvas>` exclusively for geometric brand monograms, interactive topology graphs, live waveforms, candlesticks, and telemetry charts—always enforcing:
   - **Specular Depth & Framing**: Subtle top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark surfaces or crisp multi-layered elevation on light surfaces) paired with subtle grid/coordinate framing.
   - **Zero Text Collisions**: Every SVG node label MUST sit inside an opaque rounded badge backdrop (`rx="4"`) with explicit coordinate clearance so text never overlaps adjacent labels or connector edges; enforce `font-variant-numeric: tabular-nums` on every numeric readout.
   - **Real Utility Above the Fold**: Never leave the visual half of a Hero Card empty with faint decorative rings or fake spinner placeholders; every hero visual MUST pair domain-matched craft with interactive state or verified telemetry.

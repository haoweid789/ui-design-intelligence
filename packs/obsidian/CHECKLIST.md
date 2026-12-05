# CHECKLIST.md — Obsidian Precision Pre-Completion Quality Gate (v2.2.0)

Run every binary verification check below before declaring any `uikit-obsidian` page, workspace, or component library complete.

---

## 1. Visual Tokens & Structural Grammar (`DESIGN.md`)
- [ ] `Inter` (`400`, `500`, `600`, `--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) are loaded via `next/font/google`, attached to `<html>`, and `.ob-root` enables `"cv01" 1, "ss03" 1`.
- [ ] Dark default (`:root, [data-theme="dark"], .dark`) uses `#08090a` canvas, `#0f1011`–`#191a1b` surface steps, `#f7f8f8` primary ink, `#d0d6e0` silver secondary ink, `#8a8f98` muted ink, `#5e6ad2` indigo accent, and `rgba(255,255,255,0.08)` hairlines.
- [ ] Light mode (`[data-theme="light"], .light`) uses `#fafafa` canvas, `#ffffff` / `#f4f4f6` / `#eceef2` surface steps, `#111214` ink, `#5c606b` muted ink, and `#5e6ad2` accent with >= 4.5:1 contrast.
- [ ] Zero banned vibecode classes (`rounded-3xl`, `rounded-2xl`, `shadow-xl`, `blur-3xl`, `bg-gradient-to-r from-indigo-500`, `from-purple-500`) exist anywhere in templates or pages.
- [ ] CTA restraint holds: marketing hero leads with `var(--primary)` pill; active workspaces limit filled `var(--accent)` (`#5e6ad2`) to **one** primary action per view (`New issue`).
- [ ] All issue keys (`NOR-412`), pricing figures (`$11`, `$19`), telemetry counters, and timestamps enforce `font-mono tabular-nums`.

## 2. Automatic Motion & Offscreen Safety (`MOTION.md`)
- [ ] `tokens.css` defines compositor-only `@keyframes obReveal`, `obCmdkPop`, `obBeamSweep`, and `obSkeletonShimmer` with zero `blur()` scroll reveals.
- [ ] Above-the-fold hero copy and primary workspace shell render immediately without blocking reveal gates.
- [ ] Below-the-fold sections use `<ScrollReveal />` with `55ms`–`75ms` sibling stagger and **zero** `.ob-reveal:not(.is-in)` elements remain stuck at `opacity: 0` after scrolling top-to-bottom.
- [ ] Horizontal scroll tracks (`overflow-x-auto`) wrap the outer track in `<ScrollReveal />` rather than individual off-screen cards.
- [ ] `<CommandPalette />` animates via `.ob-cmdk-pop`, editorial links slide chevrons `+3px` via `.ob-arrow-cta`, and offscreen ambient beams pause via `[data-offscreen="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables keyframes and transitions in CSS and short-circuits `ScrollReveal` in React.

## 3. Full App UI & Interactive States (`APP_PATTERNS.md`)
- [ ] `⌘K` / `Ctrl+K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown` selects commands, `Enter` executes, and `Escape` closes and restores focus.
- [ ] `J`/`K` queue navigation and `C` shortcut work outside text inputs without hijacking `<input>` or `<textarea>` typing.
- [ ] `<PricingColumns />` `Billed yearly` `role="switch"` toggles monthly/yearly prices with `tabular-nums` alignment; `<CustomerEditorialGrid />` tabs filter `16:9` cards.
- [ ] Styled **Loading** (`.ob-skeleton`), **Empty** (`Inbox zero achieved` + CTA), **Error** (`var(--destructive)` tint + `Retry sync`), and **Toast** (`role="status"`) states are implemented for async views.

## 4. Mandatory Media, Icon & Responsive Gate (`ASSETS.md`)
- [ ] Every hero or editorial image slot renders a real local `<img>` (such as `/media/obsidian-glass-stage.webp` or `/generated/obsidian-*.webp`) with `complete === true && naturalWidth > 0`, `fetchPriority="high"` above the fold, and `loading="lazy" decoding="async"` below the fold.
- [ ] All UI icons come from `@phosphor-icons/react` (`weight="regular"`), and zero SSO/partner buttons use plain text characters in place of SVG marks.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at both `1440×900` desktop and `390×844` mobile with collapsible sidebar drawer.

## 5. Brand-Safety, Theme Parity & Accessibility Gate (v2.2.0)
- [ ] Zero hardcoded `#hex` colors or `#hex` fallbacks inside `var(...)` remain in non-canvas templates (`WorkspaceShell`, `CommandPalette`, `PricingColumns`, `CustomerEditorialGrid`, `IssueBadge`, `Sparkline`).
- [ ] Every page (including standalone landing pages) starts with `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` and `<main id="main-content">`.
- [ ] Active navigation items carry `aria-current="page"`; mobile drawer and modals enforce `role="dialog"`, `aria-modal="true"`, `Esc` close, and focus restoration.
- [ ] Zero third-party trademarks, company names, or borrowed product metrics exist in copy, templates, or asset filenames (`NOTICE.md`).
- [ ] `tsc --noEmit` and `npm run build` exit `0` with zero console or page errors.

## 6. Automated Playwright Verification Snippet

Run this verification assertion against your running app before handoff:

```python
# Assert 0 broken images, 0 stuck reveals, 0 horizontal overflow, and clean Cmd+K toggle
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0);
  const stuck = Array.from(document.querySelectorAll('.ob-reveal')).filter(el => getComputedStyle(el).opacity === '0');
  const overflow = document.documentElement.scrollWidth > window.innerWidth;
  return broken.length === 0 && stuck.length === 0 && !overflow;
}""")
```

## 7. Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check obsidian --dir .` and resolve every reported error before shipping.

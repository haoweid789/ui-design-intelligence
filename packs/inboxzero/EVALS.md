# EVALS.md — Inboxzero Velocity Comms Acceptance Suite (v2.2.0)

Use this 6-part, 100-point rubric to validate any application or preview built with `uikit-inboxzero`. A release passes at **>= 90 / 100** with **0** accessibility, TypeScript, brand-safety, or CLI linter errors.

---

## 1. Six Weighted Automated & Visual Agent Assertions

| # | Assertion Domain | Weight | Automated & Visual Verification Criteria |
| :--- | :--- | :--- | :--- |
| **1** | **Plum-Obsidian Visual Identity & Contrast** | `20 pts` | Dark default anchors on `#0c0b10` canvas, `#16151d` rail/list, `#f4f3f8` ink, subtle top `.iz-crown-stage` wash, solid `var(--accent)` (`#7c3aed` dark `5.70:1 AA` / `#6d28d9` light `7.10:1 AAA`) rationed to one CTA per pane, and cobalt (`--highlight`) on unread dots/links/clips. Zero white text on `#8b5cf6`. |
| **2** | **Keyboard Velocity & `⌘K` Command Bar** | `20 pts` | `<TriageMessageList />` moves focus with `J`/`K` (`ArrowDown`/`ArrowUp`), archives with `E`, snoozes with `H`, focuses reply with `R`, and ignores bare keys inside `<input>`/`<textarea>`. `<CommandPalette />` opens on `Cmd/Ctrl+K`, filters live, executes on `Enter`, and restores focus on `Escape`. |
| **3** | **Async Video-Thread Clips & Live Settings** | `15 pts` | `<AsyncClipRecorderCard />` toggles record/play states with `font-mono tabular-nums` clock, animated `.iz-clip-wave` bars (paused when idle/offscreen), chapter jumps, and copy-link feedback. Saved Settings visibly mutate live Workspace/List screens (theme polarity, shortcut chips, auto-advance). |
| **4** | **Dual-Mode Parity & Compositor Motion** | `15 pts` | Toggling `[data-theme="light"]` / `.light` flips every shell, list, clip card, command bar, badge, and sparkline cleanly with zero hardcoded `#hex` overrides. All 5 signature motion primitives (`triage-swipe-snap`, `kbd-hint-fade`, `violet-crown-breathe`, `thread-pane-slide`, `clip-wave-pulse`) run compositor-only; scroll sweep leaves `0` stuck `.iz-reveal:not(.is-in)` nodes; `prefers-reduced-motion: reduce` disables motion cleanly. |
| **5** | **WCAG 2.2 AA & Responsive Integrity** | `15 pts` | Skip-to-content link reaches `#main-content`; `aria-current="page"`, `role="dialog"`, `aria-modal="true"`, nested `Escape`, and `:focus-visible` outlines pass; `0px` horizontal overflow verified at `1440×900`, `768×1024`, and `390×844` with collapsible sidebar drawer. |
| **6** | **CLI Gate, TypeScript & Brand-Safety Hygiene** | `15 pts` | `npx uikits-md check inboxzero --dir .` returns `0` errors; `tsc --noEmit` exits `0`; all 4 JSON files parse cleanly; 100% `@phosphor-icons/react` icons; zero console errors; zero third-party brand leaks or stock placeholder URLs. |

---

## 2. Hard Failure Disqualifiers (Immediate Fail)

- Any white text placed over `#8b5cf6` (`< 4.5:1` AA) instead of `var(--accent)` (`#7c3aed` dark / `#6d28d9` light).
- Any hardcoded `#hex` color inside a reusable template blocking Light mode parity.
- Any single-key triage listener (`E`, `H`, `J`, `K`, `R`) firing while the user types inside a text input or textarea.
- Any stuck `opacity: 0` `<ScrollReveal />` node or unpaused offscreen ambient animation.
- Any third-party trademark, competitor brand mention, broken image (`naturalWidth === 0`), or external stock placeholder link.

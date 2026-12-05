# EVALS.md — Relay — AI Chatbot & Support Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to evaluate any landing page, omnichannel inbox, or AI support application built with `uikit-relay`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Tokens, Palette & Rounded Grammar** | `20 pts` | Exact Relay palette (`#ffffff`/`#fcfcfd`/`#f7f9fc`/`#242f47`/`#030d26`/`#0d66e9`/`#22c55e`), rounded `0.5rem` controls & `0.75rem` cards + pill workflows, `Inter` + `JetBrains Mono` (`tabular-nums`), zero banned classes from `lint.json` (`rounded-3xl`, `shadow-xl`, `bg-zinc-950`, indigo/purple gradients). |
| **2. Conversational Motion & Reduced Motion** | `20 pts` | Directional `.rl-msg-left`/`.rl-msg-right` streams, `.rl-pill-pop` macros/badges, staggered `.rl-typing-dot` pulse, `.rl-drawer-slide` drawer entry, `.rl-source-card` lift, `<ScrollReveal>` with horizontal-track safety and `0` stuck `opacity: 0` elements, `[data-offscreen="true"]` pause, and full `prefers-reduced-motion: reduce` support. |
| **3. Copilot, Grounding & Full App Parity** | `20 pts` | Working `<ChatbotInboxShell>`, `<AiSupportCopilotThread>` (macro chips, reply submit, `Resolved` toggle), `<KnowledgeBaseSources>` (live confidence slider + `Re-index`), `<CommandPalette>` (`⌘K`), filterable ticket table, validated forms, auth/settings persistence affecting target views, plus Loading/Empty/Error/Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Light (`[data-theme="light"]`) & Dark (`[data-theme="dark"]`), universal `#main-content` skip link, drawer focus trap + restore, nested `Esc` dismissal, explicit `CUSTOMER`/`AI`/`AGENT` speaker labels, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Data-Viz, Media & Brand Safety** | `10 pts` | `--chart-1..5` telemetry + `<Sparkline role="img">`, `@phosphor-icons/react` exclusively, real verified local `<img>` assets (`/media/relay-*.webp` or `/generated/relay-*.webp`, `naturalWidth > 0`), and zero third-party trademarks. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check relay --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` succeeds cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Light & Dark Support Parity**: Render `<ChatbotInboxShell>`, `<AiSupportCopilotThread>`, `<KnowledgeBaseSources>`, `<CommandPalette>`, `<StatusBadge>`, and `<Sparkline>` across Light (`#ffffff`/`#0d66e9`) and Dark (`#0b1120`/`#131b2e`/`#3b82f6`). Verify zero hardcoded white boxes or unreadable ink remain.
2. **Scenario B — Interactive Copilot Thread Flow**: Click a canned macro pill (`+ Send verified 2FA reset link`), submit the reply form, confirm the new agent bubble streams in right-aligned (`.rl-msg-right`) with `AGENT` label, and toggle `Mark Resolved` → `Resolved` (`aria-pressed="true"`).
3. **Scenario C — Knowledge Base Grounding Threshold**: Adjust `Min Confidence` above `80%`, confirm `Billing & Refunds Policy` (`71%`) reflects `var(--warning)` status styling, click `Re-index`, and verify confidence updates to `>= 92%` (`Indexed`) cleanly.
4. **Scenario D — Keyboard Command Palette & Mobile Drawer**: Trigger `⌘K`/`Ctrl+K` to test `↑`/`↓`/`Enter`/`Esc` in `<CommandPalette />`; at `390×844`, open the mobile nav drawer, verify `Tab` focus trapping, dismiss with `Esc`, and confirm focus restores to the toggle button.
5. **Scenario E — Settings Propagation & Reduced Motion**: Update default confidence threshold or theme mode in Settings and verify target views update immediately. Emulate `prefers-reduced-motion: reduce` and confirm all sections and chat bubbles render statically with `0` stuck `opacity: 0` elements.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any accessibility violation on landmarks/focus/contrast, any broken `<img>` (`naturalWidth === 0`), any stuck `.rl-reveal` at `opacity: 0`, any third-party trademark leak, any TypeScript error, or any error reported by `npx uikits-md check relay --dir .`.

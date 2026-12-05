# EVALS.md — Cipher Developer API Craft Acceptance Suite (v2.2.0)

Use this deterministic 100-point acceptance suite to grade any marketing stage, SDK playground, or full-stack API console built with `uikit-cipher`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. Obsidian Tokens, Sheens & Geometry** | `20 pts` | Pitch-black `#000000` -> `#0a0a0c` -> `#141517` luminance ladder, `.cp-card-sheen` silver top hairlines, `--cp-cyan-wash` pills, `Newsreader` editorial serif + `Inter` (`ss01/ss04/ss05/ss11`) + `JetBrains Mono tabular-nums`, `--radius: 0.5rem`, zero `lint.json` banned classes. |
| **2. Interactive SDK & Webhook Craft** | `20 pts` | Live `Node`/`Go`/`cURL` switcher with editable recipient and `200 OK` test-send telemetry (`SdkEmailTester.tsx`), plus filterable `all`/`2xx`/`errors` signed webhook table with smooth payload expansion and working `"Replay"` (`WebhookDeliveryTable.tsx`). |
| **3. Compositor Motion & Reduced-Motion** | `20 pts` | `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `--ease-panel` (`cubic-bezier(0.32, 0.72, 0, 1)`), `<ScrollReveal>` with horizontal-track safety and `0` stuck `opacity: 0` elements, `[data-offscreen="true"]` ambient pause, and full `prefers-reduced-motion: reduce` support. |
| **4. Dual-Mode Parity & WCAG 2.2 AA** | `20 pts` | 100% semantic `var(--...)` binding across Dark default (`[data-theme="dark"]`) and Light (`[data-theme="light"]`), universal skip link, focus-trapped mobile drawer + `⌘K` palette with nested `Escape`, `aria-current="page"`, `@media (forced-colors: active)`, and `>= 4.5:1` contrast. |
| **5. Telemetry, Media & Brand Safety** | `10 pts` | Semantic `--chart-1..5` `<Sparkline />` with `role="img"`, `@phosphor-icons/react` exclusively, verified local `<img>` studio renders (`naturalWidth > 0`), and zero third-party trademarks (`cipher-sdk` & `example.com` only). |
| **6. Automated CLI & Build Verification** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check cipher --dir .` exits `0`, `npx tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Dark Default ↔ Light Mode Switch**: Render `<ApiConsoleShell>`, `<SdkEmailTester>`, `<WebhookDeliveryTable>`, `<CommandPalette>`, `<StatusBadge>`, and `<Sparkline>` under dark default (`#000000`/`#141517`/`#38bdf8`) and toggle `[data-theme="light"]` (`#fafafa`/`#ffffff`/`#0284c7`). Confirm zero dark leaks or unreadable contrast.
2. **Scenario B — Live SDK Execution**: Switch `node` -> `go` -> `curl` inside `<SdkEmailTester>`, update recipient to `ops@example.com`, verify the code block updates live, copy code (`"Copied"`), and click `"Test Send"` to verify `200 OK · id=cph_...` latency output.
3. **Scenario C — Webhook Filtering & Replay**: Filter `errors` inside `<WebhookDeliveryTable>`, expand the `HTTP 422` payload row via `.cp-accordion-body`, click `"Replay"`, confirm status updates live to `HTTP 200`, and verify the empty-filter recovery button works cleanly.
4. **Scenario D — Keyboard-Only Console Navigation**: Tab from page top into the skip link (`#main-content`), press `Cmd/Ctrl+K` to open `<CommandPalette>`, navigate with `ArrowDown`/`Enter`, test mobile drawer focus trap & `Escape` focus restoration at `390×844`.
5. **Scenario E — Settings Propagation & Complete App States**: Save a workspace sending domain or theme setting and verify it updates live across header/SDK views; inspect Loading (`.cp-skeleton`), Empty, Error (`Retry`), and Toast states.

---

## 3. Pass Threshold & Automatic Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: Any hardcoded dark-only surface breaking `[data-theme="light"]`, any broken `<img>` (`naturalWidth === 0`), any `.cp-reveal` element stuck at `opacity: 0`, any third-party trademark leak, any TypeScript error, or any error reported by `npx uikits-md check cipher --dir .`.

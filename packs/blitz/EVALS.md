# EVALS.md — Blitz — Browser Game Portal Acceptance Suite (v2.2.0)

Use this deterministic acceptance rubric to grade any generated browser game portal, theater player, or multiplayer lobby built with `uikit-blitz`.

---

## 1. 100-Point Commercial Scoring Rubric

| Dimension | Weight | Grading Criteria |
| :--- | :--- | :--- |
| **1. OLED Palette, Tokens & Geometry** | `20 pts` | Authentic OLED Dark default (`#0f1117`/`#17191f`/`#1c2233`/`#00e5ff`/`#c7ff5b`/`#6842ff`), `285deg` studio tile gradients, `--radius: 0.75rem` 3D buttons, `16px` squircle tiles, `Space Grotesk` + `Inter` + `JetBrains Mono` (`tabular-nums`), zero banned classes from `lint.json`. |
| **2. Compositor Motion & Reduced-Motion** | `20 pts` | Elastic `.bz-squircle-card` hover pop, `.bz-btn-3d` / `.bz-btn-cyan` / `.bz-btn-lime` press depression, `<ScrollReveal>` with horizontal-track safety and `0` stuck `opacity: 0` nodes, `.bz-theater-enter` / `.bz-drawer-enter`, `[data-offscreen="true"]` ambient pause, and `prefers-reduced-motion: reduce`. |
| **3. Portal Workflows & Interactive States** | `20 pts` | Working `<GamePortalShell>`, `<ArcadeGameTileGrid>` genre filters + instant launch toggle, `<LobbyMatchmakingDrawer>` room copy + region ping switch + `READY UP`, `<CommandPalette>` (`⌘K`), settings propagation, plus Loading, Empty, Error, and Toast states. |
| **4. Dual-Mode & WCAG 2.2 AA Accessibility** | `20 pts` | 100% semantic CSS variable binding across Dark (`[data-theme="dark"]`, `.dark`) and Light (`[data-theme="light"]`, `.light`), universal `Skip to games` link, mobile drawer focus trap + restore, nested `Esc`, dark ink on `#c7ff5b`/`#00e5ff`, `@media (forced-colors: active)`. |
| **5. Telemetry, Media & Brand Safety** | `10 pts` | Semantic `--chart-1..5` `<Sparkline>` with `role="img"`, `@phosphor-icons/react` exclusively, verified local `<img>` key art (`naturalWidth > 0`), and zero third-party trademarks or borrowed portal copy. |
| **6. Automated Build & CLI Gates** | `10 pts` | Zero horizontal overflow at `390×844` and `1440×900`, `npx uikits-md check blitz --dir .` exits `0`, `tsc --noEmit` exits `0`, and `npm run build` passes cleanly. |

---

## 2. End-to-End Acceptance Scenarios

1. **Scenario A — Discovery Grid & Instant Launch**: Open `<GamePortalShell>` with `<ArcadeGameTileGrid>`, filter `Racing` / `Action` / `Puzzle` / `All`, click `PLAY INSTANTLY` on `Hexa Siege .IO`, and confirm button updates to `STAGE LOADED` and header `NOW READY: Hexa Siege .IO` updates live.
2. **Scenario B — Multiplayer Squad Console**: Interact with `<LobbyMatchmakingDrawer>`, copy room code `ORBIT-882` (confirming `"COPIED"` or graceful `"COPY FAILED"`), switch server pills (`NA-East · 18ms` → `EU-West · 34ms`), and toggle `READY UP & JOIN MATCH` ↔ `READY — CANCEL QUEUE` while watching `SQUAD LOBBY · 2/3 READY` increment to `3/3 READY`.
3. **Scenario C — Command Palette & Mobile Drawer Keyboard Audit**: Trigger `Cmd/Ctrl+K`, traverse options with `ArrowDown`/`ArrowUp`, dismiss with `Escape`, and verify focus returns. At `390×844`, open the mobile category drawer, verify `Tab` traps focus inside the drawer, press `Escape`, and verify focus returns to the menu toggle.
4. **Scenario D — Dual-Mode OLED Dark ↔ Light Parity**: Toggle `[data-theme="light"]` / `.light` and confirm canvas switches to `#f8fafc`, surfaces to `#ffffff`, ink to `#0f172a`, accents to `#0369a1` / `#4d7c0f`, and `<Sparkline>` updates to `#6842ff` with zero stuck dark-only boxes or unreadable ink.
5. **Scenario E — Settings Propagation & Reduced Motion**: Change default server region or audio mute in Settings and confirm live propagation to the lobby drawer / game bar; emulate `prefers-reduced-motion: reduce` and confirm all tiles and badges render immediately static.

---

## 3. Pass Threshold & Hard Fail Conditions

- **Minimum Passing Score**: **>= 90 / 100**.
- **Automatic Fail (0 tolerance)**: White text over `#c7ff5b` or `#00e5ff`, any broken `<img>` (`naturalWidth === 0`), any stuck `opacity: 0` `.bz-reveal` tile, any third-party trademark leak, any TypeScript error, or any error from `npx uikits-md check blitz --dir .`.

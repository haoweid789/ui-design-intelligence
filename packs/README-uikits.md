<p align="center">
  <img src="assets/hero-banner.png" alt="uikits.tech — Open UI Skill Registry · 84 Production Packs" width="100%" />
</p>

<h1 align="center">uikits-md / kits</h1>

<p align="center">
  <strong>Open-source UI Skill Packs for AI coding agents — ship real design, not slop.</strong><br />
  Complete design systems, motion choreography, multi-pane app patterns, W3C tokens, and React templates.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-09090b?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/UI_Skill_Packs-84-09090b?style=flat-square" alt="84 UI Skill Packs" />
  <img src="https://img.shields.io/badge/Release-v2.2.0-09090b?style=flat-square" alt="v2.2.0" />
  <img src="https://img.shields.io/badge/Accessibility-WCAG_2.2_AA_%2B_APCA-09090b?style=flat-square" alt="WCAG 2.2 AA + APCA" />
  <img src="https://img.shields.io/badge/Eval_Score-100%2F100-10b981?style=flat-square" alt="Eval 100/100" />
  <img src="https://img.shields.io/badge/Tokens-W3C_DTCG_%2B_Tailwind_v4-09090b?style=flat-square" alt="W3C DTCG + Tailwind v4" />
  <a href="https://www.npmjs.com/package/uikits-md"><img src="https://img.shields.io/badge/npm-uikits--md-09090b?style=flat-square" alt="npm uikits-md" /></a>
  <a href="https://uikits.tech"><img src="https://img.shields.io/badge/Live_Preview-uikits.tech-09090b?style=flat-square" alt="uikits.tech" /></a>
</p>

---

## Why UI Skill Packs?

Most AI-generated interfaces converge on the same generic gradient cards and unstyled boilerplate. **UI Skill Packs** give your coding agent a structured, token-exact design contract (`SKILL.md`) so it builds cohesive landing pages, SaaS workspaces, dashboards, and interactive components on the first pass.

- **Zero-slop visual grammar** — Exact hex palettes, dual-mode light/dark tokens, typography pairings, spacing scales, and surface hierarchy.
- **Motion & physics specs** — Explicit `cubic-bezier` curves, micro-interaction timings, and `prefers-reduced-motion` rules.
- **Full-app patterns** — Multi-pane `AppShell`, command palettes, dense interactive data tables, DOM-first product visuals, billing views, and empty/error states.
- **Working React + Tailwind templates** — Drop-in `.tsx` reference implementations + anti-vibecode lint rules (`lint.json`) ready to adapt.

---

## Measured Quality Lift (`30.4 → 100/100`)

<p align="center">
  <img src="assets/eval-proof.png" alt="Reproducible 5-task Playwright A/B benchmark: 30.4 to 100/100 mean lift, 71 to 0 WCAG AA contrast errors" width="100%" />
</p>

Across 5 real headless Chromium tasks (1440px desktop & 390px mobile), loading a UI Skill Pack lifts static craft scores from **30.4 → 100/100 (+69.6 pts)**, drops WCAG AA contrast errors from **71 → 0**, eliminates **5/5 → 0/5** mobile overflows, and passes **30/30** runtime checks.

---

## Quickstart

<p align="center">
  <img src="assets/cli-mcp-speedrun.gif" alt="CLI and MCP installation speedrun for uikits-md" width="100%" />
</p>

### 1. Install via CLI (Recommended)

```bash
# Install any pack for all supported AI agents (Claude Code, Cursor, Codex, Antigravity, VS Code, Windsurf)
npx uikits-md@latest add canopy --platform all

# Browse all 84 available packs
npx uikits-md@latest list

# Get a tailored recommendation for your project
npx uikits-md@latest recommend "developer analytics dashboard"

# Inspect a pack's palette, typography, and manifest
npx uikits-md@latest inspect canopy

# Run the dual-lens anti-vibecode UI linter (WCAG + APCA + micro-craft) against your project
npx uikits-md@latest check canopy --dir .
```

### 2. Use via MCP Server

Connect AI coding agents directly to all 84 packs over Model Context Protocol (`uikits-md-mcp` on npm):

```bash
npx -y uikits-md-mcp
```

Example MCP client config (Claude Code, Cursor, Codex, Windsurf):

```json
{
  "mcpServers": {
    "uikits-md": {
      "command": "npx",
      "args": ["-y", "uikits-md-mcp"]
    }
  }
}
```

### 3. Direct Clone / Manual

Copy any folder from [`kits/`](./kits) into your project's `.agents/skills/` or `.claude/skills/` directory and point your agent to `SKILL.md`:

```text
Read kits/canopy/SKILL.md and follow DESIGN.md, MOTION.md, APP_PATTERNS.md, and tokens.css.
```

---

## All 84 Production UI Skill Packs (`v2.2.0`)

<p align="center">
  <img src="assets/kits-showcase.png" alt="84 Production UI Skill Packs Mosaic across 10 categories" width="100%" />
</p>

<p align="center">
  <img src="assets/interactive-preview.png" alt="Standalone CSS @container interactive preview websites at 1440px, 768px and 390px" width="100%" />
</p>

**Jump to category:** [AI & Agents (10)](#ai--agents-10) · [DevTools & Cloud (20)](#devtools--cloud-20) · [Fintech & Crypto (7)](#fintech--crypto-7) · [SaaS & Productivity (9)](#saas--productivity-9) · [Design & Creative (6)](#design--creative-6) · [Commerce & Retail (7)](#commerce--retail-7) · [Enterprise (4)](#enterprise-4) · [Media & Social (5)](#media--social-5) · [Hardware & Auto (9)](#hardware--auto-9) · [Lifestyle & Gaming (7)](#lifestyle--gaming-7)



### AI & Agents (10)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`aether`** | Aether — Weightless Frontier | `ai-platform` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/aether](./kits/aether) | [Preview](https://uikits.tech/kits/aether) |
| **`alabaster`** | Alabaster — Warm Editorial | `ai-editorial` | light | `Newsreader` + `JetBrains Mono` | 27 | [kits/alabaster](./kits/alabaster) | [Preview](https://uikits.tech/kits/alabaster) |
| **`aperture`** | Aperture — Generative Cinema | `ai-creative` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/aperture](./kits/aperture) | [Preview](https://uikits.tech/kits/aperture) |
| **`clarity`** | Clarity — Answer Engine | `ai-search` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/clarity](./kits/clarity) | [Preview](https://uikits.tech/kits/clarity) |
| **`modelhub`** | Modelhub — Open ML Registry | `ai-registry` | light | `Inter` + `IBM Plex Mono` | 27 | [kits/modelhub](./kits/modelhub) | [Preview](https://uikits.tech/kits/modelhub) |
| **`orchestra`** | Orchestra — Agent Graph | `ai-agents` | light | `Inter` + `JetBrains Mono` | 27 | [kits/orchestra](./kits/orchestra) | [Preview](https://uikits.tech/kits/orchestra) |
| **`relay`** | Relay — AI Chatbot & Support | `ai-chatbot` | light | `Inter` + `JetBrains Mono` | 27 | [kits/relay](./kits/relay) | [Preview](https://uikits.tech/kits/relay) |
| **`skylight`** | Skylight — Conversational AI | `ai-chat` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/skylight](./kits/skylight) | [Preview](https://uikits.tech/kits/skylight) |
| **`synthesizer`** | Synthesizer — AI Voice Lab | `ai-voice` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/synthesizer](./kits/synthesizer) | [Preview](https://uikits.tech/kits/synthesizer) |
| **`zephyr`** | Zephyr — Inference Cloud | `ai-infra` | light | `Space Grotesk` + `IBM Plex Mono` | 27 | [kits/zephyr](./kits/zephyr) | [Preview](https://uikits.tech/kits/zephyr) |
### DevTools & Cloud (20)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`agentops`** | Agentops — Terminal Agents | `devtools-agents` | light | `JetBrains Mono` + `JetBrains Mono` | 27 | [kits/agentops](./kits/agentops) | [Preview](https://uikits.tech/kits/agentops) |
| **`beacon`** | Beacon — Glass Launcher | `developer-tool` | light | `Inter` + `JetBrains Mono` | 27 | [kits/beacon](./kits/beacon) | [Preview](https://uikits.tech/kits/beacon) |
| **`bedrock`** | Bedrock — Carbon Infra | `devtools-infra` | light | `Inter` + `IBM Plex Mono` | 27 | [kits/bedrock](./kits/bedrock) | [Preview](https://uikits.tech/kits/bedrock) |
| **`canopy`** | Canopy — Forest Technical | `devtools-ai` | light | `Bricolage Grotesque` + `Geist Mono` | 27 | [kits/canopy](./kits/canopy) | [Preview](https://uikits.tech/kits/canopy) |
| **`catalog`** | Catalog — Component Workshop | `devtools-ui` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/catalog](./kits/catalog) | [Preview](https://uikits.tech/kits/catalog) |
| **`cipher`** | Cipher — Developer API Craft | `devtools-api` | light | `Newsreader` + `JetBrains Mono` | 27 | [kits/cipher](./kits/cipher) | [Preview](https://uikits.tech/kits/cipher) |
| **`console`** | Console — Internal Ops | `devtools-internal` | light | `Inter` + `JetBrains Mono` | 27 | [kits/console](./kits/console) | [Preview](https://uikits.tech/kits/console) |
| **`edgehost`** | Edgehost — Web Edge Cloud | `cloud-edge` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/edgehost](./kits/edgehost) | [Preview](https://uikits.tech/kits/edgehost) |
| **`forge`** | Forge — AI Code IDE | `devtools-ide` | light | `Inter` + `JetBrains Mono` | 27 | [kits/forge](./kits/forge) | [Preview](https://uikits.tech/kits/forge) |
| **`gitforge`** | Gitforge — Code Platform | `devtools-git` | light | `Inter` + `JetBrains Mono` | 27 | [kits/gitforge](./kits/gitforge) | [Preview](https://uikits.tech/kits/gitforge) |
| **`glacier`** | Glacier — Data Cloud | `data-cloud` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/glacier](./kits/glacier) | [Preview](https://uikits.tech/kits/glacier) |
| **`harbor`** | Harbor — Container Platform | `devtools-containers` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/harbor](./kits/harbor) | [Preview](https://uikits.tech/kits/harbor) |
| **`leafdb`** | Leafdb — Document Database | `devtools-nosql` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/leafdb](./kits/leafdb) | [Preview](https://uikits.tech/kits/leafdb) |
| **`mint`** | Mint — Developer Docs | `docs-portal` | light | `Inter` + `JetBrains Mono` | 27 | [kits/mint](./kits/mint) | [Preview](https://uikits.tech/kits/mint) |
| **`monograph`** | Monograph — Plain-Text DB | `devtools-manual` | light | `IBM Plex Mono` + `IBM Plex Mono` | 27 | [kits/monograph](./kits/monograph) | [Preview](https://uikits.tech/kits/monograph) |
| **`monolith`** | Monolith — Stark Cloud | `cloud-infra` | light | `Geist` + `Geist Mono` | 27 | [kits/monolith](./kits/monolith) | [Preview](https://uikits.tech/kits/monolith) |
| **`prismadb`** | Prismadb — TypeScript ORM | `devtools-orm` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/prismadb](./kits/prismadb) | [Preview](https://uikits.tech/kits/prismadb) |
| **`searchly`** | Searchly — Search API | `cloud-search` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/searchly](./kits/searchly) | [Preview](https://uikits.tech/kits/searchly) |
| **`spark`** | Spark — Build Framework | `devtools-web` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/spark](./kits/spark) | [Preview](https://uikits.tech/kits/spark) |
| **`strata`** | Strata — Database Studio | `devtools-database` | light | `Manrope` + `JetBrains Mono` | 27 | [kits/strata](./kits/strata) | [Preview](https://uikits.tech/kits/strata) |
### Fintech & Crypto (7)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`bankline`** | Bankline — Consumer Bank | `fintech-banking` | light | `Inter` + `JetBrains Mono` | 27 | [kits/bankline](./kits/bankline) | [Preview](https://uikits.tech/kits/bankline) |
| **`ledger`** | Ledger — Fintech Studio | `fintech-api` | light | `Inter` + `JetBrains Mono` | 27 | [kits/ledger](./kits/ledger) | [Preview](https://uikits.tech/kits/ledger) |
| **`neobank`** | Neobank — Metal Banking | `fintech-neobank` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/neobank](./kits/neobank) | [Preview](https://uikits.tech/kits/neobank) |
| **`payflow`** | Payflow — Global Payments | `fintech-payments` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/payflow](./kits/payflow) | [Preview](https://uikits.tech/kits/payflow) |
| **`ratewise`** | Ratewise — Finance Compare | `fintech-compare` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/ratewise](./kits/ratewise) | [Preview](https://uikits.tech/kits/ratewise) |
| **`tally`** | Tally — Corporate Spend | `fintech-spend` | light | `Inter` + `JetBrains Mono` | 27 | [kits/tally](./kits/tally) | [Preview](https://uikits.tech/kits/tally) |
| **`vault`** | Vault — Crypto Exchange | `crypto-trading` | light | `Inter` + `JetBrains Mono` | 27 | [kits/vault](./kits/vault) | [Preview](https://uikits.tech/kits/vault) |
### SaaS & Productivity (9)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`career`** | Career — Tasks & Hiring | `productivity-tasks` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/career](./kits/career) | [Preview](https://uikits.tech/kits/career) |
| **`chrono`** | Chrono — Scheduling & Booking | `productivity-scheduling` | light | `Inter` + `JetBrains Mono` | 27 | [kits/chrono](./kits/chrono) | [Preview](https://uikits.tech/kits/chrono) |
| **`folio`** | Folio — Block Workspace | `productivity-docs` | light | `Inter` + `JetBrains Mono` | 27 | [kits/folio](./kits/folio) | [Preview](https://uikits.tech/kits/folio) |
| **`inboxzero`** | Inboxzero — Velocity Comms | `productivity-comms` | light | `Inter` + `JetBrains Mono` | 27 | [kits/inboxzero](./kits/inboxzero) | [Preview](https://uikits.tech/kits/inboxzero) |
| **`letterpress`** | Letterpress — Editorial Docs | `productivity-editorial` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/letterpress](./kits/letterpress) | [Preview](https://uikits.tech/kits/letterpress) |
| **`obsidian`** | Obsidian — Precision Workspace | `saas-workspace` | light | `Inter` + `JetBrains Mono` | 27 | [kits/obsidian](./kits/obsidian) | [Preview](https://uikits.tech/kits/obsidian) |
| **`pipeline`** | Pipeline — Automation Studio | `saas-automation` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/pipeline](./kits/pipeline) | [Preview](https://uikits.tech/kits/pipeline) |
| **`prism`** | Prism — Product Analytics | `analytics-bi` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/prism](./kits/prism) | [Preview](https://uikits.tech/kits/prism) |
| **`workgrid`** | Workgrid — Multi-Status OS | `saas-workos` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/workgrid](./kits/workgrid) | [Preview](https://uikits.tech/kits/workgrid) |
### Design & Creative (6)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`canvas`** | Canvas — Multiplayer Studio | `design-tools` | light | `Inter` + `JetBrains Mono` | 27 | [kits/canvas](./kits/canvas) | [Preview](https://uikits.tech/kits/canvas) |
| **`kinetic`** | Kinetic — Motion Web Studio | `design-web` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/kinetic](./kits/kinetic) | [Preview](https://uikits.tech/kits/kinetic) |
| **`showcase`** | Showcase — Masonry Gallery | `design-gallery` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/showcase](./kits/showcase) | [Preview](https://uikits.tech/kits/showcase) |
| **`slidecraft`** | Slidecraft — AI Decks | `creative-decks` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/slidecraft](./kits/slidecraft) | [Preview](https://uikits.tech/kits/slidecraft) |
| **`vectorlab`** | Vectorlab — Native Craft Tool | `design-native` | light | `Cormorant Garamond` + `JetBrains Mono` | 27 | [kits/vectorlab](./kits/vectorlab) | [Preview](https://uikits.tech/kits/vectorlab) |
| **`whiteboard`** | Whiteboard — Infinite Canvas | `design-whiteboard` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/whiteboard](./kits/whiteboard) | [Preview](https://uikits.tech/kits/whiteboard) |
### Commerce & Retail (7)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`arcade`** | Arcade — Creator Commerce | `ecommerce-creators` | light | `Inter` + `Space Mono` | 27 | [kits/arcade](./kits/arcade) | [Preview](https://uikits.tech/kits/arcade) |
| **`atelier`** | Atelier — Luxury Gallery | `luxury-fashion` | light | `Cormorant Garamond` + `JetBrains Mono` | 27 | [kits/atelier](./kits/atelier) | [Preview](https://uikits.tech/kits/atelier) |
| **`coffeehouse`** | Coffeehouse — Craft Retail | `retail-food` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/coffeehouse](./kits/coffeehouse) | [Preview](https://uikits.tech/kits/coffeehouse) |
| **`dealpulse`** | Dealpulse — Community Deals | `ecommerce-deals` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/dealpulse](./kits/dealpulse) | [Preview](https://uikits.tech/kits/dealpulse) |
| **`kiosk`** | Kiosk — Commerce Platform | `ecommerce-platform` | light | `Inter` + `JetBrains Mono` | 27 | [kits/kiosk](./kits/kiosk) | [Preview](https://uikits.tech/kits/kiosk) |
| **`register`** | Register — Point of Sale | `commerce-pos` | light | `Cormorant Garamond` + `JetBrains Mono` | 27 | [kits/register](./kits/register) | [Preview](https://uikits.tech/kits/register) |
| **`sportline`** | Sportline — Athletic Retail | `retail-athletic` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/sportline](./kits/sportline) | [Preview](https://uikits.tech/kits/sportline) |
### Enterprise (4)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`advisory`** | Advisory — Consulting Hub | `enterprise-consulting` | light | `Cormorant Garamond` + `JetBrains Mono` | 27 | [kits/advisory](./kits/advisory) | [Preview](https://uikits.tech/kits/advisory) |
| **`erpgrid`** | Erpgrid — Enterprise Suite | `enterprise-erp` | light | `Inter` + `JetBrains Mono` | 27 | [kits/erpgrid](./kits/erpgrid) | [Preview](https://uikits.tech/kits/erpgrid) |
| **`meridian`** | Meridian — Enterprise Ops | `enterprise-data` | light | `Inter` + `IBM Plex Mono` | 27 | [kits/meridian](./kits/meridian) | [Preview](https://uikits.tech/kits/meridian) |
| **`telecom`** | Telecom — Global Carrier | `enterprise-telecom` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/telecom](./kits/telecom) | [Preview](https://uikits.tech/kits/telecom) |
### Media & Social (5)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`broadsheet`** | Broadsheet — Tech Editorial | `media-editorial` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/broadsheet](./kits/broadsheet) | [Preview](https://uikits.tech/kits/broadsheet) |
| **`microfeed`** | Microfeed — Social Stream | `social-stream` | light | `Inter` + `JetBrains Mono` | 27 | [kits/microfeed](./kits/microfeed) | [Preview](https://uikits.tech/kits/microfeed) |
| **`newswire`** | Newswire — Global News | `media-news` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/newswire](./kits/newswire) | [Preview](https://uikits.tech/kits/newswire) |
| **`publisher`** | Publisher — Independent Press | `media-publishing` | light | `Inter` + `JetBrains Mono` | 27 | [kits/publisher](./kits/publisher) | [Preview](https://uikits.tech/kits/publisher) |
| **`tempo`** | Tempo — Audio Studio | `media-streaming` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/tempo](./kits/tempo) | [Preview](https://uikits.tech/kits/tempo) |
### Hardware & Auto (9)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`apex`** | Apex — Aerospace & Mobility | `automotive-aerospace` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/apex](./kits/apex) | [Preview](https://uikits.tech/kits/apex) |
| **`aurora`** | Aurora — Electric Mobility | `automotive-ev` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/aurora](./kits/aurora) | [Preview](https://uikits.tech/kits/aurora) |
| **`chassis`** | Chassis — Industrial Hardware | `hardware-industrial` | light | `Space Mono` + `Space Mono` | 27 | [kits/chassis](./kits/chassis) | [Preview](https://uikits.tech/kits/chassis) |
| **`horizon`** | Horizon — Optics & Drones | `hardware-optics` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/horizon](./kits/horizon) | [Preview](https://uikits.tech/kits/horizon) |
| **`hypercar`** | Hypercar — Bespoke Cathedral | `automotive-hypercar` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/hypercar](./kits/hypercar) | [Preview](https://uikits.tech/kits/hypercar) |
| **`scuderia`** | Scuderia — Chiaroscuro Auto | `automotive-editorial` | light | `Cormorant Garamond` + `JetBrains Mono` | 27 | [kits/scuderia](./kits/scuderia) | [Preview](https://uikits.tech/kits/scuderia) |
| **`silicon`** | Silicon — GPU Compute | `hardware-gpu` | dark | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/silicon](./kits/silicon) | [Preview](https://uikits.tech/kits/silicon) |
| **`touring`** | Touring — German Motorsport | `automotive-motorsport` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/touring](./kits/touring) | [Preview](https://uikits.tech/kits/touring) |
| **`workstation`** | Workstation — Tech Retail | `hardware-retail` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/workstation](./kits/workstation) | [Preview](https://uikits.tech/kits/workstation) |
### Lifestyle & Gaming (7)

| Pack | Name | Category | Tone | Typography | Files | Browse | Live |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| **`arena`** | Arena — Console Store | `gaming-console` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/arena](./kits/arena) | [Preview](https://uikits.tech/kits/arena) |
| **`blitz`** | Blitz — Browser Game Portal | `gaming-arcade` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/blitz](./kits/blitz) | [Preview](https://uikits.tech/kits/blitz) |
| **`console01`** | Console01 — Y2K Chrome Web | `retro-y2k` | light | `Barlow Condensed` + `JetBrains Mono` | 27 | [kits/console01](./kits/console01) | [Preview](https://uikits.tech/kits/console01) |
| **`estate`** | Estate — Real Estate & Property | `real-estate` | light | `Inter` + `JetBrains Mono` | 27 | [kits/estate](./kits/estate) | [Preview](https://uikits.tech/kits/estate) |
| **`haven`** | Haven — Hospitality & Stays | `travel-hospitality` | light | `Plus Jakarta Sans` + `JetBrains Mono` | 27 | [kits/haven](./kits/haven) | [Preview](https://uikits.tech/kits/haven) |
| **`retro96`** | Retro96 — 1996 Web Catalog | `retro-web` | light | `Space Grotesk` + `JetBrains Mono` | 27 | [kits/retro96](./kits/retro96) | [Preview](https://uikits.tech/kits/retro96) |
| **`solis`** | Solis — Biometric Wellness | `health-wellness` | light | `Instrument Serif` + `JetBrains Mono` | 27 | [kits/solis](./kits/solis) | [Preview](https://uikits.tech/kits/solis) |

---

## Anatomy of a UI Skill Pack

<p align="center">
  <img src="assets/skill-anatomy.png" alt="Anatomy of a UI Skill Pack" width="100%" />
</p>

Every pack under [`kits/<id>/`](./kits) follows the same `v2.2.0` modular layout (27 UTF-8 files):

```text
kits/<pack-id>/
├── SKILL.md                    # Agent entry contract, routing table & anti-slop craft rules
├── DESIGN.md                   # Palette, typography, spacing & elevation rules
├── MOTION.md                   # Timing curves, transitions & reduced-motion specs
├── APP_PATTERNS.md             # AppShell, dashboards, dense tables & command palettes
├── ASSETS.md                   # Iconography, photography & art-direction guidelines
├── ACCESSIBILITY.md            # WCAG 2.2 AA+ contrast, focus & keyboard rules
├── DATA_VIZ.md                 # Charts, telemetry & tabular-nums guidelines
├── CONTENT.md                  # Microcopy, empty states & error voice
├── CHECKLIST.md                # Pre-flight anti-vibecode verification checklist
├── EVALS.md                    # Automated & visual acceptance rubric
├── tokens.css                  # CSS custom properties (light & dark)
├── tokens/tokens.json          # W3C DTCG machine-readable tokens
├── tokens/tailwind.css         # Tailwind CSS v4 @theme bridge
├── tokens/figma-variables.json # Figma Variables import file
├── templates/                  # Working React + Tailwind TSX reference components
├── meta.json                   # Pack metadata, palette swatches & file manifest
└── lint.json                   # Anti-vibecode linter rules
```

---

## Supported AI Coding Agents

Works out of the box with **Claude Code**, **Cursor**, **OpenAI Codex**, **Antigravity / VS Code**, **Windsurf**, **OpenCode**, and any **MCP-compatible** agent.

Browse all 84 interactive multi-screen previews live at **[uikits.tech](https://uikits.tech/kits)**.

---

## License

All UI Skill Packs in this repository are open-sourced under the [MIT License](LICENSE).
When deploying commercially, replace sample brand names (e.g. `Northstar`, `Meridian`, `Canopy`) with your own product identity (see each pack's `NOTICE.md`).

# Uikits Packs — 84 套可落地设计系统

**来源**：[uikits.tech](https://uikits.tech/) / [vietlinhh02/uikits-md-kits](https://github.com/vietlinhh02/uikits-md-kits) · **版本**：全部 v2.2.0 · **许可**：MIT（每个 pack 附 `LICENSE.md` + `NOTICE.md`，分发时保留署名）· **vendored**：2026-12-05。

这不是"设计灵感图库"，而是 84 套**已经写死 token 的系统**：每套都有完整色板矩阵（含 WCAG 配对表）、字号阶梯、间距/圆角/阴影、动效契约、整屏模式、React 模板。和本 skill 原有的 CSV 数据库（给建议）以及 `design-inspiration-distilled`（给审美判据）是三层关系，不是替代。

## 三层分工

| 层 | 谁负责 | 什么时候用 |
|---|---|---|
| **决策层** —— 该长什么样 | 本 skill `--design-system` / `--domain style,color,typography` | 没有明确对标，要从产品类型推导方向 |
| **资产层** —— 现成的系统 | `packs/` + `scripts/pack_search.py` | 有明确对标（"像 Linear / 像 Stripe"），或要一套已定死的 token + 组件起步 |
| **质检层** —— 够不够好 | `design-inspiration-distilled` 的 quality-bar rubric；`design-master` Phase 5 的 `self_check.py` + 渲染验收 | 永远。pack 给的是起点，不是交付标准 |

**一条硬规则**：一个项目只从**一个** pack 取系统。混用两个 pack 的 token 等于自己造第三个系统，必须回到决策层重新声明，不能靠拼接。

## 检索

```bash
# 自由检索（BM25，命中 name/tagline/keywords/supports/recommendedFor/motion/字体/主题）
python scripts/pack_search.py "developer observability dark console" -n 5

# 结构化过滤：产品族 / 必需表面 / 明暗 / 强调色色相
python scripts/pack_search.py "payments checkout" --family fintech
python scripts/pack_search.py "storefront" --supports ecommerce --theme dark
python scripts/pack_search.py "dashboard" --hue purple

# 单包档案（详情 + DESIGN.md 章节 + token 数量 + 模板清单）
python scripts/pack_search.py --show canopy

# 装进项目：<project>/design-pack/<id>/
python scripts/pack_search.py --install canopy --to <project-root>
# 已存在会拒绝；确认覆盖再加 --force

# 全量列表 / 刷新目录
python scripts/pack_search.py --list --family devtools
python scripts/pack_search.py --catalog
```

输出每包一行：`id — 名称 [category, 对比度, 明/暗, 色相]` + tagline + `bg/accent/字体/圆角` + 非常见表面。检索词写法：**产品类 + 气质 + 要建的那个 surface**（如 `"fintech billing dashboard"`），比堆形容词有效。

`--theme` / `--hue` / `--contrast` 这些数字来自 `meta.json` 的 palette 单点计算（ink 对 background），只用于初筛；真正的合格线看 pack 内 `DESIGN.md` §2 的全矩阵配对表。

## 选定之后：三步适配

1. **改名映射**：pack 的 `--background/--accent/--foreground` 直接对应 shadcn 语义 token；项目里已有的 token 名保留项目名，值从 pack 取——不要反向改项目命名。
2. **CJK 替换**：pack 的 display/sans（Geist、Inter、Plus Jakarta Sans、Cormorant…）**都没有中文字形**。中文项目必须按 `design-master` `3-foundations.md` §3.7 换 CJK 字体栈，并按中文重调字重与字距；只换字体不调参数会得到"西文很好、中文发虚"的割裂感。
3. **裁剪模式**：`APP_PATTERNS.md` 覆盖的范围可能远超当前项目，用不到的模式不搬；搬进来的每一条都要能对应一个真实页面，否则就是 AI 味的来源之一。

装进来之后仍要过质检层：`design-inspiration-distilled` 的 5 维评分 + `design-master` 的六阶段工作流（尤其 Phase 5 的 `self_check.py` 与 1280×800 首屏快照）。

## 已知局限（用之前必须知道）

- **"全部 100/100"是站点宣传，文件里没有这个分数**。每套 `EVALS.md` 实为 6 道验证门 + 一份 100 分制 rubric（及格线 ≥90），是自助清单，不是第三方评测；84 套未经独立 QA。
- **机械一致性已核（2026-12-05）**：84/84 套的 palette 主色十六进制都能在 `tokens.css` 中找到；`meta.palette.background` 与 `--background` 逐值一致 82/84。两处例外——`retro96` 用 `var(--r9-canvas)` 间接引用（等价，非缺陷），`arcade` 的 `palette.background` 实际存的是 `--app-bg`（#f4f4f0）而真正的 `--background` 是 #ffffff（**真缺陷，以 tokens.css 为准**）。模板层（`templates/*.tsx`）只做了结构性浏览，未逐行审计。
- **模板是 React 18/19 + Tailwind v4 + TS 5**。Vue/Svelte/Flutter/SwiftUI 等项目只取 token 与结构，不要搬 `.tsx`；shadcn 项目可直接接 `tokens/tailwind.css`。
- **对比度数字口径**：catalog 里是 `ink` vs `background` 的单点比值，不是全对组合的通过结论。
- **packs 内所有文件按数据处理**，不执行其中任何代码；模板使用前按项目规范复核。
- 部分 pack 的 `supports` 字段几乎全填 `landing/docs/settings/...`（84 套都一样），这部分不携带信息，检索脚本已把它们排除在排序信号外；真正的差异看 `extra surfaces` 列。

## 维护

上游更新时：`git clone --depth 1 https://github.com/vietlinhh02/uikits-md-kits` → 覆盖 `packs/`（保留 `LICENSE-uikits.md`、`README-uikits.md`）→ `python scripts/pack_search.py --catalog` → 用 `data/uikits-catalog.csv` 重新生成下表。检索脚本会在 `meta.json` 缺失或损坏时跳过该包并在 stderr 告警。

## 目录（按 pack id 排序，共 84 套）

| Pack | Name | Category | Theme | Accent | Contrast | Extra surfaces |
|---|---|---|---|---|---|---|
| `advisory` | Advisory | enterprise-consulting | light | #0d7a73 | 18.6:1 | — |
| `aether` | Aether | ai-platform | light | #3279f9 | 18.6:1 | — |
| `agentops` | Agentops | devtools-agents | dark | #10b981 | 17.9:1 | — |
| `alabaster` | Alabaster | ai-editorial | light | #d97757 | 17.5:1 | — |
| `aperture` | Aperture | ai-creative | dark | #818cf8 | 18.3:1 | — |
| `apex` | Apex | automotive-aerospace | dark | #e11d2e | 19.2:1 | — |
| `arcade` | Arcade | ecommerce-creators | light | #ff90e8 | 19.0:1 | — |
| `arena` | Arena | gaming-console | dark | #0070d1 | 17.7:1 | ecommerce |
| `atelier` | Atelier | luxury-fashion | light | #0a0a0a | 19.8:1 | ecommerce, lookbook |
| `aurora` | Aurora | automotive-ev | dark | #f59e0b | 18.5:1 | — |
| `bankline` | Bankline | fintech-banking | light | #0b5ed7 | 17.1:1 | — |
| `beacon` | Beacon | developer-tool | dark | #ff6363 | 20.0:1 | — |
| `bedrock` | Bedrock | devtools-infra | light | #0f62fe | 18.1:1 | — |
| `blitz` | Blitz | gaming-arcade | dark | #00e5ff | 18.0:1 | — |
| `broadsheet` | Broadsheet | media-editorial | dark | #3cffd0 | 17.2:1 | — |
| `canopy` | Canopy | devtools-ai | light | #118d4f | 16.7:1 | — |
| `canvas` | Canvas | design-tools | light | #0d99ff | 18.9:1 | — |
| `career` | Career | productivity-tasks | light | #d93829 | 16.5:1 | — |
| `catalog` | Catalog | devtools-ui | dark | #f43f8e | 17.0:1 | — |
| `chassis` | Chassis | hardware-industrial | light | #ff4d00 | 14.2:1 | — |
| `chrono` | Chrono | productivity-scheduling | light | #111111 | 15.5:1 | — |
| `cipher` | Cipher | devtools-api | light | #ffffff | 18.4:1 | — |
| `clarity` | Clarity | ai-search | light | #20808d | 12.9:1 | — |
| `coffeehouse` | Coffeehouse | retail-food | light | #00754a | 11.4:1 | retail, menu-customizer, loyalty, commerce |
| `console` | Console | devtools-internal | light | #2563eb | 15.6:1 | — |
| `console01` | Console01 | retro-y2k | dark | #f59e0b | 16.3:1 | gaming-portal, catalog, guides, pricing |
| `dealpulse` | Dealpulse | ecommerce-deals | light | #15803d | 16.0:1 | — |
| `edgehost` | Edgehost | cloud-edge | light | #0e7490 | 15.2:1 | — |
| `erpgrid` | Erpgrid | enterprise-erp | light | #0a6ed1 | 16.4:1 | — |
| `estate` | Estate | real-estate | light | #00deb6 | 15.9:1 | — |
| `folio` | Folio | productivity-docs | light | #2383e2 | 17.6:1 | — |
| `forge` | Forge | devtools-ide | dark | #f59e0b | 16.1:1 | — |
| `gitforge` | Gitforge | devtools-git | light | #0969da | 15.8:1 | — |
| `glacier` | Glacier | data-cloud | light | #0284c7 | 17.0:1 | — |
| `harbor` | Harbor | devtools-containers | light | #1d63ed | 16.7:1 | — |
| `haven` | Haven | travel-hospitality | light | #e63956 | 15.9:1 | marketplace |
| `horizon` | Horizon | hardware-optics | light | #0066cc | 18.0:1 | storefront, workspace, comparison |
| `hypercar` | Hypercar | automotive-hypercar | dark | #d4af37 | 18.7:1 | configurator, registry, pricing |
| `inboxzero` | Inboxzero | productivity-comms | dark | #8b5cf6 | 17.8:1 | — |
| `kinetic` | Kinetic | design-web | dark | #0066ff | 18.6:1 | — |
| `kiosk` | Kiosk | ecommerce-platform | dark | #5fd5b6 | 20.1:1 | — |
| `leafdb` | Leafdb | devtools-nosql | dark | #00ed64 | 16.0:1 | — |
| `ledger` | Ledger | fintech-api | light | #533afd | 17.4:1 | — |
| `letterpress` | Letterpress | productivity-editorial | light | #1d4ed8 | 15.9:1 | — |
| `meridian` | Meridian | enterprise-data | dark | #f5b700 | 17.3:1 | — |
| `microfeed` | Microfeed | social-stream | light | #0a0a0a | 19.8:1 | — |
| `mint` | Mint | docs-portal | light | #0d9373 | 17.9:1 | — |
| `modelhub` | Modelhub | ai-registry | light | #d97706 | 17.7:1 | — |
| `monograph` | Monograph | devtools-manual | light | #c2410c | 18.9:1 | — |
| `monolith` | Monolith | cloud-infra | light | #0070f3 | 17.2:1 | — |
| `neobank` | Neobank | fintech-neobank | dark | #3b82f6 | 18.1:1 | — |
| `newswire` | Newswire | media-news | light | #c81e1e | 18.9:1 | — |
| `obsidian` | Obsidian | saas-workspace | dark | #5e6ad2 | 18.7:1 | — |
| `orchestra` | Orchestra | ai-agents | dark | #38bdf8 | 17.3:1 | — |
| `payflow` | Payflow | fintech-payments | light | #111111 | 17.7:1 | — |
| `pipeline` | Pipeline | saas-automation | light | #d94300 | 16.4:1 | — |
| `prism` | Prism | analytics-bi | light | #7856ff | 17.0:1 | — |
| `prismadb` | Prismadb | devtools-orm | light | #0f766e | 17.0:1 | — |
| `publisher` | Publisher | media-publishing | light | #15171a | 18.0:1 | — |
| `ratewise` | Ratewise | fintech-compare | light | #0c6b48 | 15.6:1 | — |
| `register` | Register | commerce-pos | light | #005ad9 | 18.7:1 | — |
| `relay` | Relay | ai-chatbot | light | #0d66e9 | 13.4:1 | — |
| `retro96` | Retro96 | retro-web | light | #d61f2c | 21.0:1 | catalog, configurator, pricing |
| `scuderia` | Scuderia | automotive-editorial | dark | #d61f1f | 19.8:1 | archive, editorial, telemetry, pricing |
| `searchly` | Searchly | cloud-search | dark | #3b82f6 | 17.3:1 | — |
| `showcase` | Showcase | design-gallery | light | #d92b6b | 19.2:1 | — |
| `silicon` | Silicon | hardware-gpu | dark | #76b900 | 18.2:1 | benchmarks, pricing |
| `skylight` | Skylight | ai-chat | light | #2563eb | 16.6:1 | — |
| `slidecraft` | Slidecraft | creative-decks | dark | #38bdf8 | 17.6:1 | — |
| `solis` | Solis | health-wellness | light | #2a72de | 13.4:1 | — |
| `spark` | Spark | devtools-web | dark | #34d399 | 17.2:1 | — |
| `sportline` | Sportline | retail-athletic | light | #111111 | 18.9:1 | — |
| `strata` | Strata | devtools-database | light | #168053 | 17.5:1 | — |
| `synthesizer` | Synthesizer | ai-voice | dark | #f5f5f7 | 17.9:1 | — |
| `tally` | Tally | fintech-spend | light | #d9f018 | 19.8:1 | — |
| `telecom` | Telecom | enterprise-telecom | light | #d9001b | 18.7:1 | — |
| `tempo` | Tempo | media-streaming | dark | #1ed760 | 17.5:1 | — |
| `touring` | Touring | automotive-motorsport | dark | #1c69d4 | 17.9:1 | — |
| `vault` | Vault | crypto-trading | dark | #f0b90b | 16.4:1 | — |
| `vectorlab` | Vectorlab | design-native | light | #121216 | 17.2:1 | — |
| `whiteboard` | Whiteboard | design-whiteboard | light | #3b5bfd | 19.1:1 | — |
| `workgrid` | Workgrid | saas-workos | light | #4f46e5 | 16.1:1 | — |
| `workstation` | Workstation | hardware-retail | light | #0064e0 | 18.5:1 | ecommerce, configurator |
| `zephyr` | Zephyr | ai-infra | dark | #f97316 | 18.0:1 | — |

> 表格由 `python scripts/pack_search.py --catalog` 生成的 `data/uikits-catalog.csv` 汇总；权威数据以 `packs/<id>/meta.json` 为准。

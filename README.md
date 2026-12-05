# UI Design Intelligence

**一个可直接装进工作流的设计知识库**：从"这个产品该长什么样"的方向决策，到"一套已经定死的 token 与组件"的落地，再到交付前的客观质检——一条链路走完，不必在配色、字体、风格之间反复试错。

技能内部名称保持 `ui-ux-pro-max`（与既有安装方式兼容），仓库名用于对外发布。

---

## 它解决什么问题

界面设计里最耗时的从来不是写页面，而是三件事：

| 卡点 | 表现 | 这里的做法 |
|---|---|---|
| **方向定不下来** | 配色换十版、字体试五组、风格在"极简"和"活泼"之间摇摆 | 按产品类型 + 目标人群 + 气质做检索，直接给出成套建议和理由，并列出该类产品该避开的反模式 |
| **设计系统落不了地** | 规范文档写了没人用，token 和组件各写各的 | 84 套**已定死**的完整系统：色板矩阵、字号阶梯、间距圆角、动效契约、整屏模式、React 模板，一条命令装进项目 |
| **交付前没有标准** | 只能靠"感觉还行"，上线后才发现对比度、焦点、空状态全是坑 | 119 条可检查的 UX 规则 + 数据一致性自检 + 88 套风格的可用性清单，逐条可验 |

## 三种用法，覆盖三类任务

**1. 从零定方向** —— 新产品、新页面、整套视觉语言

```bash
python scripts/search.py "AI 搜索工具 现代极简" --design-system -p "项目名"
```

输出包含版式模式、风格、色板、字体搭配、动效基调，以及"这类产品不要做什么"的清单。可把结论持久化到项目里，后续每个页面复用同一套决策。

**2. 采用一套成品系统** —— 有明确对标，或需要立刻拿到可用的 token 与组件

```bash
python scripts/pack_search.py "fintech billing dashboard" --family fintech
python scripts/pack_search.py --show payflow
python scripts/pack_search.py --install payflow --to <项目根目录>
```

第四步会在项目里生成 `design-pack/payflow/`，包含设计说明、token、动效规范、整屏模式和组件模板。**一个项目只取一套系统**——混用两套会得到第三个未经校验的系统。

**3. 交付前质检** —— 代码写完、上线之前

```bash
python scripts/validate_data.py          # 数据库完整性
python -m pytest scripts/tests -q        # 行为契约（含 pack 检索与安装）
```

## 内含什么

| 资产 | 规模 | 说明 |
|---|---|---|
| 视觉风格库 | 88 套（79 可检索 / 50 现行） | 每套含适用产品、配色、动效、性能与可达性标注、实现清单 |
| 产品配色与推理画像 | 192 组 | 按产品类型给出完整色板与"为什么这样选" |
| 字体搭配 | 74 组 + 1934 个字体条目 | 含中文使用注意、授权信息、直接可用的 CSS/Tailwind 配置 |
| UX 规则 | 119 条 | 按优先级排序：可达性 → 触控 → 性能 → 版式 → 动效 → 表单 |
| 图表类型 | 25 种 | 数据形态 → 图表选型 → 可达性风险与降级方案 |
| 动效预设 | 26 组 | 滚动、悬停、编排，含性能红线 |
| 技术栈指南 | 22 个栈 | React / Next.js / Vue / Svelte / Astro / Flutter / SwiftUI / WPF / WinUI / Jetpack Compose 等 |
| 流程剧本 | 9 个 | 注册、结账、付费墙、引导等多步流程 |
| **完整设计系统** | **84 套** | token（CSS/JSON/Tailwind/Figma）+ 动效 + 整屏模式 + React 模板 |

数据全部在本地，检索为 BM25，无网络依赖、无外部服务、纯标准库实现。

## 84 套成品设计系统

按产品类别组织，覆盖开发工具、AI 平台、金融科技、企业软件、电商零售、媒体出版、汽车、硬件、设计工具、生产力工具等类别。

几套常用起点：

| 系统 | 气质 | 适合 |
|---|---|---|
| `canopy` | 瑞士网格 + 森林绿，等宽数字对齐 | 开发者工具、代码图谱、可观测性 |
| `ledger` | 高信任金融工作台，分栏定价 | 支付、账单、金融 API |
| `payflow` | 单色为主、超大标题、暖色卡片 | 全球支付网络、转账产品 |
| `obsidian` | 近黑工作台、细线布局、键盘流 | 编辑器、知识库、协作工具 |
| `atelier` | 黑白画廊、零圆角、衬线大标题 | 奢侈品、服饰、作品集型电商 |
| `meridian` | 深色工业感、信号琥珀色告警 | 企业运营、遥测、监控台 |

每套自带设计说明（色板矩阵含逐对可达性数值）、动效契约、整屏模式、可达性清单、内容语气规范和一套可直接改用的 React 模板。

> 中文项目注意：内置模板的西文字体（Geist / Inter / Plus Jakarta Sans / Cormorant 等）没有中文字形，落地时需替换为中文栈并重调字重与字距，否则会出现"西文精致、中文发虚"的割裂感。

## 快速开始

**环境**：Python 3.9+，无第三方依赖。

```bash
git clone https://github.com/haoweid789/ui-design-intelligence.git
cd ui-design-intelligence

python scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
python scripts/pack_search.py "developer observability dark console" -n 3
```

**作为技能加载**：把整个目录放入工作流的技能目录（如 `~/.claude/skills/ui-ux-pro-max/`），入口是 `SKILL.md`。技能名与目录名保持 `ui-ux-pro-max`，已有安装方式无需改动。

**接入项目**：`pack_search.py --install <id> --to <项目根>`，产物落在 `design-pack/<id>/`，可直接删改，不影响仓库其他部分。

## 目录结构

```
SKILL.md                   工作流、规则优先级、脚本契约（技能入口）
data/                      检索数据库：15 个域 + 22 个技术栈 + 84 套目录
  uikits-catalog.csv       84 套系统的机读索引
  catalog-summary.json     数量与快照校验
packs/<id>/                每套系统：DESIGN.md、tokens*、MOTION.md、
                           APP_PATTERNS.md、ACCESSIBILITY.md、templates/
references/                UX 规则全表、工程细则、pack 使用协议与目录
scripts/
  search.py                检索与设计系统生成（支持持久化）
  pack_search.py           84 套系统的检索、档案、安装
  core.py                  BM25 引擎
  design_system.py         规则聚合
  validate_data.py         数据完整性校验
  tests/                   契约测试
```

## 质量控制

- 数据契约测试：`scripts/tests/` 覆盖领域路由、CSV 结构、快照刷新、pack 目录与安装行为。
- 数据快照：`data/catalog-summary.json` 与 `data/data-provenance.json` 记录每个实体的来源、核验日期与新鲜度策略。
- 发布前自检：`validate_data.py` 校验 15 个域文件、22 个栈文件与推理表的结构与引用一致性。

## 维护与扩展

上游数据集更新后：替换 `data/` 下对应 CSV → `python scripts/validate_data.py` → 刷新 `catalog-summary.json`。

设计系统库更新后：覆盖 `packs/` → `python scripts/pack_search.py --catalog` → 用生成的 `data/uikits-catalog.csv` 更新 `references/uikits-packs.md` 的目录表。

## 许可与来源

本仓库以 MIT 许可发布（见 `LICENSE`），第三方组件的版权与署名见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。

三部分内容来源与授权：

| 部分 | 来源 | 许可 |
|---|---|---|
| 设计知识数据库（风格、配色、字体、UX 规则、图表、栈指南） | 由社区公开资料整理，基础工程来自 [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT |
| 84 套完整设计系统（`packs/`） | [vietlinhh02/uikits-md-kits](https://github.com/vietlinhh02/uikits-md-kits)（v2.2.0） | MIT，每套附 `LICENSE.md` / `NOTICE.md` |
| 字体与图标数据 | Google Fonts（OFL）、Phosphor Icons（MIT） | 见 `data/google-font-licenses.json` |

第三方内容的版权与署名保留在原文件及其 NOTICE 中；再分发时请一并保留。

---

## English summary

UI Design Intelligence is a local, offline design knowledge base for building interfaces: 88 visual styles, 192 product palettes with reasoning, 74 font pairings, 119 UX rules, 22 stack guides, and **84 complete design systems** that ship tokens, motion specs, app-screen patterns and React templates. It supports three workflows — generate a design direction, adopt a ready-made system, or audit work before delivery — through one search engine and one install command. MIT licensed; Python 3.9+, standard library only.
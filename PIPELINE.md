# 发布流水线(CI/CD)说明

> chinaguide.ai 的内容如何从编辑到上线。两个仓库协作:
> **wiki** `chinatrip/foreigner-visiting-china-wiki`(纯内容源)+ **site** `chinatrip/china-travel-site`(本仓,Astro 静态站 → Cloudflare Worker)。

## 一句话心智模型

**GitHub Actions 统筹一切(校验 + 编排 + 调用部署);Cloudflare 只是被推送的部署目标。**
任何东西上线 = 「**一个到 `site/main` 的 PR**,过了 CI、看过预览、被合并」。代码改动和内容改动都收敛到这一条路径。

> 部署是 GitHub Actions 工作流里的**一步**(`wrangler deploy`),所以**全程在 site 仓的 Actions 标签页可见**——不需要去 Cloudflare 后台找。

## 全景图

```mermaid
flowchart TD
  subgraph WIKI[wiki 仓 · 纯内容源]
    A[👤 编辑 concepts/entities] --> B[👤 开 PR] --> C[🟦 GHA pr-lint.yml<br/>front matter / 时新性 / audited 校验] --> D[👤 合并 wiki/main]
    D --> E[🟦 GHA publish-content.yml<br/>检测 audited 变更 → repository_dispatch]
  end
  E -->|event: wiki-updated| F[🟦 GHA sync-content.yml<br/>clone wiki → 复制 audited → 开内容 PR]
  G[👤 代码改动开 PR] --> H[site/main 的 PR]
  F --> H
  H --> I[🟦 GHA ci.yml<br/>npm test → 构建 → wrangler versions upload]
  I -->|部署预览版| P[🟧 CF Worker 预览 URL]
  P -->|自动验收并更新评论| H
  P --> K[👤 终审预览并合并 main]
  H --> K
  K --> L[🟦 GHA deploy.yml<br/>npm test → wrangler deploy]
  L -->|部署生产| M[🟧 CF Worker · chinaguide.ai]
  M -->|验收正式域名并反馈到对应 PR| H
```

🟦 = GitHub Actions · 🟧 = Cloudflare(只被动执行部署)· 👤 = 人工

## 谁负责每个阶段

| # | 阶段 | 执行者 | 实现 |
|---|---|---|---|
| 1 | wiki 内容 PR 校验 | 🟦 GHA | wiki `pr-lint.yml`(Python `lint_helper.py`) |
| 2 | 合并 wiki PR | 👤 | 看 lint 绿 → Merge |
| 3 | 检测 audited + 通知 site | 🟦 GHA | wiki `publish-content.yml` → `repository_dispatch` |
| 4 | 同步内容 + 开内容 PR | 🟦 GHA | site `sync-content.yml`(`create-pull-request`) |
| 5 | 代码改动开 PR | 👤 | 主动发起 |
| 6 | PR 校验 | 🟦 GHA | site `ci.yml` → `npm test` |
| 7 | PR 预览部署与验收 | 🟦 GHA → 🟧 CF | `ci.yml` → `wrangler versions upload` → 检查预览地址并更新 PR 评论 |
| 8 | 合并 site PR | 👤 | 看 CI 绿 + 点预览核对 → Merge |
| 9 | 生产部署与验收 | 🟦 GHA → 🟧 CF | site `deploy.yml`(push main)→ `wrangler deploy` → 检查正式域名 |

**人工只在 3 处**:#2 合并 wiki PR、#5 开代码 PR、#8 合并 site PR。其余全自动。

## 两条流程

### A. 代码改动(改站点本身)
1. 开发者开 PR(#5)。
2. `ci.yml` 跑 `npm test`(node:test + astro build + 内链尾斜杠 guard)并用 `wrangler versions upload` 部署一个**预览版**(#6/#7)。
3. 同仓 PR 的验收评论显示本次提交、构建、实测结果和预览链接。另看独立的 SEO/GEO 检查与审阅意见。
4. 审阅者终审预览并合并后，`deploy.yml` 部署并检查正式域名。

### B. 内容改动(改 wiki)
1. 作者在 wiki 改 `concepts/`(→ guides)或 `entities/`(→ apps),把 front matter 的 `review.status` 设为 `audited`,开 PR;`pr-lint.yml` 校验(#1)。
2. 合并到 wiki/main(#2)→ `publish-content.yml` 检测到 audited 变更 → 向 site 仓发 `repository_dispatch: wiki-updated`(#3)。
3. site `sync-content.yml` 被触发:克隆 wiki、只复制 `review.status: audited` 的页到 `src/content/`、**开/更新一个内容 PR**(`auto/content-sync` 分支,#4)。多次内容更新累积进同一个 PR。
4. 之后与代码 PR 完全一样:`ci.yml` 跑 gate + 预览(#6/#7)→ 审阅者看 diff + 预览、合并(#8)→ `deploy.yml` 上生产(#9)。

> **审稿要点**:内容 PR 的 diff 要扫一眼有没有**意外删除**或 **front matter 字段被抹掉**(如丢了 `description`/`faqs`)——这通常意味着 wiki 内容漂移,而不是该上线的改动。

## 如何读自动验收报告

- 每次推送后，同仓 PR 的同一条评论先改为待验证，再更新本轮结果。核对 PR 提交和构建提交，前者是分支版本，后者包含目标分支的合并结果。旧提交重跑不能更新新提交的评论。Fork 只看 Actions 摘要，缺少 Cloudflare 配置时会明确显示跳过。
- `scripts/acceptance/check.mjs` 先核对 HTML 中的构建标记（提交 SHA、运行编号和重跑次数），给 Cloudflare 短暂的传播时间。随后比对 Agent 索引，按本次文件差异检查文章网页与 JSON、英文 Markdown、下架后的 404，并对共享组件或 API 变更抽查代表页面。手动部署默认与上一提交比较。
- 每次部署后用 Playwright 驱动本机 Chrome，验证英文首页 Telegram 图标、悬浮和键盘交互、二维码内容、手机点击以及中文和西语首页隔离。外部跳转被拦截，不发送消息。自动验收不替代视觉终审或政策事实核验。
- `scripts/acceptance/report.mjs` 在预览时汇总未解决讨论（最多读取前 100 条），显示哪些讨论涉及改动文件。复用 DeepSeek 为同仓预览和生产故障提供一条复核建议。输入限于文件名、阶段结果、检查名称与审阅统计。模型缺失或超时不影响验收结果。
- 实测失败会使对应任务失败。生产部署成功后即使验收失败，线上仍是刚部署的版本，请先查失败项再决定是否回滚。只有推送的提交与唯一已合并 PR 的合并提交一致时，才在该 PR 追加独立的生产报告。手动部署和无匹配推送只看 Actions 摘要。
- `ci.yml` 的手动运行仍只做全站 SEO/GEO 扫描。PR 预览验收请重跑当前提交的 PR 检查。

## 审阅通知

- `sync-content.yml` 开内容 PR 时 `reviewers:` 请求审阅 → 机器人 PR 不再"隐形"。

> 实现:内容 PR 由 **GitHub App**(`chinaguide-content-sync`)创建(`sync-content.yml` 经 `actions/create-github-app-token` 用 `APP_ID`/`APP_PRIVATE_KEY` 铸 token)。作者是 App ≠ 审阅者,所以"请求 review"能正常推送你;且 App 创建的 PR **仍会触发 `CI & Preview`**(默认 `GITHUB_TOKEN` 创建的不会)。

## 在哪观测(全在 GitHub Actions)

| 阶段 | 在哪看 |
|---|---|
| wiki 内容校验 | wiki 仓 **Actions** → `PR Content Lint` |
| wiki 发布触发 | wiki 仓 **Actions** → `publish-content` |
| site 内容同步 / 开 PR | site 仓 **Actions** → `Sync audited wiki content` |
| site PR 校验 + **预览部署** | site 仓 PR **Checks** / **Actions** → `CI & Preview`;预览 URL 见 PR 上 CI 贴的评论 |
| **生产部署与验收** | site 仓 **Actions** → `Deploy (production)`，分别看部署与实测结果 |
| 线上 | https://chinaguide.ai |

## Agent 数据层（/api/v1 + AGENTS.md）

给 AI Agent 的机器可读层，全部在 `astro build` 时静态生成，无后端、无额外依赖：

- `/api/v1/pages.json` — 页面索引（tldr、日期、fact 数、content_hash）
- `/guides/<slug>.json`、`/apps/<slug>.json`、`/es/guides/<slug>.json` — 单页模型（含 facts）
- `/api/v1/facts/<fact-id>.json` — 单条事实（claim + sources + verified_at + confidence）
- `/api/v1/changes.json` — 内容 git 变更流（180 天；无 git 时降级为带标记的日期快照）
- `/AGENTS.md` — 使用方式、来源语义、引用规则；`llms.txt` 里有入口

生成器：`src/lib/facts.mjs`（fact / page model / 索引）与 `src/lib/git-changes.mjs`
（构建期一次 `git log`）。单测：`test/facts.test.mjs`、`test/git-changes.test.mjs`。

不变量：
- 只有 `status: audited` 的页面进入机器层（与人类页面同一道门）。
- facts 来自作者写的 FAQ，id 稳定（`<slug>.faq.<n>`），不凭空生成。
- `confidence` 只反映核验状态（audited/verified/draft），不表示"真相"。
- `stale_after = last_verified + volatility 窗口`（high 90 / medium 180 / low 365）。
- 机器层不进 sitemap，通过 `llms.txt` / `AGENTS.md` 分发。

## Secrets / Token

| Secret | 在哪 | 用途 |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | site | `wrangler deploy` / `versions upload`(用 CF "Edit Cloudflare Workers" 模板) |
| `CLOUDFLARE_ACCOUNT_ID` | site | 指定 Cloudflare 账户 |
| `APP_ID` + `APP_PRIVATE_KEY` | site | GitHub App(`chinaguide-content-sync`)凭据;`sync-content` 用它 clone 私有 wiki + 开内容 PR(作者=App)。App 需**装在两仓**:site `Contents`+`Pull requests` 写、wiki `Contents` 读 |
| `SITE_REPO_TOKEN` | wiki | 向 site 发 `repository_dispatch` |

> 旧的 `WIKI_REPO_TOKEN`(site)已被 GitHub App 取代,**不再使用,可删除**。

> Cloudflare 端只配了 token 接收部署,**关闭了原生 Git 集成**(不再自治构建)——部署由 GitHub Actions 显式发起。

## 常用操作

**手动触发一次内容发布**:site 仓 Actions → `Sync audited wiki content` → Run workflow(或在 wiki 合并一个 audited 改动)。

**看某个 PR 的预览**:打开该 PR → 看 CI 贴的评论里的 `pr-<号>-china-travel-site.<subdomain>.workers.dev` 链接。

**回滚生产**:
- 快:`wrangler rollback`(回到上一个版本),或 `wrangler versions deploy <旧版本ID>` 指定回退。
- 或:`git revert` 那次合并 → push main → `deploy.yml` 自动重新部署上一个状态。
- 或:site 仓 Actions → `Deploy (production)` → Run workflow 手动重发。

## 本地开发

```bash
npm install
npm run sync-content   # 从 wiki 拉 audited 内容到 src/content/(本地走 SSH)
npm run dev            # 本地预览
npm test               # node:test + 构建 + 内链 guard
```

## 一次性搭建(从零跑起来)

在一个新环境立起整套流水线,需要:

**1. Cloudflare**
- 站点是 Worker(带静态资源),`wrangler.json` 已在仓库,无需另建项目配置。
- **关闭原生 Git 集成**:Workers & Pages → `china-travel-site` → Settings → Builds/Git → 解绑仓库(否则会与 GitHub Actions 双重部署)。

**2. site 仓 secrets**
| secret | 怎么来 |
|---|---|
| `CLOUDFLARE_API_TOKEN` | CF → My Profile → API Tokens → "Edit Cloudflare Workers" 模板 |
| `CLOUDFLARE_ACCOUNT_ID` | CF 后台账户 ID |
| `APP_ID` / `APP_PRIVATE_KEY` | GitHub App(见 3) |

**3. GitHub App `chinaguide-content-sync`**
- 建 App:权限 Contents `R/W` + Pull requests `R/W`;关掉 Webhook。
- **装到两个仓**:`china-travel-site` + `foreigner-visiting-china-wiki`。
- 记 App ID + 生成私钥 → 配成 site 仓的 `APP_ID` / `APP_PRIVATE_KEY` secret。

**4. wiki 仓 secret**
- `SITE_REPO_TOKEN`:向 site 发 `repository_dispatch` 的 PAT。

## 故障排查(Runbook)

| 症状 | 可能原因 | 处理 |
|---|---|---|
| `CI & Preview` 预览步被跳过 | `CLOUDFLARE_API_TOKEN` 未配 | 核对令牌、分支来源和当前 PR 提交 |
| 预览步报 `Unknown arguments: preview-alias` | wrangler 太老(action 默认 3.x) | 确保 `wrangler@^4` 在 devDependencies |
| `Deploy (production)` 的 `wrangler deploy` 失败 | token 权限不足 / account ID 错 | token 需 Workers Scripts:Edit + Workers Routes:Edit;核对 account ID |
| `sync-content` 没开出内容 PR | App 未装到仓 / `APP_*` secret 缺 / 0 篇 audited | 检查 App 安装 + secrets;0 篇时 `sync-content.mjs` 会主动失败(#4 防空站) |
| 内容 PR 没触发 `CI & Preview` | PR 由默认 `GITHUB_TOKEN` 创建 | 必须由 GitHub App token 创建(已配置) |
| 没收到内容 PR 的 review 通知 | 作者不是 App / 关了通知 | 确认 PR 作者是 App、`reviewers:` 是你;查 GitHub 通知设置 |
| 内容 PR diff 含**意外删除 / 抹字段** | wiki 内容漂移 | **别合并**;见 issue #19(`src/content` 有未在 wiki 的手工内容) |
| 要回滚生产 | — | `wrangler versions deploy <旧版本>`,或 revert 合并后 push,或手动重发 `Deploy (production)` |

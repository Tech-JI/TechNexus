# TechNexus · 学生会技术部

上海交通大学张江理工国际学院学生会技术部网站，使用 VitePress。生产域名为 `techji.gcers.org`。

## 本地运行

在仓库根目录使用 Node.js 22.23.1 和 pnpm 11.22.0。

```sh
pnpm install --frozen-lockfile
pnpm docs:dev
```

用 `pnpm docs:build` 生成静态站点，运行 `pnpm docs:preview` 检查构建结果。首次开发或构建会从 GitHub 下载约 33 MiB 的讲义，之后复用通过校验的文件。无需安装 Git LFS。

## 更新内容

- 页面位于 [学院活动集合网站](学院活动集合网站/)。新增活动时更新 `workshops/` 与 `theme/workshops.js`，公告则更新 `announcements/` 与 `theme/announcements.js`。
- PDF 原件由各 Workshop 仓库维护。[讲义清单](scripts/handouts.json) 中的文件名对应站内路径 `/downloads/workshops/<文件名>`。普通文件使用 `raw.githubusercontent.com`，LFS 文件使用 `media.githubusercontent.com/media`，两者均固定到完整的提交 ID。用 `shasum -a 256 文件.pdf` 取得校验值。
- [下载脚本](scripts/handouts.mjs) 并发取回讲义并检查文件头和 SHA-256。下载失败或内容不符会阻止发布。更新讲义时请同时修改清单中的 URL 和校验值，避免将生成的 PDF 强制加入 Git。
- 公告正文图片使用微信原文的 `mmbiz.qpic.cn` 链接和 `referrerpolicy="no-referrer"`，并保留微信原文入口。共用的页头、页尾动图和落款图保存在站内。
- Workshop 问答沿用 `Tech-JI/GCSurvivalHandbook` 的 GitHub Discussions。飞书回放需要登录并具备相应权限。

## GitHub 与 Cloudflare Workers

站点使用 [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) 托管。通过 [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) 连接 `Tech-JI/TechNexus`，在 Worker 的 **Settings → Build** 中核对以下设置。推送到生产分支后，Cloudflare 会自动构建并部署。

| 设置 | 值 |
| --- | --- |
| Worker 名称 | `technexus`，与 [wrangler.toml](wrangler.toml) 一致 |
| 生产分支 | `main` |
| 根目录 | 仓库根目录 |
| 构建命令 | `pnpm docs:build` |
| 部署命令 | `npx wrangler deploy` |
| 构建环境变量 | `NODE_VERSION=22.23.1`、`PNPM_VERSION=11.22.0` |

Wrangler 从 `.vitepress/dist` 发布静态文件。找不到页面时返回 VitePress 生成的 `404.html` 和 HTTP 404。构建完成后可在仓库根目录运行 `npx wrangler deploy --dry-run`，检查配置和资源目录，不会上传文件。

在 **Settings → Builds → Previews Base** 中开启分支预览，使用 `pnpm docs:build` 和 `npx wrangler preview`，并在 **Domains** 中启用 Preview URLs。保留 [wrangler.toml](wrangler.toml) 中的空 `[previews]` 表，预览命令需要它。推送到同仓库的非生产分支后，在 PR 的 **Workers Builds: technexus** 检查和 Cloudflare 机器人评论中查看结果。合入 `main` 后，在 **Deployments** 中核对生产版本对应的提交。

首次部署后，先通过 Worker 的 `workers.dev` 地址检查首页、公告和 PDF 预览。再打开 **Settings → Domains & Routes → Add → Custom Domain**，添加 [自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) `techji.gcers.org`。Cloudflare 会创建 DNS 记录并签发证书。域名激活后检查 HTTPS、`/sitemap.xml` 和 `/workshops/vibe-coding`。

构建只需访问公开资源，无需将 Cloudflare 或 GitHub 令牌写入仓库。

## 后台访问

在 Worker 的对应环境配置 `ADMIN_ORIGIN`（固定 HTTPS 站点地址，无尾斜杠）、`GITHUB_CLIENT_ID` 和加密 Secret `GITHUB_SECRET`。GitHub OAuth App 回调地址填 `<ADMIN_ORIGIN>/admin/callback`。预览与生产使用各自的应用和域名。若 Tech-JI 限制第三方应用访问，需组织负责人批准该应用读取成员身份。

打开 `/admin` 通过 GitHub 登录。只申请 `read:org`，登录时校验 Tech-JI 有效成员身份，不要求公开成员身份或仓库写权限。会话保存在现有 VIEWS 的独立实例中，退出立即失效，成员离组后已有会话最多保留 30 分钟。后台仍为预览模式，不会发布内容。

先运行 `pnpm docs:build`，再运行 `node scripts/test-preview.mjs` 检查权限和计数。静态预览不提供后台，未配置或域名不匹配时 Worker 返回 503。

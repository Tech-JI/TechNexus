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

## GitHub 与 Cloudflare Pages

在 Cloudflare 的 Workers & Pages 中创建 Pages 项目，通过 [GitHub 集成](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) 连接 `Tech-JI/TechNexus`。使用以下构建设置，后续推送将由 Pages 自动构建。

| 设置 | 值 |
| --- | --- |
| 项目名 | `techji-nexus`，与 [wrangler.toml](wrangler.toml) 一致 |
| 生产分支 | `main` |
| 根目录 | 仓库根目录 |
| 构建命令 | `pnpm docs:build` |
| 输出目录 | `.vitepress/dist` |
| 构建环境变量 | `NODE_VERSION=22.23.1`、`PNPM_VERSION=11.22.0` |

先通过项目的 `pages.dev` 地址检查首页、公告和 PDF 预览。在项目的 [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) 中添加 `techji.gcers.org`，再确认 Cloudflare 提示的 DNS 记录。若由其他账户托管 DNS，将 `techji` 的 CNAME 指向项目实际分配的 `<项目名>.pages.dev`。等域名激活后检查 HTTPS、`/sitemap.xml` 和 `/workshops/vibe-coding`。

构建只需访问公开资源，无需将 Cloudflare 或 GitHub 令牌写入仓库。

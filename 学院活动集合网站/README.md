# 技术部网站

在仓库根目录运行 `pnpm docs:dev` 预览，运行 `pnpm docs:build` 构建。[根目录说明](../README.md) 中记录了讲义来源、校验方式和 Cloudflare Workers 设置。

新增 Workshop 时，在 `workshops/` 增加 Markdown 页面，再在 `theme/workshops.js` 添加一条记录。首页和 Workshop 目录会共用这份列表。把回放地址填入活动详情页，并标注观看所需的权限。

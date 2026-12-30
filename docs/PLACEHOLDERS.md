# 占位清单（上线前必须替换）

照 wodniack.dev 逐区重建，以下位置目前是占位/源站原文。**标 ⚠️ 的含源站真实内容，商用前必须换掉。**

| # | 位置 | 现状 | 待办 |
|---|------|------|------|
| 1 | ~~head/foot logo + favicon~~ | 已替换为 SH monogram（D2 原版：4 列铺满 280，S/H 各占 2 列 50/50，字距 27，柱宽与横梁统一 50.6，墨量 70.5%） | 已完成，含开场动画与 favicon |
| 2 | `sr-only` 名字 | SPIKE（index.astro 多处） | 真名/品牌名 |
| 3 | head socials ×2 | GitHub 已接 `https://github.com/Vaga8ond`（图标已换）；LinkedIn 仍为 `https://www.linkedin.com` 裸域占位 | 其余社交链接暂时占位，之后补真实主页 |
| 4 | ~~head availability 邮箱~~ | 已换 `hi@vagab0nd.site`（`index.astro:86`） | 邮箱服务开通后确认可用 |
| 5 | ~~CTA email~~ | 已换 `hi@vagab0nd.site`（`index.astro:330`） | 已完成 |
| 6 | ⚠️ about 奖墙 10 项 | 源站原文（CSSDA / GSAP SOTM / Comm Arts 等 = Antoine 的奖项） | 换成自己的奖项或删 |
| 7 | ⚠️ work 卡 ×10 + `public/videos/` ×10 | hash key 占位卡（frame 暗红色块）+ **源站作品视频 452K 未引用** | 接自己的项目/视频；不用就删 videos/ |
| 8 | ~~og:image / og:url~~ | 已补进 `Layout.astro`（canonical + OG/Twitter），分享图 `public/og.png` 1200×630 | 已完成；另含 `robots.txt`、`sitemap.xml`、`404.astro` |
| 9 | 打字机彩蛋文案 | 源站 66 条 verbatim（source.js:4349，英文冷笑话） | 用户定：占位保留，想换自写 |
| 10 | 二维码 | 按用户决策删除，不恢复 | — |

## 已确认的决策
- 字体：标题 Anton 维持（不换 Big Shoulders）
- 部署：主页 Vercel（`vagab0nd.site`）；摄影站已单独建 Vercel 项目（`portfolio.vagab0nd.site`）；DNS 计划托管 Cloudflare
- 导航：新增 `Portfolio` 外链 → `https://portfolio.vagab0nd.site`（新标签打开；不绑定平滑滚动脚本）
- 社交：GitHub 已接，除 GitHub 外暂时保留占位
- tag：不打版本号
- 移动端适配：全部改完后再做（P8.3 排最后）

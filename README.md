# SPIKE — Creative Developer Homepage

一个动画驱动、粗野主义 × 瑞士网格风格的个人作品集单页（one-pager）。基于 [Astro](https://astro.build) 纯静态构建，无前端框架运行时，所有交互、滚动编排与视觉动效均由原生 TypeScript + CSS + GSAP + Lenis 手写实现。

> 设计参考与逆向分析见 [`wodniack-analysis.md`](./wodniack-analysis.md)，产品规格见 [`product.md`](./product.md)。

## 特性

- **开场 Preloader**：SH monogram 字形升入再收回 → 边框收合 → 解锁滚动，约 5s 入场仪式
- **Hero**：Perlin 噪声波浪画布（鼠标速度场推开/弹簧回弹）+ 逐字符入场与 idle 漂移 + 二进制翻转分隔条
- **About**：滚动视差边框 + 4 列奖墙网格（斜纹底、遮罩揭示、笑脸粒子交互）+ 动态网格线
- **Work**：大号 WORK 胶囊遮罩 + 34 张项目卡片视差散落 / 字母幽灵密度排版 + 时间轴标尺
- **My Way**：3D 照片墙 + 星星 + 「Coding my way since 1987」粒子文字/笑脸
- **CTA**：字符切片大字 + 鼠标跟随 / 星标 + 邮箱链接
- **主题切换**：`secondary` / `contrasted` 双主题（高对比暖白底），切换时无闪烁
- **自绘滚动条**、锚点平滑滚动、`prefers-reduced-motion` 降级
- **响应式**：桌面 / 平板 / 移动多档断点（1280 / 1080 / 987 / 767 / 576+横屏）
- **跨浏览器修复**：WORK 网格线按几何切分（不依赖 CSS `clip-path: path()`，Safari 下不再断线）；FWA 奖牌字号按格宽自适应，避免折行裁切

## 技术栈

| 层 | 选型 |
| --- | --- |
| 构建 | Astro 4（纯静态输出，`inlineStylesheets: 'auto'`） |
| 语言 | TypeScript（Astro 严格模式关闭，`strict: false`） |
| 动画 | GSAP 3（核心 + ScrollTrigger） |
| 平滑滚动 | Lenis（与 GSAP ticker 同帧驱动） |
| 行为组件 | 原生 Web Components（`<a-waves>` / `<a-separator>` / `<a-work>`） |
| 字体 | 自托管 woff2：Big Shoulders Display（标题）、Instrument Serif（正文）、JetBrains Mono（标签） |
| 包管理 | pnpm |

无 React / Vue / Svelte 等框架运行时，JS 打包后为单个原生模块。

## 快速开始

环境要求：Node.js ≥ 18.17（推荐 20+）、pnpm。

```bash
pnpm install
pnpm dev        # 本地开发，默认 http://localhost:4321
pnpm build      # 生产构建，输出到 dist/
pnpm preview    # 本地预览构建产物
```

## 项目结构

```text
Homepage/
├── public/
│   ├── fonts/            # 自托管 woff2 字体（3 套）
│   ├── images/           # 星标等 SVG 素材
│   └── videos/           # project-01..10.mp4 项目预览视频
├── src/
│   ├── pages/index.astro # 单页全部结构（Head/Hero/About/Work/My Way/CTA/Footer/Intro）
│   ├── layouts/Layout.astro # HTML 外壳、字体 preload、样式入口
│   ├── styles/
│   │   ├── global.css     # 设计令牌、重置、主题、头部、滚动条、Preloader
│   │   ├── p3-hero.css    # Hero
│   │   ├── p4-about.css   # About + 奖墙
│   │   ├── p5-work.css    # Work
│   │   ├── p6-my-way.css  # My Way
│   │   └── p7-cta.css     # CTA + Footer
│   └── scripts/
│       ├── main.ts        # 入口：初始化各 section 模块
│       ├── core.ts        # 微框架：事件总线 / Ticker / App（IntersectionObserver、resize、safeWidth）/ 主题
│       ├── lenis.ts       # Lenis ↔ GSAP 集成
│       ├── scrollbar.ts   # 自绘滚动条
│       ├── intro.ts       # 开场时间轴
│       ├── head.ts        # 头部控制台 / 菜单 / 主题切换
│       ├── hero.ts        # Hero 标题拆字与入场
│       ├── waves.ts       # <a-waves> 噪声波浪
│       ├── separator.ts   # <a-separator> 二进制条
│       ├── about.ts       # About 视差、奖墙揭示、笑脸粒子
│       ├── work.ts        # <a-work> + Work 场景、胶囊遮罩网格
│       ├── my-way.ts      # 3D 照片墙与粒子文字
│       ├── cta.ts         # CTA 交互
│       └── utils.ts       # 工具函数
├── docs/                  # 占位清单、重建计划、逆向资料
├── product.md             # 产品规格
├── TODO.md                # 里程碑任务清单
├── astro.config.mjs
└── package.json
```

## 自定义指南

- **品牌色 / 字体变量 / 主题**：`src/styles/global.css` 顶部的 `:root` 与 `.theme-contrasted` 设计令牌。
- **站点标题与 SEO**：`src/pages/index.astro` 中 `<Layout title description>` 与 `src/layouts/Layout.astro`。
- **站点域名**：`astro.config.mjs` 的 `site`。
- **内容**：导航、About 文案、奖项、项目卡片、照片墙 frames、CTA 邮箱均在 `src/pages/index.astro`。目前 Work 的 34 张卡片、About 奖项文案、邮箱等为占位内容，替换真实素材即可（见 `docs/PLACEHOLDERS.md`）。
- **项目视频**：替换 `public/videos/project-01..10.mp4`。

## 部署

`pnpm build` 后 `dist/` 为纯静态文件，可直接托管到 Cloudflare Pages、Vercel、Netlify 或任意静态服务器，无服务端依赖。

## 浏览器支持

面向现代浏览器（Chrome / Edge / Safari / Firefox 近两年版本）。已针对 macOS Safari 做专项修复：

- WORK 网格线不使用 CSS `clip-path: path()`，改为按胶囊孔几何计算线段，避免 Safari 合成层缩放时裁剪错位；
- FWA 奖牌名称按列宽缩放字号并禁止换行，修复窄桌面/平板下文字折行后被上方格子裁切的问题。

## 说明

- 本项目为个人作品集重制，视觉与交互参考自 [wodniack.dev](https://wodniack.dev)，代码为独立重写实现。
- 字体来自 Google Fonts（Big Shoulders Display、Instrument Serif、JetBrains Mono），均为 SIL Open Font License。

<div align="center">

<img src="public/images/og-default.png" alt="机场 Clash · jichangclash.my" width="880" />

# 机场 Clash

**Clash Connect Intelligence**

一个以 Clash 客户端生态、机场订阅兼容性、品牌数据与套餐决策为独立核心的中文网络服务知识站。

[![Live](https://img.shields.io/badge/Live-jichangclash.my-38bdf8?style=flat-square)](https://jichangclash.my)
[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-142c45?style=flat-square)](https://vitepress.dev)
[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=flat-square)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)](https://www.typescriptlang.org)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind-ffbe00?style=flat-square)](https://pagefind.app)
[![Apache](https://img.shields.io/badge/Deploy-Apache-d22128?style=flat-square)](https://httpd.apache.org)

[在线站点](https://jichangclash.my) · [数据来源](about/data-sources.md) · [编辑原则](about/editorial.md) · [验收报告](reports/qa-report.md) · [部署说明](DEPLOYMENT.md)

</div>

---

## 这是什么

机场 Clash 不是机场官网，也不卖订阅。

它把中文网络服务里最容易被混淆的几件事拆开：**客户端兼容性、订阅格式、套餐计价、线路资料、AI / 流媒体可用性、运营风险**。每个结论都标注它是资料记录、条件支持，还是待核实。

- **32 家机场品牌档案**：套餐、线路、客户端、AI / 流媒体、风险、来源。
- **32 篇品牌评测**：11 篇 9,000 字以上深度评测，21 篇资料受限的档案型评测。
- **10 个一级专题 + 45 个二级专题**：从推荐、价格、品牌到客户端、线路、故障、风险。
- **45 个三级内容页**：具体问题单独成篇，不用总览页代替答案。
- **24 个客户端实体**：Clash Verge Rev、FlClash、Clash Mi、Shadowrocket、v2rayN、sing-box、OpenWrt 等。
- **9 个交互工具**：套餐选择器、品牌比较、预算、流量、年付、不限时成本、兼容性、客户端匹配、故障诊断。

## 数据一览

| 内容 | 规模 |
|---|---:|
| 可索引页面 | **225** |
| 品牌档案 | **32** |
| 当前套餐 | **123** |
| 历史套餐 | **96** |
| 客户端实体 | **24** |
| 品牌评测 | **32** |
| 一级专题 | **10** |
| 二级专题 | **45** |
| 三级内容页 | **45** |
| 性能记录 | **80**（16 品牌 × 5 地区） |
| 价格历史 | **223** |
| Pagefind 索引 | **225 页 / 67,855 词** |

## 内容架构

```mermaid
flowchart LR
  A[一级专题<br/>核心主题] --> B[二级专题<br/>细分需求]
  B --> C[三级内容<br/>具体问题]
  C --> D[品牌评测<br/>帮助判断]
  D --> E[品牌详情<br/>套餐与入口]
  A --> F[网络实验室<br/>数据与证据]
  B --> F
```

**一级专题**负责主题权威，**二级专题**负责细分搜索，**三级文章**负责具体问题，**品牌评测**负责选择，**品牌详情**负责套餐与注册。

## 站点能力

| 模块 | 内容 |
|---|---|
| 推荐 | 综合、Clash、稳定、性价比、便宜、专线、新手、免费风险 |
| 价格 | 月付、年付、一次性、不限时、大流量、优惠码、历史价格 |
| 品牌 | 重点品牌、Clash 兼容、专属客户端、横向对比、历史档案、待核实 |
| 客户端 | Windows、Android、iOS、macOS、Linux、OpenWrt、兼容性中心 |
| 教程 | 订阅、YAML、规则、TUN、DNS、路由器、VPN / 加速器、AI / 流媒体 |
| 实验室 | 性能观测、可用性矩阵、线路百科、测试方法 |
| 故障 | 六层诊断、订阅失败、节点超时、DNS、退款、替代 |
| 工具 | 9 个可实际交互的决策工具 |

## 技术栈

- **VitePress 1.6.4**：静态站点、主题、Markdown 扩展
- **Vue 3 + TypeScript**：交互组件与数据层
- **自定义主题**：编辑式简白正文 + 深色网络观测面板
- **Pagefind**：中文全文搜索
- **JSON-LD**：Organization、WebSite、WebPage、BreadcrumbList、Product、FAQPage、Article、SoftwareApplication
- **Apache**：clean URL、404、安全与缓存配置
- **Playwright**：桌面、平板、移动端与交互验收

## 快速开始

```bash
npm install
npm run dev        # 本地开发
npm run build      # 生产构建：VitePress + 文章索引 + FAQ + Sitemap + Pagefind
npm run preview    # 预览构建产物
```

构建会依次执行：

1. 清理旧产物。
2. 从 Markdown 抽取 FAQ 与文章索引。
3. VitePress 生成静态 HTML。
4. 规范化内部链接。
5. 生成逐页 `lastmod` 的 Sitemap。
6. Pagefind 生成中文搜索索引。

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 本地开发服务器 |
| `npm run build` | 生产构建 |
| `npm run preview` | 预览生产构建 |
| `npm test` | 17 个 Playwright 验收测试 |
| `npm run check:data` | 品牌、套餐、客户端、评测数据完整性 |
| `npm run check:links` | 构建产物内部链接 |
| `npm run check:keywords` | 关键词主页面归属与 Sitemap 存在性 |
| `npm run verify` | canonical / H1 / Schema / Sitemap / robots / Pagefind |
| `npm run data:export` | 导出 10 个结构化 JSON 数据集 |
| `npm run seo:export` | 导出关键词、GEO、内链映射 |

## 目录

```text
.
├─ .vitepress/          # 配置、主题、组件、样式、动态路由
├─ articles/            # 44 篇三级长尾文章
├─ compare/             # 品牌对比文章
├─ brands/              # 品牌库、专题与 32 个品牌档案
├─ clients/             # 客户端中心、兼容性、系统专题
├─ guides/              # 订阅、YAML、规则、TUN、DNS、AI、VPN、路由器
├─ pricing/             # 月付、年付、一次性、不限时、大流量、优惠码、历史价
├─ lab/                 # 性能、可用性、线路、测试方法、动态测速报告
├─ support/             # 诊断、订阅失败、节点超时、DNS、风险、退款、替代
├─ tools/               # 9 个交互工具
├─ reviews/             # 32 篇品牌评测
├─ data/                # 统一数据底座与导出
├─ scripts/             # 构建、抽取、验证、SEO 导出
├─ deploy/              # Apache VirtualHost 示例
├─ public/              # 头像、Favicon、OG、robots、.htaccess
└─ reports/             # QA、数据审计、专题审计、交付报告
```

## 数据与可信度

这个项目最重要的不是页面数量，而是**数据状态不被夸大**。

- `reported`：来自上传资料或公开文字记录。
- `verified`：有可核对证据；目前品牌数据中没有一条达到这个级别。
- `conditional`：有条件支持，必须补充客户端、格式或版本。
- `unknown`：资料没有给出结论。
- `conflicted`：两份资料互相矛盾，保留原值。
- `historical`：历史档案，不进入当前在售比较。

原则：

- 资料支持 ≠ 独立实测。
- 未知不当作支持。
- 冲突不强行选边。
- 历史价格不删除，不进入当前排行。
- 年付、一次性、全年总量分开标注。
- 没有实际付款金额时，不生成精确金额。
- 商业主推公开披露，但不改写数值排序。

详见 [DATA_DICTIONARY.md](DATA_DICTIONARY.md)、[BRAND_DATA_CONFLICTS.md](BRAND_DATA_CONFLICTS.md)、[数据来源](about/data-sources.md)。

## 界面

<div align="center">

<img src="reports/screenshots/home-desktop.png" alt="首页" width="880" />

<br />

<img src="reports/screenshots/review-twilight-deep.png" alt="暮光加速深度评测" width="880" />

<br />

<img src="reports/screenshots/article-related-final.png" alt="长尾文章目录与相关阅读" width="880" />

</div>

## 部署

上传 `.vitepress/dist` 到 Apache 站点根目录，保留 `.htaccess`，开启 `mod_rewrite`。

要求：

- clean URL 映射到 `.html`
- 未知路径返回 `/404.html`，不重写到首页
- `https://` 与 `www` 规范化
- 静态资源长缓存，HTML 短缓存

完整配置见 [DEPLOYMENT.md](DEPLOYMENT.md)。

## 验收

| 检查 | 结果 |
|---|---|
| 构建 | 通过 |
| HTML 页面 | 226（含 404） |
| 可索引页面 | 225 |
| Sitemap | 225 |
| 唯一 canonical | 225 |
| 内部链接 | 226 页，0 失效 |
| Pagefind | 225 页 / 67,855 词 |
| 浏览器测试 | 17 passed |
| 移动端 | 225 URL，0 横向溢出，0 控制台错误 |
| 数据审计 | 32 品牌 / 32 评测，通过 |
| 关键词归属 | 29 个高风险簇，通过 |

- [QA 验收报告](reports/qa-report.md)
- [一级专题审计](reports/pillar-audit.md)
- [二级专题总索引](reports/secondary-topic-index.md)
- [三级交付报告](reports/final-delivery-report.md)
- [品牌评测矩阵](reports/brand-review-matrix.md)
- [SEO / GEO 验收](reports/seo-geo-validation.md)

## 已知边界

- 没有 Google Search Console / Bing 展示量、点击与排名数据；关键词表不填虚构搜索量。
- 没有本站独立机场性能实测；测速均为 `reported / unverified` 的文字记录。
- 价格、在售状态、优惠码与推广链接有效性需在服务商页面复核。
- 5 家品牌没有可确认的推广 URL；不生成猜测入口。
- 21 篇档案型评测约 2,400–2,600 字，未硬凑到 9,000 字。

## 声明

本站是独立编辑项目，不是任何机场的官方网站，不提供账号、订阅、节点或客户端安装包。

部分品牌链接可能为推广链接；商业关系会在页面中披露，但不会改变数据状态、风险提示或价格口径。

---

<div align="center">

**把“看起来便宜”拆成可核对的条件。**

[回到顶部](#机场-clash) · [在线站点](https://jichangclash.my) · [Sitemap](https://jichangclash.my/sitemap/)

</div>

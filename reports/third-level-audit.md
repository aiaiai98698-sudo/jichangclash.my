# 三级文章与品牌评测审计

审计日期：2026-12-01
范围：现有长尾内容、11 篇品牌评测、45 个二级专题、品牌商业页、关键词与内链。

## 1. 审计前的资产

| 类型 | 实际数量 | 状态 |
|---|---:|---|
| 二级专题 | 45 | 本轮前已完成 5,760–6,492 字升级 |
| 品牌独立评测 | 11 | 476–1,583 字，偏短 |
| 一级专题 | 10 | 10,024–10,498 字 |
| 三级长尾文章 | 0 | 没有独立 `/articles/` 体系 |
| 品牌对比文章 | 0 | 只有 `/brands/compare` 工具页 |
| 品牌商业页 | 32 | 已有套餐、风险、兼容、CTA |
| 关键词文件 | 1 套 SEO 导出 | 缺少三级文章映射 |

## 2. 本轮实际新增

| 类型 | 数量 | 字数 |
|---|---:|---:|
| 三级长尾文章 | 44 | 136,145 |
| 品牌对比文章 | 1 | 3,504 |
| 合计新页面 | 45 | 139,649 |
| 深度品牌评测升级 | 1（光速云） | 9,768 |
| 文章索引页 | 1（`/articles/`） | 索引 |
| 对比索引页 | 1（`/compare/`） | 索引 |

新增文章全部是静态 Markdown，直接进入 Sitemap 与 Pagefind，不依赖运行时 JavaScript。

## 3. 已发布页面

完整 45 行逐页清单见 [三级文章生产报告](article-production-report.md)；下表只保留早期批次示例。

| URL | 字数 | 归属二级专题 |
|---|---:|---|
| `/articles/20-yuan-monthly-airport` | 3,481 | `/pricing/monthly` |
| `/articles/clash-verge-subscription-import-failed` | 3,517 | `/support/subscription-failure` |
| `/articles/iepl-vs-iplc` | 3,440 | `/lab/lines` |
| `/articles/chatgpt-region-not-supported` | 3,507 | `/guides/ai-streaming` |
| `/articles/netflix-proxy-error` | 3,505 | `/guides/ai-streaming` |
| `/articles/all-nodes-timeout` | 3,561 | `/support/node-timeout` |
| `/articles/annual-vs-monthly-airport` | 3,500 | `/pricing/yearly` |
| `/articles/custom-client-vs-subscription` | 3,450 | `/brands/custom-client` |
| `/compare/guangsu-vs-twilight` | 3,504 | `/brands/compare` |
| `/articles/clash-verge-install-windows` | 3,516 | `/clients/windows` |
| `/articles/v2rayn-import-subscription` | 3,504 | `/clients/windows` |
| `/articles/shadowrocket-add-subscription` | 3,568 | `/clients/ios` |
| `/articles/tun-no-internet` | 3,498 | `/guides/tun` |
| `/articles/clash-rules-not-working` | 3,492 | `/guides/rules` |
| `/articles/dns-error-troubleshooting` | 3,582 | `/support/dns` |
| `/articles/is-100gb-enough` | 3,348 | `/pricing/large` |
| `/articles/airport-shutdown-what-to-do` | 3,586 | `/support/risk` |

## 4. 发现的缺口

- 32 家品牌都有独立评测；11 篇达到 9,000 字以上（光速云 + 10 篇旧评测扩写），21 篇新增评测约 2,400–2,600 字。
- 21 家 database / historical 品牌的评测深度低于 9,000 字目标，原因是缺完整套餐表或测速。
- 没有品牌对比文章；只有工具页。本轮新增 1 篇，剩余组合待评估。
- 三级文章关键词映射已建立（45 行 CSV/JSON）；40 个原计划选题已全部有对应正文。
- 三级文章没有侧栏入口，依赖 `/articles/` 索引、指南页与 Sitemap 发现。

## 5. 未做与原因

- 没有给 32 家品牌全部生成评测：部分品牌只有入门折算价、无套餐表、无测速，写 9,000 字只能靠重复或推测。
- 没有为每两个品牌生成对比：无同口径数据时，比较会变成文案拼贴。
- 40 个选题均已有正文，不再保留 planned 页面。

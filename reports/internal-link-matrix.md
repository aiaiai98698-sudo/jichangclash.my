# 三级文章与转化内链矩阵

## 1. 已发布文章的上游

| 文章 | 所属二级专题 | 上游入口 |
|---|---|---|
| `/articles/20-yuan-monthly-airport` | `/pricing/monthly` | 月付榜、价格中心、便宜机场 |
| `/articles/clash-verge-subscription-import-failed` | `/support/subscription-failure` | 订阅失败、Windows 客户端 |
| `/articles/iepl-vs-iplc` | `/lab/lines` | 线路百科、专线机场 |
| `/articles/chatgpt-region-not-supported` | `/guides/ai-streaming` | AI 指南、可用性矩阵 |
| `/articles/netflix-proxy-error` | `/guides/ai-streaming` | AI 指南、可用性矩阵 |
| `/articles/all-nodes-timeout` | `/support/node-timeout` | 节点超时、诊断 |
| `/articles/annual-vs-monthly-airport` | `/pricing/yearly` | 年付榜、年付计算器 |
| `/articles/custom-client-vs-subscription` | `/brands/custom-client` | 专属客户端品牌、Clash 兼容 |
| `/compare/guangsu-vs-twilight` | `/brands/compare` | 两家评测、两家商业页 |
| `/articles/clash-verge-install-windows` | `/clients/windows` | Windows 客户端、订阅、TUN |
| `/articles/v2rayn-import-subscription` | `/clients/windows` | v2rayN、订阅、兼容性 |
| `/articles/shadowrocket-add-subscription` | `/clients/ios` | iOS 客户端、订阅、诊断 |
| `/articles/tun-no-internet` | `/guides/tun` | TUN、DNS、诊断 |
| `/articles/clash-rules-not-working` | `/guides/rules` | 规则、YAML、订阅 |
| `/articles/dns-error-troubleshooting` | `/support/dns` | DNS、TUN、诊断 |
| `/articles/is-100gb-enough` | `/pricing/large` | 大流量、月付、一次性 |
| `/articles/airport-shutdown-what-to-do` | `/support/risk` | 风险、退款、替代 |

## 2. 索引入口

- `/articles/`：8 篇长尾文章按价格、客户端、线路、AI、品牌比较分组。
- `/compare/`：对比文章索引。
- `/guides/`：教程总览中的“长尾问答库”“品牌对比文章”。
- `/sitemap/`：“长尾问答”分组。
- Sitemap.xml / Pagefind：自动收录 9 个页面。

## 3. 下游转化

- 价格文章 → 月付/年付榜 → 品牌评测 → 品牌商业页。
- 排障文章 → 支持页 → 客户端/兼容性 → 品牌档案（只在相关时）。
- AI/流媒体文章 → 可用性矩阵 → 品牌档案 → 评测。
- 对比文章 → 两家评测 → 两家商业页。
- 所有商业链接：`target="_blank" rel="nofollow sponsored noopener"`。

## 4. 检查

```text
177 个 HTML 页面
176 个可索引 URL
0 个失效内部链接
0 个孤立正式页面
```

## 5. 缺口

- 没有自动“相关文章”组件；新增文章时需要手工在 `/articles/` 和至少一个二级页加入口。
- 10 篇短评测尚未与对应文章建立互链；等评测扩写时一起补。

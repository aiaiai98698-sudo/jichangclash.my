# 关键词去重与主页面归属

## 1. 规则

一个主关键词只能有一个 owner 页面。二级专题做 Hub，三级文章只承担具体子任务；品牌评测与商业页分开。

数据文件：`data/keywords/primary-owner.csv`
校验命令：`npm run check:keywords`
校验内容：关键词唯一、owner 唯一、owner 存在于 Sitemap。

## 2. 已处理的冲突簇

| 关键词簇 | Hub / 主页面 | 具体文章 |
|---|---|---|
| DNS 知识 | `/guides/dns` | `/articles/dns-fake-ip` |
| DNS 故障 | `/support/dns` | `/articles/dns-error-troubleshooting` |
| 订阅管理 | `/guides/subscription` | `/articles/clash-verge-subscription-import-failed` |
| 订阅失败 | `/support/subscription-failure` | `/articles/subscription-200-empty`、`/articles/nodes-disappear-after-update` |
| TUN | `/guides/tun` | `/articles/tun-no-internet`、`/articles/proxy-off-no-internet` |
| 年付 | `/pricing/yearly` | `/articles/annual-vs-monthly-airport`、`/articles/first-month-or-year` |
| IEPL/IPLC | `/lab/lines` | `/articles/iepl-vs-iplc`、`/articles/dedicated-claim-check` |
| 倍率 | `/articles/multiplier-calculation` | 作为独立长尾，不再在二级页重复同题长文 |
| 每 GB 成本 | `/articles/per-gb-cost-calculation` | 价格页做榜单，不重复算法长文 |
| 品牌对比 | `/brands/compare` | `/articles/compare-six-fields`、`/compare/guangsu-vs-twilight` |

## 3. 当前校验结果

```text
Keyword owner check passed: 29 unique keywords, 29 owners
```

## 4. 边界

- 29 个是高风险重叠簇，不是全站所有关键词。
- 没有用 canonical 强行合并不同意图页面。
- 同一关键词若未来新增文章，必须先改 owner 表并跑校验，不能直接发布。
- 标题/H1 仍可能包含相近词，但主搜索任务由 owner 页承担。
- 未做 301：现有 URL 都有独立内容，没有必要为了“看起来干净”改地址。

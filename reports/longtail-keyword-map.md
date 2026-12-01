# 三级长尾关键词映射

## 1. 数据文件

- `data/keywords/longtail-master.csv`：45 行，45 个已发布 + 0 个待写。
- `data/keywords/article-keyword-map.json`：已发布文章与待写选题的结构化映射。
- `data/keywords/cluster-map.json`：10 个主题集群与二级页归属。
- `data/keywords/content-priority.csv`：发布与规划状态的优先级表。

没有搜索量、难度、展示量或排名数据；未接入 GSC/Bing，因此不填这些字段，也不编造。

## 2. 已发布 45 篇（下表为早期 17 篇示例，完整表见 CSV）

| URL | 主关键词 | 意图 | 父专题 | 次级词 |
|---|---|---|---|---|
| `/articles/20-yuan-monthly-airport` | 20 元以内月付机场 | Commercial | `/pricing/monthly` | 便宜月付、150GB、每 GB |
| `/articles/clash-verge-subscription-import-failed` | Clash Verge 订阅导入失败 | Troubleshooting | `/support/subscription-failure` | YAML、Base64、日志 |
| `/articles/iepl-vs-iplc` | IEPL 和 IPLC 的区别 | Informational | `/lab/lines` | 专线、中转、路由证据 |
| `/articles/chatgpt-region-not-supported` | ChatGPT 地区不支持 | Troubleshooting | `/guides/ai-streaming` | 节点、IP、ASN、DNS |
| `/articles/netflix-proxy-error` | Netflix 代理错误 | Troubleshooting | `/guides/ai-streaming` | 解锁、地区、IP |
| `/articles/all-nodes-timeout` | 所有节点超时 | Troubleshooting | `/support/node-timeout` | 订阅、热点、日志 |
| `/articles/annual-vs-monthly-airport` | 机场年付还是月付 | Comparison | `/pricing/yearly` | 盈亏平衡、年付月均 |
| `/articles/custom-client-vs-subscription` | 专属客户端和第三方订阅区别 | Comparison | `/brands/custom-client` | 自研客户端、Clash 订阅 |
| `/compare/guangsu-vs-twilight` | 光速云和暮光加速对比 | Comparison | `/brands/compare` | 同价位、Clash、套餐 |
| `/articles/clash-verge-install-windows` | Clash Verge Rev 安装 | How-to | `/clients/windows` | Windows、安装包、首次启动 |
| `/articles/v2rayn-import-subscription` | v2rayN 导入订阅 | How-to | `/clients/windows` | 订阅分组、Base64、更新 |
| `/articles/shadowrocket-add-subscription` | Shadowrocket 添加订阅 | How-to | `/clients/ios` | 小火箭、App Store、按需连接 |
| `/articles/tun-no-internet` | TUN 模式不能上网 | Troubleshooting | `/guides/tun` | 虚拟网卡、DNS、回退 |
| `/articles/clash-rules-not-working` | Clash 规则不生效 | Troubleshooting | `/guides/rules` | 顺序、命中、策略组 |
| `/articles/dns-error-troubleshooting` | Clash DNS 错误 | Troubleshooting | `/support/dns` | fake-ip、上游 DNS、IPv6 |
| `/articles/is-100gb-enough` | 100GB 流量够用多久 | Informational | `/pricing/large` | 场景换算、倍率、周期 |
| `/articles/airport-shutdown-what-to-do` | 机场停运怎么办 | Risk | `/support/risk` | 确认、止损、退款、替代 |

## 3. 覆盖

45 个内容页覆盖价格、推荐、客户端、订阅、TUN、DNS、规则、AI、流媒体、线路、故障、退款、停运与品牌比较。原 40 个待办选题全部有对应正文，`longtail-master.csv` 中不再有 planned 行。

## 4. 待写

0 篇。原 40 个选题已全部有正文；待办表已标记“已完成”，不再有 `planned` 行。

## 5. 关键词边界

- “机场排行”归 `/recommend/best`，不新建文章。
- “20 元以内月付”已有文章，不再在二级页重复同题长文。
- “IEPL/IPLC”已有文章 + `/lab/lines`；新文章只写具体差异，不复制线路百科。
- “ChatGPT/Netflix”文章只写排障，不承担机场推荐。
- “光速云 vs 暮光”对比只写这一组，不批量生成所有配对。

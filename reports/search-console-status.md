# GSC / Bing 数据接入状态

## 1. 结论

当前项目 **没有** Google Search Console、Bing Webmaster Tools 或站内搜索词的导出数据，也没有对应 API 凭据。因此不能生成真实的展示量、点击、CTR、平均排名或搜索量。

没有用估算值、行业均值或虚构数字填充。关键词文件中的搜索量和难度字段保持为空。

## 2. 已准备的导入模板

- `data/keywords/gsc-import-template.csv`
- `data/keywords/bing-import-template.csv`

字段：query、page、country、device、clicks、impressions、ctr、position、date。

## 3. 接入后需要做的事

1. 在 GSC/Bing 验证 `jichangclash.my`。
2. 导出至少 3 个月的 query + page 数据。
3. 按 query 聚合，过滤品牌词与导航词。
4. 把有展示但 CTR 低、排名 8–20 的问题词补进三级待办。
5. 把已有文章的实际 query 与文章主词对照，处理冲突。
6. 每月更新一次，而不是只做一次性关键词表。

## 4. 为什么现在不做假数据

搜索量、展示量、排名是外部平台数据，不能通过站内构建推断。把 0 写成“暂无数据”是准确的；把猜测写成“搜索量 1,200”会误导内容优先级，也会污染后续报告。

## 5. 当前可用的替代指标

- 站内 Pagefind 查询词（尚未接入持久化）。
- 页面正文覆盖与内链数量。
- 关键词映射表中的意图与优先级。
- GSC/Bing 的“待接入”状态，而不是伪造的流量。

# 二级专题内链矩阵

## 1. 上下游结构

```text
一级专题（/recommend/、/pricing/、/brands/、/clients/、/guides/、/lab/、/support/）
  → 45 个二级专题
    → 品牌档案 / 评测 / 价格表 / 工具 / 支持页
```

- 每个二级页都在正文中回到所属一级专题。
- 需要品牌证据的页面链接到 `/brands/{slug}` 或 `/reviews/{slug}`。
- 价格页链接到 `/pricing/monthly`、`/pricing/yearly`、`/pricing/onetime` 等相邻页。
- 排障页链接到 `/support/diagnosis`、`/support/subscription-failure`、`/support/dns`。
- 技术页链接到 `/lab/lines`、`/lab/performance`、`/lab/methodology`。

## 2. 关键内链示例

| 来源 | 目标 | 用途 |
|---|---|---|
| `/recommend/best` | `/brands/top`、`/brands/compare` | 从排行进入品牌档案与对比 |
| `/recommend/stable` | `/lab/performance`、`/lab/methodology` | 从稳定主张进入测速证据 |
| `/recommend/clash` | `/clients/compatibility`、`/guides/subscription` | 从兼容筛选进入格式与导入 |
| `/pricing/monthly` | `/pricing/yearly`、`/recommend/budget` | 月付与年付、低预算互链 |
| `/pricing/onetime` | `/pricing/unlimited`、`/support/risk` | 一次性包与停运风险 |
| `/brands/top` | `/reviews/guangsu` 等评测 | 从品牌档案进入深度判断 |
| `/brands/compare` | `/tools/brand-compare`、`/brands/` | 工具与品牌库互链 |
| `/clients/windows` | `/guides/tun`、`/support/diagnosis` | 安装后接管与排障 |
| `/lab/lines` | `/recommend/dedicated`、`/lab/performance` | 线路概念回到购买筛选 |
| `/support/node-timeout` | `/support/dns`、`/support/subscription-failure` | 同层分流 |
| `/support/refund` | `/support/risk`、`/support/alternatives` | 风险后的处理路径 |

## 3. 链接规则

- 锚文本描述目标用途，不使用“点击这里”。
- 同一段不重复插入同一品牌链接。
- 不链接不存在的三级文章；尚未写的选题只出现在待办报告。
- 所有站内链接使用无尾斜杠的静态路由；目录页保留 `/clients/`、`/pricing/` 等。
- 外链统一 `target="_blank" rel="nofollow sponsored noopener"`，推广链接单独披露。

## 4. 验证

```text
node scripts/validation/check-links.mjs
Checked 158 HTML pages for internal href/src targets.
No broken internal href/src targets found.
```

45 个二级页均能从至少一个一级专题或侧栏进入，不存在孤立页面。

## 5. 待补

- 新三级文章发布后，需要在对应二级页增加一个正文内链，而不是只依赖自动列表。
- 品牌对比文章发布后，需要同时从两个品牌页互链。
- 目前没有自动“相关文章”索引组件；新增文章时需要手工维护 1–2 个上游链接。

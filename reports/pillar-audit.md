# 一级专题深度升级审计

审计与升级日期：2026-11-30
项目：`C:\Users\Pro User\Desktop\jichangclash.my`
目标：把现有导航中的专题入口升级为可独立满足搜索需求、可承接二级专题与品牌详情的 Pillar Page。

## 1. 路由映射与边界

网站当前顶部导航为 8 个分组：机场推荐、品牌数据库、Clash 客户端、教程知识、套餐价格、网络实验室、故障与风险、决策工具。需求中的 10 个主题并非全部是一级导航项，因此本轮**保留真实 URL 与导航结构**，用现有入口完成 10 个专题升级：

| 需求主题 | 实际 URL | 页面定位 | 导航位置 |
|---|---|---|---|
| 机场推荐 | `/recommend/` | 选择与比较型 | 一级导航 |
| 价格与套餐 | `/pricing/` | 价格决策型 | 一级导航 |
| 机场品牌 | `/brands/` | 品牌资料检索与评测型 | 一级导航 |
| VPN 与加速器 | `/guides/vpn-accelerator` | 产品比较与知识型 | 教程知识二级入口 |
| 客户端软件 | `/clients/` | 工具选择与操作型 | 一级导航 |
| AI 与流媒体 | `/guides/ai-streaming` | 场景兼容与验证型 | 教程知识二级入口 |
| 线路与节点 | `/lab/` | 技术知识与测试型 | 一级导航（网络实验室） |
| 使用教程 | `/guides/` | 教程知识导航型 | 一级导航 |
| 故障排查 | `/support/` | 故障排查型 | 一级导航（故障与风险） |
| 风险与替代 | `/support/risk` | 风险与替代型 | 故障与风险二级入口 |

未修改 URL、未重做导航、未替换主题，也未批量改写二级文章。

## 2. 升级前后字数

只统计正文汉字，剔除 frontmatter、脚本、HTML 标签、组件卡片、导航与页脚。表格文字计入正文。

| 页面 | 升级前 | 升级后 | H2 | 说明 |
|---|---:|---:|---:|---|
| `/recommend/` | 680 | 10,351 | 14 | 选择框架、候选池分层、真实套餐示例 |
| `/pricing/` | 417 | 10,312 | 14 | 三周期计价、预算带、隐藏成本 |
| `/brands/` | 628 | 10,470 | 14 | 数据模型、32 家分层、冲突记录 |
| `/guides/vpn-accelerator` | 602 | 10,436 | 16 | VPN/代理/加速器边界、验证流程 |
| `/clients/` | 296 | 10,377 | 19 | 内核、格式、六系统与 24 个实体 |
| `/guides/ai-streaming` | 507 | 10,498 | 16 | 平台机制、可用性资料、测试协议 |
| `/lab/` | 420 | 10,024 | 16 | 线路类型、指标、80 条记录读法 |
| `/guides/` | 420 | 10,457 | 13 | 教程依赖图、路径与检查清单 |
| `/support/` | 293 | 10,449 | 12 | 六层排障、症状分流、证据 |
| `/support/risk` | 478 | 10,421 | 13 | 风险分类、预付数学、替代路径 |
| **合计** | **4,741** | **103,795** | — | 10 个页面均超过 10,000 字 |

## 3. 页面级 SEO / GEO

- 10 个页面均有唯一 H1、独立 Title 与 Description。
- H1 与搜索意图对齐：推荐、价格、品牌、VPN、客户端、AI/流媒体、线路节点、教程、故障、风险。
- 每页包含 10–19 个 H2、真实比较表、操作/验证步骤、12–14 个 FAQ、8 个以上站内链接。
- 新增全部可见 FAQ 的 FAQPage 结构化数据（每页 12 条），与正文同源；构建时由 `scripts/build/extract-pillar-faq.mjs` 从 Markdown 抽取。
- 原有 Organization、WebSite、WebPage、BreadcrumbList 保留；品牌 Product/FAQPage、评测 Article 不受影响。
- 全站仍为 157 个可索引页面、158 个 HTML 页面。
- Pagefind 索引从 16,179 词增加到 30,669 词，中文搜索可覆盖新增正文。

## 4. 内容边界

- 所有价格、套餐、测速、品牌状态、客户端入口均来自 `data/`，未新增虚构品牌或价格。
- 测速统一写 `reported / unverified`（资料记录/未验证），并注明 2026-10-19、非晚高峰、无原始截图。
- 未出现“本站实测”“最强”“闭眼入”“永久稳定”“绝对安全”“全解锁”等承诺。
- 没有生成评分、星级、销量、用户评价或官方入口。
- 未修改二级文章；10 个页面通过内链导向现有二级专题、品牌档案、评测、工具与支持页。

## 5. 验证

```text
npm run build
157 indexable URLs
158 HTML pages
Pagefind: 157 pages / 30,669 words

node scripts/validation/check-links.mjs
158 pages checked, 0 broken internal links

node scripts/validation/verify-build.mjs
157 sitemap URLs, 157 unique canonicals, passed

npm test
17 passed / 0 failed

Mobile crawl, 390x844, 157 URLs
0 horizontal overflow, 0 console errors, 1 H1 per page
```

## 6. 已知缺口

- 没有本站独立测速，所有性能结论仍是资料记录。
- 价格、在售状态、优惠码、推广链接有效性未实时核验。
- FAQPage 只覆盖一级专题与品牌页；二级专题、评测与工具页仍使用 WebPage/Breadcrumb 结构。
- 部分专题的事实密度依赖现有 `data/`；资料冲突处保留“待核实”，没有为了凑字数补全。

# SEO / GEO 验收报告

验收日期：2026-12-01
站点：https://jichangclash.my

## 1. 页面与索引

| 项目 | 结果 |
|---|---:|
| HTML 页面 | 226（含 404） |
| 可索引页面 | 225 |
| Sitemap URL | 225 |
| 唯一 canonical | 225 |
| Pagefind 索引 | 225 页 / 67,855 词 |
| 三级内容页 | 45（44 长尾 + 1 对比） |
| 品牌评测 | 32 |
| 一级专题 | 10 |
| 二级专题 | 45 |

## 2. 页面级 SEO

- 45 篇三级内容页均有唯一 Title、Description、H1、Canonical、OG。
- Frontmatter 含 `date`、`updated`、`category`、`parentTopic`、`primaryKeyword`、`searchIntent`、`relatedSlugs`、`relatedBrands`。
- 每篇 6–12 个 H2、2–6 张真实表格、6–12 个 FAQ、5 个以上真实内链。
- 32 篇品牌评测均有唯一 Title、Description、独立 URL、套餐与风险分析。
- 文章正文在静态 HTML 中可读，不依赖客户端渲染。

## 3. 结构化数据

| Schema | 数量 |
|---|---:|
| BreadcrumbList | 226 |
| WebPage | 226 |
| Organization | 226 |
| WebSite | 226 |
| FAQPage | 87 |
| Article | 77 |
| Product | 32 |
| SoftwareApplication | 24 |

- FAQPage：32 个品牌页 + 10 个一级专题 + 45 个三级内容页。
- Article：32 篇品牌评测 + 45 个三级内容页；不用于索引页。
- 没有 AggregateRating、虚构 Review、虚构 Offer。
- FAQ 标记来自页面可见问答，由构建脚本抽取。

## 4. 关键词边界

- 45 篇三级文章主词互不重复，覆盖价格、推荐、客户端、订阅、TUN、DNS、规则、AI、流媒体、线路、故障、退款、停运与品牌比较。
- 大词仍由一级/二级专题承担，新文章只回答具体问题。
- 品牌评测与品牌商业页分工：评测做判断，商业页做套餐与入口。
- 没有为 32 家品牌机械生成两两对比。

## 5. 技术验证

```text
npm run build                通过
226 HTML / 225 indexable
0 broken internal links
225 unique canonicals
17 Playwright tests passed
Mobile 390x844, 225 URLs: 0 overflow, 0 console errors
Pagefind build: 225 pages / 67,855 words
Data audit: 32 brands / 32 reviews
```

## 6. 未通过项与外部限制

- 没有 GSC/Bing 真实展示、点击、排名数据；已准备空 CSV 模板，没有编造。
- 没有独立测速与解锁实测，AI/流媒体文章只能给条件化排障。
- 21 篇新增品牌评测约 2,400–2,600 字，未达到 9,000 字深度；11 篇深度评测已达标。
- 27 条推广链接只验证 HTTP 可达，套餐与优惠有效性仍需人工确认。

import { mkdir, writeFile } from 'node:fs/promises'
import { brands, hasClashSupport, topBrands } from '../../data/brands'
import { clients } from '../../data/clients'
import { reviews } from '../../data/reviews'
import { brandFaq } from '../../data/derived'
import type { Brand } from '../../data/types'

const updated = '2026-11-30'
const origin = 'https://jichangclash.my'

interface KeywordRow {
  keyword: string
  type: string
  intent: string
  stage: string
  priority: string
  target: string
  entity: string
  cluster: string
  commercial: string
  status: string
}

function row(values: string[]): KeywordRow {
  return {
    keyword: values[0],
    type: values[1],
    intent: values[2],
    stage: values[3],
    priority: values[4],
    target: `${origin}${values[5]}`,
    entity: values[6],
    cluster: values[7],
    commercial: values[8],
    status: values[9] ?? 'published',
  }
}

const core: KeywordRow[] = [
  row(['机场 Clash', '核心品牌词', '导航/商业', '认知', 'S', '/', '机场 Clash', '首页', '高']),
  row(['Clash 机场', '核心商业词', '商业调查', '考虑', 'S', '/recommend/clash', 'Clash 机场', '机场推荐', '高']),
  row(['Clash 机场推荐', '核心商业词', '商业调查', '考虑', 'S', '/recommend/clash', 'Clash 机场', '机场推荐', '高']),
  row(['机场推荐', '核心商业词', '商业调查', '考虑', 'S', '/recommend/', '机场推荐', '机场推荐', '高']),
  row(['机场排行', '核心商业词', '商业调查', '考虑', 'S', '/pricing/', '机场排行', '价格', '高']),
  row(['性价比机场', '商业词', '商业调查', '考虑', 'S', '/recommend/value', '性价比机场', '机场推荐', '高']),
  row(['稳定机场', '商业词', '商业调查', '考虑', 'S', '/recommend/stable', '稳定机场', '机场推荐', '高']),
  row(['便宜机场', '商业词', '商业调查', '考虑', 'S', '/recommend/budget', '便宜机场', '机场推荐', '高']),
  row(['光速云', '品牌词', '品牌导航', '认知', 'S', '/brands/guangsu', '光速云', '品牌', '高']),
  row(['光速云评测', '品牌词', '商业调查', '考虑', 'S', '/reviews/guangsu', '光速云', '评测', '高']),
  row(['光速云套餐', '品牌词', '交易', '决策', 'S', '/brands/guangsu', '光速云', '套餐', '高']),
  row(['光速云 Clash', '品牌+兼容词', '问题解决', '决策', 'S', '/brands/guangsu', '光速云', '兼容性', '中']),
  row(['Clash Verge Rev', '客户端词', '信息', '认知', 'A', '/clients/clash-verge-rev', 'Clash Verge Rev', '客户端', '低']),
  row(['Clash Meta', '客户端词', '信息', '认知', 'A', '/brands/clash', 'Clash Meta', '客户端', '低']),
  row(['Mihomo', '客户端词', '信息', '认知', 'A', '/clients/clash-verge-rev', 'Mihomo', '客户端', '低']),
  row(['FlClash', '客户端词', '信息', '认知', 'A', '/clients/flclash', 'FlClash', '客户端', '低']),
  row(['Clash Mi', '客户端词', '信息', '认知', 'A', '/clients/clash-mi', 'Clash Mi', '客户端', '低']),
  row(['Shadowrocket', '客户端词', '信息', '认知', 'A', '/clients/shadowrocket', 'Shadowrocket', '客户端', '低']),
  row(['Clash 订阅教程', '教程词', '问题解决', '考虑', 'A', '/guides/subscription', 'Clash 订阅', '教程', '低']),
  row(['机场订阅格式', '教程词', '问题解决', '考虑', 'A', '/guides/subscription', '订阅格式', '教程', '低']),
  row(['IEPL 机场', '技术商业词', '商业调查', '考虑', 'A', '/recommend/dedicated', 'IEPL', '线路', '高']),
  row(['IPLC 机场', '技术商业词', '商业调查', '考虑', 'A', '/lab/lines', 'IPLC', '线路', '中']),
  row(['年付机场', '商业词', '商业调查', '考虑', 'A', '/pricing/yearly', '年付', '价格', '高']),
  row(['不限时机场', '商业词', '商业调查', '考虑', 'A', '/pricing/unlimited', '不限时', '价格', '高']),
  row(['AI 办公机场', '场景词', '商业调查', '考虑', 'A', '/guides/ai-streaming', 'AI 机场', '场景', '中']),
  row(['客户端兼容性', '技术词', '问题解决', '决策', 'A', '/clients/compatibility', '兼容性', '兼容性', '低']),
  row(['VPN 与网络加速器', '知识词', '信息', '认知', 'A', '/guides/vpn-accelerator', 'VPN / 代理 / 加速器', '教程', '低']),
]

const brandRows: KeywordRow[] = []
for (const brand of brands) {
  const tier = brand.tier === 'primary' ? 'S' : brand.tier === 'key' ? 'A' : 'B'
  const review = reviews.find((item) => item.brandSlug === brand.slug)
  brandRows.push(
    row([brand.name, '品牌词', '品牌导航', '认知', tier, `/brands/${brand.slug}`, brand.name, '品牌', brand.tier === 'historical' ? '低' : '高']),
    row([`${brand.name}评测`, '品牌评测词', '商业调查', '考虑', tier, review ? `/reviews/${brand.slug}` : `/brands/${brand.slug}`, brand.name, '评测', '高']),
    row([`${brand.name}套餐`, '品牌套餐词', '交易', '决策', tier, `/brands/${brand.slug}`, brand.name, '套餐', '高', brand.plans.length ? 'published' : 'data-gap']),
    row([`${brand.name} Clash`, '品牌兼容词', '问题解决', '决策', hasClashSupport(brand) ? 'A' : 'B', `/brands/${brand.slug}`, brand.name, '兼容性', '中']),
  )
}

const clientRows: KeywordRow[] = []
for (const client of clients) {
  clientRows.push(
    row([`${client.name} 下载`, '客户端下载词', '导航', '认知', 'A', `/clients/${client.slug}`, client.name, '客户端', '低', client.officialUrl ? 'published' : 'data-gap']),
    row([`${client.name} 教程`, '客户端教程词', '问题解决', '考虑', 'A', `/clients/${client.slug}`, client.name, '客户端', '低']),
    row([`${client.name} 订阅`, '客户端订阅词', '问题解决', '决策', 'B', `/clients/${client.slug}`, client.name, '客户端', '低']),
  )
}

const all = [...core, ...brandRows, ...clientRows]
const header = [
  'keyword',
  'keyword_type',
  'intent',
  'stage',
  'priority',
  'target_url',
  'entity',
  'cluster',
  'commercial_value',
  'status',
  'search_volume',
  'difficulty',
  'gsc_impressions',
  'gsc_clicks',
  'last_updated',
]

function csvRow(values: (string | number)[]) {
  return values
    .map((value) => {
      const text = String(value ?? '')
      return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
    })
    .join(',')
}

await mkdir('seo', { recursive: true })
await writeFile(
  'seo/keyword-master.csv',
  `${header.join(',')}\n${all
    .map((item) =>
      csvRow([
        item.keyword,
        item.type,
        item.intent,
        item.stage,
        item.priority,
        item.target,
        item.entity,
        item.cluster,
        item.commercial,
        item.status,
        '',
        '',
        '',
        '',
        updated,
      ]),
    )
    .join('\n')}\n`,
  'utf8',
)

await writeFile(
  'seo/keyword-priority.csv',
  `priority,keyword,target_url,entity,cluster,note\n${all
    .filter((item) => item.priority === 'S' || item.priority === 'A')
    .map((item) => csvRow([item.priority, item.keyword, item.target, item.entity, item.cluster, item.priority === 'S' ? '核心流量/商业页，优先维护' : '精准技术或长尾页，持续补充证据']))
    .join('\n')}\n`,
  'utf8',
)

await writeFile(
  'seo/keyword-url-map.csv',
  `keyword,target_url,page_type,primary_keyword,canonical_scope\n${all
    .map((item) => csvRow([item.keyword, item.target, item.cluster, item.priority === 'S' || item.priority === 'A' ? 'yes' : 'secondary', 'one keyword maps to one authoritative URL; brand data stays on brand page; evaluation intent stays on review page']))
    .join('\n')}\n`,
  'utf8',
)

const intents = [
  ['导航', '用户已知品牌或客户端，寻找入口', '/clients/*, /brands/*'],
  ['信息', '用户学习概念、格式或原理', '/guides/*, /lab/lines'],
  ['商业调查', '用户比较品牌、价格与适用场景', '/recommend/*, /pricing/*, /reviews/*'],
  ['交易', '用户准备核对套餐并购买', '/brands/* (plans), /pricing/*'],
  ['问题解决', '用户遇到订阅、连接、DNS 或可用性问题', '/support/*, /guides/*'],
  ['风险', '用户评估停运、退款与长期预付', '/support/risk, /support/refund'],
]

await writeFile('seo/search-intent-map.csv', `intent,description,page_patterns\n${intents.map((item) => csvRow(item)).join('\n')}\n`, 'utf8')

const clusters = [
  {
    id: 'recommend',
    name: '机场推荐',
    hub: '/recommend/',
    pages: ['/recommend/best', '/recommend/clash', '/recommend/value', '/recommend/stable', '/recommend/budget', '/recommend/dedicated', '/recommend/beginner', '/recommend/free'],
    entities: topBrands.map((brand: Brand) => brand.name),
  },
  {
    id: 'clients',
    name: 'Clash 客户端',
    hub: '/clients/',
    pages: ['/clients/compatibility', '/clients/windows', '/clients/android', '/clients/ios', '/clients/macos', '/clients/linux', '/clients/openwrt'],
    entities: clients.map((client) => client.name),
  },
  {
    id: 'brands',
    name: '机场品牌数据库',
    hub: '/brands/',
    pages: ['/brands/top', '/brands/clash', '/brands/custom-client', '/brands/compare', '/brands/history', '/brands/unverified'],
    entities: brands.map((brand) => brand.name),
  },
  {
    id: 'pricing',
    name: '套餐价格',
    hub: '/pricing/',
    pages: ['/pricing/monthly', '/pricing/yearly', '/pricing/onetime', '/pricing/unlimited', '/pricing/large', '/pricing/coupons', '/pricing/history'],
  },
  {
    id: 'guides',
    name: '教程知识',
    hub: '/guides/',
    pages: ['/guides/beginner', '/guides/subscription', '/guides/yaml', '/guides/rules', '/guides/tun', '/guides/dns', '/guides/ai-streaming', '/guides/vpn-accelerator', '/guides/router'],
  },
  {
    id: 'lab',
    name: '网络实验室',
    hub: '/lab/',
    pages: ['/lab/performance', '/lab/availability', '/lab/lines', '/lab/methodology'],
  },
  {
    id: 'support',
    name: '故障与风险',
    hub: '/support/',
    pages: ['/support/diagnosis', '/support/subscription-failure', '/support/node-timeout', '/support/dns', '/support/risk', '/support/refund', '/support/alternatives'],
  },
  {
    id: 'tools',
    name: '决策工具',
    hub: '/tools/',
    pages: ['/tools/plan-finder', '/tools/client-matcher', '/tools/brand-compare', '/tools/traffic-calculator', '/tools/unlimited-cost', '/tools/annual-cost', '/tools/compatibility', '/tools/budget', '/tools/diagnosis'],
  },
]

await writeFile('seo/topic-clusters.json', `${JSON.stringify({ updated, clusters }, null, 2)}\n`, 'utf8')

const geoQuestions = brands.flatMap((brand) =>
  brandFaq(brand).map((faq) => ({
    question: faq.question,
    answer: faq.answer,
    url: `${origin}/brands/${brand.slug}`,
    entity: brand.name,
    entityType: 'Brand',
    sourceId: brand.sources[0],
    dataStatus: brand.dataStatus,
    updatedAt: brand.updatedAt,
  })),
)

await writeFile('seo/geo-questions.json', `${JSON.stringify({ updated, count: geoQuestions.length, questions: geoQuestions }, null, 2)}\n`, 'utf8')

const entities = {
  updated,
  brands: brands.map((brand) => ({
    id: brand.id,
    name: brand.name,
    slug: brand.slug,
    type: 'AirportBrand',
    aliases: brand.aliases,
    relations: {
      plans: brand.plans.map((plan) => plan.id),
      protocols: brand.protocols,
      lines: brand.lineTypes,
      clients: Object.entries(brand.compatibility)
        .filter(([, status]) => status === 'reported' || status === 'conditional' || status === 'verified')
        .map(([client]) => client),
      related: brand.related,
    },
  })),
  clients: clients.map((client) => ({
    id: client.id,
    name: client.name,
    slug: client.slug,
    type: 'Client',
    platforms: client.platforms,
    kernel: client.kernel,
    subscriptions: client.subscriptions,
    protocols: client.protocols,
  })),
}

await writeFile('seo/entity-keywords.json', `${JSON.stringify(entities, null, 2)}\n`, 'utf8')

const internalLinks = {
  updated,
  principle: 'One search intent one authoritative page. Brand data on brand page, evaluation on review page, compatibility on compatibility hub.',
  edges: [
    ...brands.map((brand) => ({
      from: `${origin}/brands/${brand.slug}`,
      to: [
        ...(brand.tier === 'primary' || brand.tier === 'key' ? [`${origin}/reviews/${brand.slug}`] : []),
        `${origin}/clients/compatibility`,
        `${origin}/pricing/`,
        ...brand.related.slice(0, 3).map((slug) => `${origin}/brands/${slug}`),
      ],
    })),
    ...reviews.map((review) => ({
      from: `${origin}/reviews/${review.slug}`,
      to: [`${origin}/brands/${review.brandSlug}`, `${origin}/tools/brand-compare?brands=${review.brandSlug}`, `${origin}/pricing/`],
    })),
  ],
}

await writeFile('seo/internal-link-map.json', `${JSON.stringify(internalLinks, null, 2)}\n`, 'utf8')

await writeFile(
  'seo/content-gap-report.md',
  `# 内容缺口报告

生成日期：${updated}。当前没有导入 Google Search Console、Bing Webmaster Tools 或站点分析数据，因此本报告不包含曝光、点击、排名或搜索量。所有缺口来自资料审计，不虚构真实搜索表现。

## 数据缺口

- **完整套餐缺失**：大佬云、极连云、光年梯、可信云、速界、神行加速、环球梯、梯子云等只有入门折算规格，没有完整套餐表，因此不进入价格排行。
- **客户端政策缺失**：暮光加速、微风网络、星岛梦、唯兔云等没有明确 Clash 订阅支持，不能纳入兼容榜。
- **协议缺失**：榴莲云协议未统一提供；宇宙云只有较早的 VLESS 资料。
- **测速缺失**：隐形人只有地区占位符；多数数据库品牌没有逐地区数据。
- **官方入口缺失**：OneClick 未找到可确认官方入口；Firefly 两个推广链接待确认；云界线两个代码待确认。
- **历史档案未确认当前运营**：灵动云、浪网、EdgeNova 不进入当前推荐。

## 内容缺口

- 品牌页面目前完成 32 个，但低资料品牌的独立评测不足；不应为了数量把档案扩写成重复评测。
- 客户端页面完成 24 个，但缺少逐版本安装截图和真实导入验证。
- 线路与 DNS 知识已有基础文章，仍可补充更多失败案例与命令级排查。
- 价格历史已记录 223 条，但缺少 2026-08 之前的历史版本。

## 下一轮优先级

1. 补齐有流量潜力但证据不足的品牌套餐与兼容性。
2. 对光速云、暮光、飞猫、小明 Cloud 做统一环境复测（晚高峰/非晚高峰）。
3. 为 Clash Verge Rev、FlClash、Shadowrocket 补充逐版本导入记录。
4. 接入 GSC/Bing 后，用真实曝光补齐内容缺口；不得伪造搜索量。
`,
  'utf8',
)

await writeFile(
  'seo/cannibalization-report.md',
  `# 关键词内耗检查

生成日期：${updated}。检查原则：一个主要搜索意图对应一个权威目标页面。

## 已划分的边界

| 搜索意图 | 权威页面 | 不与之竞争的页面 |
|---|---|---|
| 品牌是什么、套餐/兼容/风险 | /brands/{slug} | /reviews/{slug}（只做评价与场景判断） |
| 该品牌是否值得买 | /reviews/{slug} | /brands/{slug}（只保留数据档案） |
| 哪些机场支持 Clash | /brands/clash | /recommend/clash（需求筛选与购买路径） |
| Clash 客户端怎么选 | /clients/ | /clients/{slug}（单客户端安装与限制） |
| 月付/年付/一次性价格 | /pricing/{period} | /pricing/（总览）、品牌页（单品牌套餐） |
| 机场订阅是什么 | /guides/subscription | /support/subscription-failure（故障排查） |
| 某个平台是否可用 | /lab/availability | /brands/{slug}（品牌资料中的可用性矩阵） |

## 潜在重叠及处理

- **“光速云评测”与“光速云”**：品牌页承载完整数据，评测页只讨论决策与套餐梯度，不复制套餐表全文。
- **“Clash 机场”与“机场推荐”**：前者只收资料支持第三方订阅的品牌，后者是需求总览；导航与内链按意图分流。
- **“年付机场”与“机场价格”**：年付页只处理年付金额与流量口径，价格中心负责跨周期总览。
- **“IEPL 机场”与“IPLC 知识”**：前者是商业筛选页，后者是技术百科；两者互相链接但不重复正文。

## 仍需监控

接入真实搜索数据后，应检查品牌名+“Clash”是否同时被品牌页与兼容性中心争夺；若有，保留品牌页为主，兼容性中心只做矩阵与筛选。
`,
  'utf8',
)

console.log(`Exported ${all.length} keyword rows, ${geoQuestions.length} GEO questions, ${brands.length} brand entities and ${clients.length} client entities.`)

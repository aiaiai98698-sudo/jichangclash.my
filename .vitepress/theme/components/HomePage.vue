<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  brands,
  topBrands,
  currentPlans,
  performanceBrands,
  hasClashSupport,
  monthlyEquivalent,
  perGbCost,
  formatCny,
  formatNumber,
} from '../../../data/brands'
import { clients, platformGroups, clientStats, clientsForPlatform } from '../../../data/clients'
import { reviews } from '../../../data/reviews'
import { getBrand } from '../../../data/brands'
import type { Brand } from '../../../data/types'
import BrandCard from './BrandCard.vue'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'
import SiteFooter from './SiteFooter.vue'

const guangsu = getBrand('guangsu')!
const statsBrands = brands.length

const search = () => window.dispatchEvent(new CustomEvent('open-search'))

const entries = [
  { n: '01', title: '机场推荐中心', desc: '按预算、用途与客户端路线筛选，不把所有机场塞进一个榜单。', href: '/recommend/', meta: '8 个需求专题' },
  { n: '02', title: 'Clash 客户端中心', desc: 'Clash Verge Rev、FlClash、Clash Mi 与 sing-box 的入口、限制与教程。', href: '/clients/', meta: `${clientStats.total} 个客户端实体` },
  { n: '03', title: '机场订阅知识库', desc: '订阅格式、YAML、规则、TUN 与 DNS，从“为什么导不进去”讲起。', href: '/guides/subscription/', meta: '从零到排错' },
  { n: '04', title: '机场品牌数据库', desc: '32 家品牌的套餐、线路、兼容性、数据状态与风险记录。', href: '/brands/', meta: `${statsBrands} 家品牌` },
  { n: '05', title: '套餐价格排行榜', desc: '月付、年付、一次性分开排序，折算价不冒充实际付款金额。', href: '/pricing/', meta: `${currentPlans.length} 条当前套餐` },
  { n: '06', title: '网络性能观测', desc: '只读取真实历史记录，空状态不补模拟数值，测速标明来源。', href: '/lab/', meta: `${performanceBrands.length} 组数据集` },
  { n: '07', title: 'AI 与流媒体指南', desc: '区分“资料支持”“视节点而定”与本站独立实测。', href: '/guides/ai-streaming/', meta: '条件化结论' },
  { n: '08', title: '故障诊断中心', desc: '从订阅、客户端、DNS、线路到服务端，按步骤缩小问题。', href: '/support/diagnosis/', meta: '交互诊断' },
  { n: '09', title: '消费决策工具箱', desc: '套餐、预算、流量、兼容性与品牌比较，全部读取真实数据。', href: '/tools/', meta: '9 个工具' },
]

const dimensions = [
  { key: 'editor', label: '综合编辑推荐', note: '商业展示顺序，不代表客观性能排名' },
  { key: 'clash', label: 'Clash 订阅兼容', note: '仅列资料明确或条件支持第三方订阅的品牌' },
  { key: 'value', label: '性价比', note: '按当前月付套餐的折合每 GB 成本升序' },
  { key: 'budget', label: '低预算', note: '按当前月付最低价格升序' },
  { key: 'large', label: '大流量', note: '按当前月付套餐的最高流量降序' },
  { key: 'unlimited', label: '不限时', note: '按一次性套餐折合每 GB 成本升序' },
  { key: 'ai', label: 'AI 使用场景', note: '按 AI 平台资料支持数量，不把宣称当实测' },
  { key: 'beginner', label: '新手专属客户端', note: '按资料中的“新手/专属客户端”适用描述' },
] as const

type DimensionKey = (typeof dimensions)[number]['key']
const activeDimension = ref<DimensionKey>('editor')

function minMonthly(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing !== 'onetime')
    .map(monthlyEquivalent)
    .filter((value): value is number => value !== null)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

function bestValue(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'monthly')
    .map(perGbCost)
    .filter((value): value is number => value !== null)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

function maxTraffic(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'monthly')
    .map((plan) => plan.trafficGB ?? 0)
  return values.length ? Math.max(...values) : 0
}

function bestOnetime(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'onetime')
    .map(perGbCost)
    .filter((value): value is number => value !== null)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

function aiScore(brand: Brand): number {
  return brand.availability.ai.filter((item) => item.status === 'reported' || item.status === 'conditional').length
}

function isBeginner(brand: Brand): boolean {
  return /新手|专属客户端|登录即用|不想配置/.test([...brand.bestFor, ...brand.features].join(' '))
}

const ranked = computed<Brand[]>(() => {
  const pool = brands.filter((brand) => brand.operatingStatus !== 'historical')
  switch (activeDimension.value) {
    case 'clash':
      return pool
        .filter(hasClashSupport)
        .sort((a, b) => {
          const rank = { reported: 0, conditional: 1, verified: 2 } as Record<string, number>
          return (rank[a.compatibility['clash-verge-rev']] ?? 9) - (rank[b.compatibility['clash-verge-rev']] ?? 9)
        })
        .slice(0, 6)
    case 'value':
      return pool.filter((b) => Number.isFinite(bestValue(b))).sort((a, b) => bestValue(a) - bestValue(b)).slice(0, 6)
    case 'budget':
      return pool.filter((b) => Number.isFinite(minMonthly(b))).sort((a, b) => minMonthly(a) - minMonthly(b)).slice(0, 6)
    case 'large':
      return pool.filter((b) => maxTraffic(b) > 0).sort((a, b) => maxTraffic(b) - maxTraffic(a)).slice(0, 6)
    case 'unlimited':
      return pool.filter((b) => Number.isFinite(bestOnetime(b))).sort((a, b) => bestOnetime(a) - bestOnetime(b)).slice(0, 6)
    case 'ai':
      return pool.filter((b) => aiScore(b) > 0).sort((a, b) => aiScore(b) - aiScore(a)).slice(0, 6)
    case 'beginner':
      return pool.filter(isBeginner).slice(0, 6)
    default:
      return topBrands.slice(0, 6)
  }
})

const activeNote = computed(() => dimensions.find((item) => item.key === activeDimension.value)?.note ?? '')

function planPrice(plan: { billing: string; price: number }): string {
  if (plan.billing === 'monthly') return `${formatCny(plan.price)}/月`
  if (plan.billing === 'yearly') return `${formatCny(plan.price)}/年`
  if (plan.billing === 'onetime') return `${formatCny(plan.price)} 一次性`
  return formatCny(plan.price)
}

const pricingGroups = [
  {
    key: 'monthly',
    title: '月付',
    desc: '先验证，再决定是否长期预付',
    plans: currentPlans.filter((p) => p.billing === 'monthly').sort((a, b) => a.price - b.price).slice(0, 4),
  },
  {
    key: 'yearly',
    title: '年付',
    desc: '显示实际年付金额，不把折算月价当付款额',
    plans: currentPlans.filter((p) => p.billing === 'yearly').sort((a, b) => a.price - b.price).slice(0, 4),
  },
  {
    key: 'onetime',
    title: '一次性',
    desc: '流量不过期，不等于服务永久运营',
    plans: currentPlans.filter((p) => p.billing === 'onetime').sort((a, b) => (perGbCost(a) ?? 9) - (perGbCost(b) ?? 9)).slice(0, 4),
  },
]

const bestPerfBrand = performanceBrands.find((b) => b.slug === 'guangsu')!
const maxPerf = Math.max(...bestPerfBrand.performance.map((p) => p.downloadMbps ?? 0))
const guideLinks = [
  { title: '机场订阅是什么？从链接到 Clash 配置', href: '/guides/subscription/' },
  { title: 'Clash YAML 结构与最小可用示例', href: '/guides/yaml/' },
  { title: '系统代理和 TUN 模式到底差在哪', href: '/guides/tun/' },
  { title: 'IEPL、IPLC、BGP 分别是什么', href: '/lab/lines/' },
  { title: '为什么订阅更新失败：6 个常见原因', href: '/support/subscription-failure/' },
  { title: '怎么读一份测速报告，不被峰值误导', href: '/lab/methodology/' },
]

const geoFaq = [
  {
    q: '哪些机场支持 Clash Verge Rev？',
    a: '资料明确写有第三方 Clash 订阅的品牌包括光速云、小明 Cloud，以及部分数据库品牌。具体到 Clash Verge Rev 的逐版本验证，本站没有完成，因此兼容性中心把“资料支持”和“独立验证”分开显示。建议购买前确认订阅是否为 Clash YAML。',
    href: '/brands/clash/',
  },
  {
    q: '只想用 Clash，应该先看什么？',
    a: '先确认机场是否提供 Clash YAML 或可转换订阅，再比较套餐。客户端本身免费，不必为了“送客户端”付费。如果机场只提供专属客户端、不提供订阅，Clash 用户应直接排除。',
    href: '/recommend/clash/',
  },
  {
    q: '年付套餐的流量是每月重置吗？',
    a: '不一定。以小明 Cloud 的 365 天 600GB 为例，600GB 是全年总流量，不是每月 600GB。本站价格表会单列“流量周期”，年付榜也同时显示实际付款金额与流量口径。',
    href: '/pricing/yearly/',
  },
  {
    q: '免费机场和低价机场有什么区别？',
    a: '免费机场通常以广告、限速、共享节点或数据风险换取成本；低价机场仍可能正常运营，但长期预付风险更集中。两者都不能用“免费/便宜”直接推导安全或稳定，应该看运营历史、客户端政策、退款条款与证据。',
    href: '/recommend/free/',
  },
]

</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero__grid" aria-hidden="true"></div>
      <div class="hero__inner">
        <div class="hero__copy">
          <p class="hero__kicker"><span class="pulse-dot"></span> CLASH CONNECT INTELLIGENCE · 2026</p>
          <h1>机场 Clash<span>机场推荐、Clash 客户端与订阅选择指南</span></h1>
          <p class="hero__lede">
            不只是一个机场导航。这里把 <strong>客户端兼容性、订阅知识、品牌数据、套餐价格与数据来源</strong> 放在同一张决策桌上，帮你知道“为什么适合”，而不只是“看起来便宜”。
          </p>
          <button class="hero__search" type="button" @click="search">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m12.8 12.8 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
            <span>搜索机场、客户端、套餐或故障…</span>
            <kbd>Ctrl K</kbd>
          </button>
          <div class="hero__actions">
            <a class="btn btn-primary" href="/recommend/">探索机场推荐 <span aria-hidden="true">→</span></a>
            <a class="btn" href="/clients/">进入 Clash 客户端中心</a>
            <a class="btn btn-ghost" href="/guides/beginner/">新手使用指南</a>
          </div>
          <div class="hero__trust">
            <div><strong>{{ statsBrands }}</strong><span>品牌档案</span></div>
            <div><strong>{{ clientStats.total }}</strong><span>客户端实体</span></div>
            <div><strong>{{ currentPlans.length }}</strong><span>当前套餐记录</span></div>
            <div><strong>{{ performanceBrands.length }}</strong><span>组测速数据</span></div>
          </div>
        </div>

        <div class="hero__visual" aria-label="概念网络拓扑示意">
          <div class="hero__visual-top">
            <span>NETWORK DECISION MAP</span>
            <span class="mono">CONCEPT / NOT TO SCALE</span>
          </div>
          <svg viewBox="0 0 560 480" class="topology" role="img" aria-label="机场、客户端与订阅关系的概念示意，不代表任何品牌真实线路">
            <defs>
              <radialGradient id="heroGlow" cx="50%" cy="44%" r="52%">
                <stop offset="0" stop-color="#38BDF8" stop-opacity=".2"/>
                <stop offset="1" stop-color="#38BDF8" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#38BDF8" stop-opacity=".8"/>
                <stop offset="1" stop-color="#1677A5" stop-opacity=".1"/>
              </linearGradient>
            </defs>
            <rect width="560" height="480" fill="transparent"/>
            <circle cx="280" cy="222" r="180" fill="url(#heroGlow)"/>
            <g fill="none" stroke="url(#orbit)">
              <ellipse cx="280" cy="222" rx="182" ry="112" stroke-width="1"/>
              <ellipse cx="280" cy="222" rx="128" ry="170" stroke-width="1" stroke-dasharray="3 5"/>
              <circle cx="280" cy="222" r="82" stroke-width="1.2"/>
            </g>
            <g class="topology__lines" stroke="#38BDF8" stroke-opacity=".35" stroke-width="1">
              <path d="M280 222 124 126"/><path d="M280 222 436 126"/><path d="M280 222 462 300"/>
              <path d="M280 222 102 310"/><path d="M280 222 280 414"/>
            </g>
            <g>
              <circle cx="124" cy="126" r="5" fill="#38BDF8"/><circle cx="436" cy="126" r="5" fill="#38BDF8"/>
              <circle cx="462" cy="300" r="5" fill="#38BDF8"/><circle cx="102" cy="310" r="5" fill="#38BDF8"/>
              <circle cx="280" cy="414" r="5" fill="#38BDF8"/>
            </g>
            <g class="topology__core">
              <circle cx="280" cy="222" r="45" fill="#142C45" stroke="#38BDF8" stroke-width="1.5"/>
              <path d="M298 200a26 26 0 1 0 0 44" fill="none" stroke="#F8FAFC" stroke-width="3.2" stroke-linecap="round"/>
              <circle cx="299" cy="200" r="3.5" fill="#38BDF8"/><circle cx="299" cy="244" r="3.5" fill="#38BDF8"/>
              <text x="280" y="286" text-anchor="middle" fill="#BAE6FD" font-size="9" letter-spacing="1.6">CLASH CORE</text>
            </g>
            <g font-family="Segoe UI, Microsoft YaHei, sans-serif" font-size="10" fill="#CBD5E1">
              <g><rect x="62" y="96" width="124" height="52" rx="8" fill="#15263C" stroke="#31506E"/><text x="76" y="118" font-size="11" font-weight="600">Clash Verge Rev</text><text x="76" y="134" fill="#7C93AA" font-size="8.5">Windows / macOS / Linux</text></g>
              <g><rect x="386" y="96" width="112" height="52" rx="8" fill="#15263C" stroke="#31506E"/><text x="400" y="118" font-size="11" font-weight="600">Shadowrocket</text><text x="400" y="134" fill="#7C93AA" font-size="8.5">iOS / iPadOS</text></g>
              <g><rect x="404" y="274" width="106" height="52" rx="8" fill="#15263C" stroke="#31506E"/><text x="418" y="296" font-size="11" font-weight="600">FlClash</text><text x="418" y="312" fill="#7C93AA" font-size="8.5">Android / Desktop</text></g>
              <g><rect x="42" y="284" width="114" height="52" rx="8" fill="#15263C" stroke="#31506E"/><text x="56" y="306" font-size="11" font-weight="600">订阅格式</text><text x="56" y="322" fill="#7C93AA" font-size="8.5">YAML / Base64 / JSON</text></g>
              <g><rect x="218" y="394" width="124" height="44" rx="8" fill="#15263C" stroke="#31506E"/><text x="232" y="414" font-size="11" font-weight="600">机场品牌数据</text><text x="232" y="428" fill="#7C93AA" font-size="8.5">32 records</text></g>
            </g>
            <g font-family="Cascadia Code, monospace" font-size="8" fill="#64748B">
              <text x="30" y="24">SIGNAL / CLIENT / SUBSCRIPTION</text>
              <text x="530" y="460" text-anchor="end">CONCEPT MAP · 2026</text>
            </g>
          </svg>
          <div class="hero__visual-bottom">
            <div><span class="status-dot"></span> 数据状态逐项标注</div>
            <div>REPORTED ≠ VERIFIED</div>
          </div>
          <div class="hero__float hero__float--a">
            <span>CLIENT MATRIX</span>
            <strong>7 维兼容</strong>
            <small>资料 / 条件 / 未知 / 不支持</small>
          </div>
          <div class="hero__float hero__float--b">
            <span>PRICE RECORDS</span>
            <strong>{{ currentPlans.length }}</strong>
            <small>月付、年付、一次性分榜</small>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section entries-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">NINE DECISION LAYERS</p>
            <h2>从搜索到购买，每一步都有对应页面</h2>
            <p>九个入口不是九个关键词落地页，而是从“了解客户端”到“比较套餐”再到“排查故障”的真实路径。</p>
          </div>
          <a href="/sitemap/">查看完整网站地图 →</a>
        </div>
        <div class="entries-grid">
          <a v-for="entry in entries" :key="entry.n" class="entry-card" :href="entry.href">
            <span class="entry-card__num">{{ entry.n }}</span>
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.desc }}</p>
            <span class="entry-card__meta">{{ entry.meta }} <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>

    <section class="home-section spotlight-section">
      <div class="jc-container">
        <div class="spotlight">
          <div class="spotlight__main">
            <div class="spotlight__flag">
              <span class="spotlight__dot"></span> 第一主推品牌 · 商业合作
            </div>
            <div class="spotlight__brand">
              <BrandMark :brand="guangsu" :size="92" />
              <div>
                <p class="eyebrow">PRIMARY BRAND / GUANGSU</p>
                <h2>光速云</h2>
                <p>2020 年运营资料 · 资料称 IEPL / 部分 IPLC · 自研客户端 + Clash 订阅 · 七档套餐</p>
              </div>
            </div>
            <p class="spotlight__copy">
              它的价值不在“绝对最低价”，而在周期齐全与客户端路线不单一：25 元月付、99 元年付、147 元一次性流量，以及 680 元定制档，能覆盖从轻度到高要求业务的不同预算。
            </p>
            <div class="spotlight__actions">
              <a class="btn btn-cyan" :href="guangsu.links.affiliate!" target="_blank" rel="nofollow sponsored noopener">前往推广注册入口 ↗</a>
              <a class="btn" :href="`/brands/${guangsu.slug}/`">查看品牌档案</a>
              <a class="btn btn-ghost" :href="`/reviews/${guangsu.slug}/`">读深度评测</a>
            </div>
            <p class="affiliate-note">含推广链接，通过链接注册可能为本站带来佣金。优惠码 AMM 的折扣与适用范围待核实。</p>
          </div>
          <div class="spotlight__side">
            <div class="spotlight__metrics">
              <div><span>月付起步</span><strong>¥25<small>/168GB</small></strong></div>
              <div><span>年付折算</span><strong>¥8.25<small>/月</small></strong></div>
              <div><span>一次性</span><strong>¥147<small>/247GB</small></strong></div>
            </div>
            <div class="spotlight__plans">
              <div v-for="plan in guangsu.plans.slice(0, 7)" :key="plan.id" class="spotlight__plan">
                <span>{{ plan.name }}</span>
                <strong>{{ formatCny(plan.price) }}</strong>
                <small>{{ plan.trafficLabel }}</small>
              </div>
            </div>
            <div class="spotlight__compat">
              <span>Clash 订阅</span><StatusBadge :value="guangsu.compatibility['clash-verge-rev']" />
              <span>数据状态</span><StatusBadge :value="guangsu.dataStatus" kind="data" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section ranking-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">RANKING BOARD</p>
            <h2>换一个维度，答案可能完全不同</h2>
            <p>商业展示、价格、流量、兼容性与 AI 场景分别排序。缺少可比数据的品牌不进入对应客观榜。</p>
          </div>
          <a href="/pricing/">完整价格榜单 →</a>
        </div>
        <div class="rank-tabs" role="tablist" aria-label="排行榜维度">
          <button
            v-for="dimension in dimensions"
            :key="dimension.key"
            type="button"
            role="tab"
            :aria-selected="activeDimension === dimension.key"
            :class="{ active: activeDimension === dimension.key }"
            @click="activeDimension = dimension.key"
          >
            {{ dimension.label }}
          </button>
        </div>
        <p class="rank-note"><span class="mono">SORT RULE</span> {{ activeNote }}</p>
        <div class="rank-grid">
          <BrandCard v-for="(brand, index) in ranked" :key="brand.id" :brand="brand" :rank="index + 1" :show-summary="false" />
        </div>
      </div>
    </section>

    <section class="home-section matrix-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">COMPATIBILITY MATRIX</p>
            <h2>机场 × 客户端，不靠“应该能用”猜</h2>
            <p>通用第三方订阅支持，不等于每个客户端都已验证。未知不当作支持，冲突不当作可用。</p>
          </div>
          <a href="/clients/compatibility/">完整兼容性中心 →</a>
        </div>
        <div class="matrix-card">
          <div class="matrix-card__head">
            <span>品牌</span>
            <span>Clash Verge Rev</span><span>FlClash</span><span>Shadowrocket</span><span>v2rayN</span><span>自研客户端</span>
          </div>
          <div v-for="brand in topBrands" :key="brand.id" class="matrix-card__row">
            <a :href="`/brands/${brand.slug}/`"><BrandMark :brand="brand" :size="26" decorative />{{ brand.name }}</a>
            <StatusBadge :value="brand.compatibility['clash-verge-rev']" compact />
            <StatusBadge :value="brand.compatibility.flclash" compact />
            <StatusBadge :value="brand.compatibility.shadowrocket" compact />
            <StatusBadge :value="brand.compatibility.v2rayn" compact />
            <StatusBadge :value="brand.compatibility.self" compact />
          </div>
        </div>
        <p class="data-note">本表只呈现资料状态：资料支持、条件支持、待核实、不支持、冲突。没有“全绿”的机场，也没有“保证所有客户端可用”的承诺。</p>
      </div>
    </section>

    <section class="home-section pricing-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">PRICING DECISION CENTER</p>
            <h2>月付、年付、一次性，不能混着排</h2>
            <p>年付显示实际付款金额，一次性显示总流量与每 GB 成本。折算价只用于同品牌比较，不冒充结算金额。</p>
          </div>
          <a href="/pricing/">进入价格决策中心 →</a>
        </div>
        <div class="pricing-columns">
          <div v-for="group in pricingGroups" :key="group.key" class="pricing-column">
            <div class="pricing-column__head">
              <h3>{{ group.title }}</h3>
              <p>{{ group.desc }}</p>
            </div>
            <a v-for="plan in group.plans" :key="plan.id" class="price-row" :href="`/brands/${plan.brand.slug}/#plans`">
              <div>
                <strong>{{ plan.brand.name }}</strong>
                <span>{{ plan.name }} · {{ plan.trafficLabel }}</span>
              </div>
              <div class="price-row__price">
                <strong>{{ planPrice(plan) }}</strong>
                <small v-if="plan.billing === 'yearly'">{{ formatCny(monthlyEquivalent(plan) ?? plan.price) }}/月均</small>
                <small v-else-if="plan.billing === 'onetime'">{{ perGbCost(plan) ? `¥${perGbCost(plan)?.toFixed(3)}/GB` : '' }}</small>
              </div>
            </a>
            <a class="pricing-column__more" :href="`/pricing/${group.key === 'onetime' ? 'onetime' : group.key}/`">查看{{ group.title }}完整榜单 →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section clients-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">CLIENT KNOWLEDGE NAVIGATION</p>
            <h2>先选对客户端，再谈机场兼容</h2>
            <p>同一个订阅，在不同内核、不同系统上的表现可能完全不同。按系统进入，比下载站堆链接更有用。</p>
          </div>
          <a href="/clients/">客户端中心 →</a>
        </div>
        <div class="os-grid">
          <a v-for="platform in platformGroups" :key="platform.key" class="os-card" :href="`/clients/${platform.slug}/`">
            <div class="os-card__glyph">{{ platform.label.slice(0, 2) }}</div>
            <h3>{{ platform.label }}</h3>
            <p>{{ platform.label === 'OpenWrt' ? '路由器透明代理，先核对固件与架构' : `${clientsForPlatform(platform.key).length} 个常用客户端` }}</p>
            <span>进入专题 →</span>
          </a>
        </div>
        <div class="featured-clients">
          <a v-for="client in [clients[0], clients[2], clients[8], clients[12]]" :key="client.id" class="featured-client" :href="`/clients/${client.slug}/`">
            <span>{{ client.kernel }}</span>
            <strong>{{ client.name }}</strong>
            <small>{{ client.platforms.join(' / ') }}</small>
          </a>
        </div>
      </div>
    </section>

    <section class="home-section lab-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">NETWORK OBSERVATORY</p>
            <h2>先看数据状态，再看数字</h2>
            <p>深色实验室只展示有来源的记录。没有数据就留空，不用模拟值把页面“填满”。</p>
          </div>
          <a href="/lab/performance/">性能观测中心 →</a>
        </div>
        <div class="lab-preview">
          <div class="lab-preview__chart">
            <div class="lab-preview__head">
              <div>
                <span class="lab-kicker">PERFORMANCE MONITORING</span>
                <h3>光速云 · 2026-10-19</h3>
              </div>
              <div class="lab-preview__badges"><span class="lab-status lab-status--reported">REPORTED</span><span class="lab-status lab-status--unverified">UNVERIFIED</span></div>
            </div>
            <div class="lab-preview__meta">非晚高峰文字记录 · 无原始截图 · 非本站实测</div>
            <div v-for="record in bestPerfBrand.performance" :key="record.region" class="lab-preview__row">
              <span>{{ record.region }}</span>
              <span class="lab-preview__latency">{{ record.latencyMs }} ms</span>
              <div><i :style="{ width: `${((record.downloadMbps ?? 0) / maxPerf) * 100}%` }"></i></div>
              <strong>{{ record.downloadMbps }} <small>Mbps</small></strong>
            </div>
            <div class="lab-preview__foot"><span>来源 SRC-002</span><span>机场 CLASH · LAB</span></div>
          </div>
          <div class="lab-preview__side">
            <div class="lab-stat"><strong>{{ performanceBrands.length }}</strong><span>组品牌测速数据集</span></div>
            <div class="lab-stat"><strong>{{ formatNumber(performanceBrands.reduce((n, b) => n + b.performance.length, 0)) }}</strong><span>条地区记录</span></div>
            <div class="lab-note">
              <strong>为什么很多图表是空的？</strong>
              <p>因为原始资料没有提供可核实数值。我们宁可展示空状态，也不把品牌宣传值伪装成实测。</p>
            </div>
            <a class="btn" href="/lab/methodology/">阅读测试方法与证据标准 →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section content-section">
      <div class="jc-container">
        <div class="content-columns">
          <div>
            <div class="section-head">
              <div>
                <p class="eyebrow">LATEST REVIEWS</p>
                <h2>深度评测</h2>
              </div>
              <a href="/reviews/">全部评测 →</a>
            </div>
            <div class="review-list">
              <a v-for="review in reviews.slice(0, 4)" :key="review.slug" :href="`/reviews/${review.slug}/`" class="review-row">
                <div>
                  <span class="review-row__tag">{{ review.name }}</span>
                  <h3>{{ review.title }}</h3>
                  <p>{{ review.description }}</p>
                </div>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div>
            <div class="section-head">
              <div>
                <p class="eyebrow">KNOWLEDGE BASE</p>
                <h2>热门教程</h2>
              </div>
              <a href="/guides/">全部教程 →</a>
            </div>
            <div class="guide-list">
              <a v-for="(guide, index) in guideLinks" :key="guide.href" :href="guide.href">
                <span>{{ String(index + 1).padStart(2, '0') }}</span>
                <strong>{{ guide.title }}</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section tools-section">
      <div class="jc-container">
        <div class="section-head">
          <div>
            <p class="eyebrow">DECISION TOOLS & GEO ANSWERS</p>
            <h2>把“感觉”换成可核对的条件</h2>
            <p>工具读取统一套餐与兼容性数据，结果附带计算依据，不引导你跳过验证直接购买。</p>
          </div>
          <a href="/tools/">工具箱总览 →</a>
        </div>
        <div class="tools-grid">
          <a href="/tools/plan-finder/" class="tool-card"><span>PLAN</span><h3>套餐选择器</h3><p>输入预算、流量、周期与客户端，筛出符合条件且有真实记录的套餐。</p><strong>开始筛选 →</strong></a>
          <a href="/tools/client-matcher/" class="tool-card"><span>CLIENT</span><h3>客户端匹配器</h3><p>选系统、经验与订阅格式，输出匹配客户端与限制说明。</p><strong>开始匹配 →</strong></a>
          <a href="/tools/brand-compare/" class="tool-card"><span>COMPARE</span><h3>品牌比较工具</h3><p>并排比较价格、流量、线路、兼容性与风险状态。</p><strong>选择品牌 →</strong></a>
          <a href="/tools/traffic-calculator/" class="tool-card"><span>TRAFFIC</span><h3>流量计算器</h3><p>按视频、网页、办公与下载估算月流量，附计算假设。</p><strong>估算流量 →</strong></a>
        </div>
        <div class="geo-faq">
          <div class="geo-faq__intro">
            <p class="eyebrow">NATURAL LANGUAGE QUESTIONS</p>
            <h2>用户真正会问的问题</h2>
            <p>这些回答与对应页面正文一致，不做隐藏关键词，也不承诺被 AI 搜索引用。</p>
          </div>
          <div class="geo-faq__list">
            <details v-for="item in geoFaq" :key="item.q">
              <summary>{{ item.q }}</summary>
              <p>{{ item.a }}</p>
              <a :href="item.href">查看相关页面 →</a>
            </details>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section transparency-section">
      <div class="jc-container">
        <div class="transparency">
          <div>
            <p class="eyebrow">EDITORIAL TRANSPARENCY</p>
            <h2>我们如何处理“不知道”</h2>
            <p>价格来自文件记录，测速来自用户文字记录，兼容性来自资料表述。没有证据的字段保持“待核实”，没有独立测试就不写“实测”。商业主推关系公开披露，但不改变数值排序。</p>
          </div>
          <div class="transparency__links">
            <a href="/about/editorial/">编辑原则 →</a>
            <a href="/about/data-sources/">数据来源与状态 →</a>
            <a href="/about/affiliate/">商业推广披露 →</a>
            <a href="/lab/methodology/">测试方法 →</a>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

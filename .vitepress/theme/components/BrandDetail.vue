<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'
import { brandFaq, clashAnswer, planSummary } from '../../../data/derived'
import { dataStatusLabels, getBrand } from '../../../data/brands'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'
import PlanTable from './PlanTable.vue'
import CompatibilityMatrix from './CompatibilityMatrix.vue'
import PerformanceReport from './PerformanceReport.vue'
import AvailabilityMatrix from './AvailabilityMatrix.vue'
import NetworkPath from './NetworkPath.vue'
import InfrastructureSnapshot from './InfrastructureSnapshot.vue'
import BrandCard from './BrandCard.vue'

const props = defineProps<{ brand: Brand }>()
const faq = computed(() => brandFaq(props.brand))
const related = computed(() =>
  props.brand.related.map((slug) => getBrand(slug)).filter((brand): brand is Brand => Boolean(brand)),
)
const currentCount = computed(() => props.brand.plans.filter((plan) => plan.status === 'current').length)
const historicalCount = computed(() => props.brand.plans.filter((plan) => plan.status === 'historical').length)
const tierLabel = computed(() => {
  if (props.brand.tier === 'primary') return '本站第一主推'
  if (props.brand.tier === 'key') return '重点推荐'
  if (props.brand.tier === 'historical') return '历史扩展档案'
  return '品牌数据库'
})
const riskLabel = computed(() => ({ low: '较低', medium: '中等', high: '较高' })[props.brand.risk.level])
const dataStatusLabel = computed(() => dataStatusLabels[props.brand.dataStatus])
const hasAffiliate = computed(() => Boolean(props.brand.links.affiliate))
const affiliateHref = computed(() => props.brand.links.affiliate ?? undefined)
const candidates = computed(() => props.brand.links.candidates ?? [])
</script>

<template>
  <article class="brand-page" :style="{ '--brand-accent': brand.accent }">
    <nav class="brand-crumbs" aria-label="面包屑">
      <a href="/">首页</a><span>/</span><a href="/brands/">品牌数据库</a><span>/</span><span aria-current="page">{{ brand.name }}</span>
    </nav>

    <header class="brand-hero">
      <div class="brand-hero__main">
        <div class="brand-hero__identity">
          <BrandMark :brand="brand" :size="84" />
          <div>
            <div class="brand-hero__badges">
              <span class="brand-tier" :class="`brand-tier--${brand.tier}`">{{ tierLabel }}</span>
              <StatusBadge :value="brand.dataStatus" kind="data" />
              <span v-if="brand.operatingStatus === 'historical'" class="status status--muted">历史档案</span>
            </div>
            <h1>{{ brand.name }}</h1>
            <p class="brand-hero__en">{{ brand.englishName }} <span>{{ brand.englishNameNote }}</span></p>
          </div>
        </div>
        <p class="brand-hero__summary">{{ brand.summary }}</p>
        <div class="brand-hero__actions">
          <a v-if="hasAffiliate" class="btn btn-primary" :href="affiliateHref" target="_blank" rel="nofollow sponsored noopener">
            前往推广注册入口 <span aria-hidden="true">↗</span>
          </a>
          <a v-else-if="brand.links.affiliateStatus === 'candidate'" class="btn btn-ghost" href="#affiliate-status">推广入口待确认</a>
          <a v-else class="btn btn-ghost" href="#data-sources">查看数据来源</a>
          <a class="btn" href="#plans">查看套餐</a>
          <a class="btn" href="#compatibility">查 Clash 兼容性</a>
          <a v-if="brand.tier === 'primary' || brand.tier === 'key'" class="btn btn-ghost" :href="`/reviews/${brand.slug}/`">读深度评测</a>
        </div>
        <p v-if="hasAffiliate" class="affiliate-note">
          含推广链接，通过链接注册可能为本站带来佣金。推广关系不影响数据状态标注；链接有效性与当前价格均未核实。详见
          <a href="/about/affiliate/">商业推广披露</a>。
        </p>
      </div>
      <aside class="brand-hero__panel">
        <div class="brand-hero__panel-row">
          <span>Clash 订阅</span>
          <StatusBadge :value="brand.compatibility['clash-verge-rev']" />
        </div>
        <div class="brand-hero__panel-row">
          <span>风险等级</span>
          <strong class="risk-text" :class="`risk-text--${brand.risk.level}`">{{ riskLabel }}</strong>
        </div>
        <div class="brand-hero__panel-row">
          <span>运营状态</span>
          <strong>{{ brand.operatingStatus === 'historical' ? '历史档案 / 待核实' : '待核实' }}</strong>
        </div>
        <div class="brand-hero__panel-row">
          <span>套餐记录</span>
          <strong>{{ currentCount }} 档当前 / {{ historicalCount }} 档历史</strong>
        </div>
        <div class="brand-hero__panel-row">
          <span>测速记录</span>
          <strong>{{ brand.performance.length ? `${brand.performance.length} 地区` : '无可用数据' }}</strong>
        </div>
        <div class="brand-hero__panel-row">
          <span>最近核实</span>
          <strong>{{ brand.confirmedAt }}</strong>
        </div>
      </aside>
    </header>

    <div class="brand-facts">
      <div>
        <span>运营起点</span>
        <strong>{{ brand.founded ?? '未提供' }}</strong>
      </div>
      <div>
        <span>协议</span>
        <strong>{{ brand.protocols.join(' / ') }}</strong>
      </div>
      <div>
        <span>线路</span>
        <strong>{{ brand.lineTypes.join(' / ') }}</strong>
      </div>
      <div>
        <span>设备</span>
        <strong>{{ brand.devicePolicy.length > 22 ? '见资料详情' : brand.devicePolicy }}</strong>
      </div>
      <div>
        <span>支付</span>
        <strong>{{ brand.payments.join(' / ') }}</strong>
      </div>
      <div>
        <span>套餐价格</span>
        <strong>{{ planSummary(brand) }}</strong>
      </div>
    </div>

    <div class="brand-answer-grid">
      <section class="answer-card">
        <p class="eyebrow">ANSWER FIRST</p>
        <h2>{{ brand.name }}支持 Clash 吗？</h2>
        <p>{{ clashAnswer(brand) }}</p>
      </section>
      <section class="answer-card answer-card--data">
        <p class="eyebrow">DATA STATUS</p>
        <h2>本页数据是什么状态？</h2>
        <p>
          本页数据状态为 <strong>{{ dataStatusLabel }}</strong>，最后核实 {{ brand.confirmedAt }}。页面中的价格、测速、AI 与流媒体结论均来自上传资料，不等于本站独立实测。缺失字段保持“待核实”，不以推测补全。
        </p>
        <div class="answer-card__links">
          <a href="/about/data-sources/">数据来源说明</a>
          <a href="/lab/methodology/">测试方法</a>
        </div>
      </section>
    </div>

    <section id="plans" class="brand-section">
      <div class="section-head">
        <div>
          <p class="eyebrow">PLAN DATABASE</p>
          <h2>套餐与价格</h2>
          <p>{{ brand.entryNote }}</p>
        </div>
        <a href="/tools/plan-finder/">用选择器筛选 →</a>
      </div>
      <PlanTable :brand="brand" status="current" />
      <div v-if="historicalCount" class="brand-history">
        <h3>历史套餐（{{ historicalCount }} 条）</h3>
        <p>以下记录仅用于价格追踪，不作为当前在售套餐。历史价格不覆盖、不删除，也不进入当前排行。</p>
        <details>
          <summary>展开历史套餐记录</summary>
          <PlanTable :brand="brand" status="historical" />
        </details>
      </div>
      <div v-if="brand.coupon" class="coupon-box">
        <div>
          <span>优惠码记录</span>
          <code>{{ brand.coupon.code }}</code>
        </div>
        <p>{{ brand.coupon.note }}</p>
        <StatusBadge :value="brand.coupon.status" />
      </div>
    </section>

    <section class="brand-section brand-editorial">
      <p class="eyebrow">EDITORIAL</p>
      <h2>编辑部判断</h2>
      <p>{{ brand.editorial }}</p>
      <blockquote>{{ brand.verdict }}</blockquote>
    </section>

    <section class="brand-section">
      <div class="pros-cons">
        <div class="pros-cons__col pros-cons__col--pros">
          <h2>值得关注</h2>
          <ul>
            <li v-for="item in brand.pros" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="pros-cons__col pros-cons__col--cons">
          <h2>限制与缺口</h2>
          <ul>
            <li v-for="item in brand.cons" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
      <div class="audience-grid">
        <div>
          <h3>适合</h3>
          <ul>
            <li v-for="item in brand.bestFor" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div>
          <h3>不适合</h3>
          <ul>
            <li v-for="item in brand.notFor" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="compatibility" class="brand-section">
      <div class="section-head">
        <div>
          <p class="eyebrow">BRAND × CLIENT</p>
          <h2>客户端兼容性</h2>
          <p>{{ brand.subscription.note }}</p>
        </div>
        <a href="/clients/compatibility/">完整兼容性中心 →</a>
      </div>
      <CompatibilityMatrix :brands="[brand]" />
    </section>

    <section class="brand-section">
      <p class="eyebrow">NETWORK OBSERVATORY</p>
      <h2>测速与可用性资料</h2>
      <p v-if="brand.performance.length" class="section-intro">
        以下数据用于展示资料原貌，不代表本站独立实测，也不代表晚高峰或长期水平。图表只读取该品牌记录，不使用示例数值。
      </p>
      <p v-else class="section-intro">
        该品牌没有可核实的逐地区测速记录。下方报告保持空状态；AI 与流媒体矩阵也只反映资料描述，不生成模拟结果。
      </p>
      <PerformanceReport :brand="brand" />
      <AvailabilityMatrix :brand="brand" />
      <div class="lab-pair">
        <NetworkPath :brand="brand" />
        <InfrastructureSnapshot :brand="brand" />
      </div>
    </section>

    <section class="brand-section">
      <div class="risk-panel" :class="`risk-panel--${brand.risk.level}`">
        <div>
          <p class="eyebrow">RISK REGISTER</p>
          <h2>风险记录</h2>
          <p>{{ brand.risk.summary }}</p>
        </div>
        <ul>
          <li v-for="item in brand.risk.items" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="brand-section">
      <p class="eyebrow">FAQ</p>
      <h2>{{ brand.name }}常见问题</h2>
      <div class="faq-list">
        <details v-for="item in faq" :key="item.question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </section>

    <section class="brand-section">
      <div class="section-head">
        <div>
          <p class="eyebrow">RELATED BRANDS</p>
          <h2>可以一起比较的品牌</h2>
          <p>以下品牌按资料关联选择，不代表排名，也不代表它们比当前品牌更好。</p>
        </div>
        <a href="/brands/compare/">打开比较工具 →</a>
      </div>
      <div class="related-brands">
        <BrandCard v-for="relatedBrand in related" :key="relatedBrand.id" :brand="relatedBrand" :show-summary="false" compact />
      </div>
    </section>

    <section id="affiliate-status" class="brand-section brand-cta">
      <div>
        <p class="eyebrow">COMMERCIAL DISCLOSURE</p>
        <h2>推广入口与商业关系</h2>
        <template v-if="hasAffiliate">
          <p>{{ brand.name }}为{{ brand.tier === 'primary' ? '本站第一主推品牌' : '本站合作推广品牌' }}。以下链接保留原始 URL、参数、Hash 与大小写；点击前请自行确认域名、商户与结算页。</p>
          <div class="brand-cta__actions">
            <a class="btn btn-primary" :href="affiliateHref" target="_blank" rel="nofollow sponsored noopener">前往推广注册入口 ↗</a>
          </div>
          <p class="affiliate-note">含推广链接，通过链接注册可能为本站带来佣金。链接有效性未核实；优惠码与折扣以结算页为准。</p>
          <details class="raw-link">
            <summary>查看原始推广 URL</summary>
            <code>{{ brand.links.affiliate }}</code>
          </details>
        </template>
        <template v-else-if="brand.links.affiliateStatus === 'candidate'">
          <p>该品牌存在候选推广入口，但尚未确认。为避免把未确认链接当作正式入口，本页不提供可点击购买按钮。</p>
          <ul>
            <li v-for="link in candidates" :key="link"><code>{{ link }}</code></li>
          </ul>
          <p>如果你是该品牌方或能确认链接，请通过 <a href="/about/contact">联系页</a> 提供可核验信息。</p>
        </template>
        <template v-else>
          <p>当前资料没有可用的推广入口或官网链接。本页不猜测、不拼接 URL。</p>
        </template>
      </div>
      <div class="brand-cta__side">
        <h3>购买前检查清单</h3>
        <ul>
          <li>确认当前套餐价格与流量周期</li>
          <li>确认是否提供 Clash YAML / 订阅链接</li>
          <li>确认设备并发与退款条款</li>
          <li>优先月付，避免一次性长期预付</li>
          <li>不要把“永久流量”理解为永久运营</li>
        </ul>
      </div>
    </section>

    <section id="data-sources" class="brand-section brand-sources">
      <p class="eyebrow">SOURCES & TIMESTAMPS</p>
      <h2>数据来源</h2>
      <dl>
        <div><dt>记录来源</dt><dd>{{ brand.sources.join(' / ') }}</dd></div>
        <div><dt>发布时间</dt><dd>{{ brand.publishedAt }}</dd></div>
        <div><dt>最近更新</dt><dd>{{ brand.updatedAt }}</dd></div>
        <div><dt>核实日期</dt><dd>{{ brand.confirmedAt }}</dd></div>
        <div><dt>数据状态</dt><dd>{{ dataStatusLabel }}</dd></div>
      </dl>
      <p>
        本页价格、套餐条款与测速均来自上传文本资料。原始文件保存在
        <a href="/about/data-sources/">数据来源页</a>，未公开任何私有配置、订阅密钥或账号信息。
      </p>
    </section>
  </article>
</template>

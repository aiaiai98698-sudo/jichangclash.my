<script setup lang="ts">
import { computed } from 'vue'
import { brands, topBrands, hasClashSupport, perGbCost, monthlyEquivalent } from '../../../data/brands'
import type { Brand } from '../../../data/types'
import BrandCard from './BrandCard.vue'

const props = withDefaults(
  defineProps<{ mode: 'best' | 'clash' | 'value' | 'stable' | 'budget' | 'dedicated' | 'beginner'; limit?: number }>(),
  { limit: 9 },
)

function minMonthly(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'monthly')
    .map((plan) => plan.price)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

function bestValue(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'monthly')
    .map(perGbCost)
    .filter((value): value is number => value !== null)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

function monthlyTraffic(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing === 'monthly')
    .map((plan) => plan.trafficGB ?? 0)
  return values.length ? Math.max(...values) : 0
}

function dataWeight(brand: Brand): number {
  return (
    (brand.performance.length ? 2 : 0) +
    (brand.plans.length ? 1 : 0) +
    (brand.subscription.status === 'reported' ? 1 : 0) +
    (brand.founded ? 1 : 0)
  )
}

const result = computed<Brand[]>(() => {
  const pool = brands.filter((brand) => brand.operatingStatus !== 'historical')
  let list: Brand[]
  switch (props.mode) {
    case 'clash':
      list = pool.filter(hasClashSupport)
      break
    case 'value':
      list = pool.filter((b) => Number.isFinite(bestValue(b))).sort((a, b) => bestValue(a) - bestValue(b))
      break
    case 'stable':
      list = pool
        .filter((b) => b.lineTypes.some((type) => /IEPL|IPLC|专线|BGP/i.test(type)) && b.performance.length > 0)
        .sort((a, b) => dataWeight(b) - dataWeight(a))
      break
    case 'budget':
      list = pool.filter((b) => Number.isFinite(minMonthly(b))).sort((a, b) => minMonthly(a) - minMonthly(b))
      break
    case 'dedicated':
      list = pool
        .filter((b) => b.lineTypes.some((type) => /IEPL|IPLC/i.test(type)))
        .sort((a, b) => dataWeight(b) - dataWeight(a))
      break
    case 'beginner':
      list = pool.filter((b) =>
        /新手|专属客户端|登录即用|不想配置/.test([...b.bestFor, ...b.features].join(' ')),
      )
      break
    default:
      list = topBrands
  }
  return list.slice(0, props.limit)
})

const rule = computed(() => {
  const rules = {
    best: '默认顺序为商业展示顺序（光速云第一主推，其后为十个重点推荐），不是客观性能排名。',
    clash: '仅列资料明确或条件支持第三方订阅的品牌；按资料状态排序，不把未知状态算作兼容。',
    value: '按当前月付套餐的最低折合每 GB 成本升序；没有月付套餐的品牌不进入。',
    stable: '不计算“稳定分”。仅筛出有 IEPL/IPLC/专线资料且有测速记录的品牌，再按资料完整度排序；这不能证明晚高峰稳定。',
    budget: '按当前月付最低记录价格升序；年付折算价不参与月付排序。',
    dedicated: '仅筛出资料写明 IEPL/IPLC 的品牌，按资料完整度排序；线路供应商归属仍待核实。',
    beginner: '按资料中“新手 / 专属客户端 / 登录即用”的适用描述筛选，不代表真实上手难度已经验证。',
  }
  return rules[props.mode]
})
</script>

<template>
  <div class="recommend-board">
    <p class="recommend-rule"><span>SORT RULE</span> {{ rule }}</p>
    <div class="recommend-grid">
      <BrandCard v-for="(brand, index) in result" :key="brand.id" :brand="brand" :rank="index + 1" />
    </div>
    <p class="data-note">
      排名用于整理资料，不是购买承诺。缺少可比数据的品牌不进入对应客观榜；品牌价格与在售状态均需在服务商页面复核。
    </p>
  </div>
</template>

<style scoped>
.recommend-board {
  margin-top: 18px;
}

.recommend-rule {
  margin: 0 0 12px;
  padding: 10px 13px;
  border: 1px solid var(--jc-line);
  border-left: 3px solid var(--jc-blue);
  border-radius: 7px;
  background: var(--jc-surface);
  color: var(--jc-muted);
  font-size: 10.5px;
  line-height: 1.6;
}

.recommend-rule span {
  margin-right: 6px;
  color: var(--jc-blue);
  font: 600 8px var(--jc-mono);
  letter-spacing: 0.08em;
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 1000px) {
  .recommend-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .recommend-grid {
    grid-template-columns: 1fr;
  }
}
</style>

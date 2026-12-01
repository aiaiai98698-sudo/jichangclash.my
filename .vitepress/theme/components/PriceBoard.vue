<script setup lang="ts">
import { computed, ref } from 'vue'
import { currentPlans, formatCny, monthlyEquivalent, perGbCost } from '../../../data/brands'
import type { Plan } from '../../../data/types'
import StatusBadge from './StatusBadge.vue'

type Mode = 'monthly' | 'yearly' | 'onetime' | 'unlimited' | 'large'

const props = withDefaults(
  defineProps<{
    mode: Mode
    limit?: number
    interactive?: boolean
    sort?: 'value' | 'price' | 'traffic'
  }>(),
  { limit: 100, interactive: true, sort: 'value' },
)

const activeSort = ref(props.sort)

const filtered = computed(() => {
  let rows = currentPlans
  if (props.mode === 'monthly') rows = rows.filter((plan) => plan.billing === 'monthly')
  if (props.mode === 'yearly') rows = rows.filter((plan) => plan.billing === 'yearly')
  if (props.mode === 'onetime') rows = rows.filter((plan) => plan.billing === 'onetime')
  if (props.mode === 'unlimited') {
    rows = rows.filter(
      (plan) =>
        plan.billing === 'onetime' &&
        /不限|永久/.test(plan.name + plan.notes),
    )
  }
  if (props.mode === 'large') {
    rows = rows.filter(
      (plan) =>
        plan.billing === 'monthly' &&
        (plan.trafficGB ?? 0) >= 500,
    )
  }
  const sorted = [...rows].sort((a, b) => {
    if (props.mode === 'large') return (b.trafficGB ?? 0) - (a.trafficGB ?? 0)
    if (activeSort.value === 'price') {
      const aMonthly = monthlyEquivalent(a) ?? a.price
      const bMonthly = monthlyEquivalent(b) ?? b.price
      return aMonthly - bMonthly
    }
    if (activeSort.value === 'traffic') return (b.trafficGB ?? 0) - (a.trafficGB ?? 0)
    return (perGbCost(a) ?? 99) - (perGbCost(b) ?? 99)
  })
  return sorted.slice(0, props.limit)
})

function actual(plan: (typeof currentPlans)[number]): string {
  return formatCny(plan.price)
}

function monthly(plan: (typeof currentPlans)[number]): string {
  const value = monthlyEquivalent(plan)
  return value === null ? '—' : formatCny(value)
}

function perGb(plan: (typeof currentPlans)[number]): string {
  const value = perGbCost(plan)
  return value === null ? '—' : `¥${value.toFixed(3)}`
}

const resetLabel = computed(() => {
  const labels = {
    monthly: '月付',
    yearly: '年付',
    onetime: '一次性',
    unlimited: '不限时',
    large: '大流量',
  }
  return labels[props.mode]
})

function periodLabel(plan: Plan): string {
  if (plan.billing === 'onetime') return '总流量'
  if (plan.trafficPeriod === 'total') return '全年总量'
  return '每月'
}

function billingLabel(plan: Plan): string {
  if (plan.billing === 'monthly') return '月付'
  if (plan.billing === 'yearly') return '年付'
  if (plan.billing === 'onetime') return '一次性'
  return '其他周期'
}

function planMeta(plan: Plan): string {
  const billing = billingLabel(plan)
  return plan.name.includes(billing) ? plan.name : `${plan.name} · ${billing}`
}
</script>

<template>
  <div class="price-board">
    <div v-if="interactive" class="price-board__toolbar">
      <span>{{ resetLabel }}榜 · {{ filtered.length }} 条</span>
      <div>
        <label>
          排序
          <select v-model="activeSort" :disabled="mode === 'large'">
            <option value="value">折合每 GB 成本</option>
            <option value="price">实际价格 / 月均</option>
            <option value="traffic">流量从高到低</option>
          </select>
        </label>
      </div>
    </div>

    <p class="price-board__mobile-hint">表格可左右滑动查看完整列 →</p>
    <div v-if="filtered.length" class="price-board__scroll">
      <table class="price-board__table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">品牌 / 套餐</th>
            <th scope="col">价格（实际 / 月均）</th>
            <th scope="col">流量 / 周期</th>
            <th scope="col">每 GB</th>
            <th scope="col">Clash</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(plan, index) in filtered" :key="plan.id">
            <td class="rank">{{ String(index + 1).padStart(2, '0') }}</td>
            <td>
              <a :href="`/brands/${plan.brand.slug}/#plans`">{{ plan.brand.name }}</a>
              <span>{{ planMeta(plan) }}</span>
            </td>
            <td class="num price-cell">
              <strong>{{ actual(plan) }}</strong>
              <small v-if="plan.billing === 'monthly'">按月支付</small>
              <small v-else-if="monthly(plan) !== '—'">月均 {{ monthly(plan) }}</small>
              <small v-else>不折算</small>
            </td>
            <td class="traffic-cell">
              <strong>{{ plan.trafficLabel }}</strong>
              <span class="period" :class="{ 'period--total': periodLabel(plan) !== '每月' }">{{ periodLabel(plan) }}</span>
            </td>
            <td class="num">{{ perGb(plan) }}</td>
            <td><StatusBadge :value="plan.brand.compatibility['clash-verge-rev']" compact /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="empty-state">
      <strong>没有符合条件的记录</strong>
      <p>当前资料中没有该榜单可比的套餐。缺少完整套餐表的品牌不会用折算价补入。</p>
    </div>

    <p class="data-note">
      实际记录价来自上传资料，未核对结算页。折合月均 = 实际价格 ÷ 计费月数；一次性套餐不折算月均。每 GB 成本对月付按“月价 ÷ 月流量”，年付按“月均 ÷ 月流量”，一次性按“总价 ÷ 总流量”。不同周期的每 GB 成本只用于同周期内比较。
    </p>
  </div>
</template>

<style scoped>
.price-board {
  margin-top: 14px;
}

.price-board__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
  color: var(--jc-muted);
  font-size: 9.5px;
}

.price-board__toolbar label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.price-board__toolbar select {
  height: 30px;
  padding: 0 7px;
  border: 1px solid var(--jc-line);
  border-radius: 6px;
  background: var(--jc-surface);
  color: var(--jc-ink);
  font-size: 9.5px;
}

.price-board__mobile-hint {
  display: none;
  margin: 0 0 6px;
  color: var(--jc-muted);
  font-size: 9px;
  text-align: right;
}

.price-board__scroll {
  overflow-x: auto;
  border: 1px solid var(--jc-line);
  border-radius: 11px;
  background: var(--jc-surface);
}

.price-board__table {
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
  font-size: 10.5px;
}

.price-board__table th {
  padding: 9px 10px;
  border-bottom: 1px solid var(--jc-line);
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}

.price-board__table td {
  padding: 9px 10px;
  border-bottom: 1px solid var(--jc-line);
  color: var(--jc-ink-soft);
  vertical-align: middle;
}

.price-board__table tr:last-child td {
  border-bottom: 0;
}

.price-board__table .rank {
  color: var(--jc-muted);
  font: 600 8.5px var(--jc-mono);
}

.price-board__table td a {
  display: block;
  color: var(--jc-ink);
  font-size: 11px;
  font-weight: 650;
  text-decoration: none;
}

.price-board__table td a:hover {
  color: var(--jc-blue);
}

.price-board__table td span:not(.status):not(.period) {
  display: block;
  color: var(--jc-muted);
  font-size: 8.5px;
}

.price-board__table .num {
  font-family: var(--jc-mono);
  font-size: 10px;
  white-space: nowrap;
}

.price-cell strong {
  display: block;
  color: var(--jc-ink);
  font: 600 11.5px var(--jc-mono);
}

.price-cell small {
  display: block;
  margin-top: 2px;
  color: var(--jc-muted);
  font-size: 8px;
  font-weight: 400;
}

.traffic-cell strong {
  display: block;
  color: var(--jc-ink-soft);
  font-size: 10.5px;
  font-weight: 550;
  white-space: nowrap;
}

.traffic-cell .period {
  margin-top: 3px;
}

.period {
  display: inline-block;
  padding: 1px 4px;
  border-radius: 3px;
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font-size: 8px;
}

.period--total {
  background: var(--jc-amber-soft);
  color: #a16207;
}

@media (max-width: 640px) {
  .price-board__mobile-hint {
    display: block;
  }
}
</style>

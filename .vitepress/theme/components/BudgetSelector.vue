<script setup lang="ts">
import { computed, ref } from 'vue'
import { currentPlans, formatCny, hasClashSupport, monthlyEquivalent, perGbCost } from '../../../data/brands'
import StatusBadge from './StatusBadge.vue'

const budget = ref(30)
const priority = ref<'traffic' | 'value' | 'lowest' | 'yearly'>('traffic')
const needClash = ref(true)

const results = computed(() => {
  const rows = currentPlans
    .filter((plan) => plan.billing !== 'onetime')
    .filter((plan) => (monthlyEquivalent(plan) ?? plan.price) <= budget.value)
    .filter((plan) => (needClash.value ? hasClashSupport(plan.brand) : true))
    .sort((a, b) => {
      if (priority.value === 'traffic') return (b.trafficGB ?? 0) - (a.trafficGB ?? 0)
      if (priority.value === 'value') return (perGbCost(a) ?? 99) - (perGbCost(b) ?? 99)
      if (priority.value === 'yearly') {
        if (a.billing === 'yearly' && b.billing !== 'yearly') return -1
        if (b.billing === 'yearly' && a.billing !== 'yearly') return 1
        return (monthlyEquivalent(a) ?? 0) - (monthlyEquivalent(b) ?? 0)
      }
      return a.price - b.price
    })
  return rows.slice(0, 6)
})

function label(plan: (typeof currentPlans)[number]): string {
  if (plan.billing === 'monthly') return `${formatCny(plan.price)}/月`
  if (plan.billing === 'yearly') return `${formatCny(plan.price)}/年`
  return formatCny(plan.price)
}
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>预算选择器</h2>
      <p>按“折合月均支出”筛选，不把年付总价直接和月付价格比较。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field">
          <span>每月可接受支出：¥{{ budget }}</span>
          <input v-model.number="budget" type="range" min="5" max="200" step="5" />
        </label>
        <label class="field">
          <span>优先目标</span>
          <select v-model="priority">
            <option value="traffic">同预算下流量最大</option>
            <option value="value">折合每 GB 最低</option>
            <option value="lowest">绝对价格最低</option>
            <option value="yearly">优先年付</option>
          </select>
        </label>
        <label class="field">
          <span>客户端要求</span>
          <select v-model="needClash">
            <option :value="true">只要 Clash 资料支持</option>
            <option :value="false">不限客户端</option>
          </select>
        </label>
      </div>

      <div class="tool-results">
        <div class="tool-results__head">
          <strong>{{ results.length }} 个在预算内的选择</strong>
          <span>按折合月均 ≤ ¥{{ budget }} 筛选</span>
        </div>
        <div v-if="results.length" class="result-list">
          <div v-for="plan in results" :key="plan.id" class="result-row">
            <a class="result-row__brand" :href="`/brands/${plan.brand.slug}/#plans`">{{ plan.brand.name }}</a>
            <span class="result-row__meta">{{ plan.name }}</span>
            <span class="result-row__meta">{{ plan.trafficLabel }}</span>
            <span class="result-row__price">{{ label(plan) }}<br /><small>{{ formatCny(monthlyEquivalent(plan) ?? plan.price) }}/月均</small></span>
            <div class="result-row__badge"><StatusBadge :value="plan.brand.compatibility['clash-verge-rev']" compact /></div>
          </div>
        </div>
        <div v-else class="tool-empty">这个预算下没有符合条件的套餐。提高预算、关闭 Clash 筛选，或改看一次性流量包。</div>
      </div>

      <p class="tool-note">
        折合月均 = 实际付款金额 ÷ 计费月数。年付仍需一次付清，不能按月退出。预算筛选不代表套餐条款可接受，购买前仍需核对流量周期、设备限制与退款规则。
      </p>
    </div>
  </div>
</template>

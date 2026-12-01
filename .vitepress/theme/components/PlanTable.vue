<script setup lang="ts">
import { computed } from 'vue'
import type { Brand, Plan } from '../../../data/types'
import { billingLabels, formatCny, monthlyEquivalent, perGbCost } from '../../../data/brands'

const props = withDefaults(
  defineProps<{
    brand: Brand
    status?: 'current' | 'historical'
    showNotes?: boolean
    maxRows?: number
  }>(),
  { status: 'current', showNotes: true, maxRows: undefined },
)

const order: Plan['billing'][] = ['monthly', 'quarterly', 'semiannual', 'yearly', 'biennial', 'triennial', 'onetime']

const rows = computed(() => {
  const list = props.brand.plans.filter((plan) => plan.status === props.status)
  const sorted = [...list].sort((a, b) => {
    const byBilling = order.indexOf(a.billing) - order.indexOf(b.billing)
    return byBilling !== 0 ? byBilling : a.price - b.price
  })
  return props.maxRows ? sorted.slice(0, props.maxRows) : sorted
})

function monthly(plan: Plan): string {
  const value = monthlyEquivalent(plan)
  if (value === null) return '—'
  return `${formatCny(value)}/月`
}

function perGb(plan: Plan): string {
  const value = perGbCost(plan)
  if (value === null) return '—'
  return `¥${value.toFixed(3)}`
}

function trafficPeriod(plan: Plan): string {
  return plan.trafficPeriod === 'total' ? '一次性总量' : '每月'
}
</script>

<template>
  <div v-if="rows.length" class="plan-table-wrap">
    <div class="plan-table-scroll">
      <table class="plan-table">
        <thead>
          <tr>
            <th scope="col">套餐</th>
            <th scope="col">计费</th>
            <th scope="col">实际记录价</th>
            <th scope="col">折合月均</th>
            <th scope="col">流量</th>
            <th scope="col">流量周期</th>
            <th scope="col">每 GB 成本</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="plan in rows" :key="plan.id">
            <td>
              <strong>{{ plan.name }}</strong>
              <span v-if="plan.discount" class="plan-table__discount">{{ plan.discount }}</span>
              <span v-if="showNotes && plan.notes" class="plan-table__note">{{ plan.notes }}</span>
            </td>
            <td>{{ billingLabels[plan.billing] }}</td>
            <td class="num">{{ formatCny(plan.price) }}</td>
            <td class="num">{{ monthly(plan) }}</td>
            <td>{{ plan.trafficLabel }}</td>
            <td>{{ trafficPeriod(plan) }}</td>
            <td class="num">{{ perGb(plan) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="data-note">
      价格为上传资料记录，当前在售状态、实际结算价与折扣适用条件均需在服务商页面核实。折合月均仅用于同品牌横向比较；一次性套餐不折算月均。TB 按 1000GB 记录，1.0TB 按 1000GB、1.6TB 按 1600GB 记录，原文另有标注的除外。
    </p>
  </div>
  <div v-else class="empty-state">
    <strong>没有可展示的套餐记录</strong>
    <p>{{ brand.entryNote }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { currentPlans, formatCny, hasClashSupport, monthlyEquivalent, perGbCost } from '../../../data/brands'
import StatusBadge from './StatusBadge.vue'

const budget = ref(50)
const traffic = ref(150)
const billing = ref<'any' | 'monthly' | 'yearly' | 'onetime'>('monthly')
const needClash = ref(true)
const scene = ref('office')

const sceneOptions = [
  { value: 'office', label: '办公 / 邮件 / 网页' },
  { value: 'video', label: '视频 / 流媒体' },
  { value: 'ai', label: 'AI 工具' },
  { value: 'download', label: '下载 / 大流量' },
  { value: 'backup', label: '低频备用' },
]

const results = computed(() => {
  const rows = currentPlans
    .filter((plan) => (billing.value === 'any' ? true : plan.billing === billing.value))
    .filter((plan) => plan.price <= budget.value)
    .filter((plan) => (needClash.value ? hasClashSupport(plan.brand) : true))
    .filter((plan) => {
      const monthlyTraffic =
        plan.trafficPeriod === 'monthly'
          ? plan.trafficGB ?? 0
          : (plan.trafficGB ?? 0) / 12
      return monthlyTraffic >= traffic.value
    })
    .sort((a, b) => (perGbCost(a) ?? 99) - (perGbCost(b) ?? 99))
  return rows.slice(0, 12)
})

const count = computed(() => currentPlans.length)

function priceLabel(plan: (typeof currentPlans)[number]): string {
  if (plan.billing === 'monthly') return `${formatCny(plan.price)}/月`
  if (plan.billing === 'yearly') return `${formatCny(plan.price)}/年`
  if (plan.billing === 'onetime') return `${formatCny(plan.price)} 一次性`
  return formatCny(plan.price)
}
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>套餐选择器</h2>
      <p>从 {{ count }} 条当前套餐记录中筛选。预算按所选周期的实际付款金额计算，年付不按折合月价过滤。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field">
          <span>预算上限（元，按所选周期）</span>
          <input v-model.number="budget" type="number" min="1" max="1000" step="1" />
        </label>
        <label class="field">
          <span>每月流量需求（GB）</span>
          <input v-model.number="traffic" type="number" min="1" max="5000" step="10" />
        </label>
        <label class="field">
          <span>计费周期</span>
          <select v-model="billing">
            <option value="monthly">月付</option>
            <option value="yearly">年付</option>
            <option value="onetime">一次性</option>
            <option value="any">全部周期</option>
          </select>
        </label>
        <label class="field">
          <span>必须支持 Clash 订阅</span>
          <select v-model="needClash">
            <option :value="true">是，只显示资料支持/条件支持</option>
            <option :value="false">不限客户端</option>
          </select>
        </label>
        <label class="field">
          <span>使用场景（用于提示，不改变数值）</span>
          <select v-model="scene">
            <option v-for="item in sceneOptions" :key="item.value" :value="item.value">{{ item.label }}</option>
          </select>
        </label>
      </div>

      <div class="tool-results">
        <div class="tool-results__head">
          <strong>{{ results.length }} 个符合条件的选择</strong>
          <span>按折合每 GB 成本升序 · 最多显示 12 条</span>
        </div>
        <div v-if="results.length" class="result-list">
          <div v-for="plan in results" :key="plan.id" class="result-row">
            <a class="result-row__brand" :href="`/brands/${plan.brand.slug}/#plans`">{{ plan.brand.name }}</a>
            <span class="result-row__meta">{{ plan.name }} · {{ plan.trafficLabel }}</span>
            <span class="result-row__meta">{{ plan.trafficPeriod === 'total' ? '全年/总量' : '每月' }}</span>
            <span class="result-row__price">{{ priceLabel(plan) }}</span>
            <div class="result-row__badge"><StatusBadge :value="plan.brand.compatibility['clash-verge-rev']" compact /></div>
          </div>
        </div>
        <div v-else class="tool-empty">
          没有符合条件的套餐。可以放宽预算、降低流量要求，或关闭“必须支持 Clash”筛选。缺少完整套餐表的品牌不会在这里凭空出现。
        </div>
      </div>

      <p class="tool-note">
        计算依据：一次性/年付套餐若为“每月流量”，按记录流量比较；若为“全年总流量”，按总量 ÷ 12 估算每月可用量。该换算只用于筛选，不代表套餐按月重置。价格均为文件记录，结算前需核对服务商页面。
      </p>
    </div>
  </div>
</template>

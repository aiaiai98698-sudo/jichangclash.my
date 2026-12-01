<script setup lang="ts">
import { computed, ref } from 'vue'

const totalGb = ref(247)
const price = ref(147)
const monthlyUse = ref(50)

const months = computed(() => {
  if (monthlyUse.value <= 0) return 0
  return totalGb.value / monthlyUse.value
})

const monthlyCost = computed(() => {
  if (!months.value) return 0
  return price.value / months.value
})

const perGb = computed(() => {
  if (totalGb.value <= 0) return 0
  return price.value / totalGb.value
})

const format = (value: number, digits = 2) => value.toFixed(digits).replace(/\.00$/, '')
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>不限时套餐成本工具</h2>
      <p>把一次性流量包的金额、总流量与预计月用量换算成使用时间与平均成本。结果不代表品牌服务持续运营的时间。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field"><span>一次性付款金额（元）</span><input v-model.number="price" type="number" min="1" max="10000" step="1" /></label>
        <label class="field"><span>套餐总流量（GB）</span><input v-model.number="totalGb" type="number" min="1" max="100000" step="10" /></label>
        <label class="field"><span>预计每月使用（GB）</span><input v-model.number="monthlyUse" type="number" min="1" max="5000" step="5" /></label>
      </div>

      <div class="metric-cards">
        <div class="metric-card"><span>预计可用时间</span><strong>{{ format(months, 1) }}<small> 个月</small></strong></div>
        <div class="metric-card"><span>折合每月成本</span><strong>¥{{ format(monthlyCost) }}<small>/月</small></strong></div>
        <div class="metric-card"><span>每 GB 成本</span><strong>¥{{ perGb.toFixed(3) }}<small>/GB</small></strong></div>
        <div class="metric-card"><span>流量有效期</span><strong style="font-size: 14px">资料未确认</strong></div>
      </div>

      <div class="callout callout--warn">
        <h3>“永久”指什么</h3>
        <p>本工具只计算流量消耗速度，不计算服务存续。品牌资料中的“永久/不限时”通常指流量不过期，不代表服务商永久运营、节点永久可用或价格永久不变。</p>
      </div>

      <p class="tool-note">
        计算假设：流量按固定速度平均消耗，不包含倍率、结转、节点限制与有效期条款。若机场按 2× 倍率计费，实际可用流量减半，使用时间也应相应缩短。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const annualPrice = ref(99)
const monthlyPrice = ref(25)
const monthlyTraffic = ref(69)
const trafficPeriod = ref<'monthly' | 'total'>('monthly')

const totalTraffic = computed(() =>
  trafficPeriod.value === 'monthly' ? monthlyTraffic.value * 12 : monthlyTraffic.value,
)
const effectiveMonthly = computed(() => annualPrice.value / 12)
const annualPerGb = computed(() => (totalTraffic.value > 0 ? annualPrice.value / totalTraffic.value : 0))
const monthlyYearCost = computed(() => monthlyPrice.value * 12)
const saving = computed(() => monthlyYearCost.value - annualPrice.value)
const savingRate = computed(() => (monthlyYearCost.value > 0 ? (saving.value / monthlyYearCost.value) * 100 : 0))
const breakEven = computed(() => (monthlyPrice.value > 0 ? annualPrice.value / monthlyPrice.value : 0))

const format = (value: number, digits = 2) => value.toFixed(digits).replace(/\.00$/, '')
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>年付成本计算器</h2>
      <p>比较“年付一次付清”和“按月付一年”的实际金额，并区分每月流量与全年总流量。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field"><span>年付实际金额（元）</span><input v-model.number="annualPrice" type="number" min="1" max="100000" step="1" /></label>
        <label class="field"><span>月付价格（元）</span><input v-model.number="monthlyPrice" type="number" min="1" max="10000" step="1" /></label>
        <label class="field"><span>流量数值（GB）</span><input v-model.number="monthlyTraffic" type="number" min="1" max="100000" step="10" /></label>
        <label class="field">
          <span>流量口径</span>
          <select v-model="trafficPeriod">
            <option value="monthly">每月流量</option>
            <option value="total">全年总流量</option>
          </select>
        </label>
      </div>

      <div class="metric-cards">
        <div class="metric-card"><span>折合每月</span><strong>¥{{ format(effectiveMonthly) }}</strong></div>
        <div class="metric-card"><span>全年总流量</span><strong>{{ totalTraffic }}<small> GB</small></strong></div>
        <div class="metric-card"><span>每 GB 成本</span><strong>¥{{ annualPerGb.toFixed(3) }}</strong></div>
        <div class="metric-card"><span>相对月付节省</span><strong>¥{{ format(saving) }}<small>（{{ format(savingRate, 1) }}%）</small></strong></div>
      </div>

      <div class="callout">
        <h3>{{ saving > 0 ? '年付确实更便宜，但要看风险' : '这个例子里年付并不省钱' }}</h3>
        <p>
          按当前输入，年付需要一次支付 ¥{{ annualPrice }}，相当于 {{ format(breakEven, 1) }} 个月的月付费用。
          {{ saving > 0 ? '节省的前提是服务持续可用满一年；如果中途停运、降速或你想换机场，未使用部分通常难以退回。' : '请核对是否输入了正确的年付金额与月付价格；也可能该年付档的流量规格与月付不同。' }}
        </p>
      </div>

      <p class="tool-note">
        计算不包含优惠码、折扣叠加、手续费与退款。年付流量若为“全年总流量”，不能按每月数值使用；本工具已按口径折算全年总量。实际付款金额以结算页为准。
      </p>
    </div>
  </div>
</template>

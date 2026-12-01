<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'
import { compatibilityStatusMeta } from '../../../data/brands'

const props = defineProps<{ brand: Brand }>()

const facts = computed(() => [
  { label: '运营起点', value: props.brand.founded ? `${props.brand.founded}` : '未提供' },
  { label: '协议资料', value: props.brand.protocols.join(' / ') },
  { label: '线路资料', value: props.brand.lineTypes.join(' / ') },
  { label: '记录地区', value: props.brand.regions.length ? `${props.brand.regions.length} 个` : '未提供' },
  { label: '当前套餐记录', value: `${props.brand.plans.filter((p) => p.status === 'current').length} 档` },
  { label: 'Clash 路线', value: compatibilityStatusMeta[props.brand.compatibility['clash-verge-rev']].label },
])
</script>

<template>
  <section class="lab-panel lab-panel--snapshot" :style="{ '--lab-accent': brand.accent }">
    <header class="lab-panel__head">
      <div>
        <p class="lab-kicker">INFRASTRUCTURE SERVICE SNAPSHOT</p>
        <h2>{{ brand.name }} · 资料概览</h2>
      </div>
      <div class="lab-panel__status">
        <span class="lab-status lab-status--vendor">VENDOR RECORD</span>
      </div>
    </header>

    <div class="snapshot-grid">
      <div v-for="fact in facts" :key="fact.label" class="snapshot-item">
        <span>{{ fact.label }}</span>
        <strong>{{ fact.value }}</strong>
      </div>
    </div>

    <div class="snapshot-detail">
      <div>
        <span>设备政策</span>
        <p>{{ brand.devicePolicy }}</p>
      </div>
      <div>
        <span>订阅政策</span>
        <p>{{ brand.subscription.note }}</p>
      </div>
    </div>

    <footer class="lab-panel__foot">
      <span>来源：{{ brand.sources.join(' / ') }} · 核实日期 {{ brand.confirmedAt }}</span>
      <span>所有字段均来自资料记录，未以推测补全。</span>
    </footer>
  </section>
</template>

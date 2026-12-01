<script setup lang="ts">
import { computed, ref } from 'vue'
import { brands } from '../../../data/brands'
import AvailabilityMatrix from './AvailabilityMatrix.vue'

const selected = ref('guangsu')
const brand = computed(() => brands.find((item) => item.slug === selected.value) ?? brands[0])

function count(statuses: string[]): number {
  return brand.value.availability.ai.filter((item) => statuses.includes(item.status)).length +
    brand.value.availability.streaming.filter((item) => statuses.includes(item.status)).length
}
</script>

<template>
  <div class="availability-dashboard">
    <div class="availability-select">
      <label>选择品牌
        <select v-model="selected">
          <option v-for="item in brands" :key="item.id" :value="item.slug">{{ item.name }}</option>
        </select>
      </label>
      <div class="availability-counts">
        <span>资料支持 <strong>{{ count(['reported']) }}</strong></span>
        <span>条件支持 <strong>{{ count(['conditional']) }}</strong></span>
        <span>未知 <strong>{{ count(['unknown', 'unverified']) }}</strong></span>
      </div>
    </div>

    <AvailabilityMatrix :brand="brand" />

    <p class="data-note">
      AI 与流媒体状态来自品牌资料，不是本站独立测试。条件支持表示“视节点/地区而定”，未知表示资料不足。平台规则会变化，任何“永久解锁”承诺都不可靠。
    </p>
  </div>
</template>

<style scoped>
.availability-select {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
  background: var(--jc-surface);
}

.availability-select label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--jc-muted);
  font-size: 10px;
}

.availability-select select {
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--jc-line);
  border-radius: 6px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font-size: 10px;
}

.availability-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--jc-muted);
  font-size: 9px;
}

.availability-counts strong {
  color: var(--jc-ink);
  font-family: var(--jc-mono);
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { performanceBrands } from '../../../data/brands'
import PerformanceReport from './PerformanceReport.vue'

const selected = ref('guangsu')
const brand = computed(() => performanceBrands.find((item) => item.slug === selected.value) ?? performanceBrands[0])

function avgLatency(slug: string): number | null {
  const item = performanceBrands.find((b) => b.slug === slug)
  if (!item) return null
  const values = item.performance.map((r) => r.latencyMs).filter((v): v is number => typeof v === 'number')
  return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : null
}

function maxDownload(slug: string): number | null {
  const item = performanceBrands.find((b) => b.slug === slug)
  if (!item) return null
  const values = item.performance.map((r) => r.downloadMbps).filter((v): v is number => typeof v === 'number')
  return values.length ? Math.max(...values) : null
}
</script>

<template>
  <div class="perf-dashboard">
    <div class="perf-select">
      <label>
        选择品牌
        <select v-model="selected">
          <option v-for="item in performanceBrands" :key="item.id" :value="item.slug">{{ item.name }}</option>
        </select>
      </label>
      <span>{{ brand.performance.length }} 个地区 · {{ brand.performance[0]?.date }}</span>
    </div>

    <PerformanceReport :brand="brand" />

    <div class="perf-dataset">
      <h3>数据集索引</h3>
      <div class="perf-dataset__scroll">
        <table>
          <thead><tr><th>品牌</th><th>记录日期</th><th>地区数</th><th>平均延迟</th><th>最高下载</th><th>状态</th></tr></thead>
          <tbody>
            <tr v-for="item in performanceBrands" :key="item.id">
              <td><button type="button" @click="selected = item.slug">{{ item.name }}</button></td>
              <td>{{ item.performance[0]?.date ?? '—' }}</td>
              <td>{{ item.performance.length }}</td>
              <td>{{ avgLatency(item.slug) ?? '—' }} ms</td>
              <td>{{ maxDownload(item.slug) ?? '—' }} Mbps</td>
              <td>Reported</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.perf-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
  background: var(--jc-surface);
}

.perf-select label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--jc-muted);
  font-size: 10px;
}

.perf-select select {
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--jc-line);
  border-radius: 6px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font-size: 10px;
}

.perf-select > span {
  color: var(--jc-muted);
  font: 8.5px var(--jc-mono);
}

.perf-dataset {
  margin-top: 16px;
}

.perf-dataset h3 {
  margin: 0 0 8px;
  font-size: 14px;
}

.perf-dataset__scroll {
  overflow-x: auto;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
}

.perf-dataset table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 9.5px;
}

.perf-dataset th,
.perf-dataset td {
  padding: 8px 9px;
  border-bottom: 1px solid var(--jc-line);
  text-align: left;
}

.perf-dataset th {
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font-size: 8px;
  text-transform: uppercase;
}

.perf-dataset tr:last-child td {
  border-bottom: 0;
}

.perf-dataset button {
  border: 0;
  background: none;
  color: var(--jc-ink);
  font: 650 9.5px var(--jc-font);
  cursor: pointer;
}

.perf-dataset button:hover {
  color: var(--jc-blue);
}
</style>

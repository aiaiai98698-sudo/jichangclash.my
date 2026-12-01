<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'

const props = withDefaults(defineProps<{ brand: Brand; compact?: boolean }>(), { compact: false })

const records = computed(() => props.brand.performance)
const maxDownload = computed(() => Math.max(600, ...records.value.map((r) => r.downloadMbps ?? 0)))
const avgLatency = computed(() => {
  const values = records.value.map((r) => r.latencyMs).filter((v): v is number => typeof v === 'number')
  if (!values.length) return null
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length)
})
const bestDownload = computed(() => {
  const values = records.value.map((r) => r.downloadMbps).filter((v): v is number => typeof v === 'number')
  return values.length ? Math.max(...values) : null
})
const testDate = computed(() => records.value[0]?.date ?? '—')
const condition = computed(() => records.value[0]?.condition ?? '未提供测试条件')
const sourceId = computed(() => records.value[0]?.sourceId ?? '未提供')
const datasetId = computed(() => `perf-${props.brand.slug}`)

function barWidth(value: number | null): string {
  if (value === null) return '0%'
  return `${Math.max(2, Math.min(100, (value / maxDownload.value) * 100))}%`
}
</script>

<template>
  <section class="lab-panel" :style="{ '--lab-accent': brand.accent }" :aria-labelledby="`${datasetId}-title`">
    <header class="lab-panel__head">
      <div>
        <p class="lab-kicker">PERFORMANCE MONITORING REPORT</p>
        <h2 :id="`${datasetId}-title`">{{ brand.name }} · 历史测速记录</h2>
      </div>
      <div class="lab-panel__status">
        <span class="lab-status lab-status--reported">REPORTED</span>
        <span class="lab-status lab-status--unverified">UNVERIFIED</span>
      </div>
    </header>

    <div class="lab-meta">
      <span><b>记录日期</b>{{ testDate }}</span>
      <span><b>测试条件</b>{{ condition }}</span>
      <span><b>数据来源</b>用户文字记录 · {{ sourceId }}</span>
      <span><b>测试工具</b>未提供</span>
    </div>

    <template v-if="records.length">
      <div class="lab-summary">
        <div class="lab-summary__item">
          <span>平均延迟</span>
          <strong>{{ avgLatency ?? '—' }}<small>ms</small></strong>
        </div>
        <div class="lab-summary__item">
          <span>最高下载</span>
          <strong>{{ bestDownload ?? '—' }}<small>Mbps</small></strong>
        </div>
        <div class="lab-summary__item">
          <span>覆盖地区</span>
          <strong>{{ records.length }}<small>regions</small></strong>
        </div>
        <div class="lab-summary__item">
          <span>晚高峰实测</span>
          <strong class="lab-summary__none">无</strong>
        </div>
      </div>

      <div class="perf-chart">
        <div class="perf-chart__scale" aria-hidden="true">
          <span>0</span><span>{{ Math.round(maxDownload / 2) }}</span><span>{{ maxDownload }} Mbps</span>
        </div>
        <div v-for="record in records" :key="record.region" class="perf-row">
          <div class="perf-row__label">
            <span class="perf-row__dot"></span>
            <strong>{{ record.region }}</strong>
          </div>
          <div class="perf-row__metrics">
            <span class="perf-latency">{{ record.latencyMs ?? '—' }} ms</span>
            <span class="perf-download">{{ record.downloadMbps ?? '—' }} Mbps</span>
          </div>
          <div class="perf-row__track">
            <span class="perf-row__bar" :style="{ width: barWidth(record.downloadMbps) }"></span>
          </div>
          <span class="perf-row__state">Reported</span>
        </div>
      </div>

      <div class="table-scroll lab-table-wrap">
        <table class="lab-data-table">
          <caption>同一测速数据的静态 HTML 表格</caption>
          <thead>
            <tr>
              <th scope="col">地区</th>
              <th scope="col">延迟</th>
              <th scope="col">下载</th>
              <th scope="col">上传</th>
              <th scope="col">丢包</th>
              <th scope="col">状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in records" :key="record.region">
              <td>{{ record.region }}</td>
              <td>{{ record.latencyMs ?? '—' }} ms</td>
              <td>{{ record.downloadMbps ?? '—' }} Mbps</td>
              <td>{{ record.uploadMbps ?? '—' }}</td>
              <td>{{ record.packetLoss ?? '—' }}</td>
              <td>Reported / Unverified</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <div v-else class="lab-empty">
      <strong>NO VERIFIABLE MEASUREMENTS</strong>
      <p>该品牌未提供可核实的逐地区延迟与下载记录。报告保持空状态，不生成模拟数据，也不以品牌宣传值替代。</p>
    </div>

    <footer class="lab-panel__foot">
      <span>数据状态：Reported / Unverified · 非本站独立实测</span>
      <span>本报告不构成性能承诺，实际体验受本地网络、节点与时段影响。</span>
    </footer>
    <span class="lab-watermark" aria-hidden="true">机场 CLASH</span>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { priceHistory } from '../../../data/price-history'

const brandFilter = ref('all')
const statusFilter = ref('all')

const brandOptions = computed(() => {
  const seen = new Map<string, string>()
  for (const record of priceHistory) seen.set(record.brandSlug, record.brandName)
  return [...seen.entries()].map(([slug, name]) => ({ slug, name }))
})

const rows = computed(() =>
  priceHistory
    .filter((record) => brandFilter.value === 'all' || record.brandSlug === brandFilter.value)
    .filter((record) => statusFilter.value === 'all' || record.status === statusFilter.value)
    .sort((a, b) => b.observedAt.localeCompare(a.observedAt) || a.brandName.localeCompare(b.brandName, 'zh-CN')),
)
</script>

<template>
  <div class="history-table">
    <div class="history-filters">
      <label>品牌
        <select v-model="brandFilter">
          <option value="all">全部品牌</option>
          <option v-for="brand in brandOptions" :key="brand.slug" :value="brand.slug">{{ brand.name }}</option>
        </select>
      </label>
      <label>记录状态
        <select v-model="statusFilter">
          <option value="all">全部状态</option>
          <option value="current">当前记录</option>
          <option value="historical">历史记录</option>
          <option value="conflicted">冲突记录</option>
        </select>
      </label>
      <span>{{ rows.length }} 条记录</span>
    </div>
    <div class="history-scroll">
      <table class="history-table__table">
        <thead><tr><th>品牌</th><th>套餐</th><th>计费</th><th>价格</th><th>流量</th><th>记录日期</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="record in rows" :key="record.id">
            <td><a :href="`/brands/${record.brandSlug}/#plans`">{{ record.brandName }}</a></td>
            <td>{{ record.planName }}</td>
            <td>{{ record.billing }}</td>
            <td>{{ record.price === 0 ? '—' : `¥${record.price}` }}</td>
            <td>{{ record.traffic }}</td>
            <td>{{ record.observedAt }}</td>
            <td><span class="history-status" :class="`history-status--${record.status}`">{{ record.status === 'current' ? '当前' : record.status === 'historical' ? '历史' : '冲突' }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="data-note">当前记录不等于“当前在售”，只表示取自最新版资料。历史记录不作为当前报价；冲突记录保留差异，不参与排行。</p>
  </div>
</template>

<style scoped>
.history-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
  color: var(--jc-muted);
  font-size: 9.5px;
}

.history-filters label {
  display: flex;
  align-items: center;
  gap: 5px;
}

.history-filters select {
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--jc-line);
  border-radius: 6px;
  background: var(--jc-surface);
  color: var(--jc-ink);
  font-size: 9.5px;
}

.history-filters > span {
  margin-left: auto;
  font-family: var(--jc-mono);
}

.history-scroll {
  overflow-x: auto;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-surface);
}

.history-table__table {
  width: 100%;
  min-width: 780px;
  border-collapse: collapse;
  font-size: 10px;
}

.history-table__table th {
  padding: 8px 9px;
  border-bottom: 1px solid var(--jc-line);
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font-size: 8px;
  text-align: left;
  text-transform: uppercase;
}

.history-table__table td {
  padding: 8px 9px;
  border-bottom: 1px solid var(--jc-line);
  color: var(--jc-ink-soft);
}

.history-table__table tr:last-child td {
  border-bottom: 0;
}

.history-table__table a {
  color: var(--jc-ink);
  font-weight: 650;
  text-decoration: none;
}

.history-status {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 8px;
}

.history-status--current {
  color: #0e6f99;
  background: var(--jc-cyan-soft);
}

.history-status--historical {
  color: var(--jc-muted);
  background: var(--jc-surface-soft);
}

.history-status--conflicted {
  color: #b45309;
  background: var(--jc-amber-soft);
}
</style>

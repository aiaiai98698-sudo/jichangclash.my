<script setup lang="ts">
import { computed, ref } from 'vue'
import { brands } from '../../../data/brands'
import CompatibilityMatrix from './CompatibilityMatrix.vue'

const query = ref('')
const statusFilter = ref<'all' | 'supported' | 'conditional' | 'unsupported' | 'unknown'>('all')
const showHistory = ref(false)

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return brands.filter((brand) => {
    if (!showHistory.value && brand.operatingStatus === 'historical') return false
    if (q && ![brand.name, brand.englishName, ...brand.aliases].join(' ').toLowerCase().includes(q)) return false
    const clash = brand.compatibility['clash-verge-rev']
    if (statusFilter.value === 'supported') return clash === 'reported' || clash === 'verified'
    if (statusFilter.value === 'conditional') return clash === 'conditional' || clash === 'conflicted'
    if (statusFilter.value === 'unsupported') return clash === 'unsupported'
    if (statusFilter.value === 'unknown') return clash === 'unknown'
    return true
  })
})

const activeBrands = computed(() => brands.filter((brand) => brand.operatingStatus !== 'historical'))
const counts = computed(() => ({
  total: activeBrands.value.length,
  supported: activeBrands.value.filter((brand) => ['reported', 'verified'].includes(brand.compatibility['clash-verge-rev'])).length,
  conditional: activeBrands.value.filter((brand) => ['conditional', 'conflicted'].includes(brand.compatibility['clash-verge-rev'])).length,
  unsupported: activeBrands.value.filter((brand) => brand.compatibility['clash-verge-rev'] === 'unsupported').length,
  unknown: activeBrands.value.filter((brand) => brand.compatibility['clash-verge-rev'] === 'unknown').length,
}))

const filters: Array<{ value: typeof statusFilter.value; label: string }> = [
  { value: 'all', label: '全部状态' },
  { value: 'supported', label: '资料支持' },
  { value: 'conditional', label: '条件 / 冲突' },
  { value: 'unsupported', label: '不支持' },
  { value: 'unknown', label: '待核实' },
]
</script>

<template>
  <div class="compat-center">
    <div class="compat-stats">
      <div><strong>{{ counts.total }}</strong><span>非历史品牌</span></div>
      <div><strong>{{ counts.supported }}</strong><span>资料明确支持</span></div>
      <div><strong>{{ counts.conditional }}</strong><span>条件 / 冲突</span></div>
      <div><strong>{{ counts.unsupported }}</strong><span>明确不支持</span></div>
      <div><strong>{{ counts.unknown }}</strong><span>待核实</span></div>
    </div>

    <div class="compat-controls">
      <input v-model="query" type="search" placeholder="搜索品牌名或别名…" />
      <div class="compat-filter-buttons">
        <button
          v-for="filter in filters"
          :key="filter.value"
          type="button"
          :class="{ active: statusFilter === filter.value }"
          @click="statusFilter = filter.value"
        >{{ filter.label }}</button>
      </div>
      <label class="compat-toggle">
        <input v-model="showHistory" type="checkbox" /> 包含历史档案
      </label>
    </div>

    <CompatibilityMatrix v-if="list.length" :brands="list" />
    <div v-else class="empty-state">
      <strong>没有符合条件的品牌</strong>
      <p>试试更短的关键词，或切换到其他兼容状态。未知状态不会被自动视为支持。</p>
    </div>
  </div>
</template>

<style scoped>
.compat-center {
  margin-top: 18px;
}

.compat-stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1px;
  margin-bottom: 12px;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
  overflow: hidden;
  background: var(--jc-line);
}

.compat-stats > div {
  padding: 11px 12px;
  background: var(--jc-surface);
}

.compat-stats strong {
  display: block;
  color: var(--jc-ink);
  font: 600 20px var(--jc-mono);
}

.compat-stats span {
  color: var(--jc-muted);
  font-size: 8px;
}

.compat-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
  padding: 10px;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
  background: var(--jc-surface);
}

.compat-controls > input {
  flex: 1 1 200px;
  height: 34px;
  padding: 0 9px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font: 10.5px var(--jc-font);
}

.compat-filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.compat-filter-buttons button {
  padding: 6px 9px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--jc-muted);
  font-size: 9px;
  cursor: pointer;
}

.compat-filter-buttons button.active {
  border-color: var(--jc-line);
  background: var(--jc-surface-soft);
  color: var(--jc-ink);
  font-weight: 650;
}

.compat-toggle {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--jc-muted);
  font-size: 9px;
}

@media (max-width: 720px) {
  .compat-stats {
    grid-template-columns: 1fr 1fr;
  }
}
</style>

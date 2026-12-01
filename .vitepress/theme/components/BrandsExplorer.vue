<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Brand } from '../../../data/types'
import { brands as allBrands } from '../../../data/brands'
import { hasClashSupport, monthlyEquivalent } from '../../../data/brands'
import BrandCard from './BrandCard.vue'

const query = ref('')
const tier = ref('all')
const compatibility = ref('all')
const sort = ref('editor')

const tierOptions = [
  { value: 'all', label: '全部品牌' },
  { value: 'primary', label: '第一主推' },
  { value: 'key', label: '重点推荐' },
  { value: 'database', label: '品牌数据库' },
  { value: 'historical', label: '历史档案' },
]

const compatibilityOptions = [
  { value: 'all', label: '全部兼容状态' },
  { value: 'clash', label: 'Clash 资料支持 / 条件' },
  { value: 'unknown', label: '待核实' },
  { value: 'unsupported', label: '不支持第三方' },
]

function minMonthly(brand: Brand): number {
  const values = brand.plans
    .filter((plan) => plan.status === 'current' && plan.billing !== 'onetime')
    .map(monthlyEquivalent)
    .filter((value): value is number => value !== null)
  return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY
}

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = [...allBrands]
  if (q) {
    list = list.filter((brand) =>
      [brand.name, brand.englishName, ...brand.aliases, brand.summary, ...brand.features]
        .join(' ')
        .toLowerCase()
        .includes(q),
    )
  }
  if (tier.value !== 'all') list = list.filter((brand) => brand.tier === tier.value)
  if (compatibility.value === 'clash') list = list.filter(hasClashSupport)
  if (compatibility.value === 'unknown') {
    list = list.filter((brand) => brand.compatibility['clash-verge-rev'] === 'unknown' || brand.compatibility['clash-verge-rev'] === 'conflicted')
  }
  if (compatibility.value === 'unsupported') {
    list = list.filter((brand) => brand.compatibility['clash-verge-rev'] === 'unsupported')
  }
  if (sort.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
  if (sort.value === 'price') list.sort((a, b) => minMonthly(a) - minMonthly(b))
  if (sort.value === 'updated') list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  if (sort.value === 'editor') list.sort((a, b) => a.order - b.order)
  return list
})

function reset() {
  query.value = ''
  tier.value = 'all'
  compatibility.value = 'all'
  sort.value = 'editor'
}

const stat = computed(() => ({
  total: allBrands.length,
  active: allBrands.filter((brand) => brand.operatingStatus !== 'historical').length,
  clash: allBrands.filter(hasClashSupport).length,
  historical: allBrands.filter((brand) => brand.tier === 'historical').length,
}))
</script>

<template>
  <div class="brands-explorer">
    <div class="explorer-stats">
      <div><strong>{{ stat.total }}</strong><span>品牌档案</span></div>
      <div><strong>{{ stat.active }}</strong><span>非历史档案</span></div>
      <div><strong>{{ stat.clash }}</strong><span>Clash 资料支持/条件</span></div>
      <div><strong>{{ stat.historical }}</strong><span>历史扩展档案</span></div>
    </div>

    <div class="explorer-controls">
      <label class="explorer-search">
        <span class="sr-only">搜索品牌</span>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m12.8 12.8 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
        <input v-model="query" type="search" placeholder="搜索品牌名、别名或特点…" />
        <button v-if="query" type="button" @click="query = ''">清除</button>
      </label>
      <label>
        <span>分类</span>
        <select v-model="tier">
          <option v-for="option in tierOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
      </label>
      <label>
        <span>Clash 状态</span>
        <select v-model="compatibility">
          <option v-for="option in compatibilityOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
      </label>
      <label>
        <span>排序</span>
        <select v-model="sort">
          <option value="editor">商业展示顺序</option>
          <option value="name">品牌名称</option>
          <option value="price">折合月均</option>
          <option value="updated">最近更新</option>
        </select>
      </label>
    </div>

    <div class="explorer-result-head">
      <p>找到 <strong>{{ results.length }}</strong> 个品牌。默认按商业展示顺序，不代表客观性能或性价比排名。</p>
      <button type="button" @click="reset">重置筛选</button>
    </div>

    <div v-if="results.length" class="brands-grid">
      <BrandCard v-for="brand in results" :key="brand.id" :brand="brand" />
    </div>
    <div v-else class="empty-state">
      <strong>没有符合条件的品牌</strong>
      <p>试试更短的关键词，或把 Clash 状态切回“全部兼容状态”。未知状态不会被自动当作支持。</p>
      <button class="btn btn-sm" type="button" @click="reset">重置筛选</button>
    </div>

    <p class="data-note">
      排序中的“折合月均”会把年付、一次性套餐折算为月均后参与排序，仅用于资料比较，不代表实际可购价格。历史档案不默认视为当前正常运营。
    </p>
  </div>
</template>

<style scoped>
.brands-explorer {
  margin-top: 18px;
}

.explorer-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-bottom: 16px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--jc-line);
}

.explorer-stats > div {
  padding: 13px 15px;
  background: var(--jc-surface);
}

.explorer-stats strong {
  display: block;
  color: var(--jc-ink);
  font: 600 22px var(--jc-mono);
  letter-spacing: -0.04em;
}

.explorer-stats span {
  color: var(--jc-muted);
  font-size: 9px;
}

.explorer-controls {
  display: grid;
  grid-template-columns: 1.6fr repeat(3, 0.8fr);
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-surface);
}

.explorer-controls > label {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.explorer-controls > label > span {
  color: var(--jc-muted);
  font-size: 8px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.explorer-controls select,
.explorer-search input {
  height: 36px;
  width: 100%;
  padding: 0 9px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font: 11px var(--jc-font);
}

.explorer-search {
  position: relative;
  flex-direction: row !important;
  align-items: center;
  gap: 7px !important;
  padding: 0 9px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
}

.explorer-search svg {
  flex-shrink: 0;
  color: var(--jc-muted);
}

.explorer-search input {
  height: 34px;
  padding: 0;
  border: 0;
  background: transparent;
}

.explorer-search input:focus {
  outline: 0;
}

.explorer-search button {
  border: 0;
  background: none;
  color: var(--jc-muted);
  font-size: 9px;
  cursor: pointer;
}

.explorer-result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 14px 0 10px;
}

.explorer-result-head p {
  margin: 0;
  color: var(--jc-muted);
  font-size: 10px;
}

.explorer-result-head strong {
  color: var(--jc-ink);
}

.explorer-result-head button {
  border: 0;
  background: none;
  color: var(--jc-blue);
  font-size: 9.5px;
  cursor: pointer;
}

.brands-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 1000px) {
  .explorer-controls {
    grid-template-columns: 1fr 1fr;
  }

  .brands-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .explorer-stats,
  .explorer-controls,
  .brands-grid {
    grid-template-columns: 1fr;
  }
}
</style>

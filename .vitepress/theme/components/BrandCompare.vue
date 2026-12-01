<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { brands, getBrand } from '../../../data/brands'
import type { Brand, Plan } from '../../../data/types'
import { compatibilityStatusMeta, dataStatusLabels, formatCny, monthlyEquivalent, perGbCost } from '../../../data/brands'
import BrandMark from './BrandMark.vue'

const selected = ref<Brand[]>(['guangsu', 'xiaoming-cloud', 'twilight'].map((slug) => getBrand(slug)!).filter(Boolean))
const addSlug = ref('')

onMounted(() => {
  const param = new URLSearchParams(window.location.search).get('brands')
  if (!param) return
  const found = param
    .split(',')
    .map((slug) => getBrand(slug.trim()))
    .filter((brand): brand is Brand => Boolean(brand))
  if (found.length >= 2) selected.value = found.slice(0, 4)
})

const available = computed(() => brands.filter((brand) => !selected.value.some((item) => item.slug === brand.slug)))

function add() {
  if (!addSlug.value) return
  const brand = getBrand(addSlug.value)
  if (brand && selected.value.length < 4) selected.value.push(brand)
  addSlug.value = ''
}

function remove(slug: string) {
  selected.value = selected.value.filter((brand) => brand.slug !== slug)
}

function planFor(brand: Brand, billing: Plan['billing']): Plan | null {
  const pool = brand.plans.filter((plan) => plan.status === 'current' && plan.billing === billing)
  if (!pool.length) return null
  return [...pool].sort((a, b) => a.price - b.price)[0]
}

function cheapestMonthly(brand: Brand): Plan | null {
  const pool = brand.plans.filter((plan) => plan.status === 'current' && plan.billing !== 'onetime')
  if (!pool.length) return null
  return [...pool].sort((a, b) => (monthlyEquivalent(a) ?? 0) - (monthlyEquivalent(b) ?? 0))[0]
}

function supportCount(brand: Brand): number {
  return brand.availability.ai.filter((item) => item.status === 'reported' || item.status === 'conditional').length
}

const rows = [
  { label: '运营起点', value: (brand: Brand) => brand.founded ? `${brand.founded} 年` : '未提供' },
  { label: '定位', value: (brand: Brand) => brand.tier === 'primary' ? '第一主推' : brand.tier === 'key' ? '重点推荐' : brand.tier === 'historical' ? '历史档案' : '品牌库' },
  { label: '最低月付记录', value: (brand: Brand) => { const p = planFor(brand, 'monthly'); return p ? `${formatCny(p.price)} / ${p.trafficLabel}` : '未提供' } },
  { label: '最低年付记录', value: (brand: Brand) => { const p = planFor(brand, 'yearly'); return p ? `${formatCny(p.price)} / ${p.trafficLabel}` : '未提供' } },
  { label: '最低一次性记录', value: (brand: Brand) => { const p = planFor(brand, 'onetime'); return p ? `${formatCny(p.price)} / ${p.trafficLabel}` : '未提供' } },
  { label: '折合月均最低', value: (brand: Brand) => { const p = cheapestMonthly(brand); return p ? `${formatCny(monthlyEquivalent(p) ?? p.price)}/月` : '未提供' } },
  { label: '月付每 GB 成本', value: (brand: Brand) => { const p = planFor(brand, 'monthly'); const v = p ? perGbCost(p) : null; return v ? `¥${v.toFixed(3)}` : '—' } },
  { label: 'Clash 订阅', value: (brand: Brand) => compatibilityStatusMeta[brand.compatibility['clash-verge-rev']].label },
  { label: 'Shadowrocket', value: (brand: Brand) => compatibilityStatusMeta[brand.compatibility.shadowrocket].label },
  { label: '自研客户端', value: (brand: Brand) => compatibilityStatusMeta[brand.compatibility.self].label },
  { label: '线路资料', value: (brand: Brand) => brand.lineTypes.join(' / ') },
  { label: '协议资料', value: (brand: Brand) => brand.protocols.join(' / ') },
  { label: '记录地区数', value: (brand: Brand) => brand.regions.length ? `${brand.regions.length}` : '未提供' },
  { label: '测速地区数', value: (brand: Brand) => `${brand.performance.length}` },
  { label: 'AI 资料条目', value: (brand: Brand) => `${supportCount(brand)} / ${brand.availability.ai.length}` },
  { label: '数据状态', value: (brand: Brand) => dataStatusLabels[brand.dataStatus] },
  { label: '风险等级', value: (brand: Brand) => ({ low: '较低', medium: '中等', high: '较高' })[brand.risk.level] },
  { label: '最后核实', value: (brand: Brand) => brand.confirmedAt },
]

const formatValue = (brand: Brand, value: (brand: Brand) => string) => value(brand)
</script>

<template>
  <div class="brand-compare">
    <div class="compare-picker">
      <div class="compare-picker__head">
        <div>
          <p class="eyebrow">SELECT 2–4 BRANDS</p>
          <h2>选择要比较的品牌</h2>
        </div>
        <div class="compare-add">
          <select v-model="addSlug" aria-label="添加品牌">
            <option value="">选择品牌加入比较…</option>
            <option v-for="brand in available" :key="brand.id" :value="brand.slug">{{ brand.name }}（{{ brand.tier }}）</option>
          </select>
          <button class="btn btn-sm" type="button" :disabled="!addSlug || selected.length >= 4" @click="add">添加</button>
        </div>
      </div>
      <div class="compare-selected">
        <div v-for="brand in selected" :key="brand.id" class="compare-chip">
          <BrandMark :brand="brand" :size="28" decorative />
          <a :href="`/brands/${brand.slug}/`">{{ brand.name }}</a>
          <button type="button" :aria-label="`移除 ${brand.name}`" @click="remove(brand.slug)">✕</button>
        </div>
        <p v-if="selected.length < 2" class="compare-hint">至少选择两个品牌才能并排比较。</p>
        <p v-else-if="selected.length >= 4" class="compare-hint">最多同时比较四个品牌。</p>
      </div>
    </div>

    <div v-if="selected.length >= 2" class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th scope="col">比较项</th>
            <th v-for="brand in selected" :key="brand.id" scope="col">
              <a :href="`/brands/${brand.slug}/`">{{ brand.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.label">
            <td>{{ row.label }}</td>
            <td v-for="brand in selected" :key="brand.id">{{ formatValue(brand, row.value) }}</td>
          </tr>
          <tr>
            <td>品牌档案</td>
            <td v-for="brand in selected" :key="brand.id"><a :href="`/brands/${brand.slug}/`">查看 →</a></td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="data-note">
      比较表只读取当前套餐记录。历史套餐不参与最低价计算；缺少完整套餐表的品牌显示“未提供”，不以折算价补造。价格均为文件记录，实际付款前需核对服务商页面。兼容性“资料支持”不等于独立实测。
    </p>
  </div>
</template>

<style scoped>
.brand-compare {
  margin-top: 18px;
}

.compare-picker {
  padding: 20px;
  border: 1px solid var(--jc-line);
  border-radius: 12px;
  background: var(--jc-surface);
}

.compare-picker__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
}

.compare-picker__head h2 {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 20px !important;
}

.compare-add {
  display: flex;
  gap: 7px;
}

.compare-add select {
  min-height: 34px;
  padding: 0 9px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font-size: 10.5px;
}

.compare-add button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.compare-selected {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}

.compare-chip {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 8px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
}

.compare-chip a {
  color: var(--jc-ink);
  font-size: 10.5px;
  font-weight: 650;
  text-decoration: none;
}

.compare-chip button {
  border: 0;
  background: none;
  color: var(--jc-muted);
  font-size: 9px;
  cursor: pointer;
}

.compare-hint {
  margin: 4px 0 0;
  color: var(--jc-muted);
  font-size: 10px;
}

@media (max-width: 720px) {
  .compare-picker__head {
    flex-direction: column;
    align-items: flex-start;
  }

  .compare-add {
    width: 100%;
  }

  .compare-add select {
    flex: 1;
  }
}
</style>

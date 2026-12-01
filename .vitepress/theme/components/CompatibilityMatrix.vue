<script setup lang="ts">
import { computed } from 'vue'
import type { Brand, VerificationStatus } from '../../../data/types'
import { compatibilityColumns, compatibilityStatusMeta } from '../../../data/brands'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'

const props = withDefaults(
  defineProps<{
    brands: Brand[]
    compact?: boolean
    showSelf?: boolean
  }>(),
  { compact: false, showSelf: true },
)

const cols = computed(() => {
  const base = compatibilityColumns as Array<{ key: keyof Brand['compatibility']; label: string }>
  return props.showSelf ? [...base, { key: 'self' as const, label: '品牌自研客户端' }] : base
})

const legend = ['reported', 'conditional', 'unknown', 'unsupported', 'conflicted'] as VerificationStatus[]
</script>

<template>
  <div class="compat">
    <div class="compat-table-wrap">
      <table class="compat-table" :class="{ 'compat-table--compact': compact }">
        <thead>
          <tr>
            <th scope="col" class="compat-table__brand-col">机场品牌</th>
            <th v-for="col in cols" :key="col.key" scope="col">{{ col.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="brand in brands" :key="brand.id">
            <th scope="row" class="compat-table__brand-col">
              <a :href="`/brands/${brand.slug}/`" class="compat-brand">
                <BrandMark :brand="brand" :size="28" decorative />
                <span>
                  {{ brand.name }}
                  <small v-if="brand.tier === 'primary'">主推</small>
                </span>
              </a>
            </th>
            <td v-for="col in cols" :key="col.key">
              <StatusBadge :value="brand.compatibility[col.key]" compact />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="compat-cards">
      <article v-for="brand in brands" :key="brand.id" class="compat-card">
        <a :href="`/brands/${brand.slug}/`" class="compat-card__head">
          <BrandMark :brand="brand" :size="34" decorative />
          <strong>{{ brand.name }}</strong>
          <span aria-hidden="true">→</span>
        </a>
        <dl>
          <div v-for="col in cols" :key="col.key">
            <dt>{{ col.label }}</dt>
            <dd><StatusBadge :value="brand.compatibility[col.key]" compact /></dd>
          </div>
        </dl>
      </article>
    </div>

    <div class="compat-legend" aria-label="兼容性状态图例">
      <span v-for="status in legend" :key="status">
        <StatusBadge :value="status" compact />
        {{ compatibilityStatusMeta[status].label }}
      </span>
    </div>
    <p class="data-note">
      “资料记载支持”仅表示品牌资料明确写有第三方订阅，不等于本站已逐客户端实测。未知状态不视为支持。自研客户端一列只说明品牌是否提供自家客户端，不代表第三方客户端可用。
    </p>
  </div>
</template>

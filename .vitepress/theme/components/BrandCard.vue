<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'
import { formatCny, monthlyEquivalent } from '../../../data/brands'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'

const props = withDefaults(
  defineProps<{
    brand: Brand
    rank?: number
    showSummary?: boolean
    compact?: boolean
  }>(),
  { rank: undefined, showSummary: true, compact: false },
)

const tierLabel = computed(() => {
  if (props.brand.tier === 'primary') return '本站第一主推'
  if (props.brand.tier === 'key') return '重点推荐'
  if (props.brand.tier === 'historical') return '历史档案'
  return '品牌库'
})

const cheapest = computed(() => {
  const current = props.brand.plans.filter((plan) => plan.status === 'current')
  if (current.length === 0) return null
  return [...current].sort((a, b) => {
    const left = monthlyEquivalent(a) ?? a.price
    const right = monthlyEquivalent(b) ?? b.price
    return left - right
  })[0]
})

const priceText = computed(() => {
  const plan = cheapest.value
  if (!plan) return '套餐表待补'
  if (plan.billing === 'onetime') return `${formatCny(plan.price)} 一次性`
  if (plan.billing === 'yearly') return `${formatCny(plan.price)}/年`
  return `${formatCny(plan.price)}/月`
})
</script>

<template>
  <article class="brand-card" :class="{ 'brand-card--primary': brand.tier === 'primary', 'brand-card--compact': compact }">
    <div class="brand-card__top">
      <BrandMark :brand="brand" :size="compact ? 42 : 52" />
      <div class="brand-card__id">
        <div class="brand-card__name-row">
          <a class="brand-card__name" :href="`/brands/${brand.slug}/`">{{ brand.name }}</a>
          <span v-if="rank" class="brand-card__rank">#{{ String(rank).padStart(2, '0') }}</span>
        </div>
        <p>{{ brand.englishName }}</p>
      </div>
      <span class="brand-card__tier" :class="`brand-card__tier--${brand.tier}`">{{ tierLabel }}</span>
    </div>

    <p v-if="showSummary" class="brand-card__summary">{{ brand.summary }}</p>

    <div class="brand-card__facts">
      <div>
        <span>起步记录</span>
        <strong>{{ priceText }}</strong>
      </div>
      <div>
        <span>Clash 订阅</span>
        <StatusBadge :value="brand.compatibility['clash-verge-rev']" compact />
      </div>
      <div>
        <span>数据状态</span>
        <StatusBadge :value="brand.dataStatus" kind="data" compact />
      </div>
    </div>

    <div class="brand-card__tags">
      <span v-for="feature in brand.features.slice(0, 2)" :key="feature">{{ feature }}</span>
    </div>

    <div class="brand-card__foot">
      <a class="brand-card__link" :href="`/brands/${brand.slug}/`">
        查看品牌档案 <span aria-hidden="true">→</span>
      </a>
      <a class="brand-card__link brand-card__link--muted" :href="`/reviews/${brand.slug}/`" v-if="brand.tier === 'primary' || brand.tier === 'key'">
        读评测
      </a>
      <span v-else class="brand-card__updated">更新 {{ brand.updatedAt }}</span>
    </div>
  </article>
</template>

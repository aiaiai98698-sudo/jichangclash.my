<script setup lang="ts">
import { computed } from 'vue'
import { brands, topBrands, historicalArchive, hasClashSupport } from '../../../data/brands'
import BrandCard from './BrandCard.vue'

const props = defineProps<{ mode: 'top' | 'clash' | 'custom' | 'history' | 'unverified' }>()

const list = computed(() => {
  if (props.mode === 'top') return topBrands
  if (props.mode === 'history') return historicalArchive
  if (props.mode === 'clash') {
    return brands
      .filter(hasClashSupport)
      .sort((a, b) => {
        const weight = { verified: 0, reported: 1, conditional: 2 } as Record<string, number>
        return (weight[a.compatibility['clash-verge-rev']] ?? 9) - (weight[b.compatibility['clash-verge-rev']] ?? 9)
      })
  }
  if (props.mode === 'custom') {
    return brands.filter((brand) => brand.compatibility.self === 'reported')
  }
  return brands.filter(
    (brand) => brand.dataStatus === 'unknown' || brand.dataStatus === 'conflicted',
  )
})

const note = computed(() => {
  const notes = {
    top: '商业展示顺序：光速云为第一主推，其后为十个重点推荐。它用于首页曝光与编辑推荐，不代表客观测速或价格排名；按价格、性能、兼容性排序的榜单不会沿用该顺序。',
    clash: '这里只列资料明确记载支持第三方订阅，或给出条件支持方向的品牌。资料支持不等于本站已逐客户端实测；未知状态不进入本列表，专属客户端品牌也不进入。',
    custom: '这些品牌资料显示提供自研/专属客户端。自研客户端存在不等于只支持专属客户端；具体第三方订阅政策仍以各自档案为准。',
    history: '历史扩展档案保留旧套餐、旧入口与历史测试摘要，不默认视为当前正常运营。历史价格不进入当前排行榜，也不作为购买报价。',
    unverified: '这些品牌的资料存在缺口或冲突。缺口不会被“补全”，冲突也不会被强行选择一方；购买前需要向服务商核实。',
  }
  return notes[props.mode]
})
</script>

<template>
  <div class="brand-collection">
    <div class="collection-count">
      <strong>{{ list.length }}</strong>
      <span>个品牌</span>
    </div>
    <div class="collection-grid">
      <BrandCard v-for="brand in list" :key="brand.id" :brand="brand" />
    </div>
    <p class="data-note">{{ note }}</p>
  </div>
</template>

<style scoped>
.brand-collection {
  margin-top: 18px;
}

.collection-count {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--jc-line);
}

.collection-count strong {
  color: var(--jc-ink);
  font: 600 22px var(--jc-mono);
}

.collection-count span {
  color: var(--jc-muted);
  font-size: 10px;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 1000px) {
  .collection-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .collection-grid {
    grid-template-columns: 1fr;
  }
}
</style>

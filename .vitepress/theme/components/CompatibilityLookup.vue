<script setup lang="ts">
import { computed, ref } from 'vue'
import { brands, compatibilityStatusMeta, getBrand } from '../../../data/brands'
import { clients, defaultClientFor, platformGroups } from '../../../data/clients'
import type { VerificationStatus } from '../../../data/types'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'

const platform = ref('Windows')
const clientSlug = ref('clash-verge-rev')
const brandSlug = ref('')
const onlySupported = ref(false)

const platformClients = computed(() => clients.filter((client) => client.platforms.includes(platform.value)))
const client = computed(() => clients.find((item) => item.slug === clientSlug.value))
const brand = computed(() => (brandSlug.value ? getBrand(brandSlug.value) : null))

const keyMap: Record<string, 'clash-verge-rev' | 'flclash' | 'shadowrocket' | 'v2rayn' | 'stash' | 'sing-box'> = {
  'clash-verge-rev': 'clash-verge-rev',
  flclash: 'flclash',
  shadowrocket: 'shadowrocket',
  stash: 'stash',
  v2rayn: 'v2rayn',
  v2rayng: 'v2rayn',
  'clash-mi': 'clash-verge-rev',
  'clash-nyanpasu': 'clash-verge-rev',
  'clash-meta-for-android': 'clash-verge-rev',
  'mihomo-party': 'clash-verge-rev',
  openclash: 'clash-verge-rev',
  nikki: 'clash-verge-rev',
  'sing-box': 'sing-box',
  karing: 'sing-box',
  hiddify: 'sing-box',
  nekobox: 'sing-box',
  homeproxy: 'sing-box',
  passwall2: 'v2rayn',
  v2raya: 'v2rayn',
}

const key = computed(() => (client.value ? keyMap[client.value.slug] ?? null : null))

const rows = computed(() => {
  if (!key.value) return []
  return brands
    .filter((item) => item.operatingStatus !== 'historical')
    .map((item) => ({ brand: item, status: item.compatibility[key.value!] }))
    .filter((row) => (onlySupported.value ? ['reported', 'conditional', 'verified'].includes(row.status) : true))
    .sort((a, b) => {
      const weight: Record<VerificationStatus, number> = {
        verified: 0,
        reported: 1,
        conditional: 2,
        conflicted: 3,
        unknown: 4,
        unsupported: 5,
        historical: 6,
      }
      return weight[a.status] - weight[b.status]
    })
})

function setPlatform(value: string) {
  platform.value = value
  const fallback = defaultClientFor(value)
  if (fallback) clientSlug.value = fallback.slug
}
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>客户端兼容性查询</h2>
      <p>选择设备与客户端，查看哪些品牌资料支持。未知状态不视为支持，专属客户端品牌会显示不支持。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field">
          <span>操作系统</span>
          <select :value="platform" @change="setPlatform(($event.target as HTMLSelectElement).value)">
            <option v-for="item in platformGroups" :key="item.key" :value="item.key">{{ item.label }}</option>
          </select>
        </label>
        <label class="field">
          <span>客户端</span>
          <select v-model="clientSlug">
            <option v-for="item in platformClients" :key="item.slug" :value="item.slug">{{ item.name }}</option>
          </select>
        </label>
        <label class="field">
          <span>直接查询某个品牌（可选）</span>
          <select v-model="brandSlug">
            <option value="">不指定，列出全部品牌</option>
            <option v-for="item in brands" :key="item.id" :value="item.slug">{{ item.name }}</option>
          </select>
        </label>
      </div>

      <div v-if="brand && key" class="lookup-brand">
        <BrandMark :brand="brand" :size="46" />
        <div>
          <strong>{{ brand.name }} × {{ client?.name }}</strong>
          <p>{{ compatibilityStatusMeta[brand.compatibility[key]].label }}：{{ brand.subscription.note }}</p>
        </div>
        <StatusBadge :value="brand.compatibility[key]" />
      </div>

      <div v-if="!key" class="tool-empty">
        该客户端没有对应的品牌逐项兼容数据。它可能是 sing-box、Quantumult X、Surge 等非 Clash 体系客户端，现有资料没有逐品牌记录。请改用“客户端匹配器”按订阅格式筛选。
      </div>

      <template v-else>
        <div class="tool-results">
          <div class="tool-results__head">
            <strong>{{ rows.length }} 个品牌记录</strong>
            <label class="lookup-toggle"><input v-model="onlySupported" type="checkbox" /> 只看资料支持 / 条件支持</label>
          </div>
          <div v-if="rows.length" class="result-list">
            <div v-for="row in rows" :key="row.brand.id" class="result-row">
              <a class="result-row__brand" :href="`/brands/${row.brand.slug}/`">{{ row.brand.name }}</a>
              <span class="result-row__meta">{{ row.brand.lineTypes.join(' / ') }}</span>
              <span class="result-row__meta">{{ row.brand.subscription.formats.join(' / ') || '订阅格式未注明' }}</span>
              <span class="result-row__price">{{ row.brand.plans.length ? `${row.brand.plans.length} 档套餐` : '套餐待补' }}</span>
              <div class="result-row__badge"><StatusBadge :value="row.status" compact /></div>
            </div>
          </div>
          <div v-else class="tool-empty">没有符合条件的记录。关闭“只看支持”，可以看到待核实与不支持的品牌。</div>
        </div>
      </template>

      <p class="tool-note">
        部分客户端没有独立兼容列，本工具会按同一内核系列映射到 Clash Verge Rev 或 sing-box 列，并在页面标注资料状态。这种映射只用于缩小范围，不代表该客户端已逐版本验证。
      </p>
    </div>
  </div>
</template>

<style scoped>
.lookup-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 13px;
  border: 1px solid var(--jc-line);
  border-radius: 9px;
  background: var(--jc-surface-soft);
}

.lookup-brand strong {
  display: block;
  color: var(--jc-ink);
  font-size: 12.5px;
}

.lookup-brand p {
  margin: 3px 0 0;
  color: var(--jc-muted);
  font-size: 10px;
  line-height: 1.55;
}

.lookup-brand .status {
  margin-left: auto;
}

.lookup-toggle {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--jc-muted);
  font-size: 9.5px;
}
</style>

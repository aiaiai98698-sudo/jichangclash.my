<script setup lang="ts">
import { computed, ref } from 'vue'
import { clients, platformGroups } from '../../../data/clients'
import type { Client } from '../../../data/types'

const props = withDefaults(defineProps<{ platform?: string }>(), { platform: '' })
const query = ref('')
const selectedPlatform = ref(props.platform)
const category = ref('all')

const categories = [
  { value: 'all', label: '全部类型' },
  { value: 'graphical', label: '图形界面' },
  { value: 'mobile', label: '移动端' },
  { value: 'command', label: '核心 / 命令行' },
  { value: 'router', label: '路由器' },
]

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return clients.filter((client) => {
    if (selectedPlatform.value && !client.platforms.includes(selectedPlatform.value)) return false
    if (category.value !== 'all' && client.category !== category.value) return false
    if (q && ![client.name, client.englishName, client.kernel, ...client.aliases, ...client.protocols].join(' ').toLowerCase().includes(q)) return false
    return true
  })
})

const maintenanceLabel: Record<Client['maintenance'], string> = {
  active: '活跃',
  limited: '资源有限',
  unknown: '待核实',
}
</script>

<template>
  <div class="client-directory">
    <div class="client-filters">
      <label class="client-search">
        <span class="sr-only">搜索客户端</span>
        <input v-model="query" type="search" placeholder="搜索客户端、内核或协议…" />
      </label>
      <select v-model="selectedPlatform" aria-label="按系统筛选">
        <option value="">全部系统</option>
        <option v-for="platform in platformGroups" :key="platform.key" :value="platform.key">{{ platform.label }}</option>
      </select>
      <select v-model="category" aria-label="按类型筛选">
        <option v-for="item in categories" :key="item.value" :value="item.value">{{ item.label }}</option>
      </select>
      <span class="client-count">{{ list.length }} 个客户端</span>
    </div>

    <div v-if="list.length" class="client-grid-list">
      <article v-for="client in list" :key="client.id" class="client-tile">
        <div class="client-tile__icon" aria-hidden="true">{{ client.name.replace(/[^A-Za-z\u4e00-\u9fa5]/g, '').slice(0, 2) }}</div>
        <div class="client-tile__body">
          <div class="client-tile__head">
            <a :href="`/clients/${client.slug}/`">{{ client.name }}</a>
            <span class="client-tile__kernel">{{ client.kernel }}</span>
          </div>
          <p>{{ client.description }}</p>
          <div class="client-tile__meta">
            <span>{{ client.platforms.join(' / ') }}</span>
            <span>{{ client.price }}</span>
            <span>{{ client.difficulty }}</span>
            <span :class="{ 'client-tile__limited': client.maintenance !== 'active' }">{{ maintenanceLabel[client.maintenance] }}</span>
          </div>
        </div>
        <a class="client-tile__link" :href="`/clients/${client.slug}/`">查看 →</a>
      </article>
    </div>
    <div v-else class="empty-state">
      <strong>没有符合条件的客户端</strong>
      <p>尝试清除搜索词，或选择其他系统。路由器客户端依赖 OpenWrt 版本与架构，不能跨固件通用。</p>
    </div>

    <p class="data-note">
      官方入口优先登记 GitHub 项目、App Store 条目或官网。资料只写“GitHub”“官方文档”的品牌未提供完整 URL 时，本站不拼接猜测链接；无法核实的入口保持为空。
    </p>
  </div>
</template>

<style scoped>
.client-directory {
  margin-top: 18px;
}

.client-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 14px;
  padding: 10px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-surface);
}

.client-search {
  flex: 1 1 240px;
}

.client-search input,
.client-filters select {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--jc-line);
  border-radius: 7px;
  background: var(--jc-bg);
  color: var(--jc-ink);
  font: 11px var(--jc-font);
}

.client-filters select {
  width: auto;
  min-width: 120px;
}

.client-count {
  margin-left: auto;
  color: var(--jc-muted);
  font: 9px var(--jc-mono);
}

.client-grid-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.client-tile {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  gap: 13px;
  align-items: start;
  padding: 14px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-surface);
}

.client-tile:hover {
  border-color: var(--jc-line-strong);
}

.client-tile__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-navy);
  color: #7dd3fc;
  font: 700 11px var(--jc-mono);
}

.client-tile__head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.client-tile__head a {
  color: var(--jc-ink);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}

.client-tile__head a:hover {
  color: var(--jc-blue);
}

.client-tile__kernel {
  padding: 1px 5px;
  border-radius: 3px;
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font: 8px var(--jc-mono);
}

.client-tile p {
  margin: 4px 0 7px;
  color: var(--jc-muted);
  font-size: 10.5px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.client-tile__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 12px;
  color: var(--jc-muted);
  font-size: 8.5px;
}

.client-tile__limited {
  color: var(--jc-amber);
}

.client-tile__link {
  align-self: center;
  color: var(--jc-blue);
  font-size: 9.5px;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

@media (max-width: 640px) {
  .client-tile {
    grid-template-columns: 38px 1fr;
  }

  .client-tile__icon {
    width: 38px;
    height: 38px;
  }

  .client-tile__link {
    grid-column: 2;
    justify-self: start;
  }
}
</style>

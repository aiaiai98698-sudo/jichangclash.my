<script setup lang="ts">
import { computed, ref } from 'vue'
import { clients, platformGroups } from '../../../data/clients'
import type { Client } from '../../../data/types'

const platform = ref('Windows')
const experience = ref<'new' | 'some' | 'advanced'>('new')
const format = ref('clash')
const paid = ref<'any' | 'free' | 'paid'>('any')

const formatOptions = [
  { value: 'clash', label: 'Clash YAML' },
  { value: 'base64', label: 'Base64 / 分享链接' },
  { value: 'singbox', label: 'sing-box JSON' },
  { value: 'any', label: '不确定 / 都可以' },
]

const results = computed(() => {
  return clients
    .filter((client) => client.platforms.includes(platform.value))
    .filter((client) => {
      if (format.value === 'any') return true
      const text = client.subscriptions.join(' ').toLowerCase()
      if (format.value === 'clash') return text.includes('clash')
      if (format.value === 'base64') return text.includes('base64') || text.includes('分享') || text.includes('链接')
      if (format.value === 'singbox') return text.includes('sing-box')
      return true
    })
    .filter((client) => {
      if (paid.value === 'free') return client.price.includes('免费')
      if (paid.value === 'paid') return !client.price.includes('免费')
      return true
    })
    .sort((a, b) => {
      const difficultyScore: Record<Client['difficulty'], number> = { 入门: 0, 中等: 1, 进阶: 2 }
      const target = experience.value === 'new' ? 0 : experience.value === 'some' ? 1 : 2
      return Math.abs(difficultyScore[a.difficulty] - target) - Math.abs(difficultyScore[b.difficulty] - target)
    })
    .slice(0, 8)
})

const reason = computed(() => {
  const formatText = formatOptions.find((item) => item.value === format.value)?.label ?? '通用'
  return `${platform.value} · ${formatText} · ${experience.value === 'new' ? '新手' : experience.value === 'some' ? '有一定经验' : '进阶'} · ${paid.value === 'any' ? '价格不限' : paid.value === 'free' ? '只看免费' : '可付费'}`
})
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>客户端匹配器</h2>
      <p>按系统、经验与订阅格式筛选客户端。结果只说明“资料匹配”，最终兼容仍取决于版本与机场配置。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field">
          <span>操作系统</span>
          <select v-model="platform">
            <option v-for="item in platformGroups" :key="item.key" :value="item.key">{{ item.label }}</option>
          </select>
        </label>
        <label class="field">
          <span>使用经验</span>
          <select v-model="experience">
            <option value="new">新手，希望少配置</option>
            <option value="some">用过 Clash 或代理工具</option>
            <option value="advanced">进阶，愿意自己改配置</option>
          </select>
        </label>
        <label class="field">
          <span>机场提供的订阅格式</span>
          <select v-model="format">
            <option v-for="item in formatOptions" :key="item.value" :value="item.value">{{ item.label }}</option>
          </select>
        </label>
        <label class="field">
          <span>价格偏好</span>
          <select v-model="paid">
            <option value="any">不限</option>
            <option value="free">只看免费 / 开源</option>
            <option value="paid">可接受付费</option>
          </select>
        </label>
      </div>

      <div class="tool-results">
        <div class="tool-results__head">
          <strong>{{ results.length }} 个匹配客户端</strong>
          <span>{{ reason }}</span>
        </div>
        <div v-if="results.length" class="result-list">
          <div v-for="client in results" :key="client.id" class="result-row">
            <a class="result-row__brand" :href="`/clients/${client.slug}/`">{{ client.name }}</a>
            <span class="result-row__meta">{{ client.kernel }}</span>
            <span class="result-row__meta">{{ client.difficulty }} · {{ client.price }}</span>
            <span class="result-row__meta">{{ client.subscriptions[0] }}</span>
            <div class="result-row__badge"><a class="btn btn-sm" :href="`/clients/${client.slug}/`">查看</a></div>
          </div>
        </div>
        <div v-else class="tool-empty">
          没有匹配结果。clash 系订阅通常只能匹配 Clash 客户端；sing-box JSON 不能直接导入 Clash。可以放宽价格或格式条件。
        </div>
      </div>

      <p class="tool-note">
        匹配依据是客户端资料中的平台、订阅格式与价格字段，不代表已实际安装验证。OpenWrt 客户端还依赖固件版本与 CPU 架构；iOS 客户端还受 App Store 地区限制。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Client } from '../../../data/types'
import { brands } from '../../../data/brands'
import { clients } from '../../../data/clients'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{ client: Client }>()

const compatibilityKey = computed(() => {
  const map: Record<string, 'clash-verge-rev' | 'flclash' | 'shadowrocket' | 'v2rayn' | 'stash' | 'sing-box'> = {
    'clash-verge-rev': 'clash-verge-rev',
    flclash: 'flclash',
    shadowrocket: 'shadowrocket',
    v2rayn: 'v2rayn',
    stash: 'stash',
    'sing-box': 'sing-box',
    'clash-mi': 'clash-verge-rev',
    'clash-nyanpasu': 'clash-verge-rev',
    'clash-meta-for-android': 'clash-verge-rev',
    openclash: 'clash-verge-rev',
    nikki: 'clash-verge-rev',
  }
  return map[props.client.slug] ?? null
})

const relatedBrands = computed(() => {
  if (!compatibilityKey.value) return []
  return brands
    .filter((brand) => ['reported', 'conditional', 'verified'].includes(brand.compatibility[compatibilityKey.value!]))
    .slice(0, 10)
})

const relatedClients = computed(() =>
  clients
    .filter((client) => client.slug !== props.client.slug && client.platforms.some((p) => props.client.platforms.includes(p)))
    .slice(0, 4),
)

const platformsText = computed(() => props.client.platforms.join(' / '))
</script>

<template>
  <article class="client-page">
    <nav class="brand-crumbs" aria-label="面包屑">
      <a href="/">首页</a><span>/</span><a href="/clients/">客户端中心</a><span>/</span><span aria-current="page">{{ client.name }}</span>
    </nav>

    <header class="client-hero">
      <div class="client-hero__icon" aria-hidden="true">{{ client.name.replace(/[^A-Za-z\u4e00-\u9fa5]/g, '').slice(0, 2) }}</div>
      <div class="client-hero__main">
        <p class="eyebrow">CLIENT KNOWLEDGE BASE</p>
        <h1>{{ client.name }}</h1>
        <p class="client-hero__en">{{ client.englishName }} · {{ client.kernel }} 内核</p>
        <p class="client-hero__desc">{{ client.description }}</p>
        <div class="client-hero__actions">
          <a v-if="client.officialUrl" class="btn btn-primary" :href="client.officialUrl" target="_blank" rel="noopener noreferrer">官方项目 / 下载入口 ↗</a>
          <span v-else class="btn btn-ghost" aria-disabled="true">官方入口未核实</span>
          <a class="btn" href="/tools/client-matcher/">用匹配器选择</a>
          <a class="btn btn-ghost" href="/clients/compatibility/">查看兼容机场</a>
        </div>
        <p class="affiliate-note">
          本站不开发、不分发这些客户端。下载请以官方项目或官方商店为准，不要使用来源不明的“机场定制版”安装包。
        </p>
      </div>
      <aside class="client-hero__panel">
        <div><span>平台</span><strong>{{ platformsText }}</strong></div>
        <div><span>内核</span><strong>{{ client.kernel }}</strong></div>
        <div><span>价格</span><strong>{{ client.price }}</strong></div>
        <div><span>难度</span><strong>{{ client.difficulty }}</strong></div>
        <div><span>维护</span><strong>{{ { active: '活跃', limited: '资源有限', unknown: '待核实' }[client.maintenance] }}</strong></div>
        <div><span>核实</span><strong>{{ client.lastChecked }}</strong></div>
      </aside>
    </header>

    <div class="client-grid">
      <section class="client-block">
        <p class="eyebrow">CAPABILITIES</p>
        <h2>支持能力</h2>
        <div class="client-capabilities">
          <div>
            <h3>协议</h3>
            <ul><li v-for="protocol in client.protocols" :key="protocol">{{ protocol }}</li></ul>
          </div>
          <div>
            <h3>订阅格式</h3>
            <ul><li v-for="sub in client.subscriptions" :key="sub">{{ sub }}</li></ul>
          </div>
          <div>
            <h3>系统</h3>
            <ul><li v-for="platform in client.platforms" :key="platform">{{ platform }}</li></ul>
          </div>
        </div>
      </section>

      <section class="client-block">
        <p class="eyebrow">WHY THIS CLIENT</p>
        <h2>适合与限制</h2>
        <div class="audience-grid">
          <div>
            <h3>适合</h3>
            <ul><li v-for="item in client.bestFor" :key="item">{{ item }}</li></ul>
          </div>
          <div>
            <h3>限制</h3>
            <ul><li v-for="item in client.limits" :key="item">{{ item }}</li></ul>
          </div>
        </div>
        <div class="callout">
          <h3>编辑部备注</h3>
          <p>{{ client.notes }}</p>
        </div>
      </section>
    </div>

    <section class="client-block">
      <p class="eyebrow">INSTALL & CONNECT</p>
      <h2>安装与连接检查</h2>
      <ol class="step-list">
        <li>
          <strong>核对系统和架构</strong>
          <p>当前客户端支持 {{ platformsText }}。下载前确认系统版本与 CPU 架构，尤其是 macOS 的 Intel / Apple Silicon、Linux 的 DEB / RPM / AppImage，以及 OpenWrt 的固件版本。</p>
        </li>
        <li>
          <strong>只从官方入口下载</strong>
          <p>{{ client.officialUrl ? '本页已登记官方项目或商店条目。进入后仍需核对项目所有者、发布页与文件签名，不从网盘、群文件或“机场定制版”安装。' : '现有资料未提供可确认的官方入口。本页不生成猜测链接，请自行在官方项目或应用商店核对开发者信息。' }}</p>
        </li>
        <li>
          <strong>导入匹配的配置</strong>
          <p>该客户端记录的订阅格式为 {{ client.subscriptions.join('、') }}。如果机场只给 Clash YAML，而客户端只接受 sing-box JSON，就需要转换或更换客户端；不要强行粘贴不兼容格式。</p>
        </li>
        <li>
          <strong>先验证再长期付费</strong>
          <p>连接后检查 DNS、规则命中、TUN/系统代理状态与节点延迟。建议先用机场月付或试用验证，再考虑年付。客户端本身免费不代表机场免费。</p>
        </li>
      </ol>
    </section>

    <section v-if="relatedBrands.length" class="client-block">
      <p class="eyebrow">AIRPORT COMPATIBILITY</p>
      <h2>资料中可能兼容的机场</h2>
      <p>以下品牌对该客户端的记录状态为“资料支持 / 条件支持”，仅用于缩小排查范围，不代表本站已逐项实测。未知状态不列入。</p>
      <div class="mini-brand-list">
        <a v-for="brand in relatedBrands" :key="brand.id" :href="`/brands/${brand.slug}/`">
          <img :src="brand.logo" alt="" width="28" height="28" loading="lazy" />
          <span>{{ brand.name }}</span>
          <StatusBadge :value="brand.compatibility[compatibilityKey!]" compact />
        </a>
      </div>
    </section>

    <section v-else class="client-block">
      <p class="eyebrow">AIRPORT COMPATIBILITY</p>
      <h2>兼容性说明</h2>
      <p>该客户端不是 Clash 系客户端，现有品牌资料也没有逐客户端记录。请使用“客户端匹配器”按平台与订阅格式筛选，或查看完整兼容性中心。</p>
      <a class="btn" href="/tools/client-matcher/">打开客户端匹配器</a>
    </section>

    <section class="client-block">
      <p class="eyebrow">RELATED</p>
      <h2>同平台客户端与教程</h2>
      <div class="client-related">
        <a v-for="related in relatedClients" :key="related.slug" :href="`/clients/${related.slug}/`">
          <strong>{{ related.name }}</strong>
          <span>{{ related.kernel }} · {{ related.difficulty }}</span>
        </a>
      </div>
      <div class="client-links">
        <a href="/guides/subscription/">机场订阅是什么？</a>
        <a href="/guides/yaml/">Clash YAML 配置</a>
        <a href="/support/diagnosis/">连接失败排查</a>
        <a href="/about/data-sources/">数据来源</a>
      </div>
    </section>
  </article>
</template>

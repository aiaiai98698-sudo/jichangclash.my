<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'

const props = defineProps<{ brand: Brand }>()
const lineLabel = computed(() => {
  const types = props.brand.lineTypes.filter((type) => /IEPL|IPLC|BGP|专线/i.test(type))
  return types.length ? types.join(' / ') : '线路资料待核实'
})
</script>

<template>
  <section class="lab-panel lab-panel--path" :style="{ '--lab-accent': brand.accent }">
    <header class="lab-panel__head">
      <div>
        <p class="lab-kicker">NETWORK PATH OBSERVATORY</p>
        <h2>{{ brand.name }} · 线路原理示意</h2>
      </div>
      <span class="lab-status lab-status--schematic">SCHEMATIC ONLY</span>
    </header>

    <p class="path-disclaimer">
      下图仅用于解释“用户设备 → 入口 → 跨境线路 → 海外落地 → 目标服务”的一般结构，不代表 {{ brand.name }} 的实际中转城市、出口供应商、协议配置或网络性能。资料记录的线路类型为：{{ lineLabel }}。
    </p>

    <div class="path-canvas">
      <svg viewBox="0 0 900 280" role="img" :aria-label="`${brand.name}线路原理示意，非实际网络拓扑`">
        <defs>
          <pattern id="path-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" fill="none" stroke="#8EA4BC" stroke-opacity=".08" stroke-width="1" />
          </pattern>
          <marker id="path-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="#7DD3FC" />
          </marker>
        </defs>
        <rect width="900" height="280" fill="url(#path-grid)" />

        <g>
          <rect x="34" y="96" width="148" height="88" rx="12" fill="#15263C" stroke="#31506E" />
          <text x="108" y="126" text-anchor="middle" fill="#E2E8F0" font-size="13" font-weight="600">用户设备</text>
          <text x="108" y="148" text-anchor="middle" fill="#8EA4BC" font-size="10">电脑 / 手机 / 路由器</text>
          <circle cx="108" cy="164" r="3" fill="#38BDF8" />
        </g>

        <path d="M182 140H260" stroke="#7DD3FC" stroke-width="1.5" marker-end="url(#path-arrow)" />
        <text x="221" y="128" text-anchor="middle" fill="#8EA4BC" font-size="9">加密连接</text>

        <g>
          <rect x="262" y="96" width="156" height="88" rx="12" fill="#15263C" stroke="#31506E" />
          <text x="340" y="126" text-anchor="middle" fill="#E2E8F0" font-size="13" font-weight="600">接入入口</text>
          <text x="340" y="148" text-anchor="middle" fill="#8EA4BC" font-size="10">国内 / 区域入口</text>
          <circle cx="340" cy="164" r="3" fill="#38BDF8" />
        </g>

        <path d="M418 140H520" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" marker-end="url(#path-arrow)" />
        <text x="469" y="122" text-anchor="middle" fill="#BAE6FD" font-size="9">IEPL / IPLC 原理示意</text>
        <text x="469" y="158" text-anchor="middle" fill="#64748B" font-size="8">非公网直连示意</text>

        <g>
          <rect x="522" y="96" width="156" height="88" rx="12" fill="#15263C" stroke="#31506E" />
          <text x="600" y="126" text-anchor="middle" fill="#E2E8F0" font-size="13" font-weight="600">海外落地</text>
          <text x="600" y="148" text-anchor="middle" fill="#8EA4BC" font-size="10">地区出口 / 原生 IP</text>
          <circle cx="600" cy="164" r="3" fill="#38BDF8" />
        </g>

        <path d="M678 140H742" stroke="#7DD3FC" stroke-width="1.5" marker-end="url(#path-arrow)" />
        <g>
          <rect x="744" y="82" width="126" height="116" rx="12" fill="#15263C" stroke="#31506E" />
          <text x="807" y="110" text-anchor="middle" fill="#E2E8F0" font-size="12" font-weight="600">目标服务</text>
          <text x="807" y="133" text-anchor="middle" fill="#8EA4BC" font-size="9">AI / 流媒体 / 网站</text>
          <text x="807" y="151" text-anchor="middle" fill="#8EA4BC" font-size="9">办公 / 邮件 / 下载</text>
          <circle cx="807" cy="171" r="3" fill="#38BDF8" />
        </g>

        <text x="34" y="240" fill="#64748B" font-size="9">机场 CLASH · NETWORK PATH OBSERVATORY · SCHEMATIC</text>
        <text x="866" y="240" text-anchor="end" fill="#64748B" font-size="9">NOT TO SCALE</text>
      </svg>
    </div>

    <footer class="lab-panel__foot">
      <span>线路类型依据品牌资料，实际节点、入口与出口配置未核实。</span>
      <span>示意图不用于证明延迟、带宽、抗封锁能力或供应商归属。</span>
    </footer>
  </section>
</template>

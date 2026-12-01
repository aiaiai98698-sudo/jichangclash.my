<script setup lang="ts">
import type { Brand } from '../../../data/types'
import { serviceStatusMeta } from '../../../data/brands'

defineProps<{ brand: Brand }>()
</script>

<template>
  <section class="lab-panel lab-panel--matrix" :style="{ '--lab-accent': brand.accent }">
    <header class="lab-panel__head">
      <div>
        <p class="lab-kicker">SERVICE AVAILABILITY MATRIX</p>
        <h2>{{ brand.name }} · AI 与流媒体可用性资料</h2>
      </div>
      <div class="lab-panel__status">
        <span class="lab-status lab-status--vendor">VENDOR DATA</span>
        <span class="lab-status lab-status--unverified">NOT INDEPENDENTLY TESTED</span>
      </div>
    </header>

    <div class="availability">
      <div class="availability__group">
        <div class="availability__group-title">
          <span>AI 工具</span>
          <small>ChatGPT / Claude / Gemini</small>
        </div>
        <div class="availability__items">
          <div v-for="item in brand.availability.ai" :key="item.name" class="availability__item">
            <div class="availability__service">{{ item.name }}</div>
            <span class="availability__badge" :class="`availability__badge--${serviceStatusMeta[item.status]?.tone ?? 'muted'}`">
              {{ serviceStatusMeta[item.status]?.label ?? item.status }}
            </span>
            <p>{{ item.note }}</p>
          </div>
        </div>
      </div>

      <div class="availability__group">
        <div class="availability__group-title">
          <span>流媒体与内容平台</span>
          <small>地区、IP 与平台规则均可能改变结果</small>
        </div>
        <div class="availability__items availability__items--streaming">
          <div v-for="item in brand.availability.streaming" :key="item.name" class="availability__item">
            <div class="availability__service">{{ item.name }}</div>
            <span class="availability__badge" :class="`availability__badge--${serviceStatusMeta[item.status]?.tone ?? 'muted'}`">
              {{ serviceStatusMeta[item.status]?.label ?? item.status }}
            </span>
            <p>{{ item.note }}</p>
          </div>
        </div>
      </div>
    </div>

    <footer class="lab-panel__foot">
      <span>状态含义：资料支持 ≠ 本站独立验证；条件支持 = 视节点或地区而定；未知 = 无足够资料。</span>
      <span>AI 与流媒体可用性会随平台规则变化，任何“永久解锁”承诺都不可靠。</span>
    </footer>
    <span class="lab-watermark" aria-hidden="true">机场 CLASH</span>
  </section>
</template>

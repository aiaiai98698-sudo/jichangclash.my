<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

const values = reactive({
  video4k: 0,
  video1080: 10,
  video720: 0,
  web: 20,
  social: 10,
  work: 40,
  music: 10,
  gaming: 0,
})
const downloads = ref(5)

const assumptions = [
  { key: '4k', label: '4K 视频', gbPerHour: 7 },
  { key: '1080', label: '1080p 视频', gbPerHour: 3 },
  { key: '720', label: '720p 视频', gbPerHour: 1.5 },
  { key: 'web', label: '网页浏览', gbPerHour: 0.15 },
  { key: 'social', label: '社交媒体', gbPerHour: 0.3 },
  { key: 'work', label: '办公 / 会议', gbPerHour: 0.5 },
  { key: 'music', label: '音乐流媒体', gbPerHour: 0.07 },
  { key: 'gaming', label: '游戏（仅流量）', gbPerHour: 0.08 },
]

const total = computed(() => {
  const keyMap: Record<string, keyof typeof values> = {
    '4k': 'video4k',
    '1080': 'video1080',
    '720': 'video720',
    web: 'web',
    social: 'social',
    work: 'work',
    music: 'music',
    gaming: 'gaming',
  }
  const streaming = assumptions.reduce(
    (sum, item) => sum + (values[keyMap[item.key]] ?? 0) * item.gbPerHour,
    0,
  )
  return Math.round((streaming + downloads.value) * 100) / 100
})

const weekly = computed(() => Math.round((total.value / 4.33) * 100) / 100)
const daily = computed(() => Math.round((total.value / 30) * 100) / 100)

const bucket = computed(() => {
  if (total.value < 30) return { label: '30GB 以下', advice: '极轻度使用。优先考虑 40–69GB 的小包或低价档。' }
  if (total.value < 100) return { label: '30–100GB', advice: '轻度使用。100GB 档通常足够，注意视频清晰度与后台更新。' }
  if (total.value < 250) return { label: '100–250GB', advice: '中度使用。150–268GB 档更合适，避免月底限速。' }
  if (total.value < 600) return { label: '250–600GB', advice: '中重度使用。需要 500GB 以上或 1TB 档，并关注倍率。' }
  return { label: '600GB 以上', advice: '重度使用。优先大流量档或不限时包，并确认节点倍率与限速条款。' }
})

const inputFields = [
  { key: 'video4k', label: '4K 视频（小时/月）' },
  { key: 'video1080', label: '1080p 视频（小时/月）' },
  { key: 'video720', label: '720p 视频（小时/月）' },
  { key: 'web', label: '网页浏览（小时/月）' },
  { key: 'social', label: '社交媒体（小时/月）' },
  { key: 'work', label: '办公 / 视频会议（小时/月）' },
  { key: 'music', label: '音乐流媒体（小时/月）' },
  { key: 'gaming', label: '游戏（小时/月）' },
]
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>月度流量计算器</h2>
      <p>按使用时长与下载量估算。结果为近似值，实际流量受清晰度、广告、协议开销、后台更新与节点倍率影响。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label v-for="field in inputFields" :key="field.key" class="field">
          <span>{{ field.label }}</span>
          <input v-model.number="values[field.key]" type="number" min="0" max="1000" step="1" />
        </label>
        <label class="field">
          <span>文件下载 / 更新（GB/月）</span>
          <input v-model.number="downloads" type="number" min="0" max="5000" step="1" />
        </label>
      </div>

      <div class="metric-cards">
        <div class="metric-card"><span>预计月流量</span><strong>{{ total }}<small> GB</small></strong></div>
        <div class="metric-card"><span>折合每周</span><strong>{{ weekly }}<small> GB</small></strong></div>
        <div class="metric-card"><span>折合每天</span><strong>{{ daily }}<small> GB</small></strong></div>
        <div class="metric-card"><span>建议档位</span><strong style="font-size: 14px">{{ bucket.label }}</strong></div>
      </div>

      <div class="callout">
        <h3>建议</h3>
        <p>{{ bucket.advice }} 如果机场按节点倍率计费（如 2×），实际消耗可能是估算值的两倍；购买前需确认倍率与限速规则。</p>
      </div>

      <div class="tool-actions">
        <a class="btn" href="/tools/plan-finder/">用这个流量筛选套餐 →</a>
        <a class="btn btn-ghost" href="/guides/ai-streaming/">AI 与流媒体流量说明</a>
      </div>

      <p class="tool-note">
        计算假设：4K 7GB/小时、1080p 3GB/小时、720p 1.5GB/小时、网页 0.15GB/小时、社交媒体 0.3GB/小时、办公会议 0.5GB/小时、音乐 0.07GB/小时、游戏 0.08GB/小时。视频码率因平台与编码差异很大，结果仅供预算参考。
      </p>
    </div>
  </div>
</template>

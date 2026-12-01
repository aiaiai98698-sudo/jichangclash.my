<script setup lang="ts">
import { computed } from 'vue'
import { compatibilityStatusMeta, serviceStatusMeta } from '../../../data/brands'
import type { VerificationStatus } from '../../../data/types'

const props = withDefaults(
  defineProps<{
    value: VerificationStatus | string
    kind?: 'compatibility' | 'service' | 'data'
    compact?: boolean
  }>(),
  { kind: 'compatibility', compact: false },
)

const dataMeta: Record<string, { label: string; short: string; tone: 'ok' | 'info' | 'warn' | 'bad' | 'muted' }> = {
  reported: { label: '资料记录', short: '资料记录', tone: 'info' },
  verified: { label: '已验证', short: '已验证', tone: 'ok' },
  conditional: { label: '条件记录', short: '条件', tone: 'warn' },
  unknown: { label: '待核实', short: '待核实', tone: 'muted' },
  conflicted: { label: '资料冲突', short: '冲突', tone: 'bad' },
  historical: { label: '历史档案', short: '历史', tone: 'muted' },
  unsupported: { label: '不支持', short: '不支持', tone: 'bad' },
}

const meta = computed(() => {
  if (props.kind === 'service') {
    return serviceStatusMeta[props.value] ?? { label: props.value, tone: 'muted' as const }
  }
  if (props.kind === 'data') {
    return dataMeta[props.value] ?? { label: props.value, short: props.value, tone: 'muted' as const }
  }
  return (
    compatibilityStatusMeta[props.value as VerificationStatus] ?? {
      label: props.value,
      short: props.value,
      tone: 'muted' as const,
    }
  )
})

const label = computed(() => {
  if (props.compact && 'short' in meta.value) return meta.value.short
  return meta.value.label
})
</script>

<template>
  <span class="status" :class="`status--${meta.tone}`">{{ label }}</span>
</template>

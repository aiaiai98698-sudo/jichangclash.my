<script setup lang="ts">
import type { Brand } from '../../../data/types'

const props = withDefaults(
  defineProps<{
    brand: Brand
    size?: number
    decorative?: boolean
  }>(),
  { size: 56, decorative: false },
)

const alt = `${props.brand.name}站内文字标识（非官方 Logo）`
</script>

<template>
  <span class="brand-mark" :style="{ '--brand-accent': brand.accent, '--mark-size': `${size}px` }">
    <img
      :src="brand.logo"
      :alt="decorative ? '' : alt"
      :width="size"
      :height="size"
      loading="lazy"
      decoding="async"
    />
  </span>
</template>

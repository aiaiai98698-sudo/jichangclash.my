<script setup lang="ts">
defineEmits<{ open: [] }>()
</script>

<template>
  <button class="site-search-trigger" type="button" aria-label="搜索全站，快捷键 Ctrl K" @click="$emit('open')">
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7" />
      <path d="m12.8 12.8 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
    </svg>
    <span class="site-search-trigger__label">搜索</span>
    <kbd>Ctrl K</kbd>
  </button>
</template>

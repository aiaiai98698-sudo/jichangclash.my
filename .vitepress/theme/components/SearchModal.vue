<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const container = ref<HTMLElement | null>(null)
const loading = ref(false)
const unavailable = ref(false)
const initialised = ref(false)

function loadCss() {
  if (document.querySelector('link[data-pagefind-ui-css]')) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '/pagefind/pagefind-ui.css'
  link.dataset.pagefindUiCss = 'true'
  document.head.appendChild(link)
}

async function initSearch() {
  if (initialised.value) return
  loading.value = true
  try {
    const response = await fetch('/pagefind/pagefind-ui.js', { method: 'HEAD' })
    if (!response.ok) throw new Error('Pagefind index is not available in dev mode')
    if (!document.querySelector('script[data-pagefind-ui]')) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script')
        script.src = '/pagefind/pagefind-ui.js'
        script.dataset.pagefindUi = 'true'
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Pagefind script failed'))
        document.head.appendChild(script)
      })
    }
    loadCss()
    await nextTick()
    const PagefindUI = (window as unknown as { PagefindUI?: new (opts: Record<string, unknown>) => unknown }).PagefindUI
    if (!PagefindUI || !container.value) throw new Error('PagefindUI missing')
    container.value.innerHTML = ''
    new PagefindUI({
      element: container.value,
      showSubResults: true,
      showImages: false,
      resetStyles: false,
      pageSize: 8,
      translations: {
        placeholder: '搜索机场、客户端、套餐或故障…',
        clear_search: '清除',
        load_more: '加载更多结果',
        search_label: '站内搜索',
        filters_label: '筛选',
        zero_results: '没有找到与「[SEARCH_TERM]」相关的内容',
        many_results: '找到 [COUNT] 条与「[SEARCH_TERM]」相关的内容',
        one_result: '找到 1 条与「[SEARCH_TERM]」相关的内容',
        alt_search: '没有找到「[SEARCH_TERM]」，改为显示「[DIFFERENT_TERM]」的结果',
        search_suggestion: '尝试更短的关键词，或搜索品牌名、客户端名、套餐名',
        searching: '正在搜索「[SEARCH_TERM]」…',
      },
    })
    initialised.value = true
    unavailable.value = false
  } catch {
    unavailable.value = true
  } finally {
    loading.value = false
  }
}

watch(
  () => props.open,
  async (open) => {
    if (!open) return
    await nextTick()
    const input = document.querySelector<HTMLInputElement>('.pagefind-ui__search-input')
    if (input) input.focus()
    else void initSearch()
  },
)

function close() {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="search-fade">
      <div v-if="open" class="search-overlay" role="dialog" aria-modal="true" aria-label="站内搜索">
        <div class="search-overlay__backdrop" @click="close"></div>
        <div class="search-panel">
          <div class="search-panel__head">
            <div>
              <p class="eyebrow">SITE SEARCH</p>
              <h2>搜索机场 Clash</h2>
            </div>
            <button class="icon-button" type="button" aria-label="关闭搜索" @click="close">✕</button>
          </div>
          <div v-if="loading" class="search-state">正在加载搜索索引…</div>
          <div v-else-if="unavailable" class="search-state">
            <strong>开发模式未生成搜索索引</strong>
            <p>Pagefind 在 <code>npm run build</code> 之后生成。请先构建并使用 <code>npm run preview</code> 测试搜索；构建后的正式站点可直接搜索。</p>
          </div>
          <div ref="container" class="search-panel__body"></div>
          <div class="search-panel__foot">
            <span>支持中文词组、品牌别名、客户端名与中英混合关键词</span>
            <span><kbd>Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

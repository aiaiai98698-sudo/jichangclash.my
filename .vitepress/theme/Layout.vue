<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import SearchModal from './components/SearchModal.vue'
import SearchButton from './components/SearchButton.vue'
import SiteFooter from './components/SiteFooter.vue'
import NotFoundPage from './components/NotFoundPage.vue'
import TabletMenu from './components/TabletMenu.vue'
import ArticleContext from './components/ArticleContext.vue'
import ArticleRelated from './components/ArticleRelated.vue'

const { page, frontmatter } = useData()
const searchOpen = ref(false)

function openSearch() {
  const hamburger = document.querySelector<HTMLButtonElement>('.VPNavBarHamburger')
  if (hamburger?.getAttribute('aria-expanded') === 'true') hamburger.click()
  searchOpen.value = true
}

function onKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const typing =
    target &&
    (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    openSearch()
  }
  if (event.key === '/' && !typing) {
    event.preventDefault()
    openSearch()
  }
  if (event.key === 'Escape') searchOpen.value = false
}

function onOpenSearch() {
  openSearch()
}

const indexRoutes = new Set([
  '/',
  '/recommend/',
  '/brands/',
  '/clients/',
  '/guides/',
  '/pricing/',
  '/lab/',
  '/support/',
  '/tools/',
  '/reviews/',
  '/about/',
  '/sitemap/',
])

function normalizeClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  const anchor = target?.closest('a')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href || !href.startsWith('/') || href.startsWith('//')) return
  const url = new URL(href, window.location.origin)
  if (!url.pathname.endsWith('/') || indexRoutes.has(url.pathname)) return
  anchor.setAttribute('href', `${url.pathname.slice(0, -1)}${url.search}${url.hash}`)
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('open-search', onOpenSearch)
  document.addEventListener('click', normalizeClick, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('open-search', onOpenSearch)
  document.removeEventListener('click', normalizeClick, true)
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-top>
      <SearchModal :open="searchOpen" @close="searchOpen = false" />
    </template>
    <template #nav-bar-content-after>
      <SearchButton @open="openSearch" />
      <TabletMenu />
    </template>
    <template #not-found>
      <NotFoundPage />
    </template>
    <template #doc-before>
      <ArticleContext />
    </template>
    <template #doc-after>
      <ArticleRelated />
    </template>
    <template #nav-screen-content-after>
      <button class="mobile-search-link" type="button" @click="openSearch">
        <span class="i-search" aria-hidden="true"></span> 搜索全站
      </button>
    </template>
    <template #layout-bottom>
      <SiteFooter v-if="!frontmatter.customFooter" />
    </template>
  </DefaultTheme.Layout>
</template>

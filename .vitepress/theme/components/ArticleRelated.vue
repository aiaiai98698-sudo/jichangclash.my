<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { getBrand } from '../../../data/brands'
import articleIndex from '../../../data/articles-index.json'

interface ArticleEntry {
  url: string
  title: string
  description: string
  category: string
  parentTopic: string
}

const { page, frontmatter } = useData()
const current = computed(() => `/articles/${page.value.relativePath.replace(/^articles\//, '').replace(/\.md$/, '')}`)
const isArticle = computed(() => {
  const path = page.value.relativePath
  return path.startsWith('articles/') && path !== 'articles/index.md'
})
const parent = computed(() => String(frontmatter.value.parentTopic ?? ''))

const related = computed(() => {
  const all = articleIndex as ArticleEntry[]
  const sameParent = all.filter((item) => item.url !== current.value && item.parentTopic === parent.value)
  const sameCategory = all.filter(
    (item) => item.url !== current.value && item.parentTopic !== parent.value && item.category === frontmatter.value.category,
  )
  return [...sameParent, ...sameCategory].slice(0, 4)
})

const relatedBrands = computed(() => {
  const slugs = Array.isArray(frontmatter.value.relatedBrands) ? frontmatter.value.relatedBrands : []
  return slugs
    .map((slug: string) => getBrand(slug))
    .filter(Boolean)
    .slice(0, 4)
})
</script>

<template>
  <section v-if="isArticle && (related.length || relatedBrands.length)" class="article-related">
    <h2>继续阅读</h2>
    <div v-if="related.length" class="article-related__grid">
      <a v-for="item in related" :key="item.url" :href="item.url" class="article-related__card">
        <strong>{{ item.title }}</strong>
        <span>{{ item.description }}</span>
      </a>
    </div>
    <p v-if="relatedBrands.length" class="article-related__brands">
      相关品牌档案：
      <a v-for="brand in relatedBrands" :key="brand!.slug" :href="`/brands/${brand!.slug}`">{{ brand!.name }}</a>
    </p>
  </section>
</template>

<style scoped>
.article-related {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--jc-line);
}
.article-related h2 {
  margin: 0 0 16px;
  font-size: 20px;
}
.article-related__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.article-related__card {
  display: block;
  padding: 14px 16px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-surface);
  text-decoration: none;
}
.article-related__card:hover {
  border-color: var(--jc-blue);
}
.article-related__card strong {
  display: block;
  font-size: 13px;
  color: var(--jc-ink);
  line-height: 1.5;
}
.article-related__card span {
  display: block;
  margin-top: 5px;
  font-size: 11.5px;
  color: var(--jc-muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.article-related__brands {
  margin: 16px 0 0;
  font-size: 12px;
  color: var(--jc-muted);
}
.article-related__brands a {
  margin-left: 8px;
  color: var(--jc-blue);
}
@media (max-width: 640px) {
  .article-related__grid {
    grid-template-columns: 1fr;
  }
}
</style>

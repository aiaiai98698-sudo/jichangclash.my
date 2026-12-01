<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { page, frontmatter } = useData()
const isArticle = computed(() => {
  const path = page.value.relativePath
  return path.startsWith('articles/') && path !== 'articles/index.md'
})
const parent = computed(() => String(frontmatter.value.parentTopic ?? ''))
const updatedLabel = computed(() => {
  const value = frontmatter.value.updated
  if (!value) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value).slice(0, 10)
})
const parentLabel = computed(() => {
  const value = parent.value
  if (value.startsWith('/pricing')) return '套餐价格'
  if (value.startsWith('/recommend')) return '机场推荐'
  if (value.startsWith('/brands')) return '品牌数据库'
  if (value.startsWith('/clients')) return '客户端'
  if (value.startsWith('/guides')) return '教程知识'
  if (value.startsWith('/lab')) return '网络实验室'
  if (value.startsWith('/support')) return '故障与风险'
  return '所属专题'
})
</script>

<template>
  <div v-if="isArticle" class="article-context">
    <nav class="article-crumbs" aria-label="面包屑">
      <a href="/">首页</a><span>/</span>
      <a href="/articles/">长尾问答库</a><span>/</span>
      <span aria-current="page">{{ page.title }}</span>
    </nav>
    <div class="article-context__meta">
      <a v-if="parent" :href="parent" class="article-context__parent">
        ← {{ parentLabel }}
      </a>
      <span v-if="updatedLabel" class="article-context__date">
        更新 {{ updatedLabel }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.article-context {
  margin-bottom: 18px;
}
.article-crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
  font-size: 11px;
  color: var(--jc-muted);
}
.article-crumbs a {
  color: var(--jc-muted);
  text-decoration: none;
}
.article-crumbs a:hover {
  color: var(--jc-blue);
}
.article-context__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  margin-top: 10px;
  font-size: 11px;
}
.article-context__parent {
  color: var(--jc-blue);
  text-decoration: none;
  font-weight: 600;
}
.article-context__date {
  color: var(--jc-muted);
}
</style>

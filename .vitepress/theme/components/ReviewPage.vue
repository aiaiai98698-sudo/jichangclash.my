<script setup lang="ts">
import { computed } from 'vue'
import { reviewTier, reviewWordCount } from '../../../data/reviews'
import type { Review } from '../../../data/reviews'
import { getBrand } from '../../../data/brands'
import { brandFaq } from '../../../data/derived'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'

const props = defineProps<{ review: Review }>()
const brand = computed(() => getBrand(props.review.brandSlug))
const faq = computed(() => (brand.value ? brandFaq(brand.value).slice(0, 4) : []))
const tierLabel = computed(() =>
  reviewTier(props.review) === 'deep' ? `深度评测 · ${reviewWordCount(props.review).toLocaleString()} 字` : `档案型评测 · ${reviewWordCount(props.review).toLocaleString()} 字`,
)
</script>

<template>
  <article v-if="brand" class="review-page" :style="{ '--brand-accent': brand.accent }">
    <nav class="brand-crumbs" aria-label="面包屑">
      <a href="/">首页</a><span>/</span><a href="/reviews/">品牌评测</a><span>/</span><span aria-current="page">{{ review.name }}</span>
    </nav>

    <header class="review-hero">
      <p class="eyebrow">INDEPENDENT BRAND REVIEW</p>
      <h1>{{ review.title }}</h1>
      <p class="review-hero__lead">{{ review.lead }}</p>
      <div class="review-hero__meta">
        <span>{{ review.publishedAt }} 发布</span>
        <span>{{ review.updatedAt }} 更新</span>
        <span>机场 Clash 编辑部</span>
        <span class="review-tier">{{ tierLabel }}</span>
        <StatusBadge :value="brand.dataStatus" kind="data" />
      </div>
      <div class="review-angle">
        <strong>评测角度</strong>
        <p>{{ review.angle }}</p>
      </div>
    </header>

    <div class="review-layout">
      <div class="review-body">
        <section v-for="(section, index) in review.sections" :key="section.title" class="review-section">
          <span class="review-section__index">{{ String(index + 1).padStart(2, '0') }}</span>
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>

        <div class="review-verdict">
          <p class="eyebrow">VERDICT</p>
          <h2>结论</h2>
          <p>{{ review.verdict }}</p>
        </div>

        <div class="audience-grid">
          <div>
            <h3>适合</h3>
            <ul><li v-for="item in review.forWho" :key="item">{{ item }}</li></ul>
          </div>
          <div>
            <h3>不适合</h3>
            <ul><li v-for="item in review.notFor" :key="item">{{ item }}</li></ul>
          </div>
        </div>

        <section class="review-faq">
          <p class="eyebrow">FAQ</p>
          <h2>{{ review.name }}常见问题</h2>
          <details v-for="item in faq" :key="item.question">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </section>

        <section class="review-next">
          <h2>继续查看</h2>
          <div class="review-next__links">
            <a :href="`/brands/${brand.slug}/`">← 返回 {{ brand.name }} 品牌档案</a>
            <a :href="`/tools/brand-compare?brands=${brand.slug}`">与其他品牌比较 →</a>
            <a href="/pricing/">查看套餐价格排行 →</a>
            <a href="/clients/compatibility/">查询客户端兼容性 →</a>
          </div>
        </section>
      </div>

      <aside class="review-aside">
        <div class="review-card">
          <div class="review-card__brand">
            <BrandMark :brand="brand" :size="52" />
            <div>
              <strong>{{ brand.name }}</strong>
              <span>{{ brand.englishName }}</span>
            </div>
          </div>
          <p>{{ brand.summary }}</p>
          <div class="review-card__row">
            <span>Clash 订阅</span>
            <StatusBadge :value="brand.compatibility['clash-verge-rev']" compact />
          </div>
          <div class="review-card__row">
            <span>数据状态</span>
            <StatusBadge :value="brand.dataStatus" kind="data" compact />
          </div>
          <div class="review-card__row">
            <span>风险</span>
            <strong>{{ { low: '较低', medium: '中等', high: '较高' }[brand.risk.level] }}</strong>
          </div>
          <a class="btn btn-primary" :href="`/brands/${brand.slug}/`">查看完整档案与套餐</a>
          <a class="btn btn-ghost" :href="`/lab/reports/${brand.slug}/`" v-if="brand.performance.length">查看测速报告</a>
        </div>
        <div class="review-disclaimer">
          <strong>编辑独立性</strong>
          <p>本评测不把品牌自述写成实测，也不因推广关系修改数据状态。价格与可用性会变化，购买前请核对服务商页面。</p>
        </div>
      </aside>
    </div>
  </article>
</template>

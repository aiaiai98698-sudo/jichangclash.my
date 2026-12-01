<script setup lang="ts">
import { computed } from 'vue'
import { reviews, reviewTier, reviewWordCount } from '../../../data/reviews'

const deep = computed(() => reviews.filter((review) => reviewTier(review) === 'deep'))
const archive = computed(() => reviews.filter((review) => reviewTier(review) === 'archive'))
</script>

<template>
  <div class="review-index">
    <section>
      <h2>深度评测（9,000 字以上）</h2>
      <p class="review-index__note">完整套餐梯度、客户端路线、线路证据、风险与同价位比较。</p>
      <div class="review-index__grid">
        <a v-for="review in deep" :key="review.slug" class="review-index__card" :href="`/reviews/${review.slug}`">
          <span class="review-index__tier">深度评测 · {{ reviewWordCount(review).toLocaleString() }} 字</span>
          <strong>{{ review.name }}</strong>
          <span>{{ review.description }}</span>
        </a>
      </div>
    </section>

    <section>
      <h2>档案型评测</h2>
      <p class="review-index__note">资料不足以支撑万字时，保留真实套餐、已知限制与待核实项，不硬凑篇幅。</p>
      <div class="review-index__grid">
        <a v-for="review in archive" :key="review.slug" class="review-index__card" :href="`/reviews/${review.slug}`">
          <span class="review-index__tier">档案型 · {{ reviewWordCount(review).toLocaleString() }} 字</span>
          <strong>{{ review.name }}</strong>
          <span>{{ review.description }}</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.review-index {
  margin-top: 22px;
}
.review-index section + section {
  margin-top: 36px;
}
.review-index h2 {
  margin: 0 0 6px;
  font-size: 21px;
}
.review-index__note {
  margin: 0 0 14px;
  font-size: 12px;
  color: var(--jc-muted);
}
.review-index__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.review-index__card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 15px 17px;
  border: 1px solid var(--jc-line);
  border-radius: 11px;
  background: var(--jc-surface);
  text-decoration: none;
  transition: border-color 0.18s ease, transform 0.18s ease;
}
.review-index__card:hover {
  border-color: var(--jc-blue);
  transform: translateY(-1px);
}
.review-index__tier {
  font-family: var(--jc-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--jc-blue);
}
.review-index__card strong {
  font-size: 15px;
  color: var(--jc-ink);
}
.review-index__card > span:last-child {
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--jc-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
@media (max-width: 720px) {
  .review-index__grid {
    grid-template-columns: 1fr;
  }
}
</style>

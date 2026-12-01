<script setup lang="ts">
import type { Brand } from '../../../data/types'
import PerformanceReport from './PerformanceReport.vue'
import AvailabilityMatrix from './AvailabilityMatrix.vue'
import BrandMark from './BrandMark.vue'
import StatusBadge from './StatusBadge.vue'

defineProps<{ brand: Brand }>()
</script>

<template>
  <article class="report-page">
    <nav class="brand-crumbs" aria-label="面包屑">
      <a href="/">首页</a><span>/</span><a href="/lab/">网络实验室</a><span>/</span><a href="/lab/performance/">性能观测</a><span>/</span><span aria-current="page">{{ brand.name }}</span>
    </nav>

    <header class="report-hero">
      <div class="report-hero__brand">
        <BrandMark :brand="brand" :size="64" />
        <div>
          <p class="eyebrow">PERFORMANCE EVIDENCE RECORD</p>
          <h1>{{ brand.name }} · 历史测速报告</h1>
          <p>{{ brand.performance[0]?.date }} · {{ brand.performance[0]?.condition }}</p>
        </div>
      </div>
      <div class="report-hero__badges">
        <StatusBadge :value="brand.dataStatus" kind="data" />
        <StatusBadge value="reported" kind="service" />
        <StatusBadge value="unverified" kind="service" />
      </div>
    </header>

    <div class="callout callout--warn">
      <h3>这不是本站独立实测</h3>
      <p>本报告读取上传资料中的文字记录，未附原始测速截图、测试工具版本、节点名称或完整环境。状态为 reported / unverified，不能用于证明晚高峰稳定、长期性能或品牌排名。</p>
    </div>

    <PerformanceReport :brand="brand" />

    <section>
      <p class="eyebrow">AVAILABILITY CONTEXT</p>
      <h2>AI 与流媒体资料</h2>
      <AvailabilityMatrix :brand="brand" />
    </section>

    <section class="report-links">
      <h2>继续</h2>
      <a :href="`/brands/${brand.slug}/`">品牌完整档案 →</a>
      <a :href="`/brands/${brand.slug}/#plans`">套餐价格 →</a>
      <a href="/lab/methodology/">测试方法与证据标准 →</a>
      <a href="/lab/performance/">全部性能数据集 →</a>
    </section>
  </article>
</template>

<style scoped>
.report-page {
  max-width: 1080px;
  margin: 0 auto;
}

.report-hero {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;
}

.report-hero__brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.report-hero h1 {
  margin: 0 0 3px !important;
  font-size: clamp(27px, 3.3vw, 38px) !important;
}

.report-hero p:last-child {
  margin: 0;
  color: var(--jc-muted);
  font-size: 10px;
}

.report-hero__badges {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.report-page section {
  margin-top: 36px;
}

.report-page h2 {
  margin: 0 0 10px !important;
  font-size: 23px !important;
}

.report-links {
  padding-top: 20px;
  border-top: 1px solid var(--jc-line);
}

.report-links a {
  display: block;
  padding: 8px 0;
  border-bottom: 1px dashed var(--jc-line);
  font-size: 11.5px;
}

@media (max-width: 640px) {
  .report-hero {
    flex-direction: column;
  }
}
</style>

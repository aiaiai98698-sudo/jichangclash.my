<template>
  <div class="not-found-page">
    <div class="not-found-page__grid" aria-hidden="true"></div>
    <div class="not-found-page__inner">
      <p class="eyebrow">404 / ROUTE NOT FOUND</p>
      <h1>这条连接<br />没有到达页面</h1>
      <p class="not-found-page__lead">
        链接可能已更新、拼写有误，或页面已合并到新的专题。不要依赖搜索引擎缓存访问旧价格；价格与兼容性以当前页面为准。
      </p>
      <div class="not-found-page__links">
        <a class="btn btn-primary" href="/">返回首页</a>
        <a class="btn" href="/brands/">品牌数据库</a>
        <a class="btn" href="/clients/">客户端中心</a>
        <a class="btn" href="/tools/">决策工具</a>
        <a class="btn btn-ghost" href="/sitemap/">网站地图</a>
      </div>
      <div class="not-found-page__hint">
        <span>SITEMAP</span>
        <a href="/sitemap/">查看全部公开页面 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found-page {
  position: relative;
  min-height: 66vh;
  overflow: hidden;
  padding: 76px 24px 90px;
  background:
    radial-gradient(ellipse at 80% 10%, rgba(56, 189, 248, 0.1), transparent 48%),
    var(--jc-bg);
}

.not-found-page__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 30% 30%, #000 10%, transparent 70%);
}

.not-found-page__inner {
  position: relative;
  max-width: 760px;
  margin: 0 auto;
}

.not-found-page h1 {
  margin: 0 0 18px;
  color: var(--jc-ink);
  font-size: clamp(40px, 7vw, 76px);
  line-height: 1.02;
  letter-spacing: -0.055em;
  font-weight: 800;
}

.not-found-page__lead {
  max-width: 580px;
  color: var(--jc-muted);
  font-size: 15px;
  line-height: 1.85;
}

.not-found-page__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 26px;
}

.not-found-page__hint {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  max-width: 580px;
  margin-top: 34px;
  padding-top: 14px;
  border-top: 1px solid var(--jc-line);
  color: var(--jc-muted);
  font-size: 10px;
}

.not-found-page__hint span {
  font-family: var(--jc-mono);
  letter-spacing: 0.1em;
}

.not-found-page__hint a {
  color: var(--jc-blue);
  text-decoration: none;
}
</style>

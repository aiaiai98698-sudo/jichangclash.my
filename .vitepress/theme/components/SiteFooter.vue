<script setup lang="ts">
import { site } from '../../../data/site'

const columns = [
  {
    title: '找机场',
    links: [
      { text: '机场推荐中心', href: '/recommend/' },
      { text: 'Clash 机场推荐', href: '/recommend/clash/' },
      { text: '品牌数据库', href: '/brands/' },
      { text: '套餐价格中心', href: '/pricing/' },
      { text: '光速云档案', href: '/brands/guangsu/' },
    ],
  },
  {
    title: '学知识',
    links: [
      { text: 'Clash 客户端中心', href: '/clients/' },
      { text: '客户端兼容性', href: '/clients/compatibility/' },
      { text: '机场订阅知识', href: '/guides/subscription/' },
      { text: '网络实验室', href: '/lab/' },
      { text: '故障诊断', href: '/support/diagnosis/' },
    ],
  },
  {
    title: '用工具',
    links: [
      { text: '套餐选择器', href: '/tools/plan-finder/' },
      { text: '客户端匹配器', href: '/tools/client-matcher/' },
      { text: '品牌比较', href: '/tools/brand-compare/' },
      { text: '流量计算器', href: '/tools/traffic-calculator/' },
      { text: '不限时成本', href: '/tools/unlimited-cost/' },
    ],
  },
  {
    title: '关于',
    links: [
      { text: '关于机场 Clash', href: '/about/' },
      { text: '编辑原则', href: '/about/editorial/' },
      { text: '数据来源', href: '/about/data-sources/' },
      { text: '商业推广披露', href: '/about/affiliate/' },
      { text: '网站地图', href: '/sitemap/' },
    ],
  },
]
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <a class="site-footer__logo" href="/">
          <img src="/images/avatar.webp" alt="机场 Clash 品牌头像" width="40" height="40" />
          <span>
            <strong>机场 Clash</strong>
            <small>Clash Connect Intelligence</small>
          </span>
        </a>
        <p>{{ site.tagline }} 以 Clash 客户端生态、机场订阅兼容性、品牌数据与套餐决策为独立核心。</p>
        <p class="site-footer__note">
          本站为独立编辑网站，不冒充任何机场、Clash、Clash Verge Rev 或其他软件官方。部分推广链接可能带来佣金，详见
          <a href="/about/affiliate/">商业推广披露</a>。
        </p>
        <a class="site-footer__tg" :href="site.telegramUrl" target="_blank" rel="noopener noreferrer">
          Telegram {{ site.telegram }}
        </a>
      </div>
      <div v-for="column in columns" :key="column.title" class="site-footer__column">
        <h2>{{ column.title }}</h2>
        <a v-for="link in column.links" :key="link.href" :href="link.href">{{ link.text }}</a>
      </div>
    </div>
    <div class="site-footer__bottom">
      <span>© 2026 机场 Clash · jichangclash.my</span>
      <span>价格、库存与服务状态会变化，请以服务商页面为准。</span>
      <a href="/sitemap/">Sitemap</a>
    </div>
  </footer>
</template>

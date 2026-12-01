<script setup lang="ts">
import { brands } from '../../../data/brands'
import { clients } from '../../../data/clients'
import { reviews } from '../../../data/reviews'

const sections = [
  {
    title: '机场推荐',
    links: [
      ['推荐中心', '/recommend/'],
      ['综合推荐', '/recommend/best/'],
      ['Clash 机场', '/recommend/clash/'],
      ['性价比机场', '/recommend/value/'],
      ['稳定机场', '/recommend/stable/'],
      ['便宜机场', '/recommend/budget/'],
      ['专线机场', '/recommend/dedicated/'],
      ['新手机场', '/recommend/beginner/'],
      ['免费与风险', '/recommend/free/'],
    ],
  },
  {
    title: '品牌数据库',
    links: [
      ['全部品牌', '/brands/'],
      ['重点推荐', '/brands/top/'],
      ['Clash 兼容', '/brands/clash/'],
      ['专属客户端', '/brands/custom-client/'],
      ['品牌比较', '/brands/compare/'],
      ['历史档案', '/brands/history/'],
      ['待核实品牌', '/brands/unverified/'],
    ],
  },
  {
    title: '客户端',
    links: [
      ['客户端中心', '/clients/'],
      ['兼容性中心', '/clients/compatibility/'],
      ['Windows', '/clients/windows/'],
      ['Android', '/clients/android/'],
      ['iPhone / iPad', '/clients/ios/'],
      ['macOS', '/clients/macos/'],
      ['Linux', '/clients/linux/'],
      ['OpenWrt', '/clients/openwrt/'],
    ],
  },
  {
    title: '教程',
    links: [
      ['教程总览', '/guides/'],
      ['新手入门', '/guides/beginner/'],
      ['订阅管理', '/guides/subscription/'],
      ['YAML 配置', '/guides/yaml/'],
      ['规则与策略组', '/guides/rules/'],
      ['系统代理与 TUN', '/guides/tun/'],
      ['DNS 知识', '/guides/dns/'],
      ['AI 与流媒体', '/guides/ai-streaming/'],
      ['VPN 与加速器', '/guides/vpn-accelerator'],
      ['路由器与家庭网络', '/guides/router/'],
    ],
  },
  {
    title: '价格',
    links: [
      ['价格中心', '/pricing/'],
      ['月付榜', '/pricing/monthly/'],
      ['年付榜', '/pricing/yearly/'],
      ['一次性榜', '/pricing/onetime/'],
      ['不限时', '/pricing/unlimited/'],
      ['大流量', '/pricing/large/'],
      ['优惠码', '/pricing/coupons/'],
      ['历史价格', '/pricing/history/'],
    ],
  },
  {
    title: '实验室',
    links: [
      ['实验室总览', '/lab/'],
      ['性能观测', '/lab/performance/'],
      ['可用性矩阵', '/lab/availability/'],
      ['线路百科', '/lab/lines/'],
      ['测试方法', '/lab/methodology/'],
    ],
  },
  {
    title: '支持',
    links: [
      ['支持中心', '/support/'],
      ['故障诊断', '/support/diagnosis/'],
      ['订阅失败', '/support/subscription-failure/'],
      ['节点异常', '/support/node-timeout/'],
      ['DNS 问题', '/support/dns/'],
      ['运营风险', '/support/risk/'],
      ['退款售后', '/support/refund/'],
      ['替代方案', '/support/alternatives/'],
    ],
  },
  {
    title: '工具',
    links: [
      ['工具箱', '/tools/'],
      ['套餐选择器', '/tools/plan-finder/'],
      ['客户端匹配器', '/tools/client-matcher/'],
      ['品牌比较', '/tools/brand-compare/'],
      ['流量计算器', '/tools/traffic-calculator/'],
      ['不限时成本', '/tools/unlimited-cost/'],
      ['年付成本', '/tools/annual-cost/'],
      ['兼容性查询', '/tools/compatibility/'],
      ['预算选择器', '/tools/budget/'],
      ['故障诊断助手', '/tools/diagnosis/'],
    ],
  },
  {
    title: '长尾问答',
    links: [
      ['长尾问答库（全部文章）', '/articles/'],
      ['品牌对比文章', '/compare/'],
    ],
  },
  {
    title: '关于',
    links: [
      ['关于本站', '/about/'],
      ['编辑原则', '/about/editorial/'],
      ['数据来源', '/about/data-sources/'],
      ['商业披露', '/about/affiliate/'],
      ['联系方式', '/about/contact/'],
      ['隐私说明', '/about/privacy/'],
      ['网站地图', '/sitemap/'],
    ],
  },
]

const activeBrands = brands.filter((brand) => brand.tier !== 'historical')
</script>

<template>
  <div class="sitemap-page">
    <div class="sitemap-summary">
      <div><strong>{{ brands.length }}</strong><span>品牌</span></div>
      <div><strong>{{ clients.length }}</strong><span>客户端</span></div>
      <div><strong>{{ reviews.length }}</strong><span>深度评测</span></div>
      <div><strong>{{ activeBrands.length }}</strong><span>非历史品牌</span></div>
    </div>

    <div class="sitemap-sections">
      <section v-for="section in sections" :key="section.title">
        <h2>{{ section.title }}</h2>
        <a v-for="[label, href] in section.links" :key="href" :href="href">{{ label }}</a>
      </section>
    </div>

    <section class="sitemap-block">
      <h2>全部品牌档案（{{ brands.length }}）</h2>
      <div class="sitemap-link-grid">
        <a v-for="brand in brands" :key="brand.id" :href="`/brands/${brand.slug}/`">{{ brand.name }}</a>
      </div>
    </section>

    <section class="sitemap-block">
      <h2>全部客户端档案（{{ clients.length }}）</h2>
      <div class="sitemap-link-grid">
        <a v-for="client in clients" :key="client.id" :href="`/clients/${client.slug}/`">{{ client.name }}</a>
      </div>
    </section>

    <section class="sitemap-block">
      <h2>品牌评测（{{ reviews.length }}）</h2>
      <div class="sitemap-link-grid">
        <a v-for="review in reviews" :key="review.slug" :href="`/reviews/${review.slug}/`">{{ review.name }}</a>
      </div>
    </section>

    <p class="data-note">
      HTML 网站地图只列出公开、可索引的页面。Sitemap.xml 与 robots.txt 的地址保持一致；搜索参数页、404 与 noindex 页面不进入索引。
    </p>
  </div>
</template>

<style scoped>
.sitemap-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin: 18px 0 24px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  overflow: hidden;
  background: var(--jc-line);
}

.sitemap-summary > div {
  padding: 13px 15px;
  background: var(--jc-surface);
}

.sitemap-summary strong {
  display: block;
  color: var(--jc-ink);
  font: 600 22px var(--jc-mono);
}

.sitemap-summary span {
  color: var(--jc-muted);
  font-size: 9px;
}

.sitemap-sections {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  padding: 22px;
  border: 1px solid var(--jc-line);
  border-radius: 12px;
  background: var(--jc-surface);
}

.sitemap-sections h2,
.sitemap-block h2 {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: 0 !important;
  font-size: 14px !important;
}

.sitemap-sections a {
  display: block;
  padding: 3px 0;
  color: var(--jc-muted);
  font-size: 10.5px;
  text-decoration: none;
}

.sitemap-sections a:hover {
  color: var(--jc-blue);
}

.sitemap-block {
  margin-top: 26px;
}

.sitemap-link-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
}

.sitemap-link-grid a {
  padding: 5px 8px;
  border: 1px solid var(--jc-line);
  border-radius: 5px;
  color: var(--jc-ink-soft);
  font-size: 10px;
  text-decoration: none;
}

.sitemap-link-grid a:hover {
  border-color: var(--jc-blue);
  color: var(--jc-blue);
}

@media (max-width: 800px) {
  .sitemap-sections,
  .sitemap-link-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .sitemap-summary,
  .sitemap-sections,
  .sitemap-link-grid {
    grid-template-columns: 1fr;
  }
}
</style>

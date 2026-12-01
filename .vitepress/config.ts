import { defineConfig, type HeadConfig, type PageData } from 'vitepress'
import { brands, getBrand } from '../data/brands'
import { getClient } from '../data/clients'
import { brandFaq, brandSeo } from '../data/derived'
import { site, author, navigation } from '../data/site'
import { sidebars } from './sidebars'
import { getReview } from '../data/reviews'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const pillarFaqs = JSON.parse(
  readFileSync(resolve(process.cwd(), 'data/pillar-faqs.json'), 'utf8'),
) as Record<string, Array<{ question: string; answer: string }>>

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
  '/articles/',
  '/compare/',
])

function cleanHref(href: string | undefined): string | undefined {
  if (!href || !href.startsWith('/') || !href.endsWith('/')) return href
  return indexRoutes.has(href) ? href : href.slice(0, -1)
}

function cleanNav(items: readonly Record<string, unknown>[]): Array<Record<string, unknown>> {
  return items.map((item) => {
    const next = { ...item, link: cleanHref(item.link as string | undefined) }
    if (Array.isArray(item.items)) {
      next.items = cleanNav(item.items as Array<Record<string, unknown>>)
      delete next.link
    }
    return next
  })
}

function cleanSidebars(input: Record<string, unknown>): Record<string, unknown> {
  const output: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(input)) {
    if (Array.isArray(value)) {
      output[key] = value.map((group) => {
        const next = { ...(group as Record<string, unknown>) }
        if (Array.isArray(next.items)) {
          next.items = (next.items as Array<Record<string, unknown>>).map((item) => ({
            ...item,
            link: cleanHref(item.link as string | undefined),
          }))
        }
        return next
      })
    } else {
      output[key] = value
    }
  }
  return output
}

const sectionNames: Record<string, string> = {
  recommend: '机场推荐',
  clients: 'Clash 客户端',
  guides: '教程知识',
  brands: '品牌数据库',
  pricing: '套餐价格',
  lab: '网络实验室',
  support: '故障与风险',
  tools: '决策工具',
  reviews: '品牌评测',
  about: '关于本站',
  sitemap: '网站地图',
}

function resolvePath(pageData: PageData): string {
  let relative = pageData.relativePath.replace(/\.md$/, '')
  relative = relative.replace(/\[([^\]]+)\]/g, (_match, key) => {
    const value = (pageData.params as Record<string, string> | undefined)?.[key]
    return value ?? key
  })
  if (relative === 'index') return '/'
  if (relative.endsWith('/index')) {
    relative = relative.slice(0, -'index'.length)
    return `/${relative}`
  }
  return `/${relative}`
}

function canonicalFor(pageData: PageData): string {
  const path = resolvePath(pageData)
  return path === '/' ? `${site.url}/` : `${site.url}${path}`
}

function breadcrumbFor(pageData: PageData): Array<{ name: string; item: string }> {
  const path = resolvePath(pageData)
  if (path === '/') return [{ name: '首页', item: `${site.url}/` }]
  const parts = path.split('/').filter(Boolean)
  const crumbs: Array<{ name: string; item: string }> = [{ name: '首页', item: `${site.url}/` }]
  let accumulated = ''
  parts.forEach((part, index) => {
    accumulated += `/${part}`
    let name = sectionNames[part] ?? part
    if (index === parts.length - 1) {
      const slug = (pageData.params as Record<string, string> | undefined)?.slug
      if (parts[0] === 'brands' && slug) name = getBrand(slug)?.name ?? name
      else if (parts[0] === 'clients' && slug) name = getClient(slug)?.name ?? name
      else if (parts[0] === 'reviews' && slug) name = getReview(slug)?.name ?? name
      else if (parts.length > 1 && pageData.title) name = pageData.title.split('｜')[0].split('|')[0].trim()
    }
    const sectionRoute = indexRoutes.has(`${accumulated}/`)
    crumbs.push({ name, item: `${site.url}${accumulated}${sectionRoute ? '/' : ''}` })
  })
  return crumbs
}

function buildSchemas(pageData: PageData): Record<string, unknown>[] {
  const path = resolvePath(pageData)
  const canonical = canonicalFor(pageData)
  const schemas: Record<string, unknown>[] = []
  const crumbs = breadcrumbFor(pageData)
  schemas.push({
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  })
  schemas.push({
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: pageData.title,
    description: pageData.description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': `${site.url}/#website` },
    breadcrumb: { '@id': `${canonical}#breadcrumb` },
  })

  if (
    (path.startsWith('/articles/') || path.startsWith('/compare/')) &&
    path !== '/articles/' &&
    path !== '/compare/'
  ) {
    const fm = pageData.frontmatter as Record<string, unknown>
    const dateValue = fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : String(fm.date ?? '2026-12-01')
    const updatedValue = fm.updated instanceof Date ? fm.updated.toISOString().slice(0, 10) : String(fm.updated ?? dateValue)
    schemas.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: pageData.title,
      description: pageData.description,
      datePublished: dateValue,
      dateModified: updatedValue,
      inLanguage: 'zh-CN',
      author: { '@type': 'Organization', name: author.name, url: `${site.url}/about/` },
      publisher: { '@id': `${site.url}/#organization` },
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      isPartOf: { '@id': `${site.url}/#website` },
    })
  }

  const pillarFaq = pillarFaqs[path]
  if (pillarFaq && pillarFaq.length > 0) {
    schemas.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: pillarFaq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
  }

  schemas.push(
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.displayName,
      alternateName: site.englishName,
      url: `${site.url}/`,
      logo: `${site.url}/images/avatar-192.png`,
      description: site.description,
      sameAs: [site.telegramUrl],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial',
        url: site.telegramUrl,
        availableLanguage: ['zh-CN'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.displayName,
      alternateName: site.englishName,
      description: site.description,
      inLanguage: 'zh-CN',
      publisher: { '@id': `${site.url}/#organization` },
    },
  )

  const slug = (pageData.params as Record<string, string> | undefined)?.slug
  if (path.startsWith('/brands/') && slug) {
    const brand = getBrand(slug)
    if (brand) {
      const planOffers = brand.plans
        .filter((plan) => plan.status === 'current')
        .slice(0, 12)
        .map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          price: plan.price,
          priceCurrency: 'CNY',
          description: `${plan.trafficLabel}；${plan.billing === 'onetime' ? '一次性' : plan.billing === 'yearly' ? '年付' : '月付'}；文件记录价格，当前在售状态待核实。`,
          seller: { '@type': 'Organization', name: brand.name },
        }))
      schemas.push({
        '@type': 'Product',
        '@id': `${canonical}#product`,
        name: brand.name,
        alternateName: brand.aliases,
        description: brand.summary,
        brand: { '@type': 'Brand', name: brand.name },
        category: '网络代理订阅服务',
        additionalProperty: [
          { '@type': 'PropertyValue', name: '数据状态', value: brand.dataStatus },
          { '@type': 'PropertyValue', name: '运营状态', value: brand.operatingStatus },
          { '@type': 'PropertyValue', name: '客户端兼容性', value: brand.subscription.status },
        ],
        ...(planOffers.length > 0 ? { offers: planOffers } : {}),
      })
      schemas.push({
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: brandFaq(brand).map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      })
    }
  }

  if (path.startsWith('/reviews/') && slug) {
    const review = getReview(slug)
    if (review) {
      schemas.push({
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: pageData.title,
        description: pageData.description,
        datePublished: review.publishedAt,
        dateModified: review.updatedAt,
        author: { '@type': 'Organization', name: author.name, url: author.url },
        publisher: { '@id': `${site.url}/#organization` },
        mainEntityOfPage: canonical,
        about: { '@type': 'Thing', name: review.name },
        inLanguage: 'zh-CN',
      })
    }
  }

  if (path.startsWith('/clients/') && slug) {
    const client = getClient(slug)
    if (client) {
      schemas.push({
        '@type': 'SoftwareApplication',
        '@id': `${canonical}#software`,
        name: client.name,
        alternateName: client.aliases,
        applicationCategory: 'NetworkApplication',
        operatingSystem: client.platforms.join(', '),
        description: client.description,
        ...(client.price.includes('免费')
          ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' } }
          : {}),
        isAccessibleForFree: client.price.includes('免费'),
      })
    }
  }

  return schemas
}

function headPlugin(pageData: PageData): HeadConfig[] {
  const canonical = canonicalFor(pageData)
  const schemas = buildSchemas(pageData)
  const noindex = pageData.frontmatter.noindex === true
  return [
    ['link', { rel: 'canonical', href: canonical }],
    ['meta', { property: 'og:url', content: canonical }],
    ['meta', { property: 'og:title', content: pageData.title }],
    ['meta', { property: 'og:description', content: pageData.description }],
    ['meta', { name: 'twitter:title', content: pageData.title }],
    ['meta', { name: 'twitter:description', content: pageData.description }],
    ...(noindex ? [['meta', { name: 'robots', content: 'noindex, nofollow' }] as HeadConfig] : []),
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': schemas }),
    ],
  ]
}

export default defineConfig({
  lang: 'zh-CN',
  title: site.displayName,
  titleTemplate: false,
  description: site.description,
  cleanUrls: true,
  lastUpdated: true,
  metaChunk: true,
  srcExclude: [
    'README.md',
    'SITE_DNA.md',
    'CONTENT_STRATEGY.md',
    'BRAND_DATA_CONFLICTS.md',
    'DATA_DICTIONARY.md',
    'DEPLOYMENT.md',
    'reports/**',
    'seo/**',
    'tests/**',
    'test-results/**',
    '.screenshots/**',
    '.vitepress/test-results/**',
    'deploy/**',
    'scripts/**',
    'data/**',
  ],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#142C45' }],
    ['meta', { name: 'author', content: author.name }],
    ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: site.displayName }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${site.url}/images/og-default.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${site.url}/images/og-default.png` }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
  ],
  sitemap: {
    hostname: site.url,
    lastmodDateOnly: true,
  },
  themeConfig: {
    logo: { src: '/images/avatar.webp', alt: '机场 Clash 品牌头像', width: 32, height: 32 },
    siteTitle: '机场 Clash',
    nav: cleanNav(navigation as unknown as Array<Record<string, unknown>>),
    sidebar: cleanSidebars(sidebars as unknown as Record<string, unknown>),
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '栏目导航',
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    lastUpdated: {
      text: '最后更新',
      formatOptions: { dateStyle: 'medium' },
    },
    search: false,
    externalLinkIcon: true,
  },
  markdown: {
    image: { lazyLoading: true },
    lineNumbers: false,
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  transformPageData(pageData) {
    const path = resolvePath(pageData)
    const slug = (pageData.params as Record<string, string> | undefined)?.slug
    if (path.startsWith('/brands/') && slug) {
      const brand = getBrand(slug)
      if (brand) {
        const seo = brandSeo(brand)
        pageData.title = seo.title
        pageData.description = seo.description
        pageData.frontmatter.title = seo.title
      }
    }
    if (path.startsWith('/clients/') && slug) {
      const client = getClient(slug)
      if (client) {
        pageData.title = `${client.name} 下载与使用教程：平台、协议与订阅格式`
        pageData.description = `${client.name} 客户端档案：支持 ${client.platforms.join('、')}，${client.kernel} 内核，支持 ${client.subscriptions.join('、')}。包含官方入口、适用人群、限制与故障排查。`
        pageData.frontmatter.title = pageData.title
      }
    }
    if (path.startsWith('/reviews/') && slug) {
      const review = getReview(slug)
      if (review) {
        pageData.title = review.title
        pageData.description = review.description
        pageData.frontmatter.title = review.title
      }
    }
    const reportBrand = (pageData.params as Record<string, string> | undefined)?.brand
    if (path.startsWith('/lab/reports/') && reportBrand) {
      const brand = getBrand(reportBrand)
      if (brand) {
        pageData.title = `${brand.name}历史测速报告：延迟、下载与数据状态`
        pageData.description = `${brand.name}历史测速记录：${brand.performance.length} 个地区的延迟与下载数据，测试日期 ${brand.performance[0]?.date ?? '未提供'}，状态 reported / unverified。包含测试条件、数据来源与不可比较说明。`
        pageData.frontmatter.title = pageData.title
      }
    }
    if (pageData.relativePath.startsWith('articles/') && pageData.relativePath !== 'articles/index.md') {
      pageData.frontmatter.aside = 'right'
      pageData.frontmatter.outline = [2, 3]
    }
  },
  transformHead({ pageData }) {
    return headPlugin(pageData)
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 800,
    },
  },
})

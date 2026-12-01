import { mkdir, writeFile } from 'node:fs/promises'
import { brands } from '../../data/brands'
import { brandFaq } from '../../data/derived'
import type { Brand } from '../../data/types'

function section(brand: Brand): string[] {
  const base = [
    `### 搜索意图与受众`,
    `- 主要意图：${brand.tier === 'historical' ? '查阅历史档案' : brand.tier === 'primary' ? '主推品牌评估与套餐决策' : '品牌比较与购买验证'}`,
    `- 目标用户：${brand.bestFor.join('；')}`,
    `- 不适合：${brand.notFor.join('；')}`,
    '',
    `### 关键词`,
    `- 主关键词：${brand.name}`,
    `- 次级关键词：${brand.name}套餐、${brand.name}评测、${brand.name} Clash、${brand.name} 怎么样`,
    `- GEO 问题：${brandFaq(brand).slice(0, 3).map((item) => item.question).join(' / ')}`,
    '',
    `### SEO`,
    `- 建议 Title：${brand.name}怎么样？套餐价格、Clash 兼容性与风险`,
    `- Meta：${brand.summary.slice(0, 120)}`,
    `- H1：${brand.name}`,
    `- URL：/brands/${brand.slug}`,
    '',
    `### 核心结论`,
    brand.verdict,
    '',
    `### 内容大纲`,
    `1. 先回答：${brand.name}支持 Clash 吗？${brand.subscription.status === 'unsupported' ? '资料明确不提供订阅，Clash 用户应排除。' : brand.subscription.status === 'reported' ? '资料明确支持第三方订阅，但未逐客户端验证。' : '资料不足或条件支持，需确认订阅格式。'}`,
    `2. 品牌背景：${brand.founded ? `${brand.founded} 年运营资料` : '运营年份未提供'}；${brand.lineTypes.join(' / ')}；${brand.protocols.join(' / ')}。`,
    `3. 套餐与价格：${brand.plans.length ? `${brand.plans.filter((plan) => plan.status === 'current').length} 档当前记录 + ${brand.plans.filter((plan) => plan.status === 'historical').length} 档历史记录，逐项标注流量周期。` : brand.entryNote}`,
    `4. 客户端兼容性：Clash Verge Rev ${brand.compatibility['clash-verge-rev']}；Shadowrocket ${brand.compatibility.shadowrocket}；自研 ${brand.compatibility.self}。`,
    `5. 线路与地区：${brand.regions.join('、') || '资料未提供'}；供应商归属待核实。`,
    `6. 性能与可用性：${brand.performance.length ? `${brand.performance.length} 个地区的历史文字记录，reported / unverified。` : '没有可核实逐地区数据，保持空状态。'}`,
    `7. 风险与限制：${brand.risk.items.join('；')}`,
    `8. 适合/不适合与替代方案：${brand.bestFor.slice(0, 2).join('；')}；对照 ${brand.related.join('、')}。`,
    `9. FAQ：见品牌页 6 个真实问答（与 FAQPage Schema 一致）。`,
    '',
    `### 内链`,
    `- 品牌库 /brands/`,
    ...(brand.tier === 'primary' || brand.tier === 'key' ? [`- 深度评测 /reviews/${brand.slug}`] : []),
    `- 兼容性 /clients/compatibility`,
    `- 价格 /pricing/`,
    `- 对比工具 /tools/brand-compare?brands=${brand.slug}`,
    ...brand.related.map((slug) => `- 相关品牌 /brands/${slug}`),
    '',
    `### CTA`,
    brand.links.affiliate
      ? `含推广链接，标注“通过链接注册可能为本站带来佣金”；链接保持原始 URL/Hash，使用 nofollow sponsored noopener。`
      : brand.links.affiliateStatus === 'candidate'
        ? `候选入口未确认，页面不提供可点击购买按钮，仅展示原始候选链接。`
        : `无可用推广入口，不生成购买按钮。`,
    '',
    '---',
    '',
  ]
  return base
}

const lines = [
  '# 品牌内容大纲（32 家）',
  '',
  '本文件是内部内容规划，不是公开页面。公开品牌页以数据与证据为准；大纲中的结论与页面保持一致。',
  '',
  ...brands.map((brand) => `## ${String(brand.order).padStart(2, '0')}. ${brand.name}（${brand.tier}）\n\n${section(brand).join('\n')}`),
]

await mkdir('reports', { recursive: true })
await writeFile('reports/brand-content-outlines.md', lines.join('\n'), 'utf8')
console.log('Wrote reports/brand-content-outlines.md')

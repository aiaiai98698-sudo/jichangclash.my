import type { Brand, Plan, VerificationStatus } from './types'
import { billingLabels, formatCny, monthlyEquivalent } from './brands'

export interface FaqItem {
  question: string
  answer: string
}

export function currentPlansOf(brand: Brand): Plan[] {
  return brand.plans.filter((plan) => plan.status === 'current')
}

export function cheapestPlan(brand: Brand, billing?: Plan['billing']): Plan | null {
  const pool = currentPlansOf(brand).filter((plan) => (billing ? plan.billing === billing : true))
  if (pool.length === 0) return null
  return [...pool].sort((a, b) => {
    const left = monthlyEquivalent(a) ?? a.price
    const right = monthlyEquivalent(b) ?? b.price
    return left - right
  })[0]
}

export function planPriceLine(plan: Plan): string {
  const suffix =
    plan.billing === 'onetime'
      ? ' 一次性'
      : plan.billing === 'yearly'
        ? ' / 年'
        : plan.billing === 'monthly'
          ? ' / 月'
          : ` / ${billingLabels[plan.billing]}`
  return `${formatCny(plan.price)}${suffix}，${plan.trafficLabel}`
}

export function planSummary(brand: Brand): string {
  const plans = currentPlansOf(brand)
  if (plans.length === 0) return brand.entryNote
  const monthly = plans.find((plan) => plan.billing === 'monthly')
  const yearly = plans.find((plan) => plan.billing === 'yearly')
  const onetime = plans.find((plan) => plan.billing === 'onetime')
  const parts: string[] = []
  if (monthly) parts.push(`月付${formatCny(monthly.price)}起（${monthly.trafficLabel}）`)
  if (yearly) parts.push(`年付${formatCny(yearly.price)}（${yearly.trafficLabel}）`)
  if (onetime) parts.push(`一次性${formatCny(onetime.price)}（${onetime.trafficLabel}）`)
  return parts.join('；')
}

export function clashAnswer(brand: Brand): string {
  const status = brand.compatibility['clash-verge-rev']
  switch (status) {
    case 'reported':
      return `资料明确记载支持第三方订阅，Clash 用户可将其纳入候选。但这不等于所有 Clash 客户端都已验证，实际导入仍需确认订阅格式、客户端内核版本与节点协议。`
    case 'conditional':
      return `资料仅给出“支持第三方订阅/第三方客户端”的方向，未说明是否为 Clash YAML、适用哪些客户端。应视为条件支持，购买前需向服务商确认订阅格式。`
    case 'unsupported':
      return `不支持。资料明确以专属客户端为主，不提供 Clash 订阅链接，Clash Verge Rev、FlClash 等第三方客户端无法使用。`
    case 'conflicted':
      return `资料存在冲突：旧汇总称可用订阅，详细正文却以专属客户端为主。本站不把冲突状态当作支持，购买前必须确认。`
    case 'verified':
      return `有直接验证记录，但仍需按具体客户端版本与订阅格式确认。`
    default:
      return `资料不足，无法确认。现有品牌资料没有明确说明是否提供 Clash 订阅，不能因为支持 VLESS 或其他协议就推断兼容。`
  }
}

export function compatibilityAnswer(brand: Brand, clientName: string, status: VerificationStatus): string {
  switch (status) {
    case 'reported':
      return `资料记载支持第三方订阅，${clientName} 可作为候选；但未提供逐客户端验证，导入前应确认订阅格式。`
    case 'conditional':
      return `仅条件支持。需要服务商提供兼容的订阅格式，且客户端内核版本满足要求；现状未验证。`
    case 'unsupported':
      return `不支持。该品牌采用专属客户端或不提供第三方订阅，${clientName} 无法直接使用。`
    case 'conflicted':
      return `资料冲突，无法确认 ${clientName} 是否可用。`
    case 'verified':
      return `有验证记录，但仍需以当前版本为准。`
    default:
      return `待核实。现有资料没有说明 ${clientName} 是否可用。`
  }
}

export function brandFaq(brand: Brand): FaqItem[] {
  const monthly = cheapestPlan(brand, 'monthly')
  const yearly = cheapestPlan(brand, 'yearly')
  const onetime = cheapestPlan(brand, 'onetime')
  const priceBits: string[] = []
  if (monthly) priceBits.push(`月付最低记录为 ${planPriceLine(monthly)}`)
  if (yearly) priceBits.push(`年付最低记录为 ${planPriceLine(yearly)}`)
  if (onetime) priceBits.push(`一次性最低记录为 ${planPriceLine(onetime)}`)
  if (priceBits.length === 0) priceBits.push(brand.entryNote)

  const performanceAnswer =
    brand.performance.length > 0
      ? `不能。页面展示的是 ${brand.performance[0].date} 的用户文字记录，原文标注为非晚高峰，未附原始测试截图，状态为 reported / unverified。它只能作为同批资料的横向参考，不能代表晚高峰、长期稳定性或你的本地网络环境。`
      : `没有可展示的逐地区测速数据。品牌资料未提供可核实的延迟与下载记录，页面不会用模拟数值填补空状态。`

  return [
    {
      question: `${brand.name}支持 Clash 吗？`,
      answer: clashAnswer(brand),
    },
    {
      question: `${brand.name}套餐多少钱？`,
      answer: `${priceBits.join('；')}。所有价格均为文件记录，当前在售与结算价格需以服务商页面为准。`,
    },
    {
      question: `${brand.name}适合哪些人？`,
      answer: `${brand.bestFor.join('；')}。相对地，${brand.notFor.join('；')}。`,
    },
    {
      question: `${brand.name}的测速数据能代表晚高峰吗？`,
      answer: performanceAnswer,
    },
    {
      question: `${brand.name}有哪些主要风险？`,
      answer: `${brand.risk.summary} 具体包括：${brand.risk.items.join(' ')}`,
    },
    {
      question: `本站是否亲自测试过${brand.name}？`,
      answer: `没有可公开的独立实测记录。本站对${brand.name}的判断基于上传资料、原始套餐文本与公开入口，关键结论均标注数据状态；未把品牌自述写成“实测”，也未生成用户评价或服务承诺。`,
    },
  ]
}

export function brandSeo(brand: Brand): { title: string; description: string } {
  const suffix =
    brand.tier === 'historical'
      ? '历史档案'
      : brand.tier === 'primary'
        ? '主推品牌档案'
        : brand.tier === 'key'
          ? '重点品牌评测'
          : '品牌档案'
  return {
    title: `${brand.name}怎么样？套餐价格、Clash 兼容性与风险｜${suffix}`,
    description: `${brand.name}品牌档案：${brand.summary} 包含套餐价格、客户端兼容性、AI 与流媒体资料、历史测速、优缺点与风险，数据状态逐项标注。`,
  }
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format(value)
}

export const allFaqs = (items: FaqItem[]) => items

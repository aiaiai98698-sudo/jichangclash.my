import type { Brand } from './types'
import { brands } from './brands'

export interface PriceHistoryRecord {
  id: string
  brandSlug: string
  brandName: string
  planName: string
  billing: string
  price: number
  traffic: string
  observedAt: string
  status: 'current' | 'historical' | 'conflicted'
  sourceId: string
  note: string
}

const billingLabel: Record<string, string> = {
  monthly: '月付',
  quarterly: '季付',
  semiannual: '半年付',
  yearly: '年付',
  biennial: '两年付',
  triennial: '三年付',
  onetime: '一次性',
}

function fromPlan(brand: Brand): PriceHistoryRecord[] {
  return brand.plans.map((plan) => ({
    id: `ph-${plan.id}`,
    brandSlug: brand.slug,
    brandName: brand.name,
    planName: plan.name,
    billing: billingLabel[plan.billing] ?? plan.billing,
    price: plan.price,
    traffic: plan.trafficLabel,
    observedAt: plan.status === 'historical' ? '2026-08-09' : '2026-11-30',
    status: plan.status,
    sourceId: brand.sources[0],
    note:
      plan.status === 'historical'
        ? '历史价格，仅用于追踪，不代表当前在售。'
        : '文件记录价格，现行价格与在售状态待核实。',
  }))
}

export const priceHistory: PriceHistoryRecord[] = [
  ...brands.flatMap(fromPlan),
  {
    id: 'ph-breezenet-old-summary',
    brandSlug: 'breezenet',
    brandName: '微风网络',
    planName: '旧摘要档（未命名）',
    billing: '年付折算',
    price: 84,
    traffic: '50GB/月（折算 7 元/月）',
    observedAt: '2026-11-30',
    status: 'conflicted',
    sourceId: 'SRC-001',
    note: '旧摘要“7 元/月、50GB”与详细表“137 元/年、100GB/月”冲突。按最新详细表处理，此条仅保留为历史差异记录，不参与排名。',
  },
  {
    id: 'ph-invisible-old-summary',
    brandSlug: 'invisible',
    brandName: '隐形人',
    planName: '旧摘要月付档（未命名）',
    billing: '月付',
    price: 24,
    traffic: '100GB/月（旧摘要）',
    observedAt: '2026-11-30',
    status: 'conflicted',
    sourceId: 'SRC-001',
    note: '旧摘要写 100GB/月，详细表写 144GB/月。采用详细表 144GB，此条仅作差异记录。',
  },
  {
    id: 'ph-civet-old-summary',
    brandSlug: 'civet',
    brandName: '灵猫网络',
    planName: '旧摘要月付档（未命名）',
    billing: '月付',
    price: 19,
    traffic: '流量未记录（旧摘要）',
    observedAt: '2026-11-30',
    status: 'conflicted',
    sourceId: 'SRC-001',
    note: '旧摘要 19 元/月与详细表 25 元/150GB 不一致。采用详细表，此条仅保留。',
  },
  {
    id: 'ph-xiaoming-resolved',
    brandSlug: 'xiaoming-cloud',
    brandName: '小明 Cloud',
    planName: '历史重复测速事项',
    billing: '—',
    price: 0,
    traffic: '—',
    observedAt: '2026-11-30',
    status: 'historical',
    sourceId: 'SRC-001',
    note: '光速云与小明 Cloud 的历史测速重复事项已 resolved，采用最新版不同测速数据，不再作为当前数据冲突展示。',
  },
]

export const historicalPriceRecords = priceHistory.filter((record) => record.status !== 'current')
export const currentPriceRecords = priceHistory.filter((record) => record.status === 'current')

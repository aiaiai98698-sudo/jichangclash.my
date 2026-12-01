import type {
  Billing,
  CompatibilityMap,
  Plan,
  PerformanceRecord,
  ServiceAvailability,
  ServiceStatus,
} from '../types'

let planSequence = 0

export function plan(
  brandSlug: string,
  name: string,
  billing: Billing,
  price: number,
  trafficGB: number | null,
  trafficLabel: string,
  trafficPeriod: Plan['trafficPeriod'],
  notes = '',
  status: Plan['status'] = 'current',
  discount?: string,
): Plan {
  planSequence += 1
  return {
    id: `${brandSlug}-plan-${String(planSequence).padStart(3, '0')}`,
    name,
    billing,
    price,
    currency: 'CNY',
    trafficGB,
    trafficLabel,
    trafficPeriod,
    status,
    notes,
    discount,
  }
}

export function perf(
  region: string,
  latencyMs: number | null,
  downloadMbps: number | null,
  options: Partial<PerformanceRecord> = {},
): PerformanceRecord {
  return {
    region,
    latencyMs,
    downloadMbps,
    uploadMbps: options.uploadMbps ?? null,
    packetLoss: options.packetLoss ?? null,
    date: options.date ?? '2026-10-19',
    condition: options.condition ?? '原文标注非晚高峰',
    method: options.method ?? '用户提供的文字记录，未附原始测速截图',
    status: options.status ?? 'reported',
    sourceId: options.sourceId ?? 'SRC-002',
  }
}

const DEFAULT_AI = ['ChatGPT', 'Claude', 'Gemini'] as const
const DEFAULT_STREAMING = ['Netflix', 'Disney+', 'YouTube', 'HBO Max', 'TikTok', 'Spotify'] as const

export function availability(
  ai: Partial<Record<(typeof DEFAULT_AI)[number], ServiceStatus>> = {},
  streaming: Partial<Record<(typeof DEFAULT_STREAMING)[number], ServiceStatus>> = {},
  notes: Record<string, string> = {},
): ServiceAvailability {
  const aiDefault: ServiceStatus = 'reported'
  const streamDefault: ServiceStatus = 'reported'
  return {
    ai: DEFAULT_AI.map((name) => ({
      name,
      status: ai[name] ?? aiDefault,
      note:
        notes[name] ??
        (ai[name] === 'conditional'
          ? '品牌资料称视节点而定，未提供逐节点验证'
          : '品牌资料记载支持，非本站独立实测'),
    })),
    streaming: DEFAULT_STREAMING.map((name) => ({
      name,
      status: streaming[name] ?? streamDefault,
      note:
        notes[name] ??
        (streaming[name] === 'conditional'
          ? '品牌资料称视节点而定，未提供逐节点验证'
          : '品牌资料记载支持，非本站独立实测'),
    })),
  }
}

export function noPerformance(): PerformanceRecord[] {
  return []
}

export function compatibility(
  base: Partial<CompatibilityMap> = {},
): CompatibilityMap {
  return {
    'clash-verge-rev': base['clash-verge-rev'] ?? 'unknown',
    flclash: base.flclash ?? 'unknown',
    shadowrocket: base.shadowrocket ?? 'unknown',
    v2rayn: base.v2rayn ?? 'unknown',
    stash: base.stash ?? 'unknown',
    'sing-box': base['sing-box'] ?? 'unknown',
    self: base.self ?? 'unknown',
  }
}

export const SOURCE_BRAND_LIST = 'SRC-001'
export const SOURCE_GUANGSU = 'SRC-002'
export const SOURCE_CLIENTS = 'SRC-003'
export const SOURCE_CHART = 'SRC-004'
export const SOURCE_MATRIX = 'SRC-005'

export const PUBLISHED_AT = '2026-11-30'
export const UPDATED_AT = '2026-11-30'
export const CONFIRMED_AT = '2026-11-30'

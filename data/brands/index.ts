import type { Billing, Brand, Plan, VerificationStatus } from '../types'
import { primaryBrands } from './primary'
import { databaseBrands } from './database'
import { historicalBrands } from './historical'

export const brands: Brand[] = [...primaryBrands, ...databaseBrands, ...historicalBrands]

export const brandBySlug = new Map(brands.map((brand) => [brand.slug, brand]))

export function getBrand(slug: string): Brand | undefined {
  return brandBySlug.get(slug)
}

export const topBrands = brands.filter((brand) => brand.tier === 'primary' || brand.tier === 'key')
export const activeBrands = brands.filter((brand) => brand.operatingStatus !== 'historical')
export const historicalArchive = brands.filter((brand) => brand.tier === 'historical')

export const currentPlans: Array<Plan & { brand: Brand }> = brands.flatMap((brand) =>
  brand.plans
    .filter((plan) => plan.status === 'current')
    .map((plan) => ({ ...plan, brand })),
)

export const historicalPlans: Array<Plan & { brand: Brand }> = brands.flatMap((brand) =>
  brand.plans
    .filter((plan) => plan.status === 'historical')
    .map((plan) => ({ ...plan, brand })),
)

export const performanceBrands = brands.filter((brand) => brand.performance.length > 0)

export const billingLabels: Record<Billing, string> = {
  monthly: '月付',
  quarterly: '季付',
  semiannual: '半年付',
  yearly: '年付',
  biennial: '两年付',
  triennial: '三年付',
  onetime: '一次性',
}

export const compatibilityStatusMeta: Record<
  VerificationStatus,
  { label: string; short: string; tone: 'ok' | 'info' | 'warn' | 'bad' | 'muted' }
> = {
  verified: { label: '独立验证', short: '已验证', tone: 'ok' },
  reported: { label: '资料记载支持', short: '资料支持', tone: 'info' },
  conditional: { label: '条件支持', short: '条件支持', tone: 'warn' },
  unknown: { label: '待核实', short: '待核实', tone: 'muted' },
  unsupported: { label: '不支持', short: '不支持', tone: 'bad' },
  conflicted: { label: '资料冲突', short: '冲突', tone: 'bad' },
  historical: { label: '历史资料', short: '历史', tone: 'muted' },
}

export const dataStatusLabels: Record<VerificationStatus, string> = {
  reported: '资料记录',
  verified: '已验证',
  conditional: '条件记录',
  unknown: '待核实',
  conflicted: '资料冲突',
  historical: '历史档案',
  unsupported: '不支持',
}

export const serviceStatusMeta: Record<
  string,
  { label: string; tone: 'ok' | 'info' | 'warn' | 'bad' | 'muted' }
> = {
  reported: { label: '资料支持', tone: 'info' },
  conditional: { label: '条件支持', tone: 'warn' },
  unverified: { label: '待核实', tone: 'muted' },
  unsupported: { label: '不支持', tone: 'bad' },
  'not-tested': { label: '未测试', tone: 'muted' },
  unknown: { label: '未知', tone: 'muted' },
}

// The decision matrix deliberately shows five client dimensions. Stash and
// sing-box remain in the data and lookup tools, but adding them to the main
// table makes it unreadable on a 1440px screen with sidebar and outline.
export const compatibilityColumns = [
  { key: 'clash-verge-rev' as const, label: 'Clash Verge Rev' },
  { key: 'flclash' as const, label: 'FlClash' },
  { key: 'shadowrocket' as const, label: 'Shadowrocket' },
  { key: 'v2rayn' as const, label: 'v2rayN' },
]

export const allCompatibilityColumns = [
  ...compatibilityColumns,
  { key: 'stash' as const, label: 'Stash' },
  { key: 'sing-box' as const, label: 'sing-box' },
]

export function monthlyEquivalent(plan: Plan): number | null {
  if (plan.billing === 'onetime') return null
  const months: Record<Exclude<Billing, 'onetime'>, number> = {
    monthly: 1,
    quarterly: 3,
    semiannual: 6,
    yearly: 12,
    biennial: 24,
    triennial: 36,
  }
  return plan.price / months[plan.billing as Exclude<Billing, 'onetime'>]
}

export function perGbCost(plan: Plan): number | null {
  if (!plan.trafficGB || plan.trafficGB <= 0) return null
  if (plan.trafficPeriod === 'monthly') {
    const monthly = monthlyEquivalent({ ...plan, billing: plan.billing === 'onetime' ? 'monthly' : plan.billing })
    if (monthly !== null) return monthly / plan.trafficGB
  }
  return plan.price / plan.trafficGB
}

export function formatCny(value: number, withSymbol = true): string {
  const rounded = Math.round(value * 100) / 100
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0$/, '')
  return withSymbol ? `¥${text}` : text
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('zh-CN').format(value)
}

export function planDisplayTraffic(plan: Plan): string {
  return plan.trafficLabel
}

export function hasClashSupport(brand: Brand): boolean {
  const status = brand.compatibility['clash-verge-rev']
  return status === 'reported' || status === 'verified' || status === 'conditional'
}

export const clashBrokenOut = brands.filter(
  (brand) =>
    brand.compatibility['clash-verge-rev'] === 'unsupported' ||
    brand.compatibility.shadowrocket === 'unsupported',
)

export const plannerBrands = activeBrands.filter((brand) => brand.plans.length > 0)

export const stats = {
  brands: brands.length,
  activeBrands: activeBrands.length,
  historicalBrands: historicalArchive.length,
  currentPlans: currentPlans.length,
  historicalPlans: historicalPlans.length,
  performanceRecords: brands.reduce((sum, brand) => sum + brand.performance.length, 0),
  compatibilityRecords: brands.length * allCompatibilityColumns.length,
  lastUpdated: '2026-11-30',
}

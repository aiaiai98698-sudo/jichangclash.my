export type VerificationStatus =
  | 'verified'
  | 'reported'
  | 'conditional'
  | 'unknown'
  | 'unsupported'
  | 'conflicted'
  | 'historical'

export type Billing =
  | 'monthly'
  | 'quarterly'
  | 'semiannual'
  | 'yearly'
  | 'biennial'
  | 'triennial'
  | 'onetime'

export type Tier = 'primary' | 'key' | 'database' | 'historical'

export interface Plan {
  id: string
  name: string
  billing: Billing
  price: number
  currency: 'CNY'
  trafficGB: number | null
  trafficLabel: string
  trafficPeriod: 'monthly' | 'total'
  status: 'current' | 'historical'
  notes: string
  discount?: string
  validFor?: string
}

export interface PerformanceRecord {
  region: string
  latencyMs: number | null
  downloadMbps: number | null
  uploadMbps: number | null
  packetLoss: number | null
  date: string
  condition: string
  method: string
  status: VerificationStatus
  sourceId: string
}

export type ServiceStatus =
  | 'reported'
  | 'conditional'
  | 'unverified'
  | 'unsupported'
  | 'not-tested'
  | 'unknown'

export interface ServiceAvailability {
  ai: Array<{ name: string; status: ServiceStatus; note: string }>
  streaming: Array<{ name: string; status: ServiceStatus; note: string }>
}

export interface CompatibilityMap {
  'clash-verge-rev': VerificationStatus
  flclash: VerificationStatus
  shadowrocket: VerificationStatus
  v2rayn: VerificationStatus
  stash: VerificationStatus
  'sing-box': VerificationStatus
  self: VerificationStatus
}

export interface Brand {
  id: string
  slug: string
  name: string
  englishName: string
  englishNameNote: string
  aliases: string[]
  tier: Tier
  order: number
  founded: number | null
  foundedNote: string
  accent: string
  logo: string
  logoType: 'editorial-monogram'
  protocols: string[]
  protocolNote: string
  lineTypes: string[]
  lineNote: string
  regions: string[]
  devicePolicy: string
  payments: string[]
  coupon: {
    code: string | null
    note: string
    status: VerificationStatus
  } | null
  links: {
    website: string | null
    affiliate: string | null
    affiliateStatus: 'published' | 'unverified' | 'candidate' | 'none'
    candidates?: string[]
  }
  subscription: {
    status: VerificationStatus
    formats: string[]
    note: string
  }
  compatibility: CompatibilityMap
  features: string[]
  plans: Plan[]
  entryNote: string
  performance: PerformanceRecord[]
  availability: ServiceAvailability
  risk: {
    level: 'low' | 'medium' | 'high'
    summary: string
    items: string[]
  }
  pros: string[]
  cons: string[]
  bestFor: string[]
  notFor: string[]
  summary: string
  editorial: string
  verdict: string
  dataStatus: VerificationStatus
  operatingStatus: 'active' | 'unconfirmed' | 'historical'
  sources: string[]
  publishedAt: string
  updatedAt: string
  confirmedAt: string
  related: string[]
}

export interface Client {
  id: string
  slug: string
  name: string
  englishName: string
  aliases: string[]
  category: 'graphical' | 'command' | 'mobile' | 'router'
  platforms: string[]
  officialUrl: string | null
  urlStatus: 'verified' | 'unverified'
  repoUrl: string | null
  license: string
  price: string
  kernel: string
  protocols: string[]
  subscriptions: string[]
  difficulty: '入门' | '中等' | '进阶'
  maintenance: 'active' | 'limited' | 'unknown'
  description: string
  bestFor: string[]
  limits: string[]
  notes: string
  lastChecked: string
}

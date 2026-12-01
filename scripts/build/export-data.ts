import { mkdir, writeFile } from 'node:fs/promises'
import { brands } from '../../data/brands'
import { clients } from '../../data/clients'
import { priceHistory } from '../../data/price-history'
import { sources } from '../../data/evidence'

const out = 'data/exports'
await mkdir(out, { recursive: true })

const brandRecords = brands.map((brand) => ({
  id: brand.id,
  slug: brand.slug,
  name: brand.name,
  englishName: brand.englishName,
  tier: brand.tier,
  order: brand.order,
  founded: brand.founded,
  dataStatus: brand.dataStatus,
  operatingStatus: brand.operatingStatus,
  linkStatus: brand.links.affiliateStatus,
  sources: brand.sources,
  updatedAt: brand.updatedAt,
  confirmedAt: brand.confirmedAt,
}))

const planRecords = brands.flatMap((brand) =>
  brand.plans.map((plan) => ({
    ...plan,
    brandId: brand.id,
    brandSlug: brand.slug,
    brandName: brand.name,
  })),
)

const compatibilityRecords = brands.flatMap((brand) =>
  Object.entries(brand.compatibility).map(([clientKey, status]) => ({
    brandId: brand.id,
    brandSlug: brand.slug,
    clientKey,
    status,
    sourceId: brand.sources[0],
    confirmedAt: brand.confirmedAt,
  })),
)

const performanceRecords = brands.flatMap((brand) =>
  brand.performance.map((record) => ({
    ...record,
    brandId: brand.id,
    brandSlug: brand.slug,
  })),
)

const availabilityRecords = brands.flatMap((brand) => [
  ...brand.availability.ai.map((item) => ({
    brandId: brand.id,
    brandSlug: brand.slug,
    category: 'ai',
    service: item.name,
    status: item.status,
    note: item.note,
  })),
  ...brand.availability.streaming.map((item) => ({
    brandId: brand.id,
    brandSlug: brand.slug,
    category: 'streaming',
    service: item.name,
    status: item.status,
    note: item.note,
  })),
])

const riskRecords = brands.map((brand) => ({
  brandId: brand.id,
  brandSlug: brand.slug,
  level: brand.risk.level,
  summary: brand.risk.summary,
  items: brand.risk.items,
  dataStatus: brand.dataStatus,
}))

const factRecords = brands.map((brand) => ({
  brandId: brand.id,
  brandSlug: brand.slug,
  founded: brand.founded,
  foundedNote: brand.foundedNote,
  protocols: brand.protocols,
  lineTypes: brand.lineTypes,
  regions: brand.regions,
  subscriptionStatus: brand.subscription.status,
  sources: brand.sources,
  observedAt: brand.publishedAt,
  verifiedAt: brand.confirmedAt,
}))

const datasets: Array<[string, unknown]> = [
  ['brands.json', brandRecords],
  ['plans.json', planRecords],
  ['clients.json', clients],
  ['compatibility.json', compatibilityRecords],
  ['performance.json', performanceRecords],
  ['availability.json', availabilityRecords],
  ['risks.json', riskRecords],
  ['facts.json', factRecords],
  ['price-history.json', priceHistory],
  ['sources.json', sources],
]

for (const [name, data] of datasets) {
  await writeFile(`${out}/${name}`, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
}

console.log(`Exported ${datasets.length} JSON datasets to ${out}`)

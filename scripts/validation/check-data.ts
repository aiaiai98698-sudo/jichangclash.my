import { existsSync } from 'node:fs'
import { brands, getBrand, currentPlans, historicalPlans, performanceBrands } from '../../data/brands'
import { clients } from '../../data/clients'
import { reviews } from '../../data/reviews'
import { priceHistory } from '../../data/price-history'

const errors: string[] = []
const warnings: string[] = []

function check(condition: unknown, message: string) {
  if (!condition) errors.push(message)
}

check(brands.length === 32, `Expected 32 brands, got ${brands.length}`)
check(new Set(brands.map((brand) => brand.id)).size === brands.length, 'Duplicate brand id')
check(new Set(brands.map((brand) => brand.slug)).size === brands.length, 'Duplicate brand slug')
check(new Set(brands.map((brand) => brand.name)).size === brands.length, 'Duplicate brand name')
check(new Set(brands.map((brand) => brand.order)).size === brands.length, 'Duplicate brand order')
check(brands.every((brand) => brand.order >= 1 && brand.order <= 32), 'Brand order must be 1..32')
check(brands.filter((brand) => brand.tier === 'primary').length === 1, 'Must have exactly 1 primary brand')
check(brands.filter((brand) => brand.tier === 'key').length === 10, 'Must have exactly 10 key brands')
check(brands.filter((brand) => brand.tier === 'database').length === 18, 'Must have 18 database brands')
check(brands.filter((brand) => brand.tier === 'historical').length === 3, 'Must have 3 historical brands')

for (const brand of brands) {
  check(existsSync(`public${brand.logo}`), `Missing logo for ${brand.name}: ${brand.logo}`)
  check(brand.compatibility != null, `Missing compatibility map for ${brand.name}`)
  check(brand.pros.length > 0, `Missing pros for ${brand.name}`)
  check(brand.cons.length > 0, `Missing cons for ${brand.name}`)
  check(brand.risk.items.length > 0, `Missing risk items for ${brand.name}`)
  check(brand.summary.length > 30, `Summary too short for ${brand.name}`)
  check(brand.editorial.length > 60, `Editorial too short for ${brand.name}`)
  for (const related of brand.related) {
    check(Boolean(getBrand(related)), `Unknown related brand ${related} on ${brand.name}`)
  }
  const seenPlans = new Set<string>()
  for (const plan of brand.plans) {
    check(plan.price > 0, `Invalid price for plan ${plan.id}`)
    check(plan.trafficGB === null || plan.trafficGB > 0, `Invalid traffic for plan ${plan.id}`)
    const key = [plan.name, plan.billing, plan.price, plan.trafficGB, plan.trafficPeriod].join('|')
    check(!seenPlans.has(key), `Duplicate plan record on ${brand.name}: ${key}`)
    seenPlans.add(key)
  }
}

const guangsu = getBrand('guangsu')!
const guangsuCurrent = guangsu.plans.filter((plan) => plan.status === 'current')
check(guangsuCurrent.length === 7, `Guangsu must have 7 current plans, got ${guangsuCurrent.length}`)
const expectedGuangsu = [
  ['极速版', 'monthly', 25, 168],
  ['流光版', 'monthly', 34, 268],
  ['量子版', 'monthly', 68, 568],
  ['无界版', 'monthly', 138, 900],
  ['定制套餐', 'monthly', 680, 500],
  ['轻量版', 'yearly', 99, 69],
  ['致敬斯诺克147永久套餐', 'onetime', 147, 247],
] as const
for (const [name, billing, price, traffic] of expectedGuangsu) {
  const plan = guangsuCurrent.find((item) => item.name === name)
  check(Boolean(plan), `Missing Guangsu plan ${name}`)
  if (plan) {
    check(plan.billing === billing, `Guangsu plan billing mismatch: ${name}`)
    check(plan.price === price, `Guangsu plan price mismatch: ${name}`)
    check(plan.trafficGB === traffic, `Guangsu plan traffic mismatch: ${name}`)
  }
}

const expectedPerformance = [
  ['香港', 22, 529],
  ['台湾', 41, 114],
  ['新加坡', 46, 387],
  ['日本', 57, 135],
  ['美国', 143, 18],
] as const
check(guangsu.performance.length === 5, 'Guangsu performance must have 5 regions')
for (const [region, latency, download] of expectedPerformance) {
  const record = guangsu.performance.find((item) => item.region === region)
  check(Boolean(record), `Missing Guangsu performance region ${region}`)
  if (record) {
    check(record.latencyMs === latency, `Guangsu latency mismatch: ${region}`)
    check(record.downloadMbps === download, `Guangsu download mismatch: ${region}`)
  }
}

check(guangsu.links.affiliate === 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y', 'Guangsu affiliate URL changed')
check(getBrand('firefly')?.links.candidates?.length === 2, 'Firefly must retain 2 candidate affiliate links')
check(getBrand('yunjiexian')?.links.candidates?.length === 2, 'Yunjiexian must retain 2 candidate affiliate links')
check(getBrand('xiaoming-cloud')?.plans.filter((plan) => plan.billing === 'yearly').every((plan) => plan.trafficPeriod === 'total'), 'Xiaoming yearly plans must be total traffic')

check(clients.length === 24, `Expected 24 clients, got ${clients.length}`)
check(new Set(clients.map((client) => client.slug)).size === clients.length, 'Duplicate client slug')
check(new Set(clients.map((client) => client.id)).size === clients.length, 'Duplicate client id')
check(clients.every((client) => client.officialUrl === null || client.officialUrl.startsWith('https://')), 'Client URL must be https or null')

check(reviews.length === brands.length, `Expected one review per brand (${brands.length}), got ${reviews.length}`)
check(new Set(reviews.map((review) => review.slug)).size === reviews.length, 'Duplicate review slug')
check(reviews.every((review) => Boolean(getBrand(review.brandSlug))), 'Review points at unknown brand')

check(priceHistory.length > 0, 'Price history is empty')
check(new Set(priceHistory.map((record) => record.id)).size === priceHistory.length, 'Duplicate price history id')

const performanceCount = brands.reduce((sum, brand) => sum + brand.performance.length, 0)
if (performanceCount !== 80) warnings.push(`Performance record count is ${performanceCount}, expected 80`)
if (currentPlans.length !== 123) warnings.push(`Current plan count is ${currentPlans.length}, expected 123`)
if (historicalPlans.length !== 96) warnings.push(`Historical plan count is ${historicalPlans.length}, expected 96`)

console.log('Data audit')
console.log(`  Brands: ${brands.length} (primary 1 / key 10 / database 18 / historical 3)`)
console.log(`  Current plans: ${currentPlans.length}`)
console.log(`  Historical plans: ${historicalPlans.length}`)
console.log(`  Clients: ${clients.length}`)
console.log(`  Reviews: ${reviews.length}`)
console.log(`  Performance records: ${performanceCount} across ${performanceBrands.length} brands`)
console.log(`  Price history records: ${priceHistory.length}`)

if (warnings.length) {
  console.log('\nWarnings:')
  for (const warning of warnings) console.log(`  - ${warning}`)
}

if (errors.length) {
  console.error('\nErrors:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log('\nData audit passed.')

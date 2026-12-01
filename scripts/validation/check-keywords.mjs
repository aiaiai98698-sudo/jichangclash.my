import { readFile } from 'node:fs/promises'

const csv = await readFile('data/keywords/primary-owner.csv', 'utf8')
const lines = csv.trim().split(/\r?\n/).slice(1).filter(Boolean)
const seen = new Map()
const owners = new Map()
const errors = []

for (const line of lines) {
  const [keyword, owner] = line.split(',')
  if (!keyword || !owner) {
    errors.push(`Invalid row: ${line}`)
    continue
  }
  const key = keyword.trim().toLowerCase()
  if (seen.has(key)) errors.push(`Duplicate keyword: ${keyword} (${seen.get(key)} / ${owner})`)
  seen.set(key, owner)
  if (!owners.has(owner)) owners.set(owner, [])
  owners.get(owner).push(keyword)
}

const sitemap = await readFile('.vitepress/dist/sitemap.xml', 'utf8')
for (const owner of owners.keys()) {
  const url = owner === '/' ? 'https://jichangclash.my/' : `https://jichangclash.my${owner}`
  if (!sitemap.includes(`<loc>${url}</loc>`)) errors.push(`Owner not in sitemap: ${owner}`)
}

if (errors.length) {
  console.error('Keyword owner check failed:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(`Keyword owner check passed: ${seen.size} unique keywords, ${owners.size} owners`)

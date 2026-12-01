import { readFile, writeFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '../..')

const pages = [
  ['recommend/index.md', '/recommend/'],
  ['pricing/index.md', '/pricing/'],
  ['brands/index.md', '/brands/'],
  ['guides/vpn-accelerator.md', '/guides/vpn-accelerator'],
  ['clients/index.md', '/clients/'],
  ['guides/ai-streaming.md', '/guides/ai-streaming'],
  ['lab/index.md', '/lab/'],
  ['guides/index.md', '/guides/'],
  ['support/index.md', '/support/'],
  ['support/risk.md', '/support/risk'],
  ['articles/20-yuan-monthly-airport.md', '/articles/20-yuan-monthly-airport'],
  ['articles/clash-verge-subscription-import-failed.md', '/articles/clash-verge-subscription-import-failed'],
  ['articles/iepl-vs-iplc.md', '/articles/iepl-vs-iplc'],
  ['articles/chatgpt-region-not-supported.md', '/articles/chatgpt-region-not-supported'],
  ['articles/netflix-proxy-error.md', '/articles/netflix-proxy-error'],
  ['articles/all-nodes-timeout.md', '/articles/all-nodes-timeout'],
  ['articles/annual-vs-monthly-airport.md', '/articles/annual-vs-monthly-airport'],
  ['articles/custom-client-vs-subscription.md', '/articles/custom-client-vs-subscription'],
  ['compare/guangsu-vs-twilight.md', '/compare/guangsu-vs-twilight'],
  ['articles/clash-verge-install-windows.md', '/articles/clash-verge-install-windows'],
  ['articles/v2rayn-import-subscription.md', '/articles/v2rayn-import-subscription'],
  ['articles/shadowrocket-add-subscription.md', '/articles/shadowrocket-add-subscription'],
  ['articles/tun-no-internet.md', '/articles/tun-no-internet'],
  ['articles/clash-rules-not-working.md', '/articles/clash-rules-not-working'],
  ['articles/dns-error-troubleshooting.md', '/articles/dns-error-troubleshooting'],
  ['articles/is-100gb-enough.md', '/articles/is-100gb-enough'],
  ['articles/airport-shutdown-what-to-do.md', '/articles/airport-shutdown-what-to-do'],
]

for (const file of await readdir(resolve(root, 'articles'))) {
  if (!file.endsWith('.md') || file === 'index.md') continue
  const path = `/articles/${file.replace(/\.md$/, '')}`
  if (!pages.some(([, existing]) => existing === path)) {
    pages.push([`articles/${file}`, path])
  }
}
for (const file of await readdir(resolve(root, 'compare'))) {
  if (!file.endsWith('.md') || file === 'index.md') continue
  const path = `/compare/${file.replace(/\.md$/, '')}`
  if (!pages.some(([, existing]) => existing === path)) {
    pages.push([`compare/${file}`, path])
  }
}

function clean(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseFaq(markdown) {
  const start = markdown.search(/^## .*常见问题/m)
  if (start < 0) return []
  const section = markdown.slice(start).split(/\n## /)[0]
  const entries = []

  const h3 = section.split(/^### /m).slice(1)
  for (const block of h3) {
    const [first, ...rest] = block.split('\n')
    const question = clean(first)
    const answer = clean(rest.join('\n'))
    if (question && answer) entries.push({ question, answer })
  }

  if (entries.length === 0) {
    const matches = [...section.matchAll(/^\*\*(\d+)\.\s*(.+?)\*\*\s*$/gm)]
    for (let i = 0; i < matches.length; i += 1) {
      const begin = matches[i].index + matches[i][0].length
      const end = i + 1 < matches.length ? matches[i + 1].index : section.length
      const question = clean(matches[i][2])
      const answer = clean(section.slice(begin, end))
      if (question && answer) entries.push({ question, answer })
    }
  }

  return entries
}

const data = {}
for (const [file, path] of pages) {
  const markdown = await readFile(resolve(root, file), 'utf8')
  data[path] = parseFaq(markdown)
}

await writeFile(resolve(root, 'data/pillar-faqs.json'), `${JSON.stringify(data, null, 2)}\n`, 'utf8')
const total = Object.values(data).reduce((sum, items) => sum + items.length, 0)
console.log(`Extracted ${total} pillar FAQ entries for ${Object.keys(data).length} pages`)

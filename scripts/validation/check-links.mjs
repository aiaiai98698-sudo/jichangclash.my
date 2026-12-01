import { readdir, readFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, extname } from 'node:path'

const dist = resolve('.vitepress/dist')

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = resolve(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else if (entry.name.endsWith('.html')) files.push(full)
  }
  return files
}

function resolveTarget(pathname) {
  const clean = decodeURIComponent(pathname.split('?')[0].split('#')[0])
  if (!clean || clean === '/') return resolve(dist, 'index.html')
  const withoutLeading = clean.replace(/^\//, '')
  if (clean.endsWith('/')) return resolve(dist, withoutLeading, 'index.html')
  if (extname(clean)) return resolve(dist, withoutLeading)
  const asHtml = resolve(dist, `${withoutLeading}.html`)
  if (existsSync(asHtml)) return asHtml
  return resolve(dist, withoutLeading, 'index.html')
}

const broken = []
const pages = await walk(dist)

for (const file of pages) {
  const html = await readFile(file, 'utf8')
  const rel = file.replace(dist, '').replaceAll('\\', '/')
  const matches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)]
  for (const match of matches) {
    const href = match[1]
    if (!href || href.startsWith('//') || href.startsWith('http')) continue
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:')) continue
    if (!href.startsWith('/')) continue
    if (href.startsWith('/pagefind')) {
      if (!existsSync(resolve(dist, href.slice(1)))) broken.push({ page: rel, href, target: href })
      continue
    }
    const target = resolveTarget(href)
    if (!existsSync(target)) {
      broken.push({ page: rel, href, target: target.replace(dist, '') })
    }
  }
}

console.log(`Checked ${pages.length} HTML pages for internal href/src targets.`)
if (broken.length) {
  const unique = [...new Map(broken.map((item) => [`${item.page}|${item.href}`, item])).values()]
  console.error(`Broken internal links: ${unique.length}`)
  for (const item of unique.slice(0, 80)) console.error(`  ${item.page} -> ${item.href}`)
  process.exit(1)
}
console.log('No broken internal href/src targets found.')

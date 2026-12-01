import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, relative } from 'node:path'

const dist = resolve('.vitepress/dist')
const fallbackLastmod = '2026-11-30'
const origin = 'https://jichangclash.my'

async function pageLastmod(relativeHtml) {
  const base = relativeHtml.replace(/\.html$/, '')
  const candidates = base.endsWith('/index')
    ? [`${base}.md`, `${base.slice(0, -'/index'.length)}/[slug].md`]
    : [`${base}.md`, `${base}/index.md`]

  for (const candidate of candidates) {
    try {
      const source = await readFile(resolve(candidate), 'utf8')
      const updated = source.match(/^updated:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m)?.[1]
      if (updated) return updated
      const date = source.match(/^date:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m)?.[1]
      if (date) return date
    } catch {
      // dynamic routes have no direct markdown source
    }
  }
  return fallbackLastmod
}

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

const urls = new Map()

for (const file of await walk(dist)) {
  const html = await readFile(file, 'utf8')
  if (/<meta name="robots" content="noindex/i.test(html)) continue
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!canonical || !canonical.startsWith(origin)) continue
  if (canonical.endsWith('/404')) continue
  const pathname = new URL(canonical).pathname
  if (pathname.includes('?')) continue
  if (/pagefind|assets\//.test(pathname)) continue
  urls.set(canonical, relative(dist, file))
}

const sorted = [...urls.keys()].sort((a, b) => a.localeCompare(b))
const entries = await Promise.all(
  sorted.map(async (url) => ({ url, lastmod: await pageLastmod(urls.get(url)) })),
)
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`

await writeFile(resolve(dist, 'sitemap.xml'), xml, 'utf8')
console.log(`Generated sitemap.xml with ${sorted.length} indexable URLs`)

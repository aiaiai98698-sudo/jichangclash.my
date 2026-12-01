import { readdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('.vitepress/dist')
const origin = 'https://jichangclash.my'
const errors = []
const warnings = []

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

function pathToFile(pathname) {
  const clean = pathname.replace(/^\//, '')
  if (!clean) return resolve(dist, 'index.html')
  if (pathname.endsWith('/')) return resolve(dist, clean, 'index.html')
  return resolve(dist, `${clean}.html`)
}

const files = await walk(dist)
const pages = []
const canonicals = new Map()
const titles = new Map()

for (const file of files) {
  const html = await readFile(file, 'utf8')
  const relative = file.replace(dist, '').replaceAll('\\', '/')
  const is404 = relative === '/404.html'
  const noindex = /<meta name="robots" content="noindex/i.test(html)
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  const h1Count = (html.match(/<h1[\s>]/g) || []).length
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]

  if (!is404 && !noindex) {
    if (!canonical) errors.push(`${relative}: missing canonical`)
    if (!title) errors.push(`${relative}: missing title`)
    if (!description) errors.push(`${relative}: missing meta description`)
    if (h1Count !== 1) errors.push(`${relative}: H1 count is ${h1Count}`)
    if (title && title.length > 80) warnings.push(`${relative}: title length ${title.length}`)
    if (description && description.length > 220) warnings.push(`${relative}: description length ${description.length}`)
    if (canonical) {
      if (!canonical.startsWith(origin)) errors.push(`${relative}: canonical is not absolute site URL`)
      if (canonicals.has(canonical)) errors.push(`${relative}: duplicate canonical with ${canonicals.get(canonical)}`)
      canonicals.set(canonical, relative)
    }
    if (title) {
      if (titles.has(title)) warnings.push(`${relative}: duplicate title with ${titles.get(title)}`)
      titles.set(title, relative)
    }
  }

  for (const [, content] of jsonLd) {
    try {
      const parsed = JSON.parse(content)
      if (!parsed['@context'] || !parsed['@graph']) errors.push(`${relative}: invalid JSON-LD graph`)
    } catch {
      errors.push(`${relative}: JSON-LD parse error`)
    }
  }

  pages.push({ relative, noindex, canonical, title, description, h1Count, is404 })
}

// Sitemap checks
const sitemapPath = resolve(dist, 'sitemap.xml')
if (!existsSync(sitemapPath)) {
  errors.push('sitemap.xml missing')
} else {
  const sitemap = await readFile(sitemapPath, 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  if (urls.length === 0) errors.push('sitemap.xml has no URLs')
  if (new Set(urls).size !== urls.length) errors.push('sitemap.xml has duplicate URLs')
  if (urls.some((url) => url.includes('/404'))) errors.push('sitemap.xml contains 404')
  for (const url of urls) {
    const pathname = new URL(url).pathname
    if (!existsSync(pathToFile(pathname))) errors.push(`sitemap URL has no build file: ${url}`)
  }
  console.log(`Sitemap: ${urls.length} URLs`)
}

const robotsPath = resolve(dist, 'robots.txt')
if (!existsSync(robotsPath)) {
  errors.push('robots.txt missing')
} else {
  const robots = await readFile(robotsPath, 'utf8')
  if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) errors.push('robots.txt missing canonical sitemap line')
  if (!/User-agent: \*/.test(robots)) errors.push('robots.txt missing User-agent: *')
}

const pagefindIndex = resolve(dist, 'pagefind/pagefind-ui.js')
if (!existsSync(pagefindIndex)) errors.push('Pagefind UI bundle missing')

const indexedPages = pages.filter((page) => !page.noindex && !page.is404)
console.log(`HTML pages: ${pages.length}`)
console.log(`Indexable pages: ${indexedPages.length}`)
console.log(`Unique canonicals: ${canonicals.size}`)

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`)
  for (const warning of warnings.slice(0, 30)) console.log(`  - ${warning}`)
}

if (errors.length) {
  console.error(`\nErrors (${errors.length}):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log('\nBuild verification passed.')

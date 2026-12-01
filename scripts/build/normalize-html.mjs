import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const dist = resolve('.vitepress/dist')
const indexRoutes = new Set([
  '/',
  '/recommend/',
  '/brands/',
  '/clients/',
  '/guides/',
  '/pricing/',
  '/lab/',
  '/support/',
  '/tools/',
  '/reviews/',
  '/about/',
  '/sitemap/',
])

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

let changed = 0
for (const file of await walk(dist)) {
  const original = await readFile(file, 'utf8')
  const next = original.replace(/href="(\/[^"#?]*?)\/(#[^"]*)?"/g, (match, path, hash = '') => {
    if (path === '/pagefind' || path === '/assets') return match
    const withSlash = `${path}/`
    return `href="${indexRoutes.has(withSlash) ? withSlash : path}${hash}"`
  })
  if (next !== original) {
    await writeFile(file, next, 'utf8')
    changed += 1
  }
}
console.log(`Normalized trailing-slash href values in ${changed} HTML files`)
